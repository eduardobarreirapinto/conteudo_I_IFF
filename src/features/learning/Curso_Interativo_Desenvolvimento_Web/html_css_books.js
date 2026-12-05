const makeExercises = (rows) => rows.map(([title, prompt, solution, output, commentary]) => ({
  title, prompt, solution, output, commentary
}));

const makeLesson = (id, title, section, explanation, examples, mission, rows, references = []) => ({
  id, title, section, explanation, examples, mission, exercises: makeExercises(rows), references,
});

const sourceFile = (path, content) => ({ path, content: `${content.trimEnd()}\n` });
const htmlPage = (title, body, head = '') => `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>${head ? `\n  ${head}` : ''}
</head>
<body>
${body}
</body>
</html>`;

const localImage = (path, drawing) => sourceFile(path, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 144" width="320" height="144">
${drawing}
</svg>`);
const waterImage = localImage('captacao-chuva.svg', `  <rect width="320" height="144" fill="#d8f0fa"/>
  <path d="M20 62 105 17l85 45Z" fill="#a44c36"/>
  <path d="M36 62h138v68H36z" fill="#f5dfb7"/>
  <path d="M154 65h53v34h28" fill="none" stroke="#415466" stroke-width="8"/>
  <rect x="230" y="84" width="65" height="48" rx="10" fill="#2475a4"/>`);
const plantImage = localImage('muda.svg', `  <rect width="320" height="144" fill="#e5f3e8"/>
  <path d="M158 84V30m0 29c-17 1-28-10-28-23 16 0 28 8 28 23zm0-8c1-16 13-26 30-26-2 15-14 26-30 26z" fill="#297954" stroke="#297954" stroke-width="4"/>
  <path d="M125 81h69l-12 47h-45Z" fill="#286aa1"/>`);
const decorativeImage = localImage('linha-decorativa.svg', '  <path d="M24 72h272" stroke="#97b7ab" stroke-width="6" stroke-linecap="round"/>');
const localFormScript = sourceFile('formulario.js', `// O navegador valida os campos antes de emitir o evento submit.
const formulario = document.querySelector('form');
const mensagem = document.querySelector('#resultado');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  mensagem.textContent = 'Preenchimento válido nesta demonstração.';
});

formulario.addEventListener('input', () => {
  mensagem.textContent = '';
});`);
const formHead = '<script src="formulario.js" defer></script>';
const formStatus = '<p id="resultado" role="status"></p>';

const webReadme = (title, practice) => sourceFile('README.md',
  `# ${title}\n\nAbra esta pasta no VS Code. Abra \`index.html\` no navegador. Salve as mudanças e recarregue para comparar os resultados.\n\n${practice}`);

const makeHtmlSources = {
  documento: ({ examples }) => [
    sourceFile('index.html', examples[0].code.replace('    <title>', '    <meta name="description" content="Anotações de estudo.">\n    <title>')),
  ],
  'elementos-aninhamento': ({ examples }) => [
    sourceFile('index.html', htmlPage('Aviso da feira', `<main>
  <h1>Aviso da feira</h1>
  ${examples[0].code}
  ${examples[1].code}
  <p class="aviso">Inscreva-se até <strong>sexta-feira</strong>.</p>
</main>`)),
  ],
  'conteudo-semantico': () => [
    sourceFile('index.html', htmlPage('Jardim da escola', `<main>
  <h1>Jardim da escola</h1>
  <section>
    <h2>O que plantamos</h2>
    <p>Temperos e flores ocupam os canteiros.</p>
    <h3>Manjericão</h3>
    <p>Regue <em>pela manhã</em> e <strong>evite encharcar a terra</strong>.</p>
    <img src="muda.svg" width="320" height="144" alt="Muda de manjericão em um vaso azul">
  </section>
  <img src="linha-decorativa.svg" width="160" height="72" alt="">
  <section>
    <h2>Encontros da turma</h2>
    <p>O clube se reúne às quartas-feiras.</p>
    <p><a href="https://www.gov.br/">Acesse o portal do governo</a></p>
  </section>
</main>`)),
    plantImage,
    decorativeImage,
  ],
  'caminhos-navegacao': () => [
    sourceFile('index.html', htmlPage('Mostra de Ideias | Início', `<nav aria-label="Mostra de Ideias">
  <a href="index.html" aria-current="page">Início</a>
  <a href="agenda.html">Agenda</a>
  <a href="projetos/destaques.html">Projetos em destaque</a>
</nav>
<main>
  <h1>Mostra de Ideias</h1>
  <p><a href="agenda.html#oficinas">Veja as oficinas na agenda</a></p>
</main>`)),
    sourceFile('agenda.html', htmlPage('Mostra de Ideias | Agenda', `<nav aria-label="Mostra de Ideias">
  <a href="index.html">Início</a>
  <a href="agenda.html" aria-current="page">Agenda</a>
  <a href="projetos/destaques.html">Projetos em destaque</a>
</nav>
<main>
  <h1>Agenda</h1>
  <a href="#oficinas">Ir a oficinas</a>
  <section id="oficinas">
    <h2>Oficinas</h2>
    <p>Robótica, horta e astronomia.</p>
  </section>
</main>`)),
    sourceFile('projetos/destaques.html', htmlPage('Mostra de Ideias | Projetos em destaque', `<nav aria-label="Mostra de Ideias">
  <a href="../index.html">Início</a>
  <a href="../agenda.html">Agenda</a>
  <a href="destaques.html" aria-current="page">Projetos em destaque</a>
</nav>
<main>
  <h1>Projetos em destaque</h1>
  <p>Conheça a maquete de captação de chuva.</p>
</main>`)),
  ],
  'imagens-legendas': ({ examples }) => [
    sourceFile('index.html', htmlPage('Imagens dos projetos', `<main>
  <h1>Imagens dos projetos</h1>
  ${examples[0].code.replaceAll('\n', '\n  ')}
  <figure>
    <img src="captacao-chuva.svg" width="320" height="144" alt="Calha ligada ao reservatório de água">
    <figcaption>Maquete construída no laboratório de ciências.</figcaption>
  </figure>
  <img src="linha-decorativa.svg" width="160" height="72" alt="">
</main>`)),
    waterImage,
    decorativeImage,
  ],
  'regioes-semanticas': ({ examples }) => [
    sourceFile('index.html', htmlPage('Regiões da Mostra de Ideias', examples[0].code.replace('</main>', `  ${examples[1].code.replaceAll('\n', '\n  ')}\n</main>`))),
  ],
  'listas-tabelas': ({ examples }) => [
    sourceFile('index.html', htmlPage('Caderno do laboratório', `<main>
  <h1>Caderno do laboratório</h1>
  ${examples[0].code.replaceAll('\n', '\n  ')}
  <h2>Etapas de medição</h2>
  <ol>
    <li>Coloque o termômetro na bancada.</li>
    <li>Registre a temperatura.</li>
  </ol>
  ${examples[1].code.replaceAll('\n', '\n  ')}
</main>`)),
  ],
  formularios: ({ examples }) => [
    sourceFile('index.html', htmlPage('Formulário de visita', `<main>
  <h1>Formulário de visita</h1>
  <p>Preencha com dados fictícios para conferir a validação.</p>
  <form>
    ${examples[0].code.replaceAll('\n', '\n    ')}
    ${examples[1].code.replaceAll('\n', '\n    ')}
    <label for="mensagem">Pergunta para a equipe (opcional)</label>
    <textarea id="mensagem" name="mensagem"></textarea>
    <button type="submit">Conferir preenchimento</button>
  </form>
  ${formStatus}
</main>`, formHead)),
    localFormScript,
  ],
  'validacao-formularios': () => [
    sourceFile('index.html', htmlPage('Validação da reserva', `<main>
  <h1>Validação da reserva</h1>
  <p>Use dados fictícios, como Lia e lia@example.com.</p>
  <form>
    <p><label for="nome">Nome (2 a 50 caracteres)</label>
      <input id="nome" name="nome" required minlength="2" maxlength="50"></p>
    <p><label for="email">E-mail</label>
      <input id="email" name="email" type="email" required></p>
    <p id="dica">Informe um número inteiro de 1 a 4.</p>
    <p><label for="lugares">Quantidade de lugares</label>
      <input id="lugares" name="lugares" type="number" min="1" max="4" step="1" required aria-describedby="dica"></p>
    <fieldset>
      <legend>Turno</legend>
      <label><input type="radio" name="turno" value="manha" required> Manhã</label>
      <label><input type="radio" name="turno" value="tarde"> Tarde</label>
    </fieldset>
    <button type="submit">Conferir reserva</button>
  </form>
  ${formStatus}
</main>`, formHead)),
    localFormScript,
  ],
  acessibilidade: () => [
    sourceFile('index.html', htmlPage('Feira de Ciências acessível', `<a class="pular-conteudo" href="#principal">Pular para o conteúdo</a>
<header><a href="index.html">Clube de Ciências</a></header>
<nav aria-label="Principal"><a href="#agenda">Agenda da feira</a></nav>
<main id="principal" tabindex="-1">
  <h1>Feira de Ciências</h1>
  <section id="agenda">
    <h2>Agenda</h2>
    <p>Venha conhecer os projetos às 9 h.</p>
  </section>
  <section>
    <h2>Projeto em destaque</h2>
    <img src="captacao-chuva.svg" width="320" height="144" alt="Calha ligada ao reservatório de uma maquete escolar">
    <p>Confira como o projeto coleta água da chuva.</p>
  </section>
  <section>
    <h2>Planeje sua visita</h2>
    <form>
      <label for="turno">Turno</label>
      <select id="turno" name="turno"><option>Manhã</option><option>Tarde</option></select>
      <button type="submit">Conferir turno</button>
    </form>
    ${formStatus}
  </section>
</main>
<footer>Escola Horizonte</footer>`, `<link rel="stylesheet" href="styles.css">\n  ${formHead}`)),
    waterImage,
    localFormScript,
    sourceFile('styles.css', `.pular-conteudo {
  position: absolute;
  top: .5rem;
  left: .5rem;
  transform: translateY(calc(-100% - 1rem));
  color: #fff;
  background: #153e50;
  padding: .5rem;
}

.pular-conteudo:focus { transform: none; }
img { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid #985100; outline-offset: 3px; }`),
  ],
  projeto: ({ exercises }) => makeEventSources(exercises.at(-1).solution),
};

function makeEventSources(homePage, css) {
  const stylesheet = css ? '<link rel="stylesheet" href="styles.css">' : '';
  const home = homePage
    .replace('</head>', `  ${formHead}${stylesheet ? `\n  ${stylesheet}` : ''}\n</head>`)
    .replace('          <p>Uma maquete de reaproveitamento', '          <img src="captacao-chuva.svg" width="320" height="144" alt="Calha ligada ao reservatório de uma maquete escolar">\n          <p>Uma maquete de reaproveitamento')
    .replace('      </form>', `      </form>\n      ${formStatus}`);
  const projects = htmlPage('Mostra de Ideias | Projetos', `<header class="site-header">
  <nav class="site-nav container" aria-label="Mostra de Ideias">
    <a href="index.html">Início</a>
    <a href="projetos.html" aria-current="page">Projetos</a>
    <a href="index.html#programacao">Programação</a>
    <a href="index.html#inscricao">Visita</a>
  </nav>
</header>
<main class="container">
  <h1>Projetos da Mostra de Ideias</h1>
  <div class="projetos">
    <article class="projeto">
      <h2>Água que cuidamos</h2>
      <img src="captacao-chuva.svg" width="320" height="144" alt="Calha ligada ao reservatório de uma maquete escolar">
      <p>O reservatório recebe a água coletada pela calha.</p>
    </article>
    <article class="projeto">
      <h2>Rastros do céu</h2>
      <p>O modelo de papel explica as fases da Lua.</p>
    </article>
  </div>
</main>
<footer class="container"><p>Organização · Escola Horizonte</p></footer>`, stylesheet);
  return [
    sourceFile('index.html', home),
    sourceFile('projetos.html', projects),
    waterImage,
    localFormScript,
    ...(css ? [sourceFile('styles.css', css)] : []),
  ];
}

