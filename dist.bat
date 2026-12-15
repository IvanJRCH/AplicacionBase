@echo off

bun build --compile --minify --bytecode --target=bun-windows-x64 ./index.js --outfile app-windows-x64.exe

bun build --compile --minify --bytecode --target=bun-windows-arm64 ./index.js --outfile app-windows-arm64.exe
