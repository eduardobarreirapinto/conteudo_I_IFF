import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = resolve(projectRoot, 'dist');
const ignoredDirectories = new Set([
  '.git', '.agents', '.codex', 'coverage', 'dist', 'node_modules', 'public',
]);

function collectHtmlFiles(directory = projectRoot) {
  const htmlFiles = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        htmlFiles.push(...collectHtmlFiles(resolve(directory, entry.name)));
      }
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      htmlFiles.push(resolve(directory, entry.name));
    }
  }
  return htmlFiles;
}

assert.ok(existsSync(outputRoot), 'A pasta dist/ não foi gerada.');

const sourcePages = collectHtmlFiles();
const missingPages = sourcePages
  .map((source) => relative(projectRoot, source).split(sep).join('/'))
  .filter((path) => !existsSync(resolve(outputRoot, path)));
assert.deepEqual(missingPages, [], `Páginas ausentes em dist/: ${missingPages.join(', ')}`);

const requiredRuntimeAssets = [
  'src/assets/site/iff-modern.svg',
  'src/features/salao_jogos/assets/porta.glb',
  'src/features/salao_jogos/assets/pet.glb',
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
  'src/features/salao_jogos/jogos/img/I.png',
  'src/features/salao_jogos/jogos/img/logo_python.jpg',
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
];
const missingAssets = requiredRuntimeAssets.filter((path) => !existsSync(resolve(outputRoot, path)));
assert.deepEqual(missingAssets, [], `Recursos de runtime ausentes em dist/: ${missingAssets.join(', ')}`);

for (const path of [
  'index.html',
  'src/pages/index.html',
  'src/pages/salao_jogos.html',
  'src/pages/biblioteca.html',
  'salao_jogos/salao_jogos.html',
  'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_python.html',
  'sala_de_aula_com_livro/sala_de_aula_livro_python.html',
  'src/features/learning/Curso_Interativo/strings.html',
  'src/features/learning/Curso_Interativo/python_intermediario.html',
  'Curso_Interativo/strings.html',
]) {
  assert.ok(existsSync(resolve(outputRoot, path)), `Rota essencial ausente: ${path}`);
}

const routeSource = readFileSync(resolve(projectRoot, 'src/navigation/routes.js'), 'utf8');
assert.match(routeSource, /home:\s*'index\.html'/, 'A rota inicial deve apontar para o index.html da raiz.');
assert.match(routeSource, /salaoJogos:\s*'src\/pages\/salao_jogos\.html'/, 'A porta deve abrir a página canônica do salão de jogos.');
assert.match(routeSource, /library:\s*'src\/pages\/biblioteca\.html'/, 'A porta Biblioteca deve abrir a sala de programação.');

console.log(`Build de produção verificado: ${sourcePages.length} páginas e ${requiredRuntimeAssets.length} recursos de runtime.`);