export const htmlBook = {
  id: 'html',
  title: 'HTML: estrutura e significado',
  subtitle: 'Crie páginas organizadas, acessíveis e fáceis de entender.',
  lessons: [
    makeLesson('documento', 'O esqueleto de uma página', 'Fundamentos', [
      'HTML descreve a estrutura e o significado do conteúdo. O navegador interpreta elementos e os apresenta na página.',
      'Um documento começa com <!doctype html>. O elemento html envolve a página; head guarda informações sobre ela; body reúne o conteúdo visível.',
      'Use lang="pt-BR" para informar o idioma principal. O título dentro de title aparece na aba do navegador. Cada página deve ter um título claro.',
      'Crie uma pasta para a Mostra de Ideias. No VS Code, abra a pasta e salve o primeiro arquivo com o nome index.html. Abra esse mesmo arquivo no navegador.',
      'Escreva UTF-8 em meta charset para que o navegador saiba como ler os caracteres, inclusive acentos. A meta viewport orienta o navegador móvel a usar a largura da tela.',
      'Experimente dar textos diferentes a title e h1. Mude o h1, salve e recarregue a página. A aba preserva o texto definido em title.',
      'Se o código aparecer como texto ao abrir, confira se o nome termina em .html. Se a alteração não aparecer, confirme se abriu o arquivo certo e salvou antes de recarregar.'
    ], [
      { title: 'Documento mínimo', code: '<!doctype html>\n<html lang="pt-BR">\n  <head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Meu caderno</title>\n  </head>\n  <body>\n    <h1>Meu caderno de estudos</h1>\n    <p>Uma página feita com HTML.</p>\n  </body>\n</html>', output: 'O navegador mostra um título e um parágrafo. “Meu caderno” identifica a aba.', comment: 'No VS Code, salve o exemplo como index.html e abra-o no navegador; use um servidor local quando o projeto precisar carregar módulos ou arquivos.' },
      { title: 'Metadados não são conteúdo visível', code: '<head>\n  <meta charset="UTF-8">\n  <meta name="description" content="Anotações de estudo.">\n  <title>Anotações</title>\n</head>', output: 'A aba exibe “Anotações”. A descrição é informação do documento, não um parágrafo na página.', comment: 'Metadados ajudam ferramentas a interpretar o documento; não garantem posição ou destaque em buscadores.' }
    ], 'Crie um documento com idioma português, título “Meu primeiro site” e um h1 com seu nome.', [
      ['01 · Reconheça a declaração', 'Qual linha informa que o arquivo usa HTML moderno?', '<!doctype html>', 'O navegador recebe a declaração do tipo de documento.', 'Ela deve aparecer no início do arquivo e não é um elemento dentro do body.'],
      ['02 · Informe o idioma', 'Marque o idioma principal como português do Brasil.', '<html lang="pt-BR">\n</html>', 'A raiz do documento declara pt-BR.', 'Leitores de tela podem usar essa informação para escolher a pronúncia.'],
      ['03 · Defina a codificação', 'Inclua a codificação UTF-8 na área de metadados.', '<head>\n  <meta charset="UTF-8">\n</head>', 'A página passa a declarar a codificação usada para seus caracteres.', 'Isso ajuda a exibir acentos corretamente.'],
      ['04 · Dê nome à aba', 'Escreva “Receitas da Ana” como título do documento.', '<head>\n  <title>Receitas da Ana</title>\n</head>', 'A aba do navegador recebe o nome “Receitas da Ana”.', 'title fica no head; não substitui o título visível da página.'],
      ['05 · Prepare telas estreitas', 'Adicione a configuração de viewport para dispositivos móveis.', '<meta name="viewport" content="width=device-width, initial-scale=1">', 'A largura da página passa a acompanhar a largura do dispositivo.', 'Essa configuração permite que o layout responsivo use a viewport real.'],
      ['06 · Crie a área visível', 'Onde deve ficar o conteúdo que o visitante lê?', '<body>\n  <h1>Minha página</h1>\n</body>', 'O conteúdo do body aparece na página.', 'O head contém metadados; o body contém o conteúdo apresentado.'],
      ['07 · Separe título e parágrafo', 'Adicione “Olá!” como título principal e “Estou aprendendo.” como parágrafo.', '<body>\n  <h1>Olá!</h1>\n  <p>Estou aprendendo.</p>\n</body>', 'O navegador apresenta um título seguido de um parágrafo.', 'h1 marca o assunto principal; p representa um parágrafo.'],
      ['08 · Complete o documento', 'Escreva a ordem mínima correta para uma página com título e conteúdo.', '<!doctype html>\n<html lang="pt-BR">\n<head><meta charset="UTF-8"><title>Projeto</title></head>\n<body><h1>Projeto</h1></body>\n</html>', 'Há uma declaração, raiz, área de metadados e conteúdo.', 'Cada parte tem uma função; mantenha os elementos encaixados na ordem.'],
      ['09 · Corrija a posição do título', 'O elemento title foi colocado dentro do body. Mova-o para o local correto.', '<head>\n  <title>Agenda escolar</title>\n</head>\n<body>\n  <h1>Agenda escolar</h1>\n</body>', 'A aba e a página têm títulos adequados em seus respectivos lugares.', 'O title do documento e o h1 visível podem compartilhar palavras, mas são elementos diferentes.'],
      ['10 · Monte a página', 'Monte uma página completa chamada “Portfólio de Lia”, com idioma pt-BR, h1 “Lia Santos” e um parágrafo de apresentação.', '<!doctype html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Portfólio de Lia</title>\n</head>\n<body>\n  <h1>Lia Santos</h1>\n  <p>Estudante curiosa e criadora de projetos.</p>\n</body>\n</html>', 'A página mostra o nome e a apresentação; a aba mostra “Portfólio de Lia”.', 'Esta estrutura é um ponto de partida. Nos próximos tópicos, o conteúdo ganha significado e navegação.']
    ]),
    makeLesson("elementos-aninhamento", "Elementos, atributos e encaixe", "Fundamentos", [
      "Um elemento marca uma parte do conteúdo. Em <p>Olá</p>, <p> abre o parágrafo, Olá é o conteúdo e </p> encerra o parágrafo.",
      "O navegador usa o encaixe para organizar uma árvore. Em <p>Leia <strong>hoje</strong>.</p>, strong fica dentro de p. Feche primeiro o elemento que abriu por último.",
      "Um atributo informa algo sobre o elemento. Em class=\"aviso\", class é o nome e aviso é o valor entre aspas. Uma classe pode identificar vários itens que vão compartilhar um estilo.",
      "Elementos como br e img não têm conteúdo interno nem tag de fechamento. Use br para uma quebra que faz parte do conteúdo, como as linhas de um poema.",
      "Recuar uma linha com espaços ajuda a ler o código. O navegador decide a estrutura pelas tags. Abra o painel Elementos do navegador e compare a árvore com o que você escreveu.",
      "Em alguns erros de encaixe o navegador reorganiza os elementos sozinho. Quando a aparência parece correta, ainda vale corrigir a marcação pelo código e conferir a árvore."
    ], [
      {"title":"A palavra dentro do parágrafo","code":"<p>A feira acontece <strong>amanhã</strong>.</p>","output":"Um parágrafo com a palavra amanhã em destaque.","comment":"Localize as duas aberturas. Feche strong antes de completar a frase e fechar p."},
      {"title":"Um atributo e uma quebra","code":"<p class=\"endereco\">Escola Horizonte<br>Rua da Feira, 20</p>","output":"Dois trechos em linhas separadas, dentro de um único parágrafo.","comment":"class identifica o parágrafo para estilos futuros. br introduz a quebra dentro dele."}
    ], "Crie um aviso da Mostra de Ideias com um título, um parágrafo e um prazo em destaque. Inspecione a árvore para localizar onde o prazo ficou.", [
      ["Abra e feche","Marque Bem-vindos como parágrafo.","<p>Bem-vindos</p>","Bem-vindos aparece em um parágrafo.","A barra da tag final sinaliza onde o elemento termina."],
      ["Aponte o conteúdo","Copie só o conteúdo de <p>Inscrições abertas</p>.","Inscrições abertas","Inscrições abertas","O texto fica entre as marcas que definem sua função."],
      ["Identifique um atributo","Em <p class=\"aviso\">Sala 2</p>, identifique nome e valor do atributo.","Nome: class. Valor: aviso.","A classe do parágrafo é aviso.","O atributo aparece na abertura."],
      ["Feche na ordem certa","Corrija <p><strong>Hoje</p></strong>.","<p><strong>Hoje</strong></p>","O trecho inteiro Hoje fica em destaque.","O elemento mais interno fecha primeiro."],
      ["Destaque uma data","Em um parágrafo, deixe apenas 12 de maio em destaque.","<p>A mostra será em <strong>12 de maio</strong>.</p>","A data ganha destaque dentro da frase.","O espaço antes de strong mantém as palavras separadas."],
      ["Quebre uma linha","Escreva dois versos curtos em um parágrafo, um em cada linha.","<p>O céu clareou<br>A feira acordou</p>","O segundo verso aparece em uma nova linha.","Cada verso precisa de posição própria na leitura."],
      ["Prefira dois parágrafos","Separe a abertura às 9 h e o encerramento às 12 h em dois parágrafos.","<p>Abertura às 9 h.</p>\n<p>Encerramento às 12 h.</p>","As duas informações aparecem em blocos distintos.","Cada frase pode ser lida e estilizada separadamente."],
      ["Reaproveite a classe","Dê a dois parágrafos a classe horario.","<p class=\"horario\">9 h</p>\n<p class=\"horario\">12 h</p>","Dois parágrafos dividem a mesma classe.","Um seletor futuro poderá encontrar ambos."],
      ["Leia a árvore","Abra no inspetor <p>Entrada <strong>gratuita</strong>.</p>. Em qual elemento está strong?","Dentro de p, junto aos trechos de texto da frase.","O inspetor apresenta strong como filho de p.","A indentação do inspetor revela o parentesco."],
      ["Monte o aviso","Crie um título secundário, um aviso com classe aviso e a expressão última vaga em destaque.","<h2>Robótica</h2>\n<p class=\"aviso\">Resta a <strong>última vaga</strong>.</p>","Um título e um aviso identificam a oficina e a disponibilidade.","Use o inspetor para confirmar o encaixe de strong."]
    ], [{"label":"WHATWG · Sintaxe HTML","url":"https://html.spec.whatwg.org/multipage/syntax.html"}]),
    makeLesson('conteudo-semantico', 'Textos, links e imagens', 'Conteúdo com significado', [
      'Use títulos para organizar assuntos, não apenas para aumentar o tamanho da letra. h1 apresenta o assunto principal; h2 e h3 criam níveis dentro dele.',
      'Use p para parágrafos, strong para importância e em para ênfase. O navegador e tecnologias assistivas conseguem interpretar esses elementos.',
      'Um link deve explicar seu destino. Imagens informativas precisam de texto alternativo conciso; imagens decorativas podem usar alt vazio.',
      'Imagine uma página lida só pelos títulos. Mostra de Ideias apresenta o assunto. Programação e Projetos se tornam subtítulos de mesmo nível. Oficinas de ciência pode ficar abaixo de Programação.',
      'Escolha elementos pelo papel do conteúdo. Use strong em uma instrução indispensável e em quando a ênfase muda a leitura da frase.',
      'Para corrigir um título marcado com p só porque parecia grande, troque pelo nível de título adequado. A aparência poderá ser ajustada depois no CSS.'
    ], [
      { title: 'Títulos em níveis', code: '<main>\n  <h1>Jardim da escola</h1>\n  <section>\n    <h2>O que plantamos</h2>\n    <p>Temperos e flores ocupam os canteiros.</p>\n  </section>\n</main>', output: 'A página mostra um título principal, um subtítulo e um parágrafo.', comment: 'A ordem descreve a hierarquia do conteúdo; não escolha níveis apenas pela aparência.' },
      { title: 'Link e texto alternativo', code: '<a href="https://www.gov.br/">Acesse o portal do governo</a>\n<img src="muda.jpg" alt="Muda de manjericão em um vaso azul">\n<img src="linha-decorativa.svg" alt="">', output: 'O primeiro link informa o destino. A muda tem descrição; o detalhe decorativo é ignorado por leitor de tela.', comment: 'O texto alternativo depende do papel da imagem no contexto.' }
    ], 'Escreva uma página sobre um hobby: use h1, dois h2, parágrafos e um link cujo texto informe o destino.', [
      ['01 · Um assunto principal', 'Crie o título principal “Clube de Ciências”.', '<h1>Clube de Ciências</h1>', 'A página recebe um título principal.', 'Use um h1 que identifique o assunto central.'],
      ['02 · Um subtítulo', 'Inclua “Experimentos” como seção subordinada.', '<h2>Experimentos</h2>', 'O tema passa a aparecer como um subtítulo.', 'h2 indica uma seção dentro do assunto principal.'],
      ['03 · Um parágrafo', 'Escreva que o clube se reúne às quartas-feiras.', '<p>O clube se reúne às quartas-feiras.</p>', 'A frase aparece como um parágrafo.', 'Parágrafos agrupam ideias completas.'],
      ['04 · Mostre importância', 'Destaque semanticamente a palavra “segurança”.', '<p>A <strong>segurança</strong> vem primeiro.</p>', '“Segurança” recebe destaque visual e semântico.', 'strong expressa importância, não apenas negrito decorativo.'],
      ['05 · Dê ênfase', 'Marque “com cuidado” como uma ênfase na frase.', '<p>Misture os materiais <em>com cuidado</em>.</p>', 'A frase preserva a ênfase em “com cuidado”.', 'em marca ênfase que pode alterar o sentido da frase.'],
      ['06 · Descreva o destino', 'Crie um link para https://www.gov.br/ com texto claro.', '<a href="https://www.gov.br/">Acesse o portal do governo</a>', 'O link informa para onde levará.', 'Evite “clique aqui” sem contexto; o texto do link deve fazer sentido ao ser lido sozinho.'],
      ['07 · Imagem informativa', 'Inclua uma imagem chamada experimento.jpg que mostra um vulcão de bicarbonato.', '<img src="experimento.jpg" alt="Vulcão de bicarbonato liberando espuma sobre uma bandeja">', 'A imagem pode ser apresentada e sua descrição informa o conteúdo.', 'Descreva o que é relevante na imagem, sem começar com “imagem de”.'],
      ['08 · Imagem decorativa', 'Adicione uma estrela que só enfeita a página.', '<img src="estrela.svg" alt="">', 'A estrela decorativa não acrescenta uma descrição repetitiva.', 'alt vazio informa que a imagem não acrescenta conteúdo.'],
      ['09 · Organize duas seções', 'Crie h1, duas seções com h2 e parágrafo em cada uma.', '<main>\n<h1>Clube de Ciências</h1>\n<section><h2>Encontros</h2><p>Quarta-feira, às 15 h.</p></section>\n<section><h2>Projetos</h2><p>Investigamos perguntas do cotidiano.</p></section>\n</main>', 'O assunto fica dividido em duas seções com títulos claros.', 'Use section quando o grupo de conteúdo tem um tema identificável.'],
      ['10 · Revise o contexto', 'Uma foto mostra a equipe vencedora de uma feira. Escreva um alt que comunique a informação útil.', '<img src="equipe.jpg" alt="Equipe da escola segurando o troféu da feira de ciências">', 'A descrição conta o que a foto acrescenta à matéria.', 'O melhor alt depende da finalidade: num artigo sobre pessoas, nomes podem ser importantes; numa galeria decorativa, talvez não.']
    ]),
    makeLesson("caminhos-navegacao", "Crie caminhos entre páginas", "Conteúdo com significado", [
      "Um site pode ter vários arquivos HTML. Crie uma pasta mostra com index.html e agenda.html para experimentar os caminhos.",
      "O atributo href informa o destino de um link. Para abrir um arquivo vizinho, escreva o nome dele. Se a página estiver em outra pasta, inclua a pasta no caminho.",
      "Quando a pasta de destino está um nível acima da página atual, use ../. O navegador calcula o caminho a partir do endereço da página que contém o link.",
      "Um endereço completo começa pelo protocolo e pelo domínio, como https://www.gov.br/. Um fragmento como #oficinas aponta para um id na própria página.",
      "Escolha texto que anuncie o destino. Marque a página atual no menu com aria-current=\"page\" quando o menu também contém links para outras páginas.",
      "Quando um link falhar, confira o nome completo, o uso de maiúsculas e a pasta. O navegador mostra no endereço para onde tentou navegar."
    ], [
      {"title":"Salte para a seção de oficinas","code":"<nav aria-label=\"Nesta página\">\n  <a href=\"#oficinas\">Ir a oficinas</a>\n</nav>\n<section id=\"oficinas\">\n  <h2>Oficinas</h2>\n  <p>Robótica, horta e astronomia.</p>\n</section>","output":"O link aponta para o início da seção Oficinas.","comment":"A parte após # em href corresponde ao id, que deve ser único na página."},
      {"title":"Abra uma página vizinha","code":"<nav aria-label=\"Mostra de Ideias\">\n  <a href=\"index.html\" aria-current=\"page\">Início</a>\n  <a href=\"agenda.html\">Agenda</a>\n</nav>","output":"O menu tem dois destinos relativos e identifica Início como a página atual.","comment":"Crie os dois arquivos na mesma pasta para navegar no navegador. Use o destaque de página atual correspondente em cada arquivo."}
    ], "Crie também projetos/destaques.html. Ligue as três páginas e descubra qual caminho faz a página da subpasta voltar ao início.", [
      ["Identifique o destino","Onde href=\"agenda.html\" procura o arquivo quando o link está em index.html?","Na mesma pasta do index.html.","O navegador resolve agenda.html a partir da pasta do documento.","O nome sozinho indica um arquivo vizinho."],
      ["Escreva o link da agenda","Aponte para agenda.html com um texto descritivo.","<a href=\"agenda.html\">Confira a agenda da mostra</a>","O texto identifica a agenda.","O texto do link continua claro quando lido fora da frase."],
      ["Entre em uma pasta","Aponte de index.html para projetos/destaques.html.","<a href=\"projetos/destaques.html\">Projetos em destaque</a>","O destino fica na pasta projetos.","Separe os níveis com barra normal."],
      ["Suba uma pasta","Faça projetos/destaques.html voltar para index.html na pasta acima.","<a href=\"../index.html\">Voltar ao início</a>","O caminho sobe um nível e abre index.html.","Use ../ antes do arquivo de destino."],
      ["Aponte para fora","Use o endereço completo do portal do governo.","<a href=\"https://www.gov.br/\">Portal do governo federal</a>","O link identifica um destino fora do site da mostra.","O protocolo e o domínio tornam o endereço completo."],
      ["Relacione fragmento e destino","Ligue um atalho a uma seção com id programacao.","<a href=\"#programacao\">Ver programação</a>\n<section id=\"programacao\"><h2>Programação</h2></section>","O atalho chega à seção Programação.","As duas ocorrências da palavra devem coincidir."],
      ["Atravesse páginas","Aponte para a seção oficinas que fica em agenda.html.","<a href=\"agenda.html#oficinas\">Oficinas na agenda</a>","O endereço reúne arquivo e fragmento.","Crie um id oficinas na página de destino."],
      ["Mostre onde o visitante está","No menu de agenda.html, identifique Agenda como a página atual.","<a href=\"agenda.html\" aria-current=\"page\">Agenda</a>","O link passa a identificar a página atual em tecnologias assistivas.","Repita o menu em outras páginas ajustando qual link representa a atual."],
      ["Conserte um caminho","O link está em projetos/destaques.html e aponta para agenda.html na pasta acima. Corrija.","<a href=\"../agenda.html\">Veja a agenda</a>","Agenda abre a partir da pasta acima.","Sem ../, o navegador procuraria em projetos/."],
      ["Monte o menu de projetos","Na página projetos/destaques.html, crie menu para início, agenda e projetos. Marque o destino atual.","<nav aria-label=\"Mostra de Ideias\">\n<a href=\"../index.html\">Início</a>\n<a href=\"../agenda.html\">Agenda</a>\n<a href=\"destaques.html\" aria-current=\"page\">Projetos</a>\n</nav>","Há dois destinos na pasta acima e um destino na pasta atual.","Abra cada endereço em seu projeto e confira o rótulo da página atual."]
    ], [{"label":"WHATWG · Links e destinos","url":"https://html.spec.whatwg.org/multipage/links.html"}]),
    makeLesson("imagens-legendas", "Imagens que informam", "Conteúdo com significado", [
      "Uma imagem pode explicar um projeto, ilustrar uma ideia ou servir de enfeite. A pessoa que não vê a imagem precisa receber a informação relevante por outro meio.",
      "src aponta para a imagem e alt fornece a alternativa em texto. Escreva a descrição pensando no que a imagem acrescenta à página, como uma etapa de uma montagem.",
      "Quando a imagem só decora um conteúdo já explicado, use alt=\"\". Assim ela pode ser ignorada por tecnologias assistivas.",
      "Use figure para reunir uma imagem e sua legenda visível, que fica em figcaption. A legenda pode apresentar o contexto, a autoria ou a origem.",
      "Declare width e height proporcionais à imagem quando souber suas medidas. O navegador pode reservar espaço antes de ela carregar. No próximo livro você ajustará essa largura com CSS.",
      "O navegador consegue desenhar SVG diretamente no HTML. Neste exemplo, title dá nome ao desenho e aria-labelledby aponta para o id daquele título.",
      "Vídeo e áudio exigem alternativas apropriadas. Em um vídeo falado, ofereça legendas sincronizadas e informe numa transcrição as falas e sons importantes."
    ], [
      {"title":"Figura com legenda","code":"<figure>\n  <svg viewBox=\"0 0 160 90\" width=\"160\" height=\"90\" role=\"img\" aria-labelledby=\"croqui\">\n    <title id=\"croqui\">Canteiro com duas fileiras de mudas</title>\n    <rect x=\"4\" y=\"4\" width=\"152\" height=\"82\" rx=\"8\" fill=\"#dbc7a4\" />\n    <path d=\"M25 28h110 M25 62h110\" stroke=\"#287459\" stroke-width=\"8\" stroke-linecap=\"round\" />\n  </svg>\n  <figcaption>Croqui para o estande de cultivo.</figcaption>\n</figure>","output":"Um croqui com duas fileiras em um canteiro e uma legenda abaixo.","comment":"viewBox estabelece as coordenadas do desenho. O texto alternativo do SVG comunica as duas fileiras. A legenda explica o contexto."},
      {"title":"Imagem ilustrada do projeto","code":"<img src=\"captacao-chuva.jpg\" alt=\"Calha ligada ao reservatório de água\" width=\"320\" height=\"144\">","output":"A prévia mostra uma ilustração de apoio. No projeto local, o navegador usa captacao-chuva.jpg quando o arquivo existe.","comment":"Salve uma foto sua com esse nome na mesma pasta, ou veja a prévia. Sem arquivo, confira o texto alternativo."}
    ], "Inclua uma figure na página de projetos da Mostra de Ideias. Faça a legenda oferecer contexto e confira se a alternativa descreve o que a pessoa precisa saber.", [
      ["Encontre a origem","Qual atributo aponta para o arquivo de imagem?","src","O valor de src identifica a origem do arquivo.","O caminho funciona como em um link relativo."],
      ["Descreva o relevante","Dê alt à foto da água escorrendo para o reservatório.","<img src=\"captacao-chuva.jpg\" alt=\"Água da calha escorre para o reservatório\">","A alternativa comunica a ação principal.","Use o arquivo da aula ou a ilustração da prévia."],
      ["Marque um enfeite","Adicione uma estrela sem informação própria.","<img src=\"estrela.svg\" alt=\"\">","A estrela fica sem descrição falada.","O atributo vazio comunica o caráter decorativo."],
      ["Reserve espaço","Declare as medidas 320 por 144 na imagem do projeto.","<img src=\"captacao-chuva.jpg\" alt=\"Maquete de captação de água\" width=\"320\" height=\"144\">","A marcação informa a proporção esperada de 320 por 144.","Mantenha a proporção da imagem original."],
      ["Crie uma legenda","Mostre a imagem de captação e explique onde ela foi feita.","<figure><img src=\"captacao-chuva.jpg\" alt=\"Calha ligada ao reservatório\"><figcaption>Maquete construída no laboratório de ciências.</figcaption></figure>","A legenda aparece abaixo da imagem.","A alternativa descreve a cena. A legenda situa o projeto."],
      ["Evite descrição repetida","A legenda já diz Oficina de jardinagem, abril. Como descrever uma foto que mostra mudas crescendo em garrafas?","alt=\"Mudas crescem dentro de garrafas reaproveitadas\"","A descrição acrescenta o que a legenda não informa.","Relacione o texto à função da foto naquele lugar."],
      ["Dê nome ao desenho","Inclua title e relacione-o ao aria-labelledby de um SVG.","<svg width=\"100\" height=\"40\" role=\"img\" aria-labelledby=\"linha-verde\"><title id=\"linha-verde\">Linha verde do mapa</title><rect width=\"100\" height=\"40\" fill=\"seagreen\" /></svg>","O retângulo recebe o nome Linha verde do mapa.","Cada id precisa ser único na página."],
      ["Planeje a alternativa ao vídeo","Liste dois recursos para uma entrevista gravada sobre a mostra.","Legendas sincronizadas e transcrição da entrevista.","As pessoas podem acompanhar o conteúdo pela leitura.","Inclua a identificação de falantes e sons necessários à compreensão."],
      ["Investigue a ausência","A foto aparece no seu computador e falha em outro. O que revisar?","Confirme se o arquivo foi incluído no site. Compare pasta, maiúsculas e extensão com src.","A URL da imagem passa a apontar para um arquivo disponível.","Um atalho para arquivos do próprio computador não viaja com o projeto."],
      ["Componha o destaque","Crie uma seção Projetos com título, figura, alt e legenda próprios.","<section><h2>Projetos</h2><figure><img src=\"captacao-chuva.jpg\" alt=\"Canos conduzem a água da calha até uma caixa azul\"><figcaption>Protótipo apresentado pela turma de ciências.</figcaption></figure></section>","A seção apresenta a figura do protótipo e contextualiza seu uso.","Compare a página com e sem o recurso visual para avaliar a descrição."]
    ], [{"label":"W3C WAI · Imagens","url":"https://www.w3.org/WAI/tutorials/images/"},{"label":"W3C WAI · Áudio e vídeo","url":"https://www.w3.org/WAI/media/av/"}]),
    makeLesson("regioes-semanticas", "Organize o site em regiões", "Organização de informação", [
      "Uma região ajuda a pessoa a saber em que parte da página está. Use header para informações introdutórias, nav para navegação importante e main para o conteúdo principal.",
      "Use footer para créditos, contato ou informações de encerramento. Quando header ou footer pertence a um article, ele introduz ou encerra aquele artigo.",
      "article reúne conteúdo compreensível por si só, como a ficha de um projeto. section reúne um assunto da página e geralmente recebe um título que o identifica.",
      "Use aside para conteúdo complementar que pode ser lido à parte. Uma orientação para estacionar pode complementar a programação de um evento.",
      "div serve para agrupar elementos quando não existe um tipo semântico adequado. Pode ser útil para posicionar juntos vários cartões com CSS.",
      "A ordem das regiões no arquivo é a ordem natural de leitura. Use títulos em níveis coerentes para ajudar a navegar de uma seção a outra.",
      "A vista da página e sua estrutura podem comunicar coisas diferentes. No inspetor, compare dois blocos parecidos, um marcado como div e outro como nav."
    ], [
      {"title":"Mapa da página inicial","code":"<header>\n  <nav aria-label=\"Mostra\"><a href=\"#agenda\">Agenda</a></nav>\n</header>\n<main>\n  <h1>Mostra de Ideias</h1>\n  <section id=\"agenda\"><h2>Agenda</h2><p>Chegada às 9 h.</p></section>\n</main>\n<footer><p>Organização: Escola Horizonte.</p></footer>","output":"A página tem navegação, título principal, agenda e crédito.","comment":"O link aponta para a seção dentro do conteúdo principal."},
      {"title":"Ficha que pode circular sozinha","code":"<article>\n  <h2>Horta em garrafas</h2>\n  <p>A turma reaproveitou garrafas para plantar manjericão.</p>\n</article>\n<aside><h2>Como visitar</h2><p>Entre pelo portão principal.</p></aside>","output":"Uma apresentação de projeto seguida pela orientação de visita.","comment":"O artigo faz sentido fora desse contexto. A orientação complementa a visita."}
    ], "Organize o arquivo da agenda em cabeçalho, navegação, conteúdo principal e rodapé. Quando houver informação complementar, explique por que agrupá-la em aside.", [
      ["Identifique a parte central","Qual elemento envolve o conteúdo sobre a programação?","<main><h1>Programação</h1></main>","A área principal é identificada por main.","Mantenha um main visível por página."],
      ["Apresente a organização","Crie o rodapé com a escola responsável.","<footer><p>Organização: Escola Horizonte.</p></footer>","A escola fica identificada no rodapé.","O footer externo resume informações do site ou da página."],
      ["Dê um nome ao menu","Nomeie uma região de navegação como Projetos.","<nav aria-label=\"Projetos\"><a href=\"#horta\">Projeto da horta</a></nav>","A região de navegação é identificada como Projetos.","O rótulo diferencia esse menu de outros."],
      ["Agrupe pelo assunto","Monte a seção Horários com duas atividades.","<section><h2>Horários</h2><ol><li>Abertura às 9 h</li><li>Oficinas às 10 h</li></ol></section>","O título e a lista pertencem à mesma seção.","O título indica o assunto que justifica o agrupamento."],
      ["Publique uma ficha independente","Marque uma notícia curta sobre o clube.","<article><h2>Clube estreia na feira</h2><p>A turma mostra seu robô na sexta.</p></article>","A notícia pode ser lida como uma unidade.","Escolha article quando o conteúdo funciona de forma independente."],
      ["Separe uma dica adicional","Inclua orientação de transporte como informação complementar.","<aside><h2>Como chegar</h2><p>Há um ponto de ônibus em frente à escola.</p></aside>","A orientação aparece em uma região de apoio.","aside liga informações relacionadas que podem ser lidas em separado."],
      ["Dê ordem aos níveis","Use um título principal da mostra e um subtítulo para as oficinas.","<main><h1>Mostra de Ideias</h1><section><h2>Oficinas</h2></section></main>","Oficinas fica subordinada à Mostra de Ideias.","A hierarquia deve acompanhar o assunto da página."],
      ["Agrupe só para estilizar","Envolva dois avisos em um recipiente de estilo.","<div class=\"avisos\"><p>Entrada gratuita.</p><p>Leve sua garrafa.</p></div>","Os avisos dividem um recipiente para estilos futuros.","Use div quando basta um agrupamento genérico."],
      ["Corrija a entrada duplicada","Uma página tem dois main visíveis, um para agenda e outro para oficinas. Corrija.","<main><h1>Mostra de Ideias</h1><section><h2>Agenda</h2></section><section><h2>Oficinas</h2></section></main>","Há uma região principal com dois assuntos.","Use seções para dividir os assuntos de uma mesma página."],
      ["Organize uma página inteira","Inclua início, agenda e rodapé com um link interno funcional.","<header><nav aria-label=\"Mostra\"><a href=\"#agenda\">Ver agenda</a></nav></header><main><h1>Mostra de Ideias</h1><section id=\"agenda\"><h2>Agenda</h2><p>Abertura às 9 h.</p></section></main><footer><p>Escola Horizonte.</p></footer>","Navegação e agenda formam uma página com regiões identificáveis.","No inspetor, compare a sequência de regiões com a ordem em que você lê a página."]
    ], [{"label":"W3C WAI · Estrutura da página","url":"https://www.w3.org/WAI/tutorials/page-structure/"}]),
    makeLesson('listas-tabelas', 'Listas e tabelas legíveis', 'Organização de informação', [
      'Use ul quando a ordem dos itens não importa e ol quando existe uma sequência. Cada item fica dentro de li.',
      'Uma tabela é indicada para dados que se relacionam por linhas e colunas, não para montar o layout da página.',
      'Inclua caption para explicar a tabela, th para cabeçalhos e scope para indicar se cada cabeçalho descreve uma coluna ou uma linha.',
      'Leia table como a grade inteira, tr como uma linha e td como uma célula de dados. Em cabeçalhos, th com scope="col" nomeia a coluna e scope="row" nomeia a linha.',
      'Separe as linhas de cabeçalho em thead e os registros em tbody. Insira caption antes desses grupos para a pessoa saber o que a tabela descreve.',
      'Use lista para uma coleção simples, como materiais da oficina. Passe para uma tabela quando o leitor precisa comparar a sala e a duração de cada oficina.',
      'Se uma linha tiver menos células do que as outras por engano, confira cada tr. Em uma agenda simples, Hora, Oficina e Sala devem manter a mesma posição em cada registro.'
    ], [
      { title: 'Lista de materiais', code: '<h2>Materiais</h2>\n<ul>\n  <li>Caderno</li>\n  <li>Lápis</li>\n</ul>', output: 'O navegador exibe dois itens em uma lista sem ordem obrigatória.', comment: 'Se a sequência importa, use ol em vez de ul.' },
      { title: 'Tabela com cabeçalhos', code: '<table>\n  <caption>Temperatura no laboratório</caption>\n  <thead><tr><th scope="col">Dia</th><th scope="col">°C</th></tr></thead>\n  <tbody><tr><th scope="row">Segunda</th><td>22</td></tr></tbody>\n</table>', output: 'Uma tabela relaciona o dia “Segunda” à temperatura 22 °C.', comment: 'Os cabeçalhos ajudam a entender cada célula; CSS cuida da aparência.' }
    ], 'Organize uma lista de três etapas de uma atividade e uma tabela com cabeçalho para registrar dois resultados.', [
      ['01 · Lista sem ordem', 'Liste livro, lápis e régua como materiais.', '<ul><li>Livro</li><li>Lápis</li><li>Régua</li></ul>', 'Três materiais aparecem numa lista com marcadores.', 'ul é adequado porque não há uma sequência de execução.'],
      ['02 · Sequência', 'Registre os passos abrir, ler e anotar na ordem.', '<ol><li>Abrir o livro</li><li>Ler o trecho</li><li>Anotar a ideia</li></ol>', 'O navegador apresenta uma lista ordenada.', 'Mudar a ordem mudaria o processo, por isso ol é apropriado.'],
      ['03 · Elemento de item', 'Qual elemento envolve cada item de uma lista?', '<ul><li>Um item</li></ul>', '“Um item” aparece como parte da lista.', 'li deve ser filho de ul, ol ou menu.'],
      ['04 · Título de tabela', 'Adicione o título “Notas do projeto” à tabela.', '<table>\n  <caption>Notas do projeto</caption>\n</table>', 'A tabela recebe uma legenda que identifica seu conteúdo.', 'caption pertence ao table e ajuda a entender o conjunto de dados.'],
      ['05 · Cabeçalho de coluna', 'Crie cabeçalhos “Experimento” e “Resultado”.', '<tr><th scope="col">Experimento</th><th scope="col">Resultado</th></tr>', 'A primeira linha nomeia as colunas.', 'th e scope tornam a relação do cabeçalho explícita.'],
      ['06 · Dados de uma linha', 'Registre “Germinação” e “4 dias” sob os cabeçalhos.', '<tr><td>Germinação</td><td>4 dias</td></tr>', 'A linha apresenta dois dados associados.', 'td representa dado comum; mantenha a ordem das colunas.'],
      ['07 · Cabeçalho de linha', 'Faça “Grupo A” identificar a linha de resultados.', '<tr><th scope="row">Grupo A</th><td>4 dias</td></tr>', 'A célula “Grupo A” funciona como cabeçalho da linha.', 'scope="row" comunica a relação no sentido horizontal.'],
      ['08 · Estruture o corpo', 'Coloque duas linhas de dados dentro de tbody.', '<tbody>\n<tr><th scope="row">Grupo A</th><td>4 dias</td></tr>\n<tr><th scope="row">Grupo B</th><td>5 dias</td></tr>\n</tbody>', 'O corpo da tabela reúne os dois grupos.', 'thead e tbody agrupam cabeçalho e dados; CSS não substitui essa estrutura.'],
      ['09 · Corrija uma falsa tabela', 'A página usou uma tabela vazia só para criar duas colunas visuais. Qual caminho usar?', '<main class="duas-colunas">\n  <section>Conteúdo</section>\n  <aside>Complemento</aside>\n</main>', 'O layout passa a usar elementos semânticos; CSS pode organizá-los em colunas.', 'Tabelas devem apresentar dados tabulares. Para layout, prefira HTML semântico e CSS.'],
      ['10 · Monte uma tabela de observações', 'Crie uma tabela com legenda, cabeçalhos Dia/Altura e duas observações.', '<table>\n<caption>Altura da planta</caption>\n<thead><tr><th scope="col">Dia</th><th scope="col">Altura</th></tr></thead>\n<tbody><tr><th scope="row">1</th><td>2 cm</td></tr><tr><th scope="row">3</th><td>4 cm</td></tr></tbody>\n</table>', 'A legenda nomeia os dados; cabeçalhos e valores relacionam dia e altura.', 'Unidades fazem parte do significado do dado e devem aparecer junto ao valor.']
    ]),
    makeLesson('formularios', 'Formulários que as pessoas conseguem usar', 'Entrada de dados', [
      'Associe cada controle a uma label. O atributo for da label deve corresponder ao id do campo.',
      'Escolha o tipo de campo adequado: email para endereço eletrônico, number para quantidade numérica e textarea para texto longo.',
      'required e outros atributos permitem validações básicas no navegador. Um serviço que recebe o formulário também precisa validar os dados.',
      'O atributo id identifica o campo na página. O atributo name define o nome que acompanha o valor na submissão. Por exemplo, um input com name="turma" usa esse nome para representar o valor digitado.',
      'Um formulário agrupa campos e suas ações. Use button type="submit" para conferir e enviar os valores, ou button type="button" para outra ação.',
      'Um placeholder pode mostrar um exemplo de preenchimento. Mantenha um label visível depois que a pessoa começa a escrever.',
      'Teste o vínculo clicando no texto do rótulo. Se o controle não recebe foco ou muda de estado, confira se for e id têm o mesmo valor.'
    ], [
      { title: 'Campo com rótulo associado', code: '<label for="nome">Seu nome</label>\n<input id="nome" name="nome" autocomplete="name" required>', output: 'O campo tem rótulo visível e pode receber foco ao selecionar o texto “Seu nome”.', comment: 'O id do controle e o for da label precisam coincidir.' },
      { title: 'Tipo e mensagem de ajuda', code: '<label for="email">E-mail</label>\n<p id="dica-email">Use um endereço que você consulte.</p>\n<input id="email" name="email" type="email" aria-describedby="dica-email" required>', output: 'O navegador pode reconhecer formato de e-mail e indica que o campo é obrigatório.', comment: 'A validação HTML melhora a interação, mas uma aplicação real também valida no servidor.' }
    ], 'Crie um formulário de inscrição com nome, e-mail, uma opção de turno e botão de envio. Associe rótulos a todos os controles.', [
      ['01 · Campo de nome', 'Crie um campo de texto com id nome.', '<input id="nome" name="nome" type="text">', 'Um controle de texto aparece no formulário.', 'id identifica o elemento na página; name identifica o dado no envio.'],
      ['02 · Rótulo do nome', 'Associe o texto “Nome” ao controle anterior.', '<label for="nome">Nome</label>\n<input id="nome" name="nome" type="text">', 'A label identifica o campo e pode direcionar o foco para ele.', 'for precisa ter o mesmo valor que id.'],
      ['03 · Campo obrigatório', 'Faça o nome ser obrigatório.', '<input id="nome" name="nome" type="text" required>', 'O navegador avisa se a pessoa tentar enviar sem preencher o campo.', 'required é uma ajuda de validação no cliente; não é segurança para dados.'],
      ['04 · Campo de e-mail', 'Crie um campo rotulado para endereço eletrônico.', '<label for="email">E-mail</label>\n<input id="email" name="email" type="email" required>', 'O controle indica que espera um endereço de e-mail.', 'O tipo adequado pode mostrar teclado mais útil em dispositivos móveis.'],
      ['05 · Texto de ajuda', 'Informe que o endereço será usado para confirmar a inscrição.', '<p id="ajuda-email">Usaremos este endereço para confirmar a inscrição.</p>\n<input id="email" name="email" type="email" aria-describedby="ajuda-email">', 'O campo fica associado a uma explicação adicional.', 'O id em aria-describedby precisa corresponder ao elemento de ajuda.'],
      ['06 · Escolha de turno', 'Ofereça manhã e tarde num select com rótulo.', '<label for="turno">Turno</label>\n<select id="turno" name="turno"><option value="manha">Manhã</option><option value="tarde">Tarde</option></select>', 'A pessoa escolhe um dos dois turnos.', 'Cada option precisa de um valor consistente com o texto exibido.'],
      ['07 · Botão de envio', 'Envie os campos de uma inscrição com um botão.', '<form>\n  <label for="nome">Nome</label><input id="nome" name="nome" required>\n  <button type="submit">Enviar inscrição</button>\n</form>', 'O botão sinaliza a ação de enviar o formulário.', 'No VS Code, coloque a marcação em index.html e visualize no navegador. Sem servidor ou JavaScript, o exemplo não grava dados.'],
      ['08 · Campo de mensagem', 'Acrescente uma área de texto rotulada para observações.', '<label for="observacoes">Observações</label>\n<textarea id="observacoes" name="observacoes" rows="4"></textarea>', 'Uma área maior permite escrever várias linhas.', 'textarea é apropriado para texto longo; input para valores curtos.'],
      ['09 · Agrupe opções relacionadas', 'Agrupe duas caixas de seleção sob o tema “Interesses”.', '<fieldset>\n  <legend>Interesses</legend>\n  <label><input type="checkbox" name="interesse" value="robotica"> Robótica</label>\n  <label><input type="checkbox" name="interesse" value="leitura"> Leitura</label>\n</fieldset>', 'O fieldset agrupa controles e legend nomeia o grupo.', 'Cada opção continua tendo seu próprio rótulo.'],
      ['10 · Inscrição completa', 'Monte nome obrigatório, e-mail obrigatório, turno e botão.', '<form>\n  <label for="nome">Nome</label><input id="nome" name="nome" required>\n  <label for="email">E-mail</label><input id="email" name="email" type="email" required>\n  <label for="turno">Turno</label><select id="turno" name="turno"><option value="manha">Manhã</option><option value="tarde">Tarde</option></select>\n  <button type="submit">Inscrever-se</button>\n</form>', 'A pessoa encontra os rótulos, preenche os campos e escolhe um turno.', 'Um formulário publicado precisa de um destino real para processar os dados e de proteção apropriada.']
    ]),
    makeLesson("validacao-formularios", "Oriente o preenchimento e teste o envio", "Entrada de dados", [
      "Validação é conferir se o valor atende às condições do campo. Comece com rótulos claros e instruções que a pessoa consiga ler antes de preencher.",
      "required pede um valor, type=\"email\" verifica um formato básico de e-mail, e minlength e maxlength limitam o tamanho do texto. Um formato aceito não comprova que um e-mail existe.",
      "Em campos numéricos, min e max definem limites inclusivos. Use type=\"number\" quando o dado representa quantidade. Um código postal é texto, pois seu valor pode começar com zero.",
      "Use fieldset e legend para agrupar escolhas relacionadas. Botões de opção com o mesmo name permitem selecionar uma opção daquele grupo.",
      "aria-describedby associa um campo ao texto auxiliar pelo id. O elemento label continua nomeando o campo e deve apontar para seu id.",
      "O botão type=\"submit\" dispara a tentativa de envio. Nos exemplos e na Mostra de Ideias, use dados fictícios. A prévia permite verificar entradas sem registrar inscrições.",
      "Em um serviço real, repita as verificações no servidor, pois um navegador pode pular as regras da interface. Quando o envio falhar, diga qual campo precisa de ajuste e como corrigir."
    ], [
      {"title":"Teste nome vazio e e-mail inválido","code":"<form>\n  <label for=\"visitante\">Nome</label>\n  <input id=\"visitante\" name=\"nome\" required>\n  <label for=\"contato\">E-mail</label>\n  <input id=\"contato\" name=\"email\" type=\"email\" required>\n  <button type=\"submit\">Conferir valores</button>\n</form>","output":"Enviar com campos vazios ou com e-mail fora do formato aciona a validação nativa. O texto varia por navegador.","comment":"Preencha Lia e lia@example.com para percorrer o caso válido. A prévia impede envio externo."},
      {"title":"Faixa de valores com uma dica","code":"<form>\n  <label for=\"visitantes\">Quantidade de visitantes</label>\n  <p id=\"limite\">Informe um número inteiro de 1 a 4.</p>\n  <input id=\"visitantes\" name=\"quantidade\" type=\"number\" min=\"1\" max=\"4\" step=\"1\" required aria-describedby=\"limite\">\n  <button type=\"submit\">Conferir quantidade</button>\n</form>","output":"1 e 4 passam no limite. 0, 5 e 2,5 são inválidos quando inseridos como números.","comment":"min e max definem a faixa. step define um intervalo de um em um. A dica é visível e está ligada ao campo."}
    ], "Adicione ao formulário da Mostra nome, e-mail de demonstração e quantidade de visitantes. Experimente o mínimo, o máximo, valores fora da faixa e a navegação só com Tab.", [
      ["Exija uma resposta","Marque um campo de nome como obrigatório.","<label for=\"nome\">Nome</label><input id=\"nome\" name=\"nome\" required>","O navegador exige conteúdo para enviar.","required funciona com a validação do formulário."],
      ["Escolha um tipo","Defina um campo para testar formato de e-mail.","<label for=\"email\">E-mail</label><input id=\"email\" name=\"email\" type=\"email\">","Um valor não vazio precisa se parecer com e-mail.","Use required junto quando o preenchimento for obrigatório."],
      ["Use limites","Defina reserva de 1 a 4 lugares.","<label for=\"lugares\">Lugares</label><input id=\"lugares\" name=\"lugares\" type=\"number\" min=\"1\" max=\"4\" required>","Valores fora de 1–4 são inválidos.","Experimente as fronteiras e valores imediatamente fora delas."],
      ["Preserve zeros","Qual tipo de campo pode preservar zeros iniciais de um código postal?","<label for=\"cep\">CEP</label><input id=\"cep\" name=\"cep\" type=\"text\" inputmode=\"numeric\">","O campo recebe texto e sugere um teclado numérico em alguns aparelhos.","inputmode orienta o teclado. A validação do formato exige regra própria."],
      ["Limite caracteres","Permita comentário de até 120 caracteres.","<label for=\"comentario\">Comentário</label><textarea id=\"comentario\" name=\"comentario\" maxlength=\"120\"></textarea>","O campo aceita no máximo 120 unidades de texto conforme a medição do navegador.","Deixe a regra também visível se o tamanho for relevante."],
      ["Mostre a dica de formato","Associe DDD e número a um campo Telefone.","<label for=\"fone\">Telefone</label><p id=\"dica-fone\">Inclua o DDD.</p><input id=\"fone\" name=\"telefone\" type=\"tel\" aria-describedby=\"dica-fone\">","A dica fica visível e associada ao campo.","type=tel pode sugerir um teclado próprio. O formato depende de validação adicional."],
      ["Agrupe opções","Permita escolher somente um turno.","<fieldset><legend>Turno</legend><label><input type=\"radio\" name=\"turno\" value=\"manha\"> Manhã</label><label><input type=\"radio\" name=\"turno\" value=\"tarde\"> Tarde</label></fieldset>","A pessoa consegue escolher manhã ou tarde.","O name em comum forma um grupo. Cada value identifica a resposta."],
      ["Escreva uma correção útil","Substitua Valor inválido por uma mensagem útil para 5 visitantes.","Informe de 1 a 4 visitantes.","A mensagem informa o intervalo permitido.","A pessoa sabe qual ação pode resolver o problema."],
      ["Escolha os casos de teste","Que valores testam o menor e o maior limite do campo de visitantes?","Teste 0, 1, 4 e 5. Os limites 1 e 4 são os válidos.","Dois casos aceitos e dois recusados.","Testar valores em volta dos limites ajuda a detectar erros de faixa."],
      ["Crie um formulário de revisão","Peça nome obrigatório e quantidade de lugares de 1 a 4. Ofereça botão para conferir.","<form><label for=\"nome\">Nome</label><input id=\"nome\" name=\"nome\" required><label for=\"lugares\">Lugares (1 a 4)</label><input id=\"lugares\" name=\"lugares\" type=\"number\" min=\"1\" max=\"4\" required><button type=\"submit\">Conferir</button></form>","O formulário aplica a faixa e exige nome. Na prévia nenhuma reserva é criada.","Faça o caminho válido e o inválido usando apenas o teclado."]
    ], [{"label":"W3C WAI · Validação de entrada","url":"https://www.w3.org/WAI/tutorials/forms/validation/"}]),
    makeLesson('acessibilidade', 'Estrutura clara e acessível', 'Revisão e boas práticas', [
      'HTML semântico dá significado aos blocos: header, nav, main, section, article, aside e footer ajudam a identificar regiões.',
      'Acessibilidade depende de vários fatores. Marcação semântica, idioma, títulos em ordem, texto alternativo útil e controles rotulados são uma base importante.',
      'Teste com teclado e ampliação. Use texto ou forma junto da cor quando precisar comunicar uma instrução.',
      'Separe destinos e ações. Um link leva a outro endereço ou ponto da página. Um botão aciona algo, como conferir o formulário.',
      'Experimente Tab para ir ao próximo controle e Shift+Tab para voltar. Observe se o foco aparece e se a ordem acompanha a leitura.',
      'Abra a página ampliada e siga até o formulário. Confira se consegue entender onde está, ler mensagens e alcançar o botão.',
      'Uma revisão rápida ajuda a encontrar problemas. Combine inspeção da marcação, uso por teclado e a experiência de pessoas que usam tecnologias assistivas.'
    ], [
      { title: 'Regiões de uma página', code: '<header><a href="index.html">Clube de Ciências</a></header>\n<nav aria-label="Principal"><a href="#agenda">Agenda</a></nav>\n<main><article><h1>Feira de Ciências</h1><p>Venha conhecer os projetos.</p></article></main>\n<footer>Escola Horizonte</footer>', output: 'As regiões indicam cabeçalho, navegação, conteúdo principal e rodapé.', comment: 'O nome acessível da navegação ajuda quando há mais de uma região nav.' },
      { title: 'Link de salto', code: '<a class="pular-conteudo" href="#principal">Pular para o conteúdo</a>\n<header>Menu da escola</header>\n<main id="principal"><h1>Feira de Ciências</h1></main>', output: 'O link permite saltar a navegação repetida e chegar ao conteúdo principal.', comment: 'O CSS pode ocultar visualmente o link até o foco, mantendo-o disponível ao teclado.' }
    ], 'Revise uma página sua: percorra com Tab, confira o idioma, títulos, links, imagens e rótulos.', [
      ['01 · Região principal', 'Envolva o conteúdo único da página com a região apropriada.', '<main><h1>Feira de Ciências</h1></main>', 'A região principal fica identificada.', 'Em geral, a página tem um main visível que representa seu conteúdo principal.'],
      ['02 · Navegação nomeada', 'Nomeie uma navegação com links para seções da página.', '<nav aria-label="Seções da feira"><a href="#agenda">Agenda</a><a href="#projetos">Projetos</a></nav>', 'A navegação recebe um nome que descreve sua função.', 'O nome é útil sobretudo quando há mais de uma região nav.'],
      ['03 · Salto de conteúdo', 'Crie um link que leve ao elemento main com id principal.', '<a href="#principal">Pular para o conteúdo</a>\n<main id="principal">Conteúdo</main>', 'A pessoa pode ignorar links repetidos e ir ao conteúdo.', 'O link precisa apontar para um id existente.'],
      ['04 · Sequência de títulos', 'Organize um título principal e duas subseções relacionadas.', '<h1>Feira de Ciências</h1>\n<section><h2>Projetos</h2></section>\n<section><h2>Horários</h2></section>', 'A hierarquia indica dois tópicos dentro do assunto da feira.', 'Não pule um nível só para obter um tamanho visual; ajuste aparência com CSS.'],
      ['05 · Texto de link útil', 'Troque “saiba mais” sem contexto por texto que descreve destino.', '<a href="regulamento.html">Leia o regulamento da feira</a>', 'O propósito do link pode ser entendido fora do parágrafo.', 'Se vários links têm o mesmo texto, devem levar a destinos equivalentes.'],
      ['06 · Contraste não é só cor', 'Escreva um aviso para uma pessoa não depender de um círculo vermelho.', '<p><strong>Atenção:</strong> o laboratório fecha às 17 h.</p>', 'O aviso comunica a informação por palavras e destaque semântico.', 'Cor pode reforçar uma mensagem, mas não deve ser a única pista.'],
      ['07 · Botão para ação', 'Use um botão para abrir uma ação, em vez de um link sem destino.', '<button type="button">Mostrar horários</button>', 'A interface apresenta um controle que representa uma ação.', 'Um link navega; um botão executa uma ação na interface.'],
      ['08 · Imagem sem conteúdo', 'Marque um divisor floral puramente decorativo.', '<img src="divisor-floral.svg" alt="">', 'Leitores de tela podem ignorar o enfeite.', 'O atributo alt vazio é diferente de deixar alt ausente.'],
      ['09 · Tabela acessível', 'Associe “Dia” e “Atividade” como cabeçalhos de coluna.', '<table><caption>Agenda da feira</caption><tr><th scope="col">Dia</th><th scope="col">Atividade</th></tr></table>', 'A legenda e os cabeçalhos explicam o papel das células.', 'Use uma tabela para relações entre dados, não para posicionar blocos da página.'],
      ['10 · Auditoria curta', 'Marque idioma, título principal, região principal e nome de link.', '<html lang="pt-BR"><head><title>Feira de Ciências</title></head><body><main><h1>Feira de Ciências</h1><a href="agenda.html">Consulte os horários da feira</a></main></body></html>', 'A página declara idioma e título, apresenta o assunto e descreve o link.', 'Esta revisão é uma lista inicial, não uma certificação completa de acessibilidade.']
    ]),
    makeLesson('projeto', 'Projeto final: página de um evento escolar', 'Projeto passo a passo', [
      'Vamos construir a estrutura HTML de uma página para a Mostra de Ideias da escola. Os dez passos abaixo formam um projeto coerente.',
      'Crie um arquivo index.html e complete cada trecho. Alguns passos ampliam o mesmo documento; mantenha os elementos dentro de body e respeite a hierarquia.',
      'O protótipo apresenta o evento e um formulário de demonstração. Use somente dados fictícios durante o preenchimento. Na prévia, o botão pode acionar a validação do navegador e o envio para fora é bloqueado.',
      'Depois de montar a primeira página, crie projetos.html. Mantenha o mesmo menu nas duas páginas, marque a atual com aria-current e dê a cada arquivo um title próprio.',
      'Dê à página de projetos uma figura com legenda e um artigo. Confirme que o link entre as páginas e os atalhos internos levam a destinos que existem.',
      'Entregue quando conseguir chegar à agenda, abrir projetos e retornar ao início só com teclado. Guarde os arquivos para usar no livro de CSS.'
    ], [
      { title: 'Começo do documento', code: '<!doctype html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Mostra de Ideias</title>\n</head>\n<body></body>\n</html>', output: 'O documento tem idioma, codificação, viewport e título.', comment: 'Salve index.html numa pasta do projeto.' },
      { title: 'Cabeçalho e navegação', code: '<header><a href="index.html">Mostra de Ideias</a></header>\n<nav aria-label="Principal"><a href="#programacao">Programação</a><a href="#inscricao">Inscrição</a></nav>', output: 'A página ganha identidade e links para suas seções.', comment: 'Os fragmentos #programacao e #inscricao devem corresponder a ids.' }
    ], 'Siga os dez passos. Ao final, verifique todos os links, títulos e rótulos; depois conecte uma folha CSS no próximo livro.', [
      ['01 · Inicie', 'Crie o documento em português com o título “Mostra de Ideias”.', '<!doctype html>\n<html lang="pt-BR"><head><meta charset="UTF-8"><title>Mostra de Ideias</title></head><body></body></html>', 'O navegador identifica a página como “Mostra de Ideias”.', 'Mantenha head e body dentro de html.'],
      ['02 · Cabeçalho', 'Apresente a marca “Mostra de Ideias” no cabeçalho.', '<header><a href="index.html">Mostra de Ideias</a></header>', 'A marca aparece no cabeçalho e retorna à página inicial.', 'Use um link se o nome navega; se for apenas texto, pode ser um p ou outro elemento adequado.'],
      ['03 · Navegação', 'Adicione atalhos para programação e inscrição.', '<nav aria-label="Principal"><a href="#programacao">Programação</a><a href="#inscricao">Inscrição</a></nav>', 'Os links apontam para futuras seções.', 'Confirme depois que os ids existem e estão escritos da mesma forma.'],
      ['04 · Introdução', 'Crie main, h1 e uma frase que convide para a mostra.', '<main><section><h1>Mostra de Ideias</h1><p>Conheça perguntas e projetos criados pelos estudantes.</p></section></main>', 'O assunto principal e uma introdução aparecem na área main.', 'Use somente um título principal para identificar a página.'],
      ['05 · Programação', 'Crie uma seção com id programacao e uma lista de três atividades em ordem.', '<section id="programacao"><h2>Programação</h2><ol><li>Abertura às 9 h</li><li>Apresentações às 10 h</li><li>Encerramento às 12 h</li></ol></section>', 'O link da navegação chega a uma agenda ordenada.', 'A sequência temporal justifica a lista ordenada.'],
      ['06 · Projeto em destaque', 'Apresente o projeto “Água que cuidamos” e uma descrição.', '<article><h2>Projeto em destaque</h2><h3>Água que cuidamos</h3><p>A turma investigou formas de economizar água na escola.</p></article>', 'Um artigo reúne o título e a descrição de um projeto independente.', 'Use h3 porque o exemplo é subordinado a Projeto em destaque.'],
      ['07 · Imagem', 'Adicione uma foto informativa de uma maquete de captação de chuva.', '<img src="captacao-chuva.jpg" alt="Maquete de captação de água da chuva feita com garrafas reutilizadas">', 'A foto recebe descrição alternativa sobre o projeto.', 'Inclua o arquivo na pasta indicada e descreva somente informação relevante.'],
      ['08 · Inscrição', 'Crie seção id inscricao com nome, e-mail e rótulos associados.', '<section id="inscricao"><h2>Inscreva sua visita</h2><form><label for="nome">Nome</label><input id="nome" name="nome" required><label for="email">E-mail</label><input id="email" name="email" type="email" required></form></section>', 'Os campos ficam associados às suas perguntas.', 'Ainda falta um destino real para receber a inscrição.'],
      ['09 · Envio e rodapé', 'Inclua botão de envio e crédito da escola.', '<button type="submit">Enviar inscrição</button>\n<footer><p>Mostra de Ideias · Escola Horizonte</p></footer>', 'O formulário apresenta uma ação e a página termina com um rodapé.', 'Não prometa confirmação automática sem uma aplicação que processe os dados.'],
      ["10 · Integre e confira", "Complete index.html e teste menu, agenda, cartões e formulário com os textos da mostra.", [
        "<!doctype html>",
        "<html lang=\"pt-BR\">",
        "<head>",
        "  <meta charset=\"UTF-8\">",
        "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
        "  <title>Mostra de Ideias | Início</title>",
        "</head>",
        "<body>",
        "  <header class=\"site-header\">",
        "    <div class=\"container\">",
        "      <nav class=\"site-nav\" aria-label=\"Mostra de Ideias\">",
        "        <a href=\"index.html\" aria-current=\"page\">Início</a>",
        "        <a href=\"projetos.html\">Projetos</a>",
        "        <a href=\"#programacao\">Programação</a>",
        "        <a href=\"#inscricao\">Visita</a>",
        "      </nav>",
        "    </div>",
        "  </header>",
        "  <main class=\"container\">",
        "    <h1>Mostra de Ideias</h1>",
        "    <p>Conheça os projetos dos estudantes da Escola Horizonte.</p>",
        "    <section id=\"programacao\">",
        "      <h2>Programação</h2>",
        "      <ol class=\"agenda\">",
        "        <li><time datetime=\"09:00\">9 h</time> · Abertura</li>",
        "        <li><time datetime=\"10:00\">10 h</time> · Oficinas</li>",
        "        <li><time datetime=\"12:00\">12 h</time> · Encerramento</li>",
        "      </ol>",
        "    </section>",
        "    <section id=\"projetos\">",
        "      <h2>Projetos em destaque</h2>",
        "      <div class=\"projetos\">",
        "        <article class=\"projeto\">",
        "          <h3>Água que cuidamos</h3>",
        "          <p>Uma maquete de reaproveitamento de água da chuva.</p>",
        "        </article>",
        "        <article class=\"projeto\">",
        "          <h3>Rastros do céu</h3>",
        "          <p>Fases da Lua em um modelo de papel.</p>",
        "        </article>",
        "      </div>",
        "    </section>",
        "    <section id=\"inscricao\">",
        "      <h2>Planeje sua visita</h2>",
        "      <p>Exercício de validação. Use um nome fictício.</p>",
        "      <form class=\"formulario\">",
        "        <label for=\"nome\">Nome para o exercício</label>",
        "        <input id=\"nome\" required>",
        "        <label for=\"lugares\">Quantidade de lugares (1 a 4)</label>",
        "        <input id=\"lugares\" type=\"number\" min=\"1\" max=\"4\" required>",
        "        <button type=\"submit\">Conferir preenchimento</button>",
        "      </form>",
        "    </section>",
        "  </main>",
        "  <footer class=\"container\"><p>Organização · Escola Horizonte</p></footer>",
        "</body>",
        "</html>",
      ].join('\n'), "A página reúne navegação, programação, dois projetos e um exercício de validação. O link Projetos abre projetos.html quando esse arquivo existe no seu site.", "Metadados ficam no head e cada seção tem um título. Os campos deste protótipo não têm name, portanto o navegador não inclui seus valores nos dados do envio. A prévia não envia nada."]
    ])
  ].map((lesson) => ({
    ...lesson,
    sourceFiles: [
      ...makeHtmlSources[lesson.id](lesson),
      webReadme(lesson.title, lesson.id === 'projeto'
        ? 'Percorra os links até a programação, a inscrição e a página Projetos. Inspecione a ordem dos títulos e confira o formulário com valores fictícios.'
        : lesson.mission),
    ],
  })),
};

