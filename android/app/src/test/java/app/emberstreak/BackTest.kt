package app.emberstreak

import android.os.Looper
import java.time.Duration
import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config

/** The Back button: the page decides, but it can never lock anyone in. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35])
class BackTest {
    private var left = 0
    private var answer: ((String?) -> Unit)? = null
    private val back = BackKey({ _, a -> answer = a }, { left++ })
    private fun pass(ms: Long) = shadowOf(Looper.getMainLooper()).idleFor(Duration.ofMillis(ms))

    @Test
    fun staysWhenThePageHandledIt() {
        back.press()
        answer!!("true")
        pass(5000)
        assertEquals(0, left)
    }

    @Test
    fun leavesWhenThePageSaysNoOrKnowsNothingAboutIt() {
        for (a in listOf("false", "null", null)) {
            left = 0
            back.press()
            answer!!(a)
            assertEquals("answer $a", 1, left)
            pass(5000)
            assertEquals("answer $a, later", 1, left)
        }
    }

    @Test
    fun leavesWhenThePageDoesNotAnswer() {
        back.press()
        pass(BackKey.WAIT_MS - 100)
        assertEquals(0, left)
        pass(200)
        assertEquals(1, left)
        // an answer that comes too late changes nothing
        answer!!("false")
        assertEquals(1, left)
    }

    @Test
    fun everyPressAsksAgain() {
        back.press()
        answer!!("true")
        back.press()
        answer!!("false")
        assertEquals(1, left)
    }
}
