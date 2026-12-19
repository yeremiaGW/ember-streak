package app.emberstreak

import android.Manifest
import android.annotation.SuppressLint
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothGatt
import android.bluetooth.BluetoothGattCallback
import android.bluetooth.BluetoothGattCharacteristic
import android.bluetooth.BluetoothGattDescriptor
import android.bluetooth.BluetoothManager
import android.bluetooth.BluetoothProfile
import android.bluetooth.BluetoothStatusCodes
import android.bluetooth.le.ScanCallback
import android.bluetooth.le.ScanFilter
import android.bluetooth.le.ScanResult
import android.bluetooth.le.ScanSettings
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.ParcelUuid
import android.provider.Settings
import android.view.WindowManager
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.PermissionState
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.getcapacitor.annotation.Permission
import com.getcapacitor.annotation.PermissionCallback
import java.util.UUID

/**
 * Live heart rate over Bluetooth, using the standard Heart Rate profile (service 0x180D) that chest
 * straps, armbands and watches with "heart rate broadcast" turned on share.
 *
 * Events sent to the web app: "device" (a heart rate device found nearby), "hr" (a reading) and
 * "state" (connected / disconnected).
 */
@SuppressLint("MissingPermission") // every Bluetooth call is behind ensure()
@CapacitorPlugin(
    name = "HeartRate",
    permissions = [
        Permission(alias = "ble", strings = [Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT]),
        Permission(alias = "bleLegacy", strings = [Manifest.permission.ACCESS_FINE_LOCATION]),
    ],
)
class HeartRatePlugin : Plugin() {
    private val main = Handler(Looper.getMainLooper())
    private var gatt: BluetoothGatt? = null
    private var pending: PluginCall? = null
    private var scanning = false
    private val stopScanLater = Runnable { stopScanning() }
    private val connectTimeout = Runnable { failPending("The device didn’t answer.", "TIMEOUT") }
    private var target: BluetoothDevice? = null
    private var attempts = 0
    // Some devices never confirm the notification switch; carry on after a few seconds anyway.
    private val descFallback = Runnable { gatt?.let { finish(it) } }

    private fun adapter(): BluetoothAdapter? =
        (context.getSystemService(Context.BLUETOOTH_SERVICE) as? BluetoothManager)?.adapter

    private fun alias() = if (Build.VERSION.SDK_INT >= 31) "ble" else "bleLegacy"
    private fun allowed() = getPermissionState(alias()) == PermissionState.GRANTED

    /** Checks permission and that Bluetooth is on; asks for permission and returns false if needed. */
    private fun ensure(call: PluginCall, callback: String): Boolean {
        if (!allowed()) {
            requestPermissionForAlias(alias(), call, callback)
            return false
        }
        val a = adapter()
        if (a == null) { call.reject("This phone has no Bluetooth.", "NO_BT"); return false }
        if (!a.isEnabled) { call.reject("Bluetooth is off.", "BT_OFF"); return false }
        return true
    }

    @PermissionCallback
    private fun afterDevices(call: PluginCall) = if (allowed()) devices(call) else denied(call)

    @PermissionCallback
    private fun afterScan(call: PluginCall) = if (allowed()) scan(call) else denied(call)

    @PermissionCallback
    private fun afterConnect(call: PluginCall) = if (allowed()) connect(call) else denied(call)

    private fun denied(call: PluginCall) = call.reject("Bluetooth permission was not given.", "DENIED")

    @PluginMethod
    fun status(call: PluginCall) {
        val a = adapter()
        call.resolve(JSObject().apply {
            put("bluetooth", if (a == null) "none" else if (a.isEnabled) "on" else "off")
            put("permission", getPermissionState(alias())?.toString()?.lowercase() ?: "prompt")
            put("connected", gatt != null)
        })
    }

    /** Devices this phone already knows: connected right now, or paired before. */
    @PluginMethod
    fun devices(call: PluginCall) {
        if (!ensure(call, "afterDevices")) return
        val m = context.getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
        val out = JSArray()
        val seen = HashSet<String>()
        fun add(d: BluetoothDevice, source: String) {
            if (!seen.add(d.address)) return
            if (d.type == BluetoothDevice.DEVICE_TYPE_CLASSIC) return // classic-only devices can't share heart rate
            out.put(JSObject().apply {
                put("id", d.address)
                put("name", d.name ?: "")
                put("source", source)
            })
        }
        try { m.getConnectedDevices(BluetoothProfile.GATT).forEach { add(it, "connected") } } catch (_: Exception) {}
        try { adapter()?.bondedDevices?.forEach { add(it, "paired") } } catch (_: Exception) {}
        call.resolve(JSObject().put("devices", out))
    }

