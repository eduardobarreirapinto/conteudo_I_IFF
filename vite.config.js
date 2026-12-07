import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { collectHtmlPages, collectRuntimeAssets, projectRoot } from './scripts/build-inventory.mjs';

function runtimeAssetsPlugin() {
  return {
    name: 'preserve-runtime-assets',
    apply: 'build',
    generateBundle() {
      for (const assetPath of collectRuntimeAssets()) {
        const sourcePath = resolve(projectRoot, assetPath);
        if (!existsSync(sourcePath)) {
          this.error(`Asset de runtime ausente: ${assetPath}`);
        }

        this.emitFile({
          type: 'asset',
          fileName: assetPath,
          source: readFileSync(sourcePath),
        });
      }
    },
  };
}

function stableSlidingPuzzlePagePlugin() {
  const puzzlePage = resolve(projectRoot, 'src/features/salao_jogos/jogos/raciocinio.html');

  return {
    name: 'stable-sliding-puzzle-page',
    apply: 'serve',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        if (resolve(context.filename) !== puzzlePage) return html;

        // Keep Vite's dev client from forcing a page reload while a puzzle is in progress.
        return html.replace(/<script\b[^>]*\bsrc=["'][^"']*\/@vite\/client(?:[?#][^"']*)?["'][^>]*>\s*<\/script>/i, '');
      },
    },
  };
}

export default defineConfig({
  root: projectRoot,
  base: process.env.VITE_BASE_PATH || '/',
  publicDir: 'public',
  plugins: [runtimeAssetsPlugin(), stableSlidingPuzzlePagePlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: collectHtmlPages().map((page) => resolve(projectRoot, page)),
    },
  },
});
