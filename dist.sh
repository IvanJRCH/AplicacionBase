#!/bin/bash

bun build --compile --minify --bytecode --target=bun-linux-x64 ./index.js --outfile app-linux-x64

bun build --compile --minify --bytecode --target=bun-linux-arm64 ./index.js --outfile app-linux-arm64

