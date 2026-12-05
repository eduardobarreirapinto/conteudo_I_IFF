import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { collectHtmlPages, collectRuntimeAssets, projectRoot } from './build-inventory.mjs';

const outputRoot = resolve(projectRoot, 'dist');
assert.ok(existsSync(outputRoot), 'A pasta dist/ não foi gerada.');

const sourcePages = collectHtmlPages();
const missingPages = sourcePages.filter((path) => !existsSync(resolve(outputRoot, path)));
assert.deepEqual(missingPages, [], `Páginas ausentes em dist/: ${missingPages.join(', ')}`);

const requiredRuntimeAssets = collectRuntimeAssets();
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
