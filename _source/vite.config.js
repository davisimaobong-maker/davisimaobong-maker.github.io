import {defineConfig} from 'vite'
export default defineConfig({
 base:'./',esbuild:{jsx:'automatic'},
 build:{emptyOutDir:false,assetsInlineLimit:4096,rollupOptions:{input:'main.tsx',output:{entryFileNames:'portfolio.js',chunkFileNames:'[name].js'}}}
})
