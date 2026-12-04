import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const ignoredDirectories = new Set([
  '.git',
  '.agents',
  '.codex',
  'coverage',
  'dist',
  'node_modules',
  'public',
]);

function collectHtmlEntries(directory = projectRoot) {
  const htmlFiles = [];

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        htmlFiles.push(...collectHtmlEntries(resolve(directory, entry.name)));
      }
      continue;
    }

    if (entry.isFile() && extname(entry.name).toLowerCase() === '.html') {
      htmlFiles.push(resolve(directory, entry.name));
    }
  }

  return htmlFiles;
}

// Recursos carregados por caminho em HTML ou em runtime não são detectáveis pelo Vite.
// Preserve somente os arquivos visuais usados atualmente nas telas e nas cenas.
const ambientCgFolders = ['Concrete030', 'Ground037', 'Plaster001', 'Rock001', 'RoofingTiles009', 'Wood076'];
const ambientCgRuntimeAssets = ambientCgFolders.flatMap((folder) => {
  const folderPath = resolve(projectRoot, 'src/assets/site/ambientcg', folder);
  return readdirSync(folderPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && extname(entry.name).toLowerCase() === '.jpg')
    .map((entry) => `src/assets/site/ambientcg/${folder}/${entry.name}`);
});

const runtimeAssets = [
  'src/assets/site/iff-modern.svg',
  'src/assets/site/entrada-fachada.glb',
  ...ambientCgRuntimeAssets,
  'src/assets/shared/chao.jpg',
  'src/assets/shared/textura_parede.jpg',
  'src/assets/shared/teto.jpg',
  'src/assets/shared/portrait-albert-einstein.png',
  'src/assets/shared/portrait-dr-brown.png',
  'src/assets/shared/portrait-steve-jobs.png',
  'src/assets/shared/aluno_digitando.glb',
  'src/assets/shared/computador1.glb',
  'src/assets/shared/gaming_pc.glb',
  'src/assets/shared/planta1.glb',
  'src/assets/shared/planta2.glb',
  'src/features/salao_jogos/assets/pet.glb',
  'src/features/salao_jogos/assets/porta.glb',
  'src/features/salao_jogos/assets/paisagem.jpg',
  'src/features/salao_jogos/assets/letreiro.jpg',
  'src/features/salao_jogos/assets/portraits/bill-gates.png',
  'src/features/salao_jogos/assets/portraits/stephen-hawking.png',
  'src/features/salao_jogos/assets/portraits/nikola-tesla.png',
  'src/features/salao_jogos/assets/portraits/elon-musk.png',
  'src/features/salao_jogos/assets/portraits/alan-turing.png',
  'src/features/salao_jogos/assets/portraits/professor-girafales.png',
  'src/features/learning/sala_de_aula_com_livro/img/book-mark-i.svg',
  'src/features/learning/sala_de_aula_com_livro/img/book-mark-ff.svg',
  'src/features/learning/Curso_Interativo/img/trilha-python.svg',
  'src/features/learning/Curso_Interativo/img/interpretador-python.svg',
  'src/features/learning/Curso_Interativo/img/ide-colab.svg',
  'src/features/learning/Curso_Interativo/img/ide-pycharm.svg',
  'src/features/learning/Curso_Interativo/img/ide-vscode.svg',
  'src/features/salao_jogos/jogos/img/I.png',
  'src/features/salao_jogos/jogos/img/logo_babylon.jpg',
  'src/features/salao_jogos/jogos/img/logo_css.jpg',
  'src/features/salao_jogos/jogos/img/logo_git.png',
  'src/features/salao_jogos/jogos/img/logo_html.png',
  'src/features/salao_jogos/jogos/img/logo_java.png',
  'src/features/salao_jogos/jogos/img/logo_js.png',
  'src/features/salao_jogos/jogos/img/logo_python.jpg',
  'src/features/salao_jogos/jogos/img/logo_unity.png',
  'src/features/salao_jogos/jogos/img/logo_unreal.png',
  'src/features/salao_jogos/jogos/img/logo_vscode.png',
];

function runtimeAssetsPlugin() {
  return {
    name: 'preserve-runtime-assets',
    apply: 'build',
    generateBundle() {
      for (const assetPath of runtimeAssets) {
        const sourcePath = resolve(projectRoot, assetPath);
        if (!existsSync(sourcePath)) {
          this.error(`Asset de runtime ausente: ${assetPath}`);
        }

        this.emitFile({
          type: 'asset',
          fileName: assetPath.split(sep).join('/'),
          source: readFileSync(sourcePath),
        });
      }
    },
  };
}

export default defineConfig({
  root: projectRoot,
  base: process.env.VITE_BASE_PATH || '/',
  publicDir: 'public',
  plugins: [runtimeAssetsPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rolldownOptions: {
      // Inclui páginas canônicas e aliases legados no artefato de produção.
      input: collectHtmlEntries(),
    },
  },
});
