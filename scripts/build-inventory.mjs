import { readdirSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Páginas canônicas e diretórios de compatibilidade com URLs já publicadas.
const pageDirectories = [
  'src/pages',
  'src/features',
  'Curso_Interativo',
  'Curso_Interativo_Web',
  'sala_de_aula_com_livro',
  'salao_jogos',
];
const ignoredDirectories = new Set([
  '__tests__', 'coverage', 'dist', 'e2e', 'node_modules', 'public', 'scripts', 'test', 'tests', 'tools',
]);

function collectHtmlFiles(directory) {
  const htmlFiles = [];

  for (const entry of readdirSync(resolve(projectRoot, directory), { withFileTypes: true })) {
    const entryPath = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('.') && !ignoredDirectories.has(entry.name)) {
        htmlFiles.push(...collectHtmlFiles(entryPath));
      }
    } else if (entry.isFile() && extname(entry.name).toLowerCase() === '.html') {
      htmlFiles.push(entryPath);
    }
  }

  return htmlFiles;
}

export function collectHtmlPages() {
  return ['index.html', ...pageDirectories.flatMap(collectHtmlFiles)].sort();
}

const ambientCgFolders = ['Concrete030', 'Ground037', 'Plaster001', 'Rock001', 'RoofingTiles009', 'Wood076'];

// Recursos carregados por caminho em HTML ou em runtime não são detectáveis pelo Vite.
export function collectRuntimeAssets() {
  const ambientCgRuntimeAssets = ambientCgFolders.flatMap((folder) => {
    const directory = `src/assets/site/ambientcg/${folder}`;
    return readdirSync(resolve(projectRoot, directory), { withFileTypes: true })
      .filter((entry) => entry.isFile() && extname(entry.name).toLowerCase() === '.jpg')
      .map((entry) => `${directory}/${entry.name}`);
  });

  return [
    'src/assets/site/iff-modern.svg',
    'src/assets/site/entrada-fachada.glb',
    'src/assets/site/library-bookshelves.glb',
    'src/assets/site/library-bookshelves-opposite.glb',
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
    'src/features/salao_jogos/assets/checkers-table-set.glb',
    'src/features/salao_jogos/assets/porta.glb',
    'src/features/salao_jogos/assets/letreiro.jpg',
    'src/features/salao_jogos/assets/portraits/bill-gates.png',
    'src/features/salao_jogos/assets/portraits/stephen-hawking.png',
    'src/features/salao_jogos/assets/portraits/nikola-tesla.png',
    'src/features/salao_jogos/assets/portraits/elon-musk.png',
    'src/features/salao_jogos/assets/portraits/alan-turing.png',
    'src/features/salao_jogos/assets/portraits/tony-stark.png',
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
}
