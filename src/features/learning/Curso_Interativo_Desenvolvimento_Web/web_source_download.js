const encoder = new TextEncoder();
const crcTable = new Uint32Array(256);

for (let value = 0; value < crcTable.length; value += 1) {
  let crc = value;
  for (let bit = 0; bit < 8; bit += 1) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  crcTable[value] = crc >>> 0;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function concatBytes(chunks) {
  const length = chunks.reduce((total, chunk) => total + chunk.length, 0);
  const result = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}

function writeHeader(view, offset, values) {
  values.forEach(([name, value, width]) => {
    if (width === 2) view.setUint16(offset, value, true);
    else view.setUint32(offset, value, true);
    offset += width;
  });
}

function safeArchivePath(path) {
  const normalized = String(path ?? '').replaceAll('\\', '/').replace(/^\/+/, '');
  if (!normalized || normalized.split('/').some((segment) => !segment || segment === '.' || segment === '..')) {
    throw new Error('O pacote contém um caminho de arquivo inválido.');
  }
  return normalized;
}

function makeZip(files) {
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;
  const dosDate = 0x21; // 1980-01-01, the earliest valid DOS ZIP date.

  for (const file of files) {
    const name = encoder.encode(safeArchivePath(file.path));
    const content = encoder.encode(String(file.content ?? ''));
    const checksum = crc32(content);
    const localHeader = new Uint8Array(30 + name.length);
    const localView = new DataView(localHeader.buffer);
    writeHeader(localView, 0, [
      ['signature', 0x04034b50, 4], ['version', 20, 2], ['flags', 0x0800, 2],
      ['method', 0, 2], ['time', 0, 2], ['date', dosDate, 2], ['crc', checksum, 4],
      ['compressedSize', content.length, 4], ['size', content.length, 4],
      ['nameLength', name.length, 2], ['extraLength', 0, 2],
    ]);
    localHeader.set(name, 30);
    localParts.push(localHeader, content);

    const centralHeader = new Uint8Array(46 + name.length);
    const centralView = new DataView(centralHeader.buffer);
    writeHeader(centralView, 0, [
      ['signature', 0x02014b50, 4], ['madeBy', 20, 2], ['version', 20, 2],
      ['flags', 0x0800, 2], ['method', 0, 2], ['time', 0, 2], ['date', dosDate, 2],
      ['crc', checksum, 4], ['compressedSize', content.length, 4], ['size', content.length, 4],
      ['nameLength', name.length, 2], ['extraLength', 0, 2], ['commentLength', 0, 2],
      ['disk', 0, 2], ['internalAttributes', 0, 2], ['externalAttributes', 0, 4],
      ['localOffset', localOffset, 4],
    ]);
    centralHeader.set(name, 46);
    centralParts.push(centralHeader);
    localOffset += localHeader.length + content.length;
  }

  const centralDirectory = concatBytes(centralParts);
  const end = new Uint8Array(22);
  writeHeader(new DataView(end.buffer), 0, [
    ['signature', 0x06054b50, 4], ['disk', 0, 2], ['centralDisk', 0, 2],
    ['diskEntries', files.length, 2], ['entries', files.length, 2],
    ['directorySize', centralDirectory.length, 4], ['directoryOffset', localOffset, 4], ['commentLength', 0, 2],
  ]);

  return concatBytes([...localParts, centralDirectory, end]);
}

function slug(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'aula';
}

function readmeFor(book, lesson, files) {
  const framework = book.id === 'react' || book.id === 'angular';
  const hasPackage = files.some((file) => file.path === 'package.json');
  const runSteps = hasPackage
    ? '1. Abra esta pasta no VS Code.\n2. Abra o terminal integrado e execute `npm install`.\n3. Inicie a aula com `npm run dev` (React) ou `npm start` (Angular).\n4. Abra no navegador o endereço informado pelo terminal.'
    : book.id === 'javascript'
      ? '1. Abra esta pasta no VS Code.\n2. Para arquivos de página, abra `index.html` no navegador.\n3. Para exemplos sem página, execute `node script.js` no terminal integrado, quando Node.js estiver instalado.'
      : '1. Abra esta pasta no VS Code.\n2. Abra `index.html` no navegador ou use a extensão Live Server.\n3. Edite os arquivos e recarregue a página para observar suas mudanças.';
  const fileList = files.map((file) => `- \`${file.path}\``).join('\n');
  return `# ${book.title} — ${lesson.title}\n\nProjeto de prática da aula ${lesson.title}.\n\n## Arquivos\n\n${fileList}\n\n## Como começar no VS Code\n\n${runSteps}\n\n${framework ? 'As dependências e versões desta aula estão descritas em `package.json`.\n' : ''}Os exemplos da aula foram organizados em arquivos para você editar, executar e comparar com os resultados apresentados no livro.\n`;
}

export function downloadLessonSource(book, lesson, lessonNumber) {
  const sourceFiles = Array.isArray(lesson.sourceFiles) ? lesson.sourceFiles : [];
  if (!sourceFiles.length) throw new Error('Os arquivos desta aula ainda não estão disponíveis.');

  const files = sourceFiles.map((file) => ({ path: safeArchivePath(file.path), content: String(file.content ?? '') }));
  if (!files.some((file) => file.path.toLowerCase() === 'leia-me.md' || file.path.toLowerCase() === 'readme.md')) {
    files.unshift({ path: 'LEIA-ME.md', content: readmeFor(book, lesson, files) });
  }

  const bytes = makeZip(files);
  const blobUrl = URL.createObjectURL(new Blob([bytes], { type: 'application/zip' }));
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = `${String(lessonNumber).padStart(2, '0')}-${slug(book.id)}-${slug(lesson.title)}.zip`;
  anchor.hidden = true;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  return files.length;
}