    private val scanCb = object : ScanCallback() {
        override fun onScanResult(type: Int, r: ScanResult) {
            notifyListeners("device", JSObject().apply {
                put("id", r.device.address)
                put("name", r.scanRecord?.deviceName ?: r.device.name ?: "")
                put("rssi", r.rssi)
                put("source", "nearby")
            })
        }
        override fun onScanFailed(errorCode: Int) {
            scanning = false
            notifyListeners("scan", JSObject().put("state", "failed").put("code", errorCode))
        }
    }

    /** Looks for devices broadcasting heart rate for up to 12 seconds. */
    @PluginMethod
    fun scan(call: PluginCall) {
        if (!ensure(call, "afterScan")) return
        val s = adapter()?.bluetoothLeScanner ?: return call.reject("Bluetooth is off.", "BT_OFF")
        stopScanning()
        val filter = ScanFilter.Builder().setServiceUuid(ParcelUuid(HR_SERVICE)).build()
        val settings = ScanSettings.Builder().setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY).build()
        try {
            s.startScan(listOf(filter), settings, scanCb)
            scanning = true
            main.postDelayed(stopScanLater, 12_000)
            call.resolve()
        } catch (e: Exception) {
            call.reject(e.message ?: "Couldn’t search for devices.", "SCAN")
        }
    }

    @PluginMethod
    fun stopScan(call: PluginCall) { stopScanning(); call.resolve() }

    private fun stopScanning() {
        main.removeCallbacks(stopScanLater)
        if (!scanning) return
        scanning = false
        try { adapter()?.bluetoothLeScanner?.stopScan(scanCb) } catch (_: Exception) {}
        notifyListeners("scan", JSObject().put("state", "done"))
    }

    /** Connects to a device by address and starts heart rate notifications. */
    @PluginMethod
    fun connect(call: PluginCall) {
        if (!ensure(call, "afterConnect")) return
        val id = call.getString("id") ?: return call.reject("No device given.", "ARG")
        val dev = try { adapter()!!.getRemoteDevice(id) } catch (_: Exception) { return call.reject("Unknown device.", "ARG") }
        stopScanning()
        close()
        failPending("Cancelled", "CANCELLED")
        pending = call
        target = dev
        attempts = 0
        main.postDelayed(connectTimeout, 12_000)
        open(dev)
    }

    @PluginMethod
    fun disconnect(call: PluginCall) {
        failPending("Cancelled", "CANCELLED")
        close()
        call.resolve()
    }

    /** Keeps the screen on during a live session. */
    @PluginMethod
    fun keepAwake(call: PluginCall) {
        val on = call.getBoolean("on", false) == true
        activity.runOnUiThread {
            if (on) activity.window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            else activity.window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            call.resolve()
        }
    }

    @PluginMethod
    fun openBluetoothSettings(call: PluginCall) {
        try { activity.startActivity(Intent(Settings.ACTION_BLUETOOTH_SETTINGS)) } catch (_: Exception) {}
        call.resolve()
    }

    @PluginMethod
    fun openAppSettings(call: PluginCall) {
        activity.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + context.packageName)))
        call.resolve()
    }

    @Suppress("DEPRECATION")
    private fun open(dev: BluetoothDevice) {
        gatt = dev.connectGatt(context, false, gattCb, BluetoothDevice.TRANSPORT_LE)
    }

    private fun finish(g: BluetoothGatt) {
        main.removeCallbacks(descFallback)
        main.removeCallbacks(connectTimeout)
        val c = pending ?: return
        pending = null
        c.resolve(JSObject().put("id", g.device.address).put("name", g.device.name ?: ""))
        notifyListeners("state", JSObject().put("state", "connected"))
    }

    private fun close() {
        val g = gatt ?: return
        gatt = null
        try { g.disconnect(); g.close() } catch (_: Exception) {}
    }

    private fun failPending(msg: String, code: String) {
        main.removeCallbacks(connectTimeout)
        main.removeCallbacks(descFallback)
        val c = pending ?: return
        pending = null
        c.reject(msg, code)
        close()
    }

    private fun parse(v: ByteArray) {
        if (v.size < 2) return
        val flags = v[0].toInt() and 0xFF
        val bpm = if (flags and 1 != 0) {
            if (v.size < 3) return
            (v[1].toInt() and 0xFF) or ((v[2].toInt() and 0xFF) shl 8)
        } else v[1].toInt() and 0xFF
        if (bpm <= 0) return
        val js = JSObject().put("bpm", bpm)
        // Sensor contact: bit 2 says whether it's supported, bit 1 whether there is contact.
        if (flags and 4 != 0) js.put("contact", flags and 2 != 0)
        notifyListeners("hr", js)
    }

    private val gattCb = object : BluetoothGattCallback() {
        override fun onConnectionStateChange(g: BluetoothGatt, status: Int, newState: Int) {
            if (g != gatt) { try { g.close() } catch (_: Exception) {}; return }
            if (newState == BluetoothProfile.STATE_CONNECTED) {
                main.post { if (!g.discoverServices()) failPending("Couldn’t read the device.", "GATT") }
            } else if (newState == BluetoothProfile.STATE_DISCONNECTED) {
                if (pending != null) {
                    // Android often fails a first connection with a generic error (133); try once more.
                    val dev = target
                    if (attempts < 1 && dev != null) {
                        attempts++
                        close()
                        main.postDelayed({ if (pending != null) open(dev) }, 600)
                        return
                    }
                    failPending("Couldn’t connect (error $status).", "CONNECT")
                } else {
                    close()
                    notifyListeners("state", JSObject().put("state", "disconnected"))
                }
            }
        }

        override fun onServicesDiscovered(g: BluetoothGatt, status: Int) {
            if (g != gatt) return
            val ch = g.getService(HR_SERVICE)?.getCharacteristic(HR_MEASUREMENT)
            if (ch == null) {
                failPending("This device doesn’t share heart rate over Bluetooth.", "NO_HR")
                return
            }
            g.setCharacteristicNotification(ch, true)
            val d = ch.getDescriptor(CCCD)
            if (d == null) { done(g); return }
            if (writeOn(g, d)) main.postDelayed(descFallback, 4_000) else done(g)
        }

        override fun onDescriptorWrite(g: BluetoothGatt, d: BluetoothGattDescriptor, status: Int) {
            if (status == BluetoothGatt.GATT_INSUFFICIENT_AUTHENTICATION || status == BluetoothGatt.GATT_INSUFFICIENT_ENCRYPTION) {
                failPending("The device wants to pair first. Pair it in Bluetooth settings, then try again.", "PAIR")
                return
            }
            done(g)
        }

        @Suppress("DEPRECATION")
        private fun writeOn(g: BluetoothGatt, d: BluetoothGattDescriptor): Boolean {
            val on = BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE
            if (Build.VERSION.SDK_INT >= 33) return g.writeDescriptor(d, on) == BluetoothStatusCodes.SUCCESS
            d.value = on
            return g.writeDescriptor(d)
        }

        private fun done(g: BluetoothGatt) = finish(g)

        override fun onCharacteristicChanged(g: BluetoothGatt, ch: BluetoothGattCharacteristic, value: ByteArray) {
            if (ch.uuid == HR_MEASUREMENT) parse(value)
        }

        @Deprecated("Used before Android 13")
        @Suppress("DEPRECATION")
        override fun onCharacteristicChanged(g: BluetoothGatt, ch: BluetoothGattCharacteristic) {
            if (Build.VERSION.SDK_INT < 33 && ch.uuid == HR_MEASUREMENT) ch.value?.let { parse(it) }
        }
    }

    override fun handleOnDestroy() {
        stopScanning()
        close()
        super.handleOnDestroy()
    }

    companion object {
        val HR_SERVICE: UUID = UUID.fromString("0000180d-0000-1000-8000-00805f9b34fb")
        val HR_MEASUREMENT: UUID = UUID.fromString("00002a37-0000-1000-8000-00805f9b34fb")
        val CCCD: UUID = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb")
    }
}
