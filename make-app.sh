#!/bin/bash
# makes film/effects.webm and film/music.webm for the app from version C. Needs Node and ffmpeg with libopus
set -e
cd "$(dirname "$0")"
node c.js app
node c_mix.js app .
for t in effects music; do ffmpeg -v error -y -i $t.wav -ar 48000 -c:a libopus -b:a 64k -application audio $t.webm; done
ls -l effects.webm music.webm