const cssLab = (markup, css) => `<style>\n${css}\n</style>\n${markup}`;

const avisoDaMostra = "<main><h1>Mostra de Ideias</h1><p class=\"aviso\" id=\"horario\">Oficina às 10 h.</p><p>Visitas até 12 h.</p></main>";
const cartoesDeOficina = "<main><article class=\"cartao\"><span class=\"selo\">Novo</span><h1>Robótica</h1><p>Monte um robô com a equipe.</p></article><article class=\"cartao\"><h2>Horta</h2><p>Conheça o canteiro.</p></article></main>";
const menuDaMostra = "<nav class=\"menu\" aria-label=\"Mostra de Ideias\"><a href=\"#agenda\">Agenda</a><a href=\"#oficinas\">Oficinas</a><a href=\"#visita\">Inscreva uma visita</a></nav>";
const gradeDeOficinas = "<section class=\"grade\" aria-label=\"Oficinas\"><article class=\"destaque\">Robótica</article><article>Horta</article><article>Astronomia</article><article>Fotografia</article></section>";
const paginaResponsiva = "<main class=\"pagina\"><h1>Mostra de Ideias</h1><div class=\"conteudo\"><section><h2>Oficinas</h2><p>Conheça a programação.</p></section><aside><h2>Visita</h2><p>Abertura às 9 h.</p></aside></div></main>";
const controlesDaMostra = "<main><h1>Confirme a oficina</h1><button type=\"button\">Ver horários</button> <a href=\"#ajuda\">Ajuda</a><p id=\"ajuda\">Horários disponíveis na recepção.</p></main>";

