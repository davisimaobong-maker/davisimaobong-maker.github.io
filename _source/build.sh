set -eu
mkdir -p dist
g++ -std=c++17 -Wall -Werror portfolio.cpp -o generate
./generate > dist/index.html
if command -v zig >/dev/null; then
  zig c++ -target wasm32-freestanding -nostdlib -fno-exceptions -O3 -Wl,--no-entry -Wl,--export=solar -Wl,--export=demand -Wl,--export=current -Wl,--export=power physics.cpp -o physics.wasm
else
  clang++ --target=wasm32 -nostdlib -O3 -Wl,--no-entry -Wl,--export=solar -Wl,--export=demand -Wl,--export=current -Wl,--export=power physics.cpp -o physics.wasm
fi
node_modules/.bin/tsc --noEmit --strict --jsx react-jsx --module ESNext --moduleResolution bundler --target ES2022 --skipLibCheck main.tsx
node_modules/.bin/vite build
cp equipment.webp dist/
cp -r references dist/

base64 -d board.b64 > dist/board.webp
cp Davis-Etieno-Idorenyin-Resume.pdf dist/
cp ../workshop.html ../workshop.css ../workshop.js ../workshop-poster.png ../workshop-equipment.jpg ../workshop-portrait.jpg ../workshop-diagnostics-meter.jpg ../workshop-diagnostics-board.jpg ../workshop-diagnostics-laptop.jpg ../workshop-phone-apple.jpg ../workshop-phone-galaxy.jpg dist/
