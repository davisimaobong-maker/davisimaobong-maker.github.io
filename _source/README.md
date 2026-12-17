# Davis Etieno · Engineering portfolio

Run npm ci and npm run build here with Node 22.14+, g++ and either Zig 0.13 or clang++ with wasm-ld. Serve dist/ over HTTP. The root contains the published copy of index.html, portfolio.js and board.js. Copy all three together when publishing manually.

The C++ generator assembles the HTML and the workshop log. Edit opening.html, theme.css and original.html for static content, portfolio.cpp for test presets, main.tsx for React controls and project routes, board.ts for the lazy Three.js model and physics.cpp for WebAssembly calculations. The static page and JS equations remain functional without the enhanced module. The 3D board is a concept illustration.

Project links use ?project=solar and the other section IDs. Test the presets, print view and reduced motion mode after changes.