function cssSources(title, markup, css, folder = '') {
  return [
    sourceFile(`${folder}index.html`, htmlPage(title, markup, '<link rel="stylesheet" href="styles.css">')),
    sourceFile(`${folder}styles.css`, css),
  ];
}

function cssComparison({ title, examples }, extraMarkup = '', extraCss = '') {
  return examples.flatMap(({ title: exampleTitle, code }, index) => {
    // cssLab produz um bloco de estilos no início, seguido pela marcação da prévia.
    const [, css, markup] = /^<style>\n([\s\S]*?)\n<\/style>\n([\s\S]+)$/.exec(code);
    return cssSources(`${title} | ${exampleTitle}`, `${markup}${extraMarkup}`, `${css}${extraCss}`, index ? 'comparacao/' : '');
  });
}

const menuSections = `\n<main>
  <h1>Mostra de Ideias</h1>
  <section id="agenda"><h2>Agenda</h2><p>Abertura às 9 h.</p></section>
  <section id="oficinas"><h2>Oficinas</h2><p>Robótica e horta.</p></section>
  <section id="visita"><h2>Visita</h2><p>Entre pelo portão principal.</p></section>
</main>`;

const makeCssSources = {
  'ligar-css': ({ title, examples }) => cssSources(title, avisoDaMostra,
    `body { font-family: system-ui, sans-serif; background: #f7f8f6; }\n\n${examples[1].code}`),
  'cascata-especificidade': (lesson) => cssComparison(lesson),
  'modelo-caixa': ({ title, examples }) => cssSources(title, `<main class="container">
  <h1>Oficinas</h1>
  <article class="card"><h2>Robótica</h2><p>Monte um robô com a equipe.</p></article>
  <article class="card"><h2>Horta</h2><p>Conheça as mudas cultivadas na escola.</p></article>
</main>`, `${examples.map(({ code }) => code).join('\n\n')}\n\n.card { max-width: calc(100% - 2rem); background: #f7f8f6; }`),
  'tipografia-cores': ({ title, examples }) => cssSources(title, `<main>
  <article>
    <h1>Jardim da escola</h1>
    <h2>Projeto de cultivo</h2>
    <p>As turmas acompanham a germinação das sementes e registram as mudanças durante a semana. Depois, cada grupo apresenta suas observações.</p>
    <p><a href="#agenda">Ver agenda da turma</a></p>
    <h2 id="agenda">Agenda</h2>
    <p>Encontro na quarta-feira, às 15 h.</p>
  </article>
</main>`, `${examples.map(({ code }) => code).join('\n\n')}\n\na { color: #174d69; }`),
  'fluxo-posicionamento': (lesson) => cssComparison(lesson),
  'flex-grid': ({ title, examples }) => cssSources(title, `<nav class="menu" aria-label="Mostra de Ideias">
  <a href="#agenda">Agenda</a>
  <a href="#oficinas">Oficinas</a>
  <a href="#visita">Como visitar</a>
</nav>
<main>
  <h1>Mostra de Ideias</h1>
  <section id="agenda"><h2>Agenda</h2><p>Abertura às 9 h.</p></section>
  <section id="oficinas">
    <h2>Oficinas</h2>
    <div class="cards">
      <article><h3>Robótica</h3><p>Monte um robô pequeno.</p></article>
      <article><h3>Horta</h3><p>Conheça o canteiro.</p></article>
      <article><h3>Astronomia</h3><p>Aprenda a observar a Lua.</p></article>
    </div>
  </section>
  <section id="visita"><h2>Como visitar</h2><p>Entre pelo portão principal.</p></section>
</main>`, `${examples.map(({ code }) => code).join('\n\n')}\n\n.cards article { padding: 1rem; background: #e6eef5; }`),
  'flexbox-laboratorio': (lesson) => cssComparison(lesson, menuSections),
  'grid-laboratorio': (lesson) => cssComparison(lesson, '', '\n\n.grade article { overflow-wrap: anywhere; }'),
  'media-queries': (lesson) => cssComparison(lesson),
  'responsivo-foco': ({ title, examples }) => [
    ...cssSources(title, `<main class="pagina">
  <h1>Mostra de Ideias</h1>
  <div class="conteudo">
    <section>
      <h2>Oficinas</h2>
      <img src="captacao-chuva.svg" width="320" height="144" alt="Calha ligada ao reservatório de água">
      <p>Conheça o projeto de captação de chuva.</p>
    </section>
    <aside>
      <h2>Como visitar</h2>
      <details><summary>Ver horários</summary><p>Abertura às 9 h.</p></details>
    </aside>
  </div>
</main>`, `${examples.map(({ code }) => code).join('\n\n')}

.pagina { width: min(100% - 2rem, 56rem); margin-inline: auto; }
summary {
  color: #153e50;
  cursor: pointer;
  padding: .35rem;
  transition: background-color .18s;
}
summary:hover, summary:focus-visible { background-color: #e6eef5; }
summary:focus-visible { outline: 3px solid #985100; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { summary { transition: none; } }`),
    waterImage,
  ],
  'transicoes-movimento': (lesson) => cssComparison(lesson),
  projeto: ({ exercises }) => makeEventSources(htmlBook.lessons.at(-1).exercises.at(-1).solution, exercises.at(-1).solution),
};

export const cssBook = {
  id: 'css',
  title: 'CSS: estilo e layout',
  subtitle: 'Dê forma às páginas e adapte o conteúdo a várias telas.',
  lessons: [
    makeLesson('ligar-css', 'Conecte estilos e entenda seletores', 'Fundamentos de CSS', [
      'CSS define como os elementos HTML são apresentados. A forma mais comum de organizar um projeto é manter as regras numa folha .css ligada pelo elemento link.',
      'Uma regra tem seletor e declarações. Cada declaração combina propriedade e valor. Ex.: color: navy;.',
      'A cascata resolve regras concorrentes considerando origem, importância, especificidade e ordem. Use seletores simples. A próxima aula mostra como investigar disputas.',
      'Em h1 { color: navy; }, h1 escolhe os títulos, color é a propriedade e navy é o valor. As chaves delimitam o conjunto de declarações da regra.',
      'Se a classe estiver escrita como aviso no HTML, selecione com .aviso na folha. O ponto é uma instrução do seletor CSS.',
      'Faça uma mudança evidente no fundo e recarregue. Se nada mudar, confira o endereço da folha, o nome da classe e a presença das chaves antes de acrescentar outras regras.'
    ], [
      { title: 'Folha externa', code: '<head>\n  <link rel="stylesheet" href="styles.css">\n</head>', output: 'O navegador procura styles.css no mesmo diretório do HTML.', comment: 'O caminho precisa combinar com a localização real do arquivo.' },
      { title: 'Seletor e declarações', code: 'h1 {\n  color: #153e50;\n  font-size: 2rem;\n}\n.aviso { color: #7a3210; }', output: 'Todos os h1 recebem cor e tamanho; elementos com class aviso recebem cor de aviso.', comment: 'O ponto seleciona uma classe; h1 seleciona todos os elementos desse tipo.' }
    ], 'Ligue styles.css à sua página e crie regras para o corpo, título e um aviso com classe.', [
      ['01 · Regra inicial', 'Mude a cor de todos os parágrafos para azul-marinho.', 'p { color: navy; }', 'Os parágrafos recebem a cor definida.', 'O seletor p corresponde a todos os elementos p.'],
      ['02 · Seletor de classe', 'Aplique cor verde à classe destaque.', '.destaque { color: seagreen; }', 'Elementos com class="destaque" ficam verdes.', 'O ponto faz parte do seletor CSS, não do valor do atributo class.'],
      ['03 · Use a classe', 'Marque o parágrafo de destaque no HTML.', '<p class="destaque">Inscrições abertas.</p>', 'A regra .destaque pode encontrar esse parágrafo.', 'Classes podem ser reaproveitadas em vários elementos.'],
      ['04 · Seletor de id', 'Faça o elemento com id principal ter largura máxima de 70rem.', '#principal { max-width: 70rem; }', 'O elemento identificado recebe um limite para sua largura.', 'IDs devem ser únicos por documento; classes costumam ser melhores para estilos reutilizáveis.'],
      ['05 · Várias propriedades', 'Dê cor e margem inferior ao título.', 'h1 { color: #153e50; margin-bottom: 1rem; }', 'O título muda de cor e ganha espaço depois dele.', 'Cada declaração termina com ponto e vírgula, prática que facilita editar.'],
      ['06 · Seletor descendente', 'Mude links que aparecem dentro da navegação.', 'nav a { color: #075d65; }', 'Os links dentro de nav recebem o estilo.', 'O espaço significa que a corresponde a qualquer descendente de nav.'],
      ['07 · Agrupe seletores', 'Aplique a mesma fonte a h1 e h2.', 'h1, h2 { font-family: system-ui, sans-serif; }', 'Ambos compartilham a família tipográfica.', 'A vírgula separa seletores que recebem as mesmas declarações.'],
      ['08 · Ordem da cascata', 'Duas regras p têm a mesma especificidade. Qual cor prevalece se a azul estiver depois da vermelha?', 'p { color: crimson; }\np { color: navy; }', 'A última declaração aplicável define navy.', 'A ordem importa quando as demais condições da cascata empatam.'],
      ['09 · Use variável', 'Defina uma cor de marca e reutilize-a em h1.', ':root { --cor-marca: #075d65; }\nh1 { color: var(--cor-marca); }', 'O título usa a cor armazenada na custom property.', 'Variáveis ajudam a manter cores consistentes e centralizadas.'],
      ['10 · Conecte e organize', 'Ligue uma folha styles.css e estilize fundo, largura de conteúdo e links.', '<!-- index.html -->\n<link rel="stylesheet" href="styles.css">\n\n/* styles.css */\nbody { background: #f5f7f5; color: #202b30; }\nmain { max-width: 70rem; margin-inline: auto; }\na { color: #075d65; }', 'A folha pode apresentar fundo claro, conteúdo centralizado e links identificáveis.', 'O link fica no head do HTML; as regras ficam no arquivo styles.css.']
    ]),
    makeLesson("cascata-especificidade", "Descubra qual regra vence", "Fundamentos de CSS", [
      "A cascata resolve declarações que disputam a mesma propriedade no mesmo elemento. Regras do navegador, preferências da pessoa e regras do site podem contribuir.",
      "Compare regras comuns da sua mesma folha, sem camadas. Um seletor de id tem mais peso que um de classe. Um de classe tem mais peso que um de tipo, como p.",
      "Quando a especificidade empata nessas condições, prevalece a declaração que aparece por último. Conte primeiro os ids, depois classes, atributos e pseudoclasses, depois tipos e pseudoelementos.",
      "Observe cada propriedade separadamente. Uma regra pode vencer na cor e outra continuar responsável pela margem. As duas podem afetar o mesmo parágrafo.",
      "Algumas propriedades, como color, passam de pai para filho quando nenhuma regra dá ao filho seu próprio valor. A largura em geral não é herdada.",
      "Inspecione o elemento no navegador. No painel Estilos, a declaração riscada perdeu a disputa. No painel Computado, encontre o valor que o navegador resolveu usar.",
      "Aplique a regra mais simples que expressa a intenção. Evite colocar um id ou !important em todo ajuste, pois regras difíceis de substituir tornam o projeto frágil."
    ], [
      { title: "Classe vence o tipo", code: cssLab(avisoDaMostra, "p { color: navy; }\n.aviso { color: maroon; }"), output: "O aviso aparece vinho. O outro parágrafo aparece azul escuro.", comment: "Compare os seletores e localize no HTML qual parágrafo tem a classe aviso." },
      { title: "Empate resolvido pela ordem", code: cssLab(avisoDaMostra, "main { color: darkgreen; }\n.aviso { color: maroon; }\n.aviso { color: navy; }"), output: "O aviso fica azul escuro. O título e o outro parágrafo herdam verde.", comment: "Quando duas regras .aviso empatam, a declaração posterior vence." }
    ], "Crie e inspecione uma disputa entre duas regras do seu projeto. Antes de abrir a prévia, escreva qual propriedade muda nos dois parágrafos e explique por quê.", [
      ["Preveja o tipo", "Se p ficar azul e .aviso vinho, qual parágrafo recebe vinho?", cssLab(avisoDaMostra, "p { color: navy; }\n.aviso { color: maroon; }"), "Só o aviso recebe vinho.", "A classe encontra o primeiro parágrafo e tem especificidade maior."],
      ["Preveja o empate", "Escreva duas regras p com cores distintas e faça a segunda vencer.", cssLab(avisoDaMostra, "p { color: navy; }\np { color: darkgreen; }"), "Os parágrafos ficam verde escuro.", "Os seletores empatam."],
      ["Mude a ordem", "Inverta as declarações anteriores e confira.", cssLab(avisoDaMostra, "p { color: darkgreen; }\np { color: navy; }"), "Os parágrafos ficam azul escuro.", "A última declaração venceu em condições iguais."],
      ["Reconheça o id", "Defina .aviso vinho e #horario verde. Mostre qual vence.", cssLab(avisoDaMostra, "#horario { color: darkgreen; }\n.aviso { color: maroon; }"), "O aviso fica verde escuro.", "O id vence a classe mesmo aparecendo antes."],
      ["Experimente a herança", "Dê cor verde a main sem definir cor para seus parágrafos.", cssLab(avisoDaMostra, "main { color: darkgreen; }"), "Título e parágrafos herdam a cor do contêiner.", "color é herdada quando o filho não recebe declaração própria."],
      ["Interrompa a herança", "Faça os parágrafos usarem azul apesar da cor do main.", cssLab(avisoDaMostra, "main { color: darkgreen; }\np { color: navy; }"), "O título fica verde e os parágrafos azuis.", "Uma declaração própria prevalece sobre a cor que seria herdada."],
      ["Compare duas propriedades", "Faça os parágrafos terem borda e dê cor particular ao aviso.", cssLab(avisoDaMostra, "p { border: 1px solid currentColor; color: navy; }\n.aviso { color: maroon; }"), "Ambos mantêm a borda. O aviso usa vinho em texto e borda.", "currentColor usa a cor calculada do texto."],
      ["Compare classes e tipos", "Use .aviso e p.aviso com cores diferentes.", cssLab(avisoDaMostra, "p.aviso { color: darkgreen; }\n.aviso { color: maroon; }"), "O aviso fica verde.", "A classe empata e o tipo p desfaz o empate."],
      ["Reduza especificidade", "Faça o aviso continuar vinho, sem o id no seletor.", cssLab(avisoDaMostra, "p { color: navy; }\n.aviso { color: maroon; }"), "O aviso fica vinho e o restante segue azul.", "A classe comunica a intenção e pode ser reutilizada."],
      ["Explique no inspetor", "Faça um teste em que a primeira regra vença. Abra o inspetor e localize a perdedora.", cssLab(avisoDaMostra, ".aviso { color: maroon; }\np { color: navy; }"), "A regra p fica riscada para color no aviso, que aparece vinho.", "Compare o mesmo painel no parágrafo que não tem a classe."]
    ], [{"label":"W3C · Cascata e herança","url":"https://www.w3.org/TR/css-cascade-5/"}]),
    makeLesson('modelo-caixa', 'O modelo de caixa e o espaço', 'Tamanho e espaçamento', [
      'Cada elemento de bloco ocupa uma caixa: conteúdo, padding interno, borda e margin externa.',
      'Por padrão, width mede o conteúdo. Com box-sizing: border-box, largura e altura incluem padding e borda, o que costuma facilitar layouts.',
      'Use unidades relativas como rem e %, limites como max-width e espaçamentos consistentes. Uma caixa deve caber na área disponível.',
      'Se uma caixa tem width: 200px, padding de 16px de cada lado e bordas de 2px, ela ocupa 236px em content-box. No modo border-box, o mesmo width deixa o total em 200px, antes das margens.',
      '1rem depende do tamanho de fonte da raiz. Uma largura em % depende do tamanho do bloco de referência. Experimente mudar a janela para ver qual valor acompanha o pai.',
      'Use a aba de inspeção para conferir conteúdo, padding, borda e margem. Se o cartão extrapolar a tela, comece medindo a caixa e verificando a largura disponível.'
    ], [
      { title: 'Caixa previsível', code: '* { box-sizing: border-box; }\n.card {\n  width: 20rem;\n  padding: 1rem;\n  border: 2px solid #ccd7d7;\n  margin: 1rem;\n}', output: 'A largura declarada de .card já inclui conteúdo, padding e borda.', comment: 'A margin acrescenta espaço externo ao redor da caixa.' },
      { title: 'Conteúdo fluido', code: '.container {\n  width: min(100% - 2rem, 68rem);\n  margin-inline: auto;\n}', output: 'O contêiner fica centralizado e respeita uma largura máxima sem ultrapassar a tela.', comment: 'A função min combina a largura disponível e o limite escolhido.' }
    ], 'Estilize cartões com padding, borda, margem e um contêiner centralizado que não ultrapasse telas estreitas.', [
      ['01 · Padding', 'Dê 16 px de espaço interno à caixa .card.', '.card { padding: 16px; }', 'O conteúdo fica separado da borda por 16 px.', 'padding é espaço interno.'],
      ['02 · Borda', 'Adicione borda sólida de 1 px cinza-clara.', '.card { border: 1px solid #ccd7d7; }', 'A caixa passa a ter uma borda visível.', 'A borda fica entre padding e margin.'],
      ['03 · Margin', 'Separe cartões com 1 rem de espaço externo.', '.card { margin: 1rem; }', 'Cada caixa ganha espaço ao seu redor.', 'A margin é espaço externo; ela não pinta o interior.'],
      ['04 · Caixa previsível', 'Aplique border-box a todos os elementos.', '*, *::before, *::after { box-sizing: border-box; }', 'Larguras passam a incluir padding e borda.', 'Incluir pseudo-elementos evita surpresas ao medir decoração.'],
      ['05 · Largura máxima', 'Limite o main a 68 rem.', 'main { max-width: 68rem; }', 'O conteúdo não ultrapassa o limite em telas largas.', 'max-width define um teto, não força uma largura mínima.'],
      ['06 · Centralize', 'Centralize o main horizontalmente quando houver espaço.', 'main { max-width: 68rem; margin-inline: auto; }', 'As margens laterais automáticas dividem o espaço livre.', 'margin-inline representa as margens no eixo horizontal em escrita comum.'],
      ['07 · Proteja telas pequenas', 'Faça o main usar a largura disponível menos 2 rem, sem ultrapassá-la.', 'main { width: min(100% - 2rem, 68rem); margin-inline: auto; }', 'O conteúdo mantém respiro nas bordas e limite em telas largas.', 'Não combine uma largura fixa grande com viewport estreita.'],
      ['08 · Altura mínima', 'Garanta que um painel tenha ao menos 12 rem sem fixar sua altura.', '.painel { min-height: 12rem; }', 'O painel pode crescer além do mínimo se o conteúdo precisar.', 'Altura fixa pode cortar texto ampliado ou traduzido.'],
      ['09 · Espaçamento entre itens', 'Separe itens de uma lista em 0,75 rem sem margin colapsada.', '.lista { display: grid; gap: 0.75rem; }', 'O espaço entre itens é controlado pelo contêiner.', 'gap funciona em Grid e Flexbox.'],
      ['10 · Cartão responsivo', 'Monte um cartão com largura limitada, border-box, padding e margem automática.', '*, *::before, *::after { box-sizing: border-box; }\n.card { width: min(100% - 2rem, 28rem); margin-inline: auto; padding: 1.25rem; border: 1px solid #ccd7d7; }', 'O cartão se adapta a telas estreitas e mantém limite em telas largas.', 'A largura de caixa inclui o padding e a borda por causa de border-box.']
    ]),
    makeLesson('tipografia-cores', 'Tipografia, cores e leitura', 'Apresentação do conteúdo', [
      'Escolha uma família legível, tamanhos confortáveis e linhas que não sejam longas demais. A unidade rem acompanha o tamanho base definido pelo usuário.',
      'Use cores de texto e fundo com contraste suficiente. Não use cor como único modo de diferenciar estados ou comunicar significado.',
      'Altura de linha e espaço entre parágrafos facilitam a leitura. Estados de hover e foco devem continuar visíveis.',
      'Uma pilha de fontes dá ao navegador alternativas. Em system-ui, sans-serif, a primeira escolha é a fonte de interface do sistema, seguida da família genérica sem serifa.',
      'line-height: 1.6 usa 1,6 vezes o tamanho de fonte do elemento. A distância cresce junto com o texto quando o tamanho aumenta.',
      'A unidade ch usa a medida do caractere 0 da fonte. max-width: 65ch pode ajudar a conter linhas longas de leitura. O número exato de letras por linha varia.',
      'Compare um mesmo texto em dois fundos e aumente o zoom. Dê aos links um sinal de identificação, como sublinhado, e confirme que continuam distintos em todos os estados.'
    ], [
      { title: 'Ritmo de leitura', code: 'body {\n  font-family: system-ui, sans-serif;\n  line-height: 1.6;\n  color: #202b30;\n  background: #f7f8f6;\n}\narticle { max-width: 68ch; }', output: 'O texto usa fonte do sistema, linhas mais espaçadas e largura limitada.', comment: 'ch é uma unidade aproximada baseada na largura do caractere zero da fonte.' },
      { title: 'Foco perceptível', code: 'a:focus-visible, button:focus-visible {\n  outline: 3px solid #b34a16;\n  outline-offset: 3px;\n}', output: 'Ao navegar com teclado, o controle focado ganha um contorno destacado.', comment: 'Não remova o outline sem oferecer um indicador de foco equivalente.' }
    ], 'Crie uma escala curta de títulos, limite a largura de leitura e deixe o foco do teclado visível.', [
      ['01 · Família de fonte', 'Use a fonte do sistema e uma família genérica de segurança.', 'body { font-family: system-ui, sans-serif; }', 'O texto usa a fonte disponível no sistema.', 'A família genérica é uma alternativa quando a primeira opção não existe.'],
      ['02 · Altura de linha', 'Defina line-height em 1.6 para o corpo do texto.', 'body { line-height: 1.6; }', 'As linhas ganham espaçamento vertical proporcional.', 'O valor sem unidade escala com o tamanho da fonte.'],
      ['03 · Largura de leitura', 'Limite parágrafos longos a cerca de 68 caracteres por linha.', 'p { max-width: 68ch; }', 'As linhas ficam mais curtas em telas largas.', 'ch é aproximado; revise a leitura na fonte escolhida.'],
      ['04 · Tamanho que respeita zoom', 'Use 1.125 rem para texto de apoio.', '.apoio { font-size: 1.125rem; }', 'O tamanho acompanha a configuração base do navegador.', 'Unidades relativas tendem a se adaptar melhor que tamanhos rígidos em pixels.'],
      ['05 · Contraste por fundo', 'Dê texto escuro sobre fundo claro a um aviso informativo.', '.aviso { color: #18313a; background: #fff2c7; }', 'A mensagem continua distinguível pela escrita e pelo fundo.', 'Confira contraste real; nomes de cores sozinhos não garantem legibilidade.'],
      ['06 · Espaço entre parágrafos', 'Separe parágrafos com margem superior de 1 rem.', 'p { margin-block: 0 1rem; }', 'Os blocos de texto ganham espaço vertical.', 'Use ritmo constante em vez de adicionar quebras de linha vazias.'],
      ['07 · Hierarquia de títulos', 'Defina h1 maior que h2 sem depender de tags para controlar layout.', 'h1 { font-size: clamp(2rem, 5vw, 3.5rem); }\nh2 { font-size: clamp(1.5rem, 3vw, 2rem); }', 'Os títulos ajustam o tamanho gradualmente dentro dos limites.', 'clamp aceita mínimo, valor flexível e máximo.'],
      ['08 · Hover e foco', 'Dê um estado hover e um foco visível para os links.', 'a:hover { text-decoration-thickness: 0.15em; }\na:focus-visible { outline: 3px solid #b34a16; outline-offset: 3px; }', 'Mouse e teclado recebem sinais visuais distintos e identificáveis.', 'Preserve outline; foco precisa aparecer ao navegar sem mouse.'],
      ['09 · Não dependa só da cor', 'Marque um campo obrigatório também com texto.', '<label for="email">E-mail <span>(obrigatório)</span></label>', 'O requisito continua explícito mesmo sem distinguir cores.', 'A cor pode reforçar, mas o texto comunica o significado.'],
      ['10 · Sistema de leitura', 'Combine cor de texto, fundo, largura de linha e foco.', 'body { color: #202b30; background: #f7f8f6; font: 1rem/1.6 system-ui, sans-serif; }\narticle { max-width: 68ch; }\na:focus-visible { outline: 3px solid #b34a16; outline-offset: 3px; }', 'O texto fica limitado a uma largura confortável e controles preservam foco visível.', 'Avalie contraste, zoom e leitura com o conteúdo real.']
    ]),
    makeLesson("fluxo-posicionamento", "Entenda o fluxo e posicione detalhes", "Layout moderno", [
      "O fluxo normal é a disposição inicial da página. Em texto horizontal, elementos de bloco como parágrafos costumam começar em uma linha nova. Elementos em linha, como span, acompanham o texto.",
      "A propriedade display muda como a caixa participa do layout. inline-block mantém a caixa junto ao texto e aceita dimensões como uma caixa de bloco.",
      "position: relative permite deslocar visualmente a caixa sem devolver o espaço que ela ocupava. Também pode fazer dela a referência para filhos posicionados.",
      "position: absolute retira a caixa do fluxo. Com pai posicionado, top e right ajudam a pôr um detalhe no canto do pai. Sem reservar espaço, um selo pode cobrir o texto.",
      "position: fixed pode prender uma caixa à janela nas situações comuns. position: sticky acompanha o fluxo até atingir o limite especificado, como top: 0, dentro de sua área de rolagem.",
      "Experimente texto longo e tela pequena antes de escolher o posicionamento. Se o selo se sobrepuser ao título, reserve espaço ou coloque-o de volta no fluxo."
    ], [
      { title: "Caixas seguem o fluxo", code: cssLab(cartoesDeOficina, ".cartao { border: 1px solid #6b7c86; padding: 1rem; margin-bottom: 1rem; }\n.selo { display: inline-block; background: #dcf3e4; padding: .25rem .5rem; }"), output: "Os cartões aparecem um abaixo do outro. Novo ocupa só a largura necessária.", comment: "display: inline-block mantém a caixa do selo compacta." },
      { title: "Selo ancorado ao cartão", code: cssLab(cartoesDeOficina, ".cartao { position: relative; border: 1px solid #6b7c86; padding: 1rem; margin-bottom: 1rem; }\n.cartao h1 { padding-right: 4rem; }\n.selo { position: absolute; top: .5rem; right: .5rem; background: #dcf3e4; padding: .25rem .5rem; }"), output: "O selo aparece no canto superior direito do primeiro cartão.", comment: "position: relative define a referência. padding-right deixa espaço perto do título." }
    ], "Crie cartões para três oficinas. Experimente um selo no fluxo e outro no canto. Faça um título longo e confira qual layout continua legível.", [
      ["Identifique caixas","O que acontece com dois artigos no fluxo normal, sem CSS de layout?","Eles aparecem em blocos sucessivos na direção vertical da página.","Cada cartão começa em uma nova linha.","O navegador apresenta article como bloco por padrão."],
      ["Realce o selo", "Crie uma caixa verde com padding para Novo.", cssLab(cartoesDeOficina, ".selo { display: inline-block; background: #dcf3e4; padding: .25rem .5rem; }"), "A caixa verde ocupa a largura do selo, com espaço ao redor do texto.", "A caixa fica compacta."],
      ["Aplique borda", "Diferencie os cartões com borda e espaço entre eles.", cssLab(cartoesDeOficina, ".cartao { border: 1px solid #6b7c86; padding: 1rem; margin-bottom: 1rem; }"), "As bordas delimitam os cartões e a margem os separa.", "padding cria espaço interno."],
      ["Prepare a referência", "Faça cada cartão ser referência para um filho posicionado.", cssLab(cartoesDeOficina, ".cartao { position: relative; border: 1px solid navy; }"), "A borda mostra o cartão, cuja posição no fluxo se mantém.", "relative cria a referência sem exigir deslocamento."],
      ["Ancore no canto", "Mova o selo para o canto superior direito do cartão.", cssLab(cartoesDeOficina, ".cartao { position: relative; border: 1px solid navy; }\n.selo { position: absolute; top: .5rem; right: .5rem; }"), "Novo aparece a meia rem do topo e da direita.", "O cartão posicionado dá referência à medida."],
      ["Desloque com reserva", "Desloque visualmente o selo em 8 px para a direita mantendo a posição original no fluxo.", cssLab(cartoesDeOficina, ".selo { position: relative; left: 8px; background: #dcf3e4; }"), "O selo é desenhado 8 px à direita da origem.", "O vizinho mantém a posição que teria no fluxo."],
      ["Troque o canto", "Ancore o selo à esquerda e abaixo do topo em um cartão com padding superior.", cssLab(cartoesDeOficina, ".cartao { position: relative; padding: 2rem 1rem 1rem; border: 1px solid; }\n.selo { position: absolute; top: .5rem; left: .5rem; }"), "O selo aparece em cima à esquerda e o título fica abaixo.", "O padding superior deixa espaço para o selo."],
      ["Tire do caminho", "Ao estreitar a tela, mantenha o selo principal no fluxo.", cssLab(cartoesDeOficina, ".cartao { position: relative; }\n.selo { position: static; display: inline-block; background: #dcf3e4; }"), "O selo volta a ocupar espaço antes do título.", "A posição estática é a escolha simples para fluxo normal."],
      ["Diagnostique sobreposição","Um selo absoluto cobre o título ao traduzir a página. Proponha duas saídas.","Reserve espaço para o selo em todos os tamanhos ou coloque-o no fluxo normal acima do título.","O título pode ser lido sem interferência do selo.","Compare com texto longo e tela estreita."],
      ["Finalize um cartão", "Crie selos no fluxo, padding nos cartões e margem de separação.", cssLab(cartoesDeOficina, ".cartao { border: 1px solid navy; padding: 1rem; margin-bottom: .8rem; }\n.selo { display: inline-block; padding: .25rem .5rem; background: #dcf3e4; }"), "Dois cartões claros e um selo dentro do fluxo.", "A margem separa os cartões e o padding protege o conteúdo."]
    ], [{"label":"W3C · Posicionamento","url":"https://www.w3.org/TR/css-position-3/"}]),
    makeLesson('flex-grid', 'Organize layouts com Flexbox e Grid', 'Layout moderno', [
      'Flexbox organiza itens ao longo de um eixo, como uma linha de navegação. Grid organiza linhas e colunas, como uma grade de cartões.',
      'Ative display: flex ou display: grid no contêiner. gap define espaços entre itens sem criar margens individuais.',
      'Use o fluxo normal para empilhar seções e escolha Flexbox ou Grid onde a organização pedir mais controle.',
      'Para um menu, observe se a necessidade principal é distribuir links em uma fila que pode quebrar. Comece com Flexbox.',
      'Para as oficinas, talvez a necessidade seja alinhar os cartões em linhas e colunas regulares. Comece com Grid.',
      'É comum combinar os dois. A grade contém os cartões e uma fileira de ações dentro de cada cartão usa Flexbox. Nos laboratórios seguintes, cada ferramenta será investigada separadamente.'
    ], [
      { title: 'Navegação flexível', code: '.menu {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n}', output: 'Os itens do menu ficam lado a lado e podem ir para outra linha.', comment: 'flex-wrap evita forçar todos os elementos numa única linha estreita.' },
      { title: 'Cartões em grade', code: '.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));\n  gap: 1rem;\n}', output: 'A grade cria colunas conforme o espaço disponível e respeita uma largura mínima.', comment: 'auto-fit e minmax ajudam a grade a se adaptar sem consultar o tipo de dispositivo.' }
    ], 'Monte uma barra de navegação flexível e uma grade de cartões que mude o número de colunas conforme o espaço.', [
      ['01 · Ative Flexbox', 'Coloque os links de .menu em uma linha flexível.', '.menu { display: flex; }', 'Os itens passam a seguir o eixo principal do Flexbox.', 'O elemento com display flex é o contêiner; seus filhos diretos são itens flexíveis.'],
      ['02 · Espaço entre links', 'Adicione 1 rem entre itens sem usar margens individuais.', '.menu { display: flex; gap: 1rem; }', 'O contêiner separa os itens com gap.', 'gap deixa o espaçamento mais fácil de ajustar.'],
      ['03 · Quebra de linha', 'Permita que o menu passe a uma segunda linha em telas estreitas.', '.menu { display: flex; flex-wrap: wrap; gap: 1rem; }', 'Os links não precisam permanecer numa única linha.', 'Flexbox ainda não decide o desenho de cada linha, apenas distribui os itens.'],
      ['04 · Alinhamento', 'Alinhe verticalmente itens com alturas diferentes no centro.', '.menu { align-items: center; }', 'Os itens são alinhados pelo eixo transversal.', 'O eixo transversal depende da direção definida no Flexbox.'],
      ['05 · Ative Grid', 'Faça .cards organizar filhos em grade.', '.cards { display: grid; }', 'Os cartões passam a ocupar células de uma grade.', 'Grid é útil quando linhas e colunas fazem parte da composição.'],
      ['06 · Duas colunas', 'Crie duas colunas iguais.', '.cards { display: grid; grid-template-columns: repeat(2, 1fr); }', 'A grade tem duas faixas de largura igual.', '1fr representa uma fração do espaço disponível.'],
      ['07 · Espaço da grade', 'Adicione 1 rem entre linhas e colunas.', '.cards { gap: 1rem; }', 'A grade separa seus itens em ambos os eixos.', 'É possível usar row-gap e column-gap quando cada direção precisa de um valor.'],
      ['08 · Colunas adaptáveis', 'Crie colunas de ao menos 15 rem, preenchendo o espaço.', '.cards { grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); }', 'O número de colunas depende da largura que cabe no contêiner.', 'Se o contêiner ficar menor que a largura mínima, proteja com min(100%, 15rem).'],
      ['09 · Cartões alinhados', 'Faça os cartões preencherem a altura da linha e separe-os com gap.', '.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: 1rem; align-items: stretch; }', 'Cada coluna se adapta; os itens ocupam a altura da linha.', 'Confirme que textos longos não ficam cortados.'],
      ['10 · Escolha a ferramenta', 'Use Flexbox num menu e Grid em cartões responsivos.', '.menu { display: flex; flex-wrap: wrap; gap: 1rem; }\n.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: 1rem; }', 'A navegação flui em linha; os cartões formam colunas adaptáveis.', 'Escolha pelo padrão de layout, não por uma regra de que Flexbox ou Grid é sempre melhor.']
    ]),
    makeLesson("flexbox-laboratorio", "Monte menus e fileiras com Flexbox", "Layout moderno", [
      "Flexbox distribui os filhos diretos de um contêiner ao longo de um eixo. Comece com display: flex no pai e observe os itens ficarem lado a lado.",
      "flex-direction define o eixo principal. row segue a direção das linhas do texto. column acompanha a direção em que os blocos se empilham.",
      "justify-content distribui o espaço ao longo do eixo principal. align-items alinha no eixo transversal. Troque row por column e perceba como os eixos acompanham a mudança.",
      "gap cria espaço entre os itens. flex-wrap: wrap permite quebrar para outra linha se faltar espaço. Sem quebra, uma palavra longa pode pressionar a largura do menu.",
      "Em flex: 1 1 9rem, o primeiro número deixa o item crescer, o segundo permite encolher, e 9rem dá o tamanho inicial usado no cálculo.",
      "Use a ordem do HTML para expressar a ordem de leitura e de teclado. A ordem visual pode mudar com order e valores reverse, enquanto a navegação pelo teclado continua seguindo o documento."
    ], [
      { title: "Menu que pode quebrar", code: cssLab(menuDaMostra, ".menu { display: flex; flex-wrap: wrap; gap: .8rem; }\n.menu a { padding: .5rem; background: #e6eef5; }"), output: "Links se alinham em fila e passam para outra linha quando falta espaço.", comment: "Diminua a janela para observar a quebra e compare com a mesma regra sem wrap." },
      { title: "Itens com tamanho inicial", code: cssLab(menuDaMostra, ".menu { display: flex; flex-wrap: wrap; gap: .8rem; }\n.menu a { flex: 1 1 9rem; padding: .5rem; background: #e6eef5; }"), output: "Os links crescem para preencher o espaço disponível da linha.", comment: "Cada item parte de 9rem antes de distribuir o espaço." }
    ], "Implemente o menu da Mostra de Ideias em Flexbox. Estreite a janela até quebrar uma linha. Teste Tab e descreva o que acontece ao trocar row por column.", [
      ["Escolha o pai", "Transforme o menu no elemento que distribui os links.", cssLab(menuDaMostra, ".menu { display: flex; }"), "Os links se alinham no eixo principal.", "Os itens precisam ser filhos diretos do contêiner."],
      ["Dê espaço", "Crie distância igual entre os links.", cssLab(menuDaMostra, ".menu { display: flex; gap: 1rem; }"), "Os links recebem 1rem entre si.", "gap não cria margens externas por padrão."],
      ["Permita nova linha", "Dê tamanho inicial aos itens e deixe-os quebrar quando faltar largura.", cssLab(menuDaMostra, ".menu { display: flex; flex-wrap: wrap; gap: .5rem; }\n.menu a { flex-basis: 11rem; }"), "Em telas estreitas, alguns itens mudam de linha.", "A quebra preserva a ordem dos elementos."],
      ["Troque o eixo", "Organize o menu verticalmente, com distância entre os itens.", cssLab(menuDaMostra, ".menu { display: flex; flex-direction: column; gap: .5rem; }"), "Agenda, Oficinas e inscrição aparecem um abaixo do outro.", "O eixo principal passa a seguir o empilhamento."],
      ["Centralize na linha", "Centralize a fila de links no eixo principal.", cssLab(menuDaMostra, ".menu { display: flex; justify-content: center; gap: .5rem; }"), "O conjunto fica centralizado quando há espaço sobrando.", "justify-content usa o eixo principal."],
      ["Alinhe no transversal", "Faça o menu vertical alinhar os links à esquerda.", cssLab(menuDaMostra, ".menu { display: flex; flex-direction: column; align-items: flex-start; gap: .5rem; }"), "Os links ficam alinhados ao início do eixo transversal.", "Num menu vertical em português, o início transversal fica à esquerda."],
      ["Destaque um link", "Em tela larga, empurre o último link para a direita.", cssLab(menuDaMostra, ".menu { display: flex; flex-wrap: wrap; gap: .5rem; }\n.menu a:last-child { margin-inline-start: auto; }"), "O último link se afasta dos demais quando há espaço na linha.", "A margem automática usa o espaço disponível."],
      ["Distribua o espaço por item", "Deixe os três links crescerem com tamanho inicial de 8rem.", cssLab(menuDaMostra, ".menu { display: flex; flex-wrap: wrap; gap: .5rem; }\n.menu a { flex: 1 1 8rem; background: #e6eef5; }"), "Itens da mesma linha compartilham o espaço que sobra.", "Os valores do atalho descrevem crescimento, redução e base."],
      ["Revise a ordem real","O menu ficou na ordem correta visualmente com row-reverse. Qual melhoria garante sequência de teclado coerente?","Ajuste a ordem dos links no HTML e use flex-direction: row.","A ordem de foco acompanha a de leitura do documento.","Use o teclado para confirmar o caminho entre links."],
      ["Monte o menu da mostra", "Crie menu com quebra, espaçamento de 1rem e links com fundo e padding.", cssLab(menuDaMostra, ".menu { display: flex; flex-wrap: wrap; gap: 1rem; }\n.menu a { padding: .5rem .75rem; background: #e6eef5; }"), "O menu mantém links separados e admite linhas extras.", "Teste com um rótulo longo, uma janela estreita e navegação por teclado."]
    ], [{"label":"W3C · Flexbox","url":"https://www.w3.org/TR/css-flexbox-1/"}]),
    makeLesson("grid-laboratorio", "Organize cartões em linhas e colunas", "Layout moderno", [
      "Grid organiza os filhos de um contêiner por linhas e colunas. Use display: grid no elemento que agrupa os cartões.",
      "grid-template-columns define as colunas. 1fr significa uma parte do espaço disponível. Duas colunas de 1fr costumam dividir o espaço em partes iguais.",
      "repeat(3, 1fr) escreve três colunas com a mesma regra. gap separa os cartões sem exigir margens em cada cartão.",
      "minmax(0, 1fr) permite que a coluna encolha até zero durante o cálculo. Se uma palavra grande ainda transbordar, trate também a quebra do texto.",
      "auto-fit cria quantas colunas couberem sem deixar colunas vazias ocuparem espaço. Com minmax(min(100%, 11rem), 1fr), a largura mínima se reduz quando o espaço disponível fica menor que 11rem.",
      "grid-column: 1 / -1 estende um item da primeira à última linha da grade explícita. Use em um destaque que faça sentido na primeira posição do HTML."
    ], [
      { title: "Duas colunas para quatro oficinas", code: cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; }\n.grade article { padding: .75rem; background: #e6eef5; }"), output: "Quatro cartões em duas colunas e duas linhas.", comment: "Cada faixa tem o mesmo tamanho porque todas têm peso 1fr." },
      { title: "Colunas que surgem quando cabem", code: cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); gap: .75rem; }\n.grade article { padding: .75rem; background: #e6eef5; }"), output: "A quantidade de colunas acompanha o espaço disponível.", comment: "A coluna parte de até 11rem e cresce se o espaço permitir." }
    ], "Crie a grade da Mostra com quatro cartões e compare duas colunas fixas com colunas automáticas. Reduza a janela e troque o título de uma oficina por um texto longo.", [
      ["Crie uma grade", "Ative Grid no contêiner das oficinas.", cssLab(gradeDeOficinas, ".grade { display: grid; }\n.grade article { background: #e6eef5; padding: .5rem; }"), "Com uma faixa implícita, os cartões aparecem em coluna.", "Sem modelo de colunas, a distribuição padrão empilha os itens."],
      ["Crie duas colunas", "Divida a largura em duas partes iguais.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: 1fr 1fr; }\n.grade article { border: 1px solid; }"), "Os cartões ficam em duas colunas.", "Cada 1fr participa da divisão do espaço."],
      ["Use repetição", "Defina três colunas com repeat.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.grade article { border: 1px solid; }"), "Três cartões ficam na primeira linha e um na segunda.", "O primeiro argumento de repeat define quantas colunas são declaradas."],
      ["Separe os cartões", "Crie distância de 1rem entre duas colunas.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }\n.grade article { background: #e6eef5; }"), "Aparece espaço entre cartões na horizontal e na vertical.", "O espaço é retirado antes de dividir o restante em frações."],
      ["Varie os tamanhos", "Faça a primeira coluna ter duas partes do espaço para uma da segunda.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: .5rem; }\n.grade article { border: 1px solid; }"), "A primeira coluna recebe o dobro do espaço da segunda.", "As frações dividem a largura disponível depois do gap."],
      ["Dê destaque ao primeiro", "Faça Robótica ocupar a largura toda.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; }\n.grade article { border: 1px solid; }\n.destaque { grid-column: 1 / -1; }"), "O primeiro cartão ocupa toda a primeira linha.", "1 e -1 identificam as linhas inicial e final da grade explícita."],
      ["Permita redução", "Deixe a grade criar até quantas colunas de cerca de 10rem couberem.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); gap: .5rem; }\n.grade article { border: 1px solid; }"), "A grade muda o número de colunas conforme a largura.", "min(100%, 10rem) evita exigir 10rem quando a área é menor."],
      ["Proteja um título longo", "Mantenha duas colunas que podem encolher e permita a quebra de uma palavra comprida.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }\n.grade article { overflow-wrap: anywhere; border: 1px solid; }"), "O texto pode quebrar antes de sair da caixa.", "O tamanho da coluna e a quebra do texto tratam problemas diferentes."],
      ["Escolha o layout","Para uma galeria com linhas e colunas alinhadas, escolha Flexbox ou Grid e explique.","Grid, pois as faixas ajudam a alinhar os cartões nas duas direções.","Escolha coerente com a organização em linhas e colunas.","Flexbox continua útil dentro do cartão, como numa fila de botões."],
      ["Finalize a galeria", "Monte uma galeria responsiva com 12rem de largura mínima quando houver espaço e um destaque de largura total.", cssLab(gradeDeOficinas, ".grade { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 1rem; }\n.grade article { padding: 1rem; background: #e6eef5; overflow-wrap: anywhere; }\n.destaque { grid-column: 1 / -1; }"), "Robótica ocupa a largura da grade. As outras oficinas se adaptam ao espaço.", "Teste uma janela estreita e uma larga, sem depender de larguras fixas por aparelho."]
    ], [{"label":"W3C · CSS Grid","url":"https://www.w3.org/TR/css-grid-1/"}]),
    makeLesson("media-queries", "Adapte a página conforme o espaço", "Adaptação e interação", [
      "Um layout responsivo acompanha o espaço onde é exibido. A versão para uma janela pequena deve deixar visíveis as mesmas tarefas e informações importantes.",
      "Comece com uma coluna e larguras fluidas. A meta viewport no HTML ajuda o navegador móvel a calcular a largura a partir da tela.",
      "Uma media query aplica regras em determinadas condições. @media (min-width: 42rem) começa a valer quando a largura da área da página atinge o limite.",
      "Chamamos esse ponto de quebra de breakpoint. Aumente a janela até o conteúdo ter espaço para uma segunda coluna. Escolha o ponto pelo conteúdo, não pela marca do celular.",
      "Confira várias larguras, inclusive intermediárias, com o modo responsivo das ferramentas do navegador. Aumente o zoom para confirmar que o texto ainda cabe.",
      "Se aparecer rolagem horizontal, procure caixas com largura fixa, imagens amplas, textos sem quebra ou itens Grid e Flexbox que não conseguem encolher."
    ], [
      { title: "Uma coluna que vira duas", code: cssLab(paginaResponsiva, ".conteudo { display: grid; gap: 1rem; }\n.conteudo > * { background: #e6eef5; padding: .75rem; }\n@media (min-width: 42rem) {\n  .conteudo { grid-template-columns: 2fr 1fr; }\n}"), output: "Oficinas e Visita ficam empilhadas em telas estreitas. Com largura suficiente, viram duas colunas.", comment: "Mude a largura e identifique o momento em que a área de visita passa para o lado." },
      { title: "Largura fluida com limite", code: cssLab(paginaResponsiva, "* { box-sizing: border-box; }\n.pagina { width: 100%; max-width: 56rem; margin-inline: auto; padding-inline: 1rem; }\n.conteudo > * { background: #e6eef5; padding: .75rem; margin-bottom: .5rem; }"), output: "A margem interna protege o texto em telas estreitas. A página fica centralizada e limitada em telas largas.", comment: "100% permite acompanhar a janela. max-width impede linhas excessivamente longas." }
    ], "Redimensione a Mostra de Ideias de 320 px até uma janela de desktop. Faça o menu funcionar e organize a programação e as informações de visita em colunas quando houver espaço.", [
      ["Monte a base estreita", "Organize Oficinas e Visita em coluna com distância entre elas.", cssLab(paginaResponsiva, ".conteudo { display: grid; gap: 1rem; }\n.conteudo > * { background: #e6eef5; padding: 1rem; }"), "As regiões são empilhadas com 1rem de distância.", "Comece com uma base que funciona em espaço estreito."],
      ["Defina um limite", "Limite a largura da página a 56rem e centralize.", cssLab(paginaResponsiva, ".pagina { max-width: 56rem; margin-inline: auto; }"), "A página para de crescer além de 56rem.", "Margens automáticas dividem o espaço disponível ao redor."],
      ["Proteja as laterais", "Dê 1rem de espaço lateral mesmo na janela estreita.", cssLab(paginaResponsiva, ".pagina { box-sizing: border-box; width: 100%; max-width: 56rem; margin-inline: auto; padding-inline: 1rem; }"), "O conteúdo fica afastado das laterais.", "border-box inclui padding na largura declarada."],
      ["Leia a condição","Quando se aplica @media (min-width: 42rem)?","Quando a largura da área de exibição da página atinge 42rem ou mais.","Em larguras menores, as regras daquele bloco não entram na cascata.","A condição mínima também vale no ponto exato."],
      ["Crie a segunda coluna", "Use duas colunas iguais a partir de 40rem.", cssLab(paginaResponsiva, ".conteudo { display: grid; gap: 1rem; }\n.conteudo > * { padding: .5rem; background: #e6eef5; }\n@media (min-width: 40rem) { .conteudo { grid-template-columns: repeat(2, minmax(0, 1fr)); } }"), "Uma coluna abaixo do limite e duas acima dele.", "Use o modo responsivo do navegador se a prévia estiver estreita."],
      ["Ajuste pela importância", "Dê mais largura para Oficinas a partir de 42rem.", cssLab(paginaResponsiva, ".conteudo { display: grid; gap: 1rem; }\n@media (min-width: 42rem) { .conteudo { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); } }"), "Em largura suficiente Oficinas usa duas partes e Visita usa uma.", "Os valores fr dividem o espaço depois do gap."],
      ["Detecte o vazamento", "Um contêiner tem width: 800px e excede a largura do celular. Corrija.", cssLab(paginaResponsiva, ".pagina { box-sizing: border-box; width: 100%; max-width: 800px; padding-inline: 1rem; margin-inline: auto; }"), "O contêiner usa a largura disponível até 800px.", "max-width limita o crescimento. width fluida permite redução."],
      ["Teste texto ampliado","Diga como descobrir se uma janela funciona com texto maior.","Aumente o zoom e verifique títulos, links, formulário e rolagem horizontal.","Os elementos importantes precisam continuar legíveis e acionáveis.","Teste também as tarefas, como chegar à agenda e clicar em um link."],
      ["Escolha o ponto de quebra","A coluna Visita fica apertada se a segunda faixa começa aos 36rem. Que mudança testar?","Suba o ponto de quebra e reduza a janela até achar a menor largura em que as duas regiões permanecem legíveis.","O conteúdo guia a escolha de largura.","Revise o ponto ao mudar a quantidade de texto."],
      ["Finalize a adaptação", "Organize página fluida, colunas em telas largas e espaçamento de 1rem.", cssLab(paginaResponsiva, "* { box-sizing: border-box; }\n.pagina { width: 100%; max-width: 56rem; margin-inline: auto; padding: 1rem; }\n.conteudo { display: grid; gap: 1rem; }\n.conteudo > * { background: #e6eef5; padding: 1rem; }\n@media (min-width: 42rem) { .conteudo { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); } }"), "O conteúdo continua disponível em telas estreitas e se distribui em duas colunas nas largas.", "Compare 320px, larguras intermediárias e desktop, além de testar zoom."]
    ], [{"label":"W3C · Media Queries","url":"https://www.w3.org/TR/mediaqueries-5/"}]),
    makeLesson('responsivo-foco', 'Responsividade, estados e movimento', 'Adaptação e interação', [
      'Um layout responsivo reorganiza o conteúdo de acordo com o espaço disponível. Comece pelo fluxo natural e adicione media queries quando o conteúdo pedir.',
      'Use imagens fluidas com max-width: 100%. Evite larguras mínimas que forcem rolagem horizontal em telas estreitas.',
      'Garanta foco perceptível e deixe informações essenciais visíveis na página. Respeite a preferência por movimento reduzido ao usar animação.',
      'Ajuste o layout em torno dos pontos em que o texto, o menu e as imagens já não cabem com conforto. Arraste a largura da janela e anote esses pontos.',
      'Considere três verificações distintas. A página cabe no espaço? O texto continua legível ampliado? Os controles funcionam com teclado?',
      'Se a largura de teste for menor que o previsto, confirme também a meta viewport no HTML. No laboratório seguinte, experimente foco, cor e movimento separadamente.'
    ], [
      { title: 'Imagem que cabe', code: 'img {\n  display: block;\n  max-width: 100%;\n  height: auto;\n}', output: 'A imagem não ultrapassa a largura do contêiner e preserva sua proporção.', comment: 'O atributo HTML width/height também pode reservar espaço antes de a imagem carregar.' },
      { title: 'Ajuste para espaço largo', code: '.conteudo { display: grid; gap: 1rem; }\n@media (min-width: 48rem) {\n  .conteudo { grid-template-columns: 2fr 1fr; }\n}', output: 'Em telas largas o conteúdo ganha duas colunas; em telas estreitas permanece em uma.', comment: 'A media query responde à largura da viewport; escolha o ponto de mudança conforme o conteúdo.' }
    ], 'Verifique sua página em largura estreita e larga, com teclado, zoom e a preferência de movimento reduzido.', [
      ['01 · Imagem fluida', 'Faça imagens respeitarem o contêiner sem deformar.', 'img { max-width: 100%; height: auto; }', 'A imagem reduz proporcionalmente se o espaço for estreito.', 'height auto preserva a proporção intrínseca.'],
      ['02 · Conteúdo sem largura rígida', 'Limite um artigo a 68 rem e mantenha margens laterais.', '.artigo { width: min(100% - 2rem, 68rem); margin-inline: auto; }', 'O conteúdo se ajusta à viewport e mantém respiro.', 'A função min evita ultrapassar a área disponível.'],
      ['03 · Primeiro uma coluna', 'Defina um grid com uma coluna por padrão.', '.conteudo { display: grid; gap: 1rem; }', 'Os itens aparecem numa coluna no fluxo padrão.', 'Começar simples reduz dependência de breakpoint.'],
      ['04 · Duas colunas depois', 'A partir de 48 rem, organize conteúdo e lateral em duas colunas.', '@media (min-width: 48rem) { .conteudo { grid-template-columns: 2fr 1fr; } }', 'Quando há espaço suficiente, a grade se divide em duas colunas.', 'O valor é um ponto inicial; confira o momento em que o conteúdo aperta.'],
      ['05 · Evite estouro', 'Permita que uma coluna de grade encolha abaixo do tamanho mínimo do conteúdo.', '.conteudo { grid-template-columns: minmax(0, 1fr); }', 'A coluna pode encolher em vez de alargar a página.', 'minmax(0, 1fr) ajuda contra itens longos que forçam overflow.'],
      ['06 · Estado hover', 'Dê feedback visual no hover sem esconder texto.', 'button:hover { background-color: #075d65; color: white; }', 'O botão muda de aparência quando o ponteiro passa por ele.', 'O conteúdo continua disponível; não dependa só do hover para uma instrução.'],
      ['07 · Foco de teclado', 'Mostre contorno de foco para link e botão.', ':focus-visible { outline: 3px solid #b34a16; outline-offset: 3px; }', 'A pessoa vê qual controle está selecionado pelo teclado.', 'Não use outline: none sem substituto perceptível.'],
      ['08 · Movimento reduzido', 'Desative uma animação não essencial quando a pessoa pedir menos movimento.', '@media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto !important; animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }', 'O sistema reduz efeitos de movimento para quem configurou essa preferência.', 'Evite animação essencial; se precisar, ofereça controle para pausá-la.'],
      ['09 · Teste por conteúdo', 'O menu encosta e quebra os links antes de 48 rem. Faça os itens quebrarem.', '.menu { display: flex; flex-wrap: wrap; gap: 0.75rem; }', 'Os links podem fluir para uma nova linha sem serem cortados.', 'Pontos de quebra devem resolver um problema real de leitura ou interação.'],
      ['10 · Revisão em vários modos', 'Combine largura fluida, grade adaptável e foco visível.', '.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 1rem; }\n:focus-visible { outline: 3px solid #b34a16; outline-offset: 3px; }\nimg { max-width: 100%; height: auto; }', 'Os cartões se adaptam; imagens cabem; controles mantêm indicador de foco.', 'Confira em teclado, zoom e largura estreita, além da visualização com mouse.']
    ]),
    makeLesson("transicoes-movimento", "Dê feedback de foco, ação e movimento", "Adaptação e interação", [
      "Estados visuais informam o que a pessoa consegue fazer. :hover indica o ponteiro sobre um elemento. O teclado precisa de foco visível, e telas de toque podem não ter hover.",
      ":focus-visible permite destacar o foco nas situações em que o navegador considera o sinal necessário. Teste com Tab e Shift+Tab antes de mudar os contornos padrão.",
      ":active pode mostrar o breve estado de acionamento. Um botão com disabled é inativo, mas quando a razão precisa ser conhecida, ofereça a explicação em texto na página.",
      "Uma transition suaviza a mudança de uma propriedade. Declare qual propriedade muda, a duração e, se quiser, a função de ritmo. Coloque a declaração no estado inicial para o retorno também ser suave.",
      "@keyframes descreve os pontos de uma animação. Uma microanimação pode sinalizar que um novo item entrou na página. Use um estado final claro e trate a informação em texto quando necessário.",
      "prefers-reduced-motion: reduce detecta a preferência por menos movimento. Reduza ou remova o movimento dispensável e mantenha o feedback de estado."
    ], [
      { title: "Foco, ponteiro e clique", code: cssLab(controlesDaMostra, "button { background: #174d69; color: white; border: 0; padding: .55rem .8rem; }\nbutton:hover { background: #22668b; }\nbutton:active { background: #12354a; }\n:where(button, a):focus-visible { outline: 3px solid #985100; outline-offset: 3px; }"), output: "O botão responde a ponteiro e acionamento. Tab destaca o foco no botão e no link.", comment: "As cores indicam o estado sem mudar a posição do conteúdo." },
      { title: "Suavize só a cor", code: cssLab(controlesDaMostra, "button { background: #174d69; color: white; padding: .55rem .8rem; transition: background-color .18s ease-out; }\nbutton:hover, button:focus-visible { background-color: #22668b; }\n@media (prefers-reduced-motion: reduce) { button { transition: none; } }"), output: "O fundo muda de cor suavemente quando o navegador permite. Com movimento reduzido, a mudança é imediata.", comment: "O feedback continua disponível em ambos os modos." }
    ], "Revise Tab, Shift+Tab, clique e movimento reduzido nos botões do site. Faça uma pessoa encontrar o botão principal usando só o teclado.", [
      ["Indique o ponteiro", "Faça o botão mudar de fundo ao receber o ponteiro.", cssLab(controlesDaMostra, "button { background: #174d69; color: white; }\nbutton:hover { background: #22668b; }"), "O fundo muda ao passar o mouse.", "O estado hover complementa o feedback de teclado."],
      ["Mostre o foco", "Desenhe um contorno ao navegar até o botão.", cssLab(controlesDaMostra, "button:focus-visible { outline: 3px solid #985100; outline-offset: 3px; }"), "Tab produz um contorno destacado.", "outline fica ao redor da caixa sem ocupar espaço no layout."],
      ["Mantenha o link visível", "Garanta contorno também para o link Ajuda.", cssLab(controlesDaMostra, "a:focus-visible, button:focus-visible { outline: 3px solid #985100; outline-offset: 3px; }"), "Os dois controles exibem foco claro.", "Teste a ordem com Tab e Shift+Tab."],
      ["Mostre acionamento", "Escureça o fundo do botão enquanto ele está ativo.", cssLab(controlesDaMostra, "button { background: #174d69; color: white; }\nbutton:active { background: #12354a; }"), "Quando pressionado com o mouse, o botão escurece.", "Use :active para o instante de acionamento."],
      ["Limite a transição", "Suavize somente a cor do fundo durante .2s.", cssLab(controlesDaMostra, "button { background: #174d69; color: white; transition: background-color .2s ease-out; }\nbutton:hover { background: #22668b; }"), "A cor muda em duas décimas de segundo ao entrar ou sair do hover.", "Defina a propriedade para evitar animar mudanças inesperadas."],
      ["Respeite a preferência", "Desative a transição quando movimento reduzido estiver ativo.", cssLab(controlesDaMostra, "button { background: #174d69; color: white; transition: background-color .2s; }\nbutton:hover, button:focus-visible { background: #22668b; }\n@media (prefers-reduced-motion: reduce) { button { transition: none; } }"), "A mudança fica imediata no modo de movimento reduzido.", "Os estados continuam distintos."],
      ["Mostre uma entrada curta", "Anime a opacidade do texto Ajuda uma vez e respeite movimento reduzido.", cssLab(controlesDaMostra, "@keyframes surgir { from { opacity: .35; } to { opacity: 1; } }\n#ajuda { animation: surgir .2s ease-out; }\n@media (prefers-reduced-motion: reduce) { #ajuda { animation: none; } }"), "Ao abrir, o texto muda de opacidade e permanece visível.", "O conteúdo já está na página mesmo sem a animação."],
      ["Aponte a falha","Um menu entrega explicações só quando o mouse passa. Que alternativa funciona com teclado e toque?","Coloque a informação essencial na página ou associe-a a um controle que funcione em teclado e toque.","A explicação fica acessível também sem ponteiro.","Escolha o tipo de interação pela tarefa da pessoa."],
      ["Diagnostique o foco ausente","Um estilo aplica outline: none em tudo. Como corrigir?","Remova a regra global e use :focus-visible com contorno claro quando precisar personalizar.","O teclado recupera um indicador visível.","Percorra cada controle para confirmar o resultado."],
      ["Finalize o feedback", "Crie feedback de foco e ponteiro com transição que respeite a preferência da pessoa.", cssLab(controlesDaMostra, "button { background: #174d69; color: white; padding: .55rem .8rem; transition: background-color .2s; }\nbutton:hover, button:focus-visible { background: #22668b; }\na:focus-visible, button:focus-visible { outline: 3px solid #985100; outline-offset: 3px; }\n@media (prefers-reduced-motion: reduce) { button { transition: none; } }"), "O botão tem feedback em diferentes entradas. A transição é opcional.", "Confira se toda informação continua legível e utilizável sem animação."]
    ], [{"label":"W3C · Movimento reduzido","url":"https://www.w3.org/TR/mediaqueries-5/"},{"label":"W3C WAI · Foco visível","url":"https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html"}]),
    makeLesson('projeto', 'Projeto final: página responsiva da Mostra de Ideias', 'Projeto passo a passo', [
      'Vamos dar estilo à página de evento construída no livro de HTML. Ela terá cabeçalho, navegação, agenda, cartões de projetos e formulário.',
      'Crie styles.css na mesma pasta de index.html. Confirme que o HTML contém <link rel="stylesheet" href="styles.css"> no head e use classes consistentes.',
      'O layout deve funcionar no celular e no computador. Conserve títulos, rótulos e estrutura semântica nas páginas do livro HTML.',
      'No HTML, adicione site-header ao cabeçalho, site-nav ao menu, container aos blocos centrais e agenda à lista de atividades. Envolva as fichas numa região com classe projetos e marque cada ficha com projeto. Dê a classe formulario ao formulário.',
      'Avance em pequenos grupos de regras. Depois de ligar a folha, ajuste a base. Em seguida, organize menu e grade. Por último, revise formulários, imagens e foco.',
      'Na entrega, abra o início e a página de projetos em uma janela estreita e outra larga. Registre o que mudou quando a grade recebeu um cartão extra e quando o menu recebeu um link com texto longo.'
    ], [
      { title: 'Base visual', code: '* { box-sizing: border-box; }\nbody { margin: 0; font: 1rem/1.6 system-ui, sans-serif; color: #202b30; background: #f7f8f6; }\n.container { width: min(100% - 2rem, 68rem); margin-inline: auto; }', output: 'A página ganha uma base de cor, tipografia e largura fluida.', comment: 'Guarde essas regras em styles.css e ligue-a ao HTML.' },
      { title: 'Grade de projetos', code: '.projetos {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1rem;\n}\n.projeto { padding: 1rem; border: 1px solid #c8d5d3; border-radius: 0.75rem; }', output: 'Os cartões de projeto formam colunas conforme o espaço disponível.', comment: 'Arredondamento é decorativo; o contraste e a estrutura continuam importantes.' }
    ], 'Complete os dez passos e examine a página em tela estreita, tela larga, navegação por teclado e zoom.', [
      ['01 · Crie styles.css', 'Ligue a folha de estilos no head do arquivo HTML.', '<link rel="stylesheet" href="styles.css">', 'O navegador procura styles.css junto ao HTML.', 'Se a folha estiver numa pasta, ajuste o caminho.'],
      ['02 · Base e caixa', 'Defina box-sizing e uma base legível.', '*, *::before, *::after { box-sizing: border-box; }\nbody { margin: 0; font: 1rem/1.6 system-ui, sans-serif; color: #202b30; background: #f7f8f6; }', 'A caixa fica previsível e a página ganha tipografia e cores-base.', 'Evite colocar todos os estilos como atributos style no HTML.'],
      ['03 · Contêiner', 'Centralize conteúdo até 68 rem com respiro lateral.', '.container { width: min(100% - 2rem, 68rem); margin-inline: auto; }', 'O texto fica centralizado em telas largas e fluido em telas estreitas.', 'Adicione class="container" aos blocos correspondentes no HTML.'],
      ['04 · Cabeçalho', 'Estilize a faixa do cabeçalho e deixe espaço interno.', '.site-header { background: #153e50; color: white; padding-block: 1rem; }\n.site-header a { color: inherit; }', 'O cabeçalho ganha fundo de marca e texto contrastante.', 'Se houver links no cabeçalho, garanta que continuam distinguíveis.'],
      ['05 · Navegação', 'Organize os links com Flexbox, quebra de linha e gap.', '.site-nav { display: flex; flex-wrap: wrap; gap: 0.75rem 1.25rem; }', 'Os links ficam agrupados e podem quebrar em telas pequenas.', 'Mantenha a ordem de leitura coerente no HTML.'],
      ['06 · Agenda', 'Dê espaço entre atividades e destaque horários com peso de fonte.', '.agenda { display: grid; gap: 0.75rem; padding-inline-start: 1.25rem; }\n.agenda time { font-weight: 700; }', 'Os itens da agenda ficam separados e horários se destacam.', 'Use time no HTML quando representar data ou horário real.'],
      ['07 · Cartões de projetos', 'Crie uma grade adaptável de cartões com borda e padding.', '.projetos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: 1rem; }\n.projeto { padding: 1rem; border: 1px solid #c8d5d3; border-radius: 0.75rem; background: white; }', 'Os cartões mudam o número de colunas conforme a largura.', 'Não force largura fixa; descrições podem variar.'],
      ['08 · Imagens', 'Faça fotos de projeto ocuparem o cartão sem distorção.', '.projeto img { display: block; width: 100%; height: auto; border-radius: 0.5rem; }', 'A imagem acompanha o cartão e preserva sua proporção.', 'Confirme que cada imagem informativa tem alt apropriado no HTML.'],
      ['09 · Formulário e foco', 'Empilhe campos com espaço e destaque o foco.', '.formulario { display: grid; gap: 0.75rem; }\ninput, select, button { font: inherit; }\n:focus-visible { outline: 3px solid #b34a16; outline-offset: 3px; }', 'Campos e botão ficam espaçados e o foco continua visível.', 'Os labels precisam estar presentes no HTML, não use placeholder como substituto.'],
      ["10 · Ajuste e revisão", "Reúna os estilos em styles.css. Confira o resultado nas páginas do livro HTML e compare pelo menos três larguras.", [
        "*,",
        "*::before,",
        "*::after {",
        "  box-sizing: border-box;",
        "}",
        "",
        "body {",
        "  margin: 0;",
        "  font: 1rem/1.6 system-ui, sans-serif;",
        "  color: #202b30;",
        "  background: #f7f8f6;",
        "}",
        "",
        ".container {",
        "  width: min(100% - 2rem, 68rem);",
        "  margin-inline: auto;",
        "}",
        "",
        ".site-header {",
        "  background: #153e50;",
        "  color: white;",
        "  padding-block: 1rem;",
        "}",
        "",
        ".site-header a {",
        "  color: inherit;",
        "}",
        "",
        ".site-nav {",
        "  display: flex;",
        "  flex-wrap: wrap;",
        "  gap: .75rem 1.25rem;",
        "}",
        "",
        "main section {",
        "  margin-block: 2rem;",
        "}",
        "",
        ".agenda {",
        "  display: grid;",
        "  gap: .75rem;",
        "  padding-inline-start: 1.5rem;",
        "}",
        "",
        ".agenda time {",
        "  font-weight: 700;",
        "}",
        "",
        ".projetos {",
        "  display: grid;",
        "  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));",
        "  gap: 1rem;",
        "}",
        "",
        ".projeto {",
        "  padding: 1rem;",
        "  border: 1px solid #c8d5d3;",
        "  border-radius: .75rem;",
        "  background: white;",
        "  overflow-wrap: anywhere;",
        "}",
        "",
        ".projeto img {",
        "  display: block;",
        "  max-width: 100%;",
        "  height: auto;",
        "  border-radius: .5rem;",
        "}",
        "",
        ".formulario {",
        "  display: grid;",
        "  gap: .75rem;",
        "  max-width: 30rem;",
        "}",
        "",
        ".formulario input,",
        ".formulario button {",
        "  min-width: 0;",
        "  padding: .55rem;",
        "  font: inherit;",
        "}",
        "",
        ".formulario button {",
        "  background: #153e50;",
        "  color: white;",
        "  border: 1px solid currentColor;",
        "  transition: background-color .18s;",
        "}",
        "",
        ".formulario button:hover {",
        "  background-color: #225a72;",
        "}",
        "",
        ":focus-visible {",
        "  outline: 3px solid #b34a16;",
        "  outline-offset: 3px;",
        "}",
        "",
        ".site-header a:focus-visible {",
        "  outline-color: #ffd476;",
        "}",
        "",
        "@media (prefers-reduced-motion: reduce) {",
        "  .formulario button {",
        "    transition: none;",
        "  }",
        "}",
      ].join('\n'), "A mostra tem menu com quebra, agenda legível, projetos em uma grade fluida e formulário com foco visível.", "O layout usa as classes da solução HTML. Em uma tela estreita, confira se texto e botões permanecem disponíveis. Faça o mesmo com zoom e teclado."]
    ])
  ].map((lesson) => {
    const files = makeCssSources[lesson.id](lesson);
    const comparison = files.some(({ path }) => path === 'comparacao/index.html');
    const practice = lesson.id === 'projeto'
      ? 'Teste o menu e a página Projetos, compare a grade e o formulário em três larguras e percorra os controles com Tab. Use valores fictícios no formulário.'
      : lesson.mission.replace('abrir a prévia', 'abrir a página');
    return {
      ...lesson,
      sourceFiles: [...files, webReadme(lesson.title, `${practice}${comparison ? '\n\nAbra também `comparacao/index.html` para comparar a segunda versão. Cada página tem sua própria folha de estilos.' : ''}`)],
    };
  }),
};

export default { htmlBook, cssBook };
