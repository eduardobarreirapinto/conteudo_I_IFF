const ex = (title, prompt, solution, output, commentary) => ({ title, prompt, solution, output, commentary });
const example = (title, code, output, comment, file) => ({ title, code, output, comment, ...(file ? { file } : {}) });
const lesson = (id, title, section, explanation, examples, mission, exercises, references = []) => ({
  id, title, section, explanation, examples, mission, exercises, references,
  sourceFiles: makeSourceFiles[id]({ title, examples }),
});

const sourceFile = (path, content) => ({ path, content: `${content.trimEnd()}\n` });
const joinExamples = (examples) => examples.map(({ code }) => code).join('\n\n');
const localServer = 'No terminal integrado, execute `python -m http.server 8000 --bind 127.0.0.1` com Python 3 e acesse `http://127.0.0.1:8000/` no navegador.';

const readme = (title, run, practice) => sourceFile('README.md',
  `# ${title}\n\nAbra esta pasta no VS Code. ${run}\n\n${practice}`);

function terminalSources(title, examples, practice, extraCode = '') {
  return [
    sourceFile('script.js', [joinExamples(examples), extraCode].filter(Boolean).join('\n\n')),
    readme(title, 'Com Node.js instalado, execute `node script.js` no terminal integrado.', practice),
  ];
}

function browserPage(title, body, { script = 'app.js', module = false, css = false } = {}) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>${css ? '\n  <link rel="stylesheet" href="styles.css">' : ''}
  <script ${module ? 'type="module"' : 'defer'} src="${script}"></script>
</head>
<body>
  <main>
    <h1>${title}</h1>
${body}
  </main>
</body>
</html>`;
}

function browserSources(title, body, js, practice, { css, serve = false, module = false } = {}) {
  return [
    sourceFile('index.html', browserPage(title, body, { css: Boolean(css), module })),
    sourceFile('app.js', js),
    ...(css ? [sourceFile('styles.css', css)] : []),
    readme(title, serve ? localServer : 'Abra `index.html` no navegador.', practice),
  ];
}

const makeSourceFiles = {
  'ambiente-js': ({ title, examples }) => [
    sourceFile('index.html', browserPage(title, '    <p>Abra o Console das Ferramentas do Desenvolvedor para acompanhar as mensagens de script.js.</p>', { script: 'script.js' })),
    ...terminalSources(title, examples, 'Abra também `index.html` no navegador e confira as mesmas mensagens no Console das Ferramentas do Desenvolvedor. Troque a primeira mensagem e compare a saída nos dois ambientes.'),
  ],
  fundamentos: ({ title, examples }) => terminalSources(title, examples,
    'Altere o nome, a pontuação e a idade. Preveja os resultados e execute novamente. Compare a soma com texto e com número.', `let kits = 4;
kits += 3;
console.log(kits);
console.log("14" + 2, Number("14") + 2);
console.log(typeof kits, "16" === 16, Number.isNaN(Number("quatro")));`),
  lacos: ({ title, examples }) => terminalSources(title, examples,
    'Troque os tempos por 5, 10 e 20. Acompanhe o acumulador a cada passagem e revise a condição que faz o while parar.', `let saldo = 6;
while (saldo > 0) {
  saldo -= 2;
  console.log("Saldo restante:", saldo);
}`),
  decisoes_funcoes: ({ title, examples }) => browserSources(title, `    <p>Desconto de 10% sobre 80 reais: <output id="desconto"></output></p>
    <form id="saudacao">
      <label for="nome">Nome</label>
      <input id="nome" name="nome">
      <button type="submit">Conferir nome</button>
    </form>
    <p id="orientacao" role="status"></p>`, `${examples[0].code}
document.querySelector("#desconto").textContent = calcularDesconto(80, 10) + " reais";

const formulario = document.querySelector("#saudacao");
const orientacao = document.querySelector("#orientacao");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = document.querySelector("#nome").value.trim();
  if (nome === "") {
    orientacao.textContent = "Digite seu nome.";
  } else {
    orientacao.textContent = "Olá, " + nome + "!";
  }
});`, 'Envie o formulário vazio, com espaços e com o nome Lia. Altere o percentual na chamada de calcularDesconto e confira o retorno.'),
  'funcoes-escopo': ({ title, examples }) => terminalSources(title, examples,
    'Altere a duração das sessões e as chamadas de visitar. Compare o parâmetro nome com a constante de mesmo nome fora da função.', `const emHoras = (minutos) => minutos / 60;
console.log(emHoras(calcularMinutos(30, 3)));`),
  colecoes: ({ title, examples }) => terminalSources(title, examples,
    'Inclua outro nome e uma tarefa pendente. Compare as listas original e filtrada, e procure um título que não existe.', `const leitura = tarefas.find((tarefa) => tarefa.titulo === "Ler");
console.log(leitura?.titulo ?? "Tarefa ausente");
console.log(tarefas.length);`),
  transformacoes: ({ title, examples }) => terminalSources(title, examples,
    'Adicione uma tarefa e altere as durações. Compare os resultados de filter, map, find, reduce e sort com os arrays originais.', `const leitura = itens.find((item) => item.titulo === "Ler");
console.log(leitura?.titulo ?? "Sem leitura");
console.log([...tempos].sort((a, b) => a - b));
console.log(tempos);`),
  dom: ({ title, examples }) => browserSources(title, `    <article class="cartao">
      <h2>Clube de Ciências</h2>
      <button id="saudar" type="button">Saudar</button>
      <button id="favoritar" type="button" aria-pressed="false">Favoritar</button>
      <p id="mensagem" role="status"></p>
    </article>
    <form id="adicionar">
      <label for="atividade">Atividade do clube</label>
      <input id="atividade" name="atividade" required>
      <button type="submit">Adicionar à lista</button>
    </form>
    <ul id="atividades"></ul>`, `${examples[0].code}

const cartao = document.querySelector(".cartao");
const favoritar = document.querySelector("#favoritar");
favoritar.addEventListener("click", () => {
  const ativo = cartao.classList.toggle("favorito");
  favoritar.setAttribute("aria-pressed", String(ativo));
});

const formulario = document.querySelector("#adicionar");
const campo = document.querySelector("#atividade");
const lista = document.querySelector("#atividades");
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = campo.value.trim();
  if (!titulo) return;
  const item = document.createElement("li");
  item.textContent = titulo;
  lista.append(item);
  campo.value = "";
  campo.focus();
});`, 'Clique em Saudar e Favoritar e observe o texto, a classe e o atributo aria-pressed no inspetor. Adicione uma atividade ao clube e confira o novo item na árvore do documento.', {
    css: '.cartao { max-width: 25rem; padding: 1rem; border: 1px solid #527185; }\n.cartao.favorito { background: #dcf3e4; }',
  }),
  'eventos-js': ({ title, examples }) => browserSources(title, `    <article id="cartao">
      <h2>Propagação</h2>
      <button id="acao" type="button">Clique no botão</button>
      <p id="saida" role="status"></p>
    </article>
    <section>
      <h2>Um ouvinte para a lista</h2>
      <ul id="opcoes">
        <li><button type="button" data-acao="Ver agenda">Ver agenda</button></li>
        <li><button type="button" data-acao="Ver projetos">Ver projetos</button></li>
      </ul>
      <p id="escolha" role="status"></p>
    </section>`, joinExamples(examples), 'Clique dentro e fora do botão do cartão e compare as mensagens. Adicione outro botão à lista e confirme que o mesmo ouvinte responde.'),
  'formularios-js': ({ title, examples }) => browserSources(title, `    <section>
      <h2>Nome da inscrição</h2>
      <form id="oficina">
        <label for="nome">Nome</label>
        <input id="nome" name="nome" required>
        <button type="submit">Conferir inscrição</button>
      </form>
      <p id="mensagem" role="status"></p>
    </section>
    <section>
      <h2>Preferência de turno</h2>
      <form id="preferencias">
        <label for="periodo">Turno</label>
        <select id="periodo" name="turno">
          <option value="manhã">Manhã</option>
          <option value="tarde">Tarde</option>
        </select>
        <button type="submit">Confirmar turno</button>
      </form>
      <p id="resumo" role="status"></p>
    </section>`, examples.map(({ code }) => `{\n  ${code.replaceAll('\n', '\n  ')}\n}`).join('\n\n'),
  'Use um nome fictício. Compare um nome de um caractere, um válido e um campo vazio. Envie também com Enter e confirme como o segundo formulário lê o turno pelo atributo name.'),
  'modulos-js': ({ title, examples }) => [
    sourceFile('index.html', browserPage(title, '    <p>Abra o Console das Ferramentas do Desenvolvedor para ver o resultado do plano.</p>', { module: true })),
    ...examples.map(({ file, code }) => sourceFile(file, code)),
    readme(title, localServer, 'Mude a quantidade de sessões ou a meta e recarregue a página. Confira agenda.js e app.js no painel Rede.'),
  ],
  'async-js': ({ title, examples }) => [
    ...browserSources(title, `    <button id="buscar" type="button">Buscar oficinas</button>
    <p id="estado" role="status">Selecione Buscar oficinas para consultar a lista.</p>`, joinExamples(examples),
    'Veja a ordem dos primeiros registros no Console. Clique em Buscar oficinas, teste com `[]` em oficinas.json e experimente um caminho incorreto no fetch. Use a simulação de rede lenta para observar o estado de espera.', { serve: true }),
    sourceFile('oficinas.json', '["Robótica", "Astronomia"]'),
  ],
  persistencia: ({ title }) => [
    ...browserSources(title, `    <form id="preferencias">
      <label for="tema">Tema preferido</label>
      <select id="tema" name="tema">
        <option value="claro">Claro</option>
        <option value="escuro">Escuro</option>
      </select>
      <button type="submit">Salvar preferência</button>
      <button type="button" id="limpar">Limpar preferência</button>
    </form>
    <p id="mensagem" role="status"></p>`, `import { interpretarPreferencias } from "./preferencias.js";

const chave = "curso-web-preferencias";
const form = document.querySelector("#preferencias");
const tema = document.querySelector("#tema");
const mensagem = document.querySelector("#mensagem");

try {
  const preferencias = interpretarPreferencias(localStorage.getItem(chave));
  if (preferencias) {
    tema.value = preferencias.tema;
    mensagem.textContent = "Preferência restaurada.";
  }
} catch (erro) {
  console.error(erro);
  mensagem.textContent = "Não foi possível restaurar a preferência.";
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  try {
    localStorage.setItem(chave, JSON.stringify({ tema: tema.value }));
    mensagem.textContent = "Preferência salva.";
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = "A sessão está sem armazenamento disponível.";
  }
});

document.querySelector("#limpar").addEventListener("click", () => {
  try {
    localStorage.removeItem(chave);
    tema.value = "claro";
    mensagem.textContent = "Preferência apagada.";
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = "Não foi possível apagar a preferência.";
  }
});`, 'Salve a preferência escuro e recarregue no mesmo endereço. Em Armazenamento local nas Ferramentas do Desenvolvedor, altere o valor para `texto inválido` e recarregue para investigar o erro. Depois limpe a preferência pelo botão.', { serve: true, module: true }),
    sourceFile('preferencias.js', `export function interpretarPreferencias(texto) {
  if (texto === null) return null;
  const preferencias = JSON.parse(texto);
  if (preferencias?.tema !== "claro" && preferencias?.tema !== "escuro") {
    throw new Error("Formato da preferência inválido.");
  }
  return preferencias;
}`),
  ],
  projeto: ({ title, examples }) => [
    sourceFile('index.html', examples[0].code),
    sourceFile('style.css', examples[1].code),
    sourceFile('app.js', joinExamples(examples.slice(2))),
    sourceFile('sugestoes.json', '["Releia suas anotações", "Pratique um formulário"]'),
    readme(title, localServer, 'Crie uma tarefa, alterne seu estado, aplique os filtros e recarregue a página. Use Buscar sugestão e experimente trocar a lista de sugestões por `[]` e o caminho da busca por um arquivo ausente. Confira as mensagens com teclado.'),
  ],
};

const jsGuide = 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide';
const domGuide = 'https://developer.mozilla.org/pt-BR/docs/Web/API/Document_Object_Model';

const ambiente = lesson('ambiente-js', 'Seu primeiro programa no VS Code', 'Primeiros passos', [
  'Abra uma pasta vazia no VS Code com Arquivo → Abrir Pasta. Crie script.js nessa pasta, escreva a primeira instrução e salve. Cada exemplo do livro é uma experiência separada. Substitua o conteúdo do arquivo ao passar para outro exemplo que declare os mesmos nomes.',
  'Para usar Node.js, instale-o pelo site oficial e abra um novo terminal integrado. Digite node --version para conferir a instalação. No terminal da pasta, execute node script.js. O resultado aparece ali. Se o terminal não encontrar o arquivo, confira o nome no Explorador do VS Code e a pasta indicada antes do cursor.',
  'Você também pode abrir o Console nas Ferramentas do Desenvolvedor do navegador e digitar uma instrução curta. console.log mostra um valor para quem desenvolve. Para mostrar conteúdo a quem visita a página, vamos usar o HTML e o DOM mais adiante.',
  'Para executar JavaScript junto com HTML, coloque <script src="script.js" defer></script> no head de index.html. src indica o caminho do arquivo. defer faz o navegador esperar a leitura do HTML antes de executar esse script externo.',
  'Separe o que você escreveu, como foi executado e o que apareceu. Uma aspa esquecida impede que o programa comece. Um caminho errado impede que o navegador encontre o arquivo. Abra o Console e verifique a primeira mensagem.',
], [
  example('Primeira mensagem no terminal', 'console.log("Hoje começa meu projeto.");\nconsole.log(2 + 3);', 'Hoje começa meu projeto.\n5', 'Salve como script.js e rode node script.js. A primeira instrução mostra texto e a segunda calcula antes de mostrar.'),
  example('Observe a origem da mensagem', 'console.log("script.js foi carregado.");\nconsole.log("Segunda linha do programa.");', 'script.js foi carregado.\nSegunda linha do programa.', 'Ligue esse script a index.html usando a tag mostrada na aula. Abra o Console da página para ver a ordem das mensagens.'),
], 'Crie um arquivo com o nome de uma atividade da escola. Abra-o no terminal com Node.js e na página com defer. Registre onde apareceu cada mensagem.', [
  ex('Preveja a ordem', 'Qual linha aparece primeiro quando duas instruções log são executadas em sequência?', 'console.log("Abrir");\nconsole.log("Ler");', 'Abrir\nLer', 'A execução deste trecho começa na primeira linha e segue de cima para baixo.'),
  ex('Complete uma chamada', 'Complete console.___("Comecei") para mostrar a mensagem.', 'console.log("Comecei");', 'Comecei', 'O ponto dá acesso ao método log em console. Os parênteses contêm o que será mostrado.'),
  ex('Troque o conteúdo', 'Faça a mensagem identificar o projeto “Clube de Ciências”.', 'console.log("Clube de Ciências");', 'Clube de Ciências', 'As aspas delimitam o texto. Elas não aparecem no resultado.'),
  ex('Calcule antes de mostrar', 'Preveja e execute console.log(4 * 3).', 'console.log(4 * 3);', '12', 'O asterisco representa a multiplicação. O cálculo acontece antes da chamada.'),
  ex('Compare texto e cálculo', 'Mostre 4 + 3 como texto em uma linha e o resultado da soma na outra.', 'console.log("4 + 3");\nconsole.log(4 + 3);', '4 + 3\n7', 'Dentro das aspas, os símbolos fazem parte do texto.'),
  ex('Corrija aspas', 'Complete a aspa que falta em console.log("Pronto);.', 'console.log("Pronto");', 'Pronto', 'Confira os pares de aspas e parênteses antes de copiar novamente o código.'),
  ex('Comente uma finalidade', 'Use um comentário para explicar de onde vêm as duas vagas.', '// A turma recebeu duas vagas extras.\nconsole.log(2);', '2', 'O texto após // é um comentário até o fim da linha.'),
  ex('Execute na pasta certa', 'O arquivo se chama primeiro.js e está na pasta atual. Qual comando o executa?', 'node primeiro.js', 'O terminal mostra as mensagens que primeiro.js escreve.', 'O nome depois de node deve coincidir com o arquivo salvo.'),
  ex('Ligue o arquivo certo', 'Escreva a tag para carregar app.js dessa mesma pasta após a leitura do HTML.', '<script src="app.js" defer></script>', 'O navegador executa app.js e o Console apresenta suas mensagens, se houver.', 'A extensão .js faz parte do caminho. Confira também a grafia.'),
  ex('Crie um cartão de diagnóstico', 'Escreva dois logs que indiquem o arquivo carregado e a quantidade total de kits para três turmas com quatro kits cada.', 'console.log("materiais.js carregado");\nconsole.log(3 * 4);', 'materiais.js carregado\n12', 'O primeiro registro confirma a execução do arquivo. O segundo permite conferir o cálculo isoladamente.'),
], [
  { label: 'JavaScript no VS Code', url: 'https://code.visualstudio.com/docs/nodejs/working-with-javascript' },
  { label: 'Node.js', url: 'https://nodejs.org/' },
]);

const lacos = lesson('lacos', 'Repita tarefas com for, for…of e while', 'Lógica e funções', [
  'Um laço executa a mesma tarefa mais de uma vez. Para mostrar as etapas 1, 2 e 3, você pode guardar a etapa atual em uma variável e avançá-la depois de cada passagem.',
  'Leia for (let etapa = 1; etapa <= 3; etapa += 1) em três partes. Comece no 1. Continue enquanto a etapa for menor ou igual a 3. Some 1 depois de executar o bloco.',
  'Um array é uma lista escrita entre colchetes. Quando você precisa apenas dos itens da lista, for (const item of lista) passa por cada valor na ordem. Quando precisa calcular um total, crie uma variável acumuladora antes do laço e atualize-a dentro dele.',
  'Use while quando a quantidade de passagens depende da evolução de uma condição. Revise como a condição se tornará falsa. Se a variável de controle nunca mudar, o laço pode continuar sem terminar.',
  'Anote os valores antes e depois de cada passagem. Esse rastreio ajuda a localizar erros como imprimir uma vez a mais ou reiniciar um total dentro do bloco.',
], [
  example('Rastreie três passagens', 'let total = 0;\nfor (let etapa = 1; etapa <= 3; etapa += 1) {\n  total += etapa;\n  console.log(etapa, total);\n}', '1 1\n2 3\n3 6', 'Cada linha mostra a etapa e a soma até ali. Quando etapa chega a 4, o bloco já não entra.'),
  example('Some os tempos de estudo', 'const tempos = [10, 15, 5];\nlet minutos = 0;\nfor (const tempo of tempos) {\n  minutos += tempo;\n}\nconsole.log(minutos);', '30', 'O laço passa por 10, 15 e 5. O log fora do bloco mostra apenas o total final.'),
], 'Faça uma tabela com quatro colunas: passagem, valor atual, total anterior e total novo. Use a lista [5, 10, 20] e confirme a previsão executando seu programa.', [
  ex('Conte as passagens', 'Preveja quantos números aparecem de 0 até i < 3.', 'for (let i = 0; i < 3; i += 1) {\n  console.log(i);\n}', '0\n1\n2', 'No valor 3 a condição é falsa.'),
  ex('Ajuste o limite', 'Mude o laço para mostrar 1 até 3, inclusive.', 'for (let i = 1; i <= 3; i += 1) {\n  console.log(i);\n}', '1\n2\n3', '<= inclui o valor final.'),
  ex('Preveja a sequência', 'Avance de 2 em 2 a partir de 2, até 8.', 'for (let i = 2; i <= 8; i += 2) {\n  console.log(i);\n}', '2\n4\n6\n8', 'O incremento pode ser maior que 1.'),
  ex('Conte para trás', 'Mostre a sequência 3, 2, 1 e depois “Já!”.', 'for (let i = 3; i >= 1; i -= 1) {\n  console.log(i);\n}\nconsole.log("Já!");', '3\n2\n1\nJá!', 'Confira se o passo leva a variável em direção ao fim do laço.'),
  ex('Use os nomes', 'Mostre cada nome permitido na lista usando for…of.', 'const nomes = ["Ivo", "Lia"];\nfor (const nome of nomes) {\n  console.log(nome);\n}', 'Ivo\nLia', 'O laço oferece um valor por passagem.'),
  ex('Corrija a soma', 'O total virou 6 em vez de 12 porque a variável foi reiniciada dentro do laço. Onde declará-la?', 'let total = 0;\nfor (const valor of [2, 4, 6]) {\n  total += valor;\n}\nconsole.log(total);', '12', 'Declare total antes do laço para preservar o valor das passagens anteriores.'),
  ex('Conte com condição', 'Conte quantos valores de [2, 7, 5, 9] são maiores que 5.', 'let quantidade = 0;\nfor (const valor of [2, 7, 5, 9]) {\n  if (valor > 5) quantidade += 1;\n}\nconsole.log(quantidade);', '2', 'A condição controla o incremento dentro da repetição.'),
  ex('Pare o while', 'Comece com saldo 6 e subtraia 2 enquanto ele for maior que zero. Mostre a saída final.', 'let saldo = 6;\nwhile (saldo > 0) {\n  saldo -= 2;\n}\nconsole.log(saldo);', '0', 'A subtração faz o saldo se aproximar do fim.'),
  ex('Pule um valor', 'Mostre 1, 2 e 4 de [1, 2, 3, 4], pulando 3 com continue.', 'for (const valor of [1, 2, 3, 4]) {\n  if (valor === 3) continue;\n  console.log(valor);\n}', '1\n2\n4', 'continue segue diretamente para a próxima passagem.'),
  ex('Orce materiais', 'Some a quantidade de itens de três bancadas e mostre “Pedir mais” se o total for menor que 15.', 'let total = 0;\nfor (const quantidade of [2, 5, 6]) {\n  total += quantidade;\n}\nconsole.log(total);\nif (total < 15) console.log("Pedir mais");', '13\nPedir mais', 'Use o resultado do laço como entrada da decisão.'),
], [{ label: 'Laços e iteração (MDN)', url: jsGuide + '/Loops_and_iteration' }]);

const funcoes = lesson('funcoes-escopo', 'Separe tarefas com funções e escopo', 'Lógica e funções', [
  'Uma função recebe dados, desenvolve uma tarefa e pode devolver um valor. Declare-a com function seguido do nome, dos parâmetros entre parênteses e do bloco entre chaves.',
  'Parâmetro é o nome escrito na declaração. Argumento é o valor que você passa na chamada. Em somar(3, 5), 3 e 5 são os argumentos. A função usa esses valores com seus nomes de parâmetro.',
  'return encerra a chamada e envia o resultado para o ponto que chamou a função. Para observar esse resultado, use console.log no ponto de chamada. Uma função que termina sem return explícito devolve undefined.',
  'Escopo indica onde um nome está disponível. Variáveis declaradas com let ou const em um bloco só podem ser lidas naquele bloco e dentro dele. Passe entradas por parâmetro e devolva resultados para facilitar o reaproveitamento.',
  'Uma função também pode ser um valor. (valor) => valor * 2 é uma função de seta com retorno implícito. Se escrever chaves ao redor do corpo, escreva return quando precisar devolver algo.',
], [
  example('Retorne um resultado reutilizável', 'function calcularMinutos(sessao, quantidade) {\n  const total = sessao * quantidade;\n  return total;\n}\n\nconst segunda = calcularMinutos(20, 2);\nconsole.log(segunda + calcularMinutos(15, 1));', '55', 'total é local a cada chamada. O código que chama guarda ou combina o resultado.'),
  example('Compare os escopos', 'const nome = "Lia";\nfunction visitar(nome) {\n  console.log(nome);\n}\nvisitar("Ravi");\nconsole.log(nome);', 'Ravi\nLia', 'Dentro da função, o parâmetro nome identifica o argumento. Fora dela, o mesmo nome indica a constante externa.'),
], 'Escreva uma função que recebe durações de leitura e prática e devolve o total. Chame-a com três pares de valores e use um resultado em uma decisão.', [
  ex('Preveja uma chamada', 'Qual número aparece ao dobrar 7?', 'function dobrar(valor) {\n  return valor * 2;\n}\nconsole.log(dobrar(7));', '14', 'O argumento 7 passa a ser o valor do parâmetro valor nessa chamada.'),
  ex('Complete um retorno', 'Complete a função para devolver o total de minutos de estudo.', 'function total(ler, praticar) {\n  return ler + praticar;\n}\nconsole.log(total(8, 12));', '20', 'A soma fica disponível a quem chama.'),
  ex('Aproveite um retorno', 'Use uma função de dobro para calcular o triplo de 5 como dobro mais o próprio valor.', 'function dobro(n) { return n * 2; }\nconsole.log(dobro(5) + 5);', '15', 'O retorno pode fazer parte de outra expressão.'),
  ex('Corrija o escopo', 'Em vez de tentar ler a variável local resultado fora da função, mostre o valor devolvido.', 'function criarCodigo() {\n  const resultado = 42;\n  return resultado;\n}\nconsole.log(criarCodigo());', '42', 'O nome resultado pertence ao corpo da função.'),
  ex('Use um parâmetro padrão', 'Se ninguém passar o turno, use “manhã”.', 'function turno(nome = "manhã") {\n  return nome;\n}\nconsole.log(turno());\nconsole.log(turno("tarde"));', 'manhã\ntarde', 'O padrão entra quando o argumento é omitido ou vale undefined.'),
  ex('Corrija uma função de seta', 'Acrescente o return em (n) => { n * 3; } e confira com 4.', 'const triplo = (n) => { return n * 3; };\nconsole.log(triplo(4));', '12', 'Quando o corpo possui chaves, o retorno precisa ser explícito.'),
  ex('Encerre cedo', 'Retorne “Falta um nome” para texto só com espaços. Senão, devolva o nome limpo.', 'function nomeLimpo(texto) {\n  const nome = texto.trim();\n  if (!nome) return "Falta um nome";\n  return nome;\n}\nconsole.log(nomeLimpo("   "));\nconsole.log(nomeLimpo(" Lia "));', 'Falta um nome\nLia', 'Um retorno cedo encerra a chamada no caso especial.'),
  ex('Encontre um erro de chamada', 'Uma função foi declarada como total(quantidade, preco). Corrija a chamada para passar 3 e 12.', 'function total(quantidade, preco) { return quantidade * preco; }\nconsole.log(total(3, 12));', '36', 'Mantenha a ordem dos argumentos compatível com os parâmetros.'),
  ex('Componha duas regras', 'Escreva precoFinal(preco) usando desconto(preco) de 20%.', 'function desconto(preco) { return preco * 0.2; }\nfunction precoFinal(preco) { return preco - desconto(preco); }\nconsole.log(precoFinal(50));', '40', 'Dar nome a cada cálculo facilita explicar a regra e reaproveitar o desconto.'),
  ex('Crie uma regra nova', 'Uma oficina aceita de 1 a 4 pessoas por inscrição. Retorne true apenas para quantidades inteiras nessa faixa e experimente o limite e um decimal.', 'function quantidadeValida(quantidade) {\n  return Number.isInteger(quantidade) && quantidade >= 1 && quantidade <= 4;\n}\nconsole.log(quantidadeValida(4), quantidadeValida(2.5));', 'true false', 'Escolha exemplos de borda e valores fora do formato para conferir o comportamento.'),
], [{ label: 'Funções (MDN)', url: jsGuide + '/Functions' }]);



const transformacoes = lesson('transformacoes', 'Transforme, filtre e resuma listas', 'Organização de dados', [
  'Imagine uma lista que guarda título, duração e estado de cada tarefa. O mesmo array pode alimentar uma lista de pendências, uma busca por ID e um resumo de minutos.',
  'Uma função passada a outra função é chamada de callback. map chama seu callback para cada item e guarda o que ele retorna. filter guarda os próprios itens que passam na condição. find devolve o primeiro item que passa ou undefined.',
  'Você pode encadear métodos. Em tarefas.filter(t => !t.feita).map(t => t.titulo), o primeiro passo reduz a lista. O segundo muda cada objeto que sobrou para um título.',
  'reduce recebe o acumulador e o item atual. Devolva o acumulador atualizado a cada passagem. Para somar, comece em zero. Se a coleção estiver vazia, a soma continua zero.',
  'sort muda a lista em que é chamado. Copie com [...valores] se precisar preservar a ordem original. Para ordenar números do menor para o maior, compare com (a, b) => a - b.',
], [
  example('Observe uma lista mudar em duas etapas', 'const itens = [\n  { titulo: "Ler", feita: true },\n  { titulo: "Praticar", feita: false },\n];\nconst pendentes = itens.filter((item) => !item.feita);\nconst nomes = pendentes.map((item) => item.titulo);\nconsole.log(nomes.join(", "));', 'Praticar', 'O filtro recebe objetos e devolve objetos. O mapa pega o título de cada objeto que restou. join une os textos para mostrar no console.'),
  example('Some durações com acumulador', 'const tempos = [15, 25, 10];\nconst total = tempos.reduce((soma, tempo) => soma + tempo, 0);\nconsole.log(total);', '50', 'O acumulador começa em 0 e recebe 15, depois 40, depois 50. Compare com o laço da aula de repetições.'),
], 'Monte uma lista de quatro oficinas, com duração e vagas. Exiba os nomes das que têm vagas e some a duração de duas oficinas que você escolher.', [
  ex('Preveja o tamanho do mapa', 'Quantos itens saem de map em [2, 4, 6] ao dobrar cada número?', 'console.log([2, 4, 6].map((n) => n * 2).length);', '3', 'map devolve um resultado por posição nesse array.'),
  ex('Mude o filtro', 'Mantenha os valores maiores ou iguais a 5.', 'console.log([3, 5, 8].filter((n) => n >= 5).join(", "));', '5, 8', 'O limite 5 participa da lista.'),
  ex('Preveja uma busca sem resultado', 'Busque o valor 9 em [2, 4] usando find.', 'const item = [2, 4].find((n) => n === 9);\nconsole.log(item);', 'undefined', 'Antes de ler uma propriedade do resultado, verifique se encontrou o item.'),
  ex('Corrija o callback', 'Acrescente o retorno perdido na função dentro de filter e mantenha somente pares.', 'const pares = [1, 2, 4].filter((n) => { return n % 2 === 0; });\nconsole.log(pares.join(", "));', '2, 4', 'Com chaves no callback, o retorno precisa ser escrito.'),
  ex('Selecione nomes', 'Transforme [{ nome: "Ana" }, { nome: "Ravi" }] em uma lista de nomes.', 'const pessoas = [{ nome: "Ana" }, { nome: "Ravi" }];\nconsole.log(pessoas.map((pessoa) => pessoa.nome).join(", "));', 'Ana, Ravi', 'map extrai uma propriedade sem modificar os objetos.'),
  ex('Ordene sem perder a origem', 'Mostre a ordem original e depois a ordem numérica de [10, 2, 9].', 'const dados = [10, 2, 9];\nconst ordem = [...dados].sort((a, b) => a - b);\nconsole.log(dados.join(", "));\nconsole.log(ordem.join(", "));', '10, 2, 9\n2, 9, 10', 'Compare as duas linhas e confira o efeito da cópia.'),
  ex('Dê um valor inicial', 'Some o array vazio com reduce.', 'const soma = [].reduce((total, n) => total + n, 0);\nconsole.log(soma);', '0', 'O acumulador permanece no zero inicial.'),
  ex('Busque uma ficha', 'Encontre por id 7 ou mostre “Ficha ausente”.', 'const fichas = [{ id: 1, titulo: "HTML" }];\nconst ficha = fichas.find((item) => item.id === 7);\nconsole.log(ficha ? ficha.titulo : "Ficha ausente");', 'Ficha ausente', 'A expressão condição ? valorA : valorB seleciona o resultado sem acessar uma ficha ausente.'),
  ex('Mantenha todas as fichas', 'Crie uma lista em que somente a tarefa com id 2 muda de feita: false para true.', 'const tarefas = [{ id: 1, feita: false }, { id: 2, feita: false }];\nconst novas = tarefas.map((t) => t.id === 2 ? { ...t, feita: true } : t);\nconsole.log(novas.map((t) => t.feita).join(", "));', 'false, true', 'map conserva a quantidade e copia o objeto que precisa mudar.'),
  ex('Faça um resumo de inscrições', 'Com oficinas de 5, 0 e 2 vagas, mostre quantas podem receber alunos e o total de vagas disponíveis.', 'const oficinas = [{ vagas: 5 }, { vagas: 0 }, { vagas: 2 }];\nconst abertas = oficinas.filter((item) => item.vagas > 0);\nconst total = abertas.reduce((soma, item) => soma + item.vagas, 0);\nconsole.log(abertas.length, total);', '2 7', 'O primeiro número resume oficinas. O segundo resume as vagas nelas.'),
], [{ label: 'Coleções indexadas (MDN)', url: jsGuide + '/Indexed_collections' }]);

const eventos = lesson('eventos-js', 'Acompanhe eventos e a propagação', 'Interação com a página', [
  'Um ouvinte de evento é uma função que o navegador executa quando uma interação acontece. Ao registrar com addEventListener("click", responder), passe a função responder. Escrever responder() chama a função naquele instante.',
  'O navegador passa um objeto evento à função. Clique num botão dentro de uma caixa. evento.target identifica onde o clique começou. Em um ouvinte da caixa, evento.currentTarget aponta para a caixa.',
  'Muitos eventos, como click, passam pelo alvo e sobem pelos elementos ancestrais. Essa fase de propagação é chamada de bubbling. Tanto o botão quanto a caixa podem responder ao mesmo clique.',
  'Delegar significa registrar um ouvinte no elemento que contém os itens da lista. Use evento.target.closest("button[data-acao]") para achar o botão a partir do ponto clicado. Verifique se o botão existe e pertence à lista.',
  'preventDefault impede a ação padrão em eventos que admitem cancelamento. stopPropagation interrompe a passagem do evento para outros elementos. Em menus e formulários, use elementos HTML nativos para que ações de teclado já funcionem.',
], [
  example('Veja o clique subir do botão ao cartão', 'const cartao = document.querySelector("#cartao");\nconst botao = document.querySelector("#acao");\nconst saida = document.querySelector("#saida");\nbotao.addEventListener("click", () => {\n  saida.textContent = "Botão";\n});\ncartao.addEventListener("click", (evento) => {\n  if (evento.target === botao) saida.textContent += " → Cartão";\n});', 'Com #acao dentro de #cartao e #saida após o cartão, clique no botão para ver “Botão → Cartão”.', 'Monte um div com id cartao, um button com id acao dentro dele e um p com id saida depois do cartão.'),
  example('Use um ouvinte para todos os botões da lista', 'const lista = document.querySelector("#opcoes");\nconst escolha = document.querySelector("#escolha");\nlista.addEventListener("click", (evento) => {\n  const botao = evento.target.closest("button[data-acao]");\n  if (!botao || !lista.contains(botao)) return;\n  escolha.textContent = botao.dataset.acao;\n});', 'Em #opcoes, clicar num botão data-acao="Ver agenda" mostra “Ver agenda” em #escolha.', 'Monte um ul id opcoes com li contendo os botões e um p id escolha. O ouvinte continua servindo para botões que forem acrescentados mais tarde.'),
], 'Crie dois botões da lista de oficinas. Mostre a escolha. Insira um terceiro depois de registrar o ouvinte e confira se ele funciona com clique e teclado.', [
  ex('Registre sem chamar', 'Registre a função mostrar em um botão #abrir sem executá-la durante a configuração.', 'function mostrar() { console.log("abriu"); }\ndocument.querySelector("#abrir").addEventListener("click", mostrar);', 'Com button id abrir, aparece “abriu” ao acionar o botão.', 'Passe o nome da função sem parênteses.'),
  ex('Preveja a ordem do clique', 'Combine #botao dentro de #painel e registre um log em cada. Qual é a ordem do clique em #botao?', 'document.querySelector("#botao").addEventListener("click", () => console.log("botão"));\ndocument.querySelector("#painel").addEventListener("click", () => console.log("painel"));', 'botão\npainel', 'Os ouvintes aqui usam a fase padrão. O botão recebe o clique antes do painel.'),
  ex('Identifique alvo e ouvinte', 'Mostre os IDs da origem e de onde o ouvinte foi instalado. Clique no botão #abrir dentro de #painel.', 'document.querySelector("#painel").addEventListener("click", (e) => {\n  console.log(e.target.id, e.currentTarget.id);\n});', 'abrir painel', 'Use um botão com texto direto para garantir que o alvo do exercício seja o botão.'),
  ex('Leia a edição', 'Ao editar input #busca, mostre o texto atual no console.', 'document.querySelector("#busca").addEventListener("input", (e) => {\n  console.log(e.currentTarget.value);\n});', 'Cada edição mostra o valor atual do campo.', 'input responde a edições feitas pela pessoa no campo.'),
  ex('Ignore o espaço entre controles', 'Em #lista, ignore o clique que não veio de um botão.', 'document.querySelector("#lista").addEventListener("click", (e) => {\n  const botao = e.target.closest("button");\n  if (!botao || !e.currentTarget.contains(botao)) return;\n  console.log(botao.textContent.trim());\n});', 'Aparece o nome do botão. Fora dele, o console não recebe mensagem.', 'closest ajuda quando um botão contém outro elemento, como um span.'),
  ex('Leia um dado do HTML', 'Leia data-tipo do botão #restaurar. Use data-tipo="rascunho" no HTML.', 'const botao = document.querySelector("#restaurar");\nconsole.log(botao.dataset.tipo);', 'rascunho', 'dataset apresenta os atributos data-* como propriedades.'),
  ex('Remova o ouvinte certo', 'Registre e remova a mesma função registrar de #teste e acione o botão.', 'const botao = document.querySelector("#teste");\nfunction registrar() { console.log("clique"); }\nbotao.addEventListener("click", registrar);\nbotao.removeEventListener("click", registrar);', 'O clique já não imprime “clique”.', 'A remoção usa a mesma função registrada.'),
  ex('Faça um evento único', 'Use once para que #teste registre somente a primeira ativação.', 'document.querySelector("#teste").addEventListener("click", () => {\n  console.log("primeira ativação");\n}, { once: true });', 'Dois cliques produzem um único log.', 'O navegador remove o ouvinte depois da primeira execução.'),
  ex('Use o teclado', 'Escreva o controle HTML correto para o ouvinte de clique de abrir detalhes.', '<button id="abrir" type="button">Abrir detalhes</button>', 'Com foco, Enter ou Espaço ativa o botão.', 'type="button" evita o envio quando o controle estiver dentro de um formulário.'),
  ex('Crie um seletor de turno', 'Monte #turnos com botões data-turno e um #estado depois. Mostre o turno e permita botões novos.', 'const turnos = document.querySelector("#turnos");\nconst estado = document.querySelector("#estado");\nturnos.addEventListener("click", (e) => {\n  const botao = e.target.closest("button[data-turno]");\n  if (!botao || !turnos.contains(botao)) return;\n  estado.textContent = "Turno: " + botao.dataset.turno;\n});', 'Um botão data-turno="Noite" mostra “Turno: Noite”.', 'A ação continua ligada ao contêiner, mesmo com novos botões.'),
], [{ label: 'Propagação de eventos (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling' }]);


const formularios = lesson('formularios-js', 'Leia, valide e confirme formulários', 'Interação com a página', [
  'Um formulário junta campos e uma ação de envio. Ligue um label visível a cada campo com for no rótulo e id no input. Dê ao botão de envio o tipo submit.',
  'O navegador aplica regras como required, minlength e type="email". Se algum campo estiver inválido, o envio normal fica bloqueado e o navegador pode mostrar uma orientação.',
  'Escute submit no form para tratar clique e teclado pelo mesmo caminho. Chame evento.preventDefault() em uma demonstração local. Depois leia campo.value, reduza espaços externos com trim e valide as regras da atividade.',
  'Use uma mensagem perto do campo para explicar o que corrigir. Um elemento com role="status" informa mudanças como uma confirmação. Use texto claro quando algo der errado e devolva o foco ao campo que precisa de ajuste.',
  'Uma página pode orientar o preenchimento e validar formatos. Se houver um servidor que receba os dados, ele também precisa verificar as regras. Os exemplos desta aula não enviam inscrições.',
], [
  example('Valide uma escolha no formulário', 'const form = document.querySelector("#oficina");\nconst nome = document.querySelector("#nome");\nconst mensagem = document.querySelector("#mensagem");\nform.addEventListener("submit", (evento) => {\n  evento.preventDefault();\n  const pessoa = nome.value.trim();\n  if (pessoa.length < 2) {\n    mensagem.textContent = "Digite pelo menos dois caracteres.";\n    nome.focus();\n    return;\n  }\n  mensagem.textContent = "Pronto, " + pessoa + "!";\n});', 'Com os controles de apoio, “ Lila ” mostra “Pronto, Lila!” e um único caractere recebe orientação.', 'Em form id oficina, use input id nome com rótulo e required. Coloque um p id mensagem com role status após o formulário.'),
  example('Leia os campos pelo nome', 'const form = document.querySelector("#preferencias");\nconst saida = document.querySelector("#resumo");\nform.addEventListener("submit", (evento) => {\n  evento.preventDefault();\n  const dados = new FormData(form);\n  saida.textContent = "Turno: " + dados.get("turno");\n});', 'Selecionar “manhã” e enviar mostra “Turno: manhã”.', 'Monte form id preferencias com select name turno, opções manhã e tarde, botão de envio e p id resumo como saída. FormData lê pelo atributo name.'),
], 'Monte uma inscrição local com título, rótulo, um turno e uma confirmação. Envie com Enter, teste um nome de um caractere e confirme que a página indica como corrigir.', [
  ex('Relacione rótulo e campo', 'Monte um rótulo para o campo apelido e marque-o como obrigatório.', '<label for="apelido">Apelido</label>\n<input id="apelido" name="apelido" required>', 'O campo tem uma pergunta associada e exige preenchimento em formulário.', 'for e id precisam conter o mesmo texto. name serve à leitura dos dados.'),
  ex('Informe o tipo do campo', 'Adicione um campo de e-mail com rótulo e regra nativa de formato.', '<label for="email">E-mail</label>\n<input id="email" name="email" type="email" required>', 'Dentro do formulário, o navegador exige valor e verifica o formato de e-mail.', 'Um formato válido não comprova que o endereço existe.'),
  ex('Preveja o texto limpo', 'Mostre a quantidade de caracteres depois de limpar "  Ana  ".', 'console.log("  Ana  ".trim().length);', '3', 'trim remove espaços das pontas, mantendo o conteúdo central.'),
  ex('Rejeite um valor curto', 'Verifique se o apelido de exemplo tem pelo menos 2 caracteres úteis.', 'const apelido = " A ".trim();\nconsole.log(apelido.length >= 2);', 'false', 'Valide o valor após remover espaços externos.'),
  ex('Corrija o envio', 'Com formulário #cadastro, troque o ouvinte do botão por um que também trate Enter.', 'const form = document.querySelector("#cadastro");\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  console.log("Envio tratado");\n});', 'Num formulário válido, Enter ou clique no botão de envio mostra “Envio tratado”.', 'Escute submit no form. Assim preserva as maneiras nativas de envio.'),
  ex('Leia o atributo certo', 'O select tem id periodo e name turno. Leia seu valor via FormData em #cadastro.', 'const form = document.querySelector("#cadastro");\nconst dados = new FormData(form);\nconsole.log(dados.get("turno"));', 'Mostra o valor selecionado de turno, por exemplo “tarde”.', 'FormData procura pelo name e não pelo id.'),
  ex('Indique uma confirmação', 'Crie uma região inicialmente vazia para a mensagem assíncrona de confirmação.', '<p id="confirmacao" role="status"></p>', 'A região pode anunciar uma confirmação quando seu texto mudar.', 'Deixe a região no DOM antes de atualizar seu texto.'),
  ex('Valide quantidade de vagas', 'Em um trecho de função, aceite uma quantidade inteira de 1 a 4. Teste entrada vazia e 4.', 'function valida(texto) {\n  const n = Number(texto);\n  return Number.isInteger(n) && n >= 1 && n <= 4;\n}\nconsole.log(valida(""), valida("4"));', 'false true', 'A condição inferior rejeita o zero resultante da string vazia.'),
  ex('Use uma ação auxiliar', 'Crie um botão Ajuda dentro do formulário sem provocar envio.', '<button type="button">Ajuda</button>', 'O botão pode receber foco e clique sem enviar o formulário.', 'A ajuda e o envio têm finalidades diferentes.'),
  ex('Dê retorno para os dois casos', 'Escreva mensagemDeVagas que recomenda ajuste para valores inválidos e confirma uma reserva de 2. Use-a como regra do formulário.', 'function mensagemDeVagas(texto) {\n  const vagas = Number(texto);\n  if (!Number.isInteger(vagas) || vagas < 1 || vagas > 4) return "Informe de 1 a 4 vagas.";\n  return "Reserva local: " + vagas;\n}\nconsole.log(mensagemDeVagas("7"));\nconsole.log(mensagemDeVagas("2"));', 'Informe de 1 a 4 vagas.\nReserva local: 2', 'Isole a regra para comparar saídas antes de ligá-la aos elementos.'),
], [{ label: 'Validação de formulários (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation' }]);

const modulos = lesson('modulos-js', 'Organize arquivos com módulos', 'Aplicações no navegador', [
  'Quando o programa cresce, funções de cálculo, dados e elementos da página podem ocupar arquivos diferentes. Comece separando por responsabilidade. Exporte apenas as partes que outro arquivo precisa usar.',
  'Em um módulo, export permite disponibilizar um valor nomeado. import { calcular } from "./agenda.js" pede uma exportação chamada calcular. ./ aponta para a pasta do arquivo que faz a importação.',
  'No navegador, carregue o módulo principal com uma tag script que indique type="module". Faça o experimento com um servidor local aberto na pasta do projeto. Confira no painel Rede se o navegador recebeu os arquivos JavaScript.',
  'Você também pode importar com outro nome usando as. Use isso para evitar conflito quando dois módulos exportam nomes iguais. Mantenha a função original no seu arquivo e escolha o nome local pela finalidade.',
  'Uma mensagem que cita nome exportado geralmente indica diferença entre import e export. Um erro de arquivo não encontrado pede que você confira o caminho e a extensão antes de mudar a lógica.',
], [
  example('Exporte duas regras de agenda', 'export function totalMinutos(sessoes, minutosPorSessao) {\n  return sessoes * minutosPorSessao;\n}\n\nexport const metaMinutos = 60;', 'agenda.js disponibiliza totalMinutos e metaMinutos.', 'Salve como agenda.js na mesma pasta de app.js. Uma exportação torna um nome disponível para importação.', 'agenda.js'),
  example('Importe as regras no arquivo principal', 'import { totalMinutos, metaMinutos } from "./agenda.js";\n\nconst estudo = totalMinutos(3, 25);\nconsole.log(estudo >= metaMinutos ? "Meta cumprida" : "Falta estudar");', 'Meta cumprida', 'Salve este trecho como app.js e os exports do exemplo anterior como agenda.js. Em index.html, carregue um script type="module" cujo src é "./app.js". Abra a página pelo servidor local e procure a mensagem no console do navegador.', 'app.js'),
], 'Separe em um arquivo de agenda a regra que calcula minutos de estudo. Em outro, aplique a regra a um plano semanal e confira se a meta foi atingida.', [
  ex('Exporte um limite', 'Disponibilize o limite de 4 vagas de um arquivo vagas.js.', 'export const limite = 4;', 'O nome limite fica disponível para importação.', 'A palavra export vem antes da declaração que você quer compartilhar.'),
  ex('Importe o limite', 'Em app.js na mesma pasta de vagas.js, importe o limite do exemplo anterior e mostre o valor.', 'import { limite } from "./vagas.js";\nconsole.log(limite);', '4', 'O nome entre chaves coincide com a exportação.'),
  ex('Rebatize o valor local', 'Importe limite com o nome local maximoPorTurno.', 'import { limite as maximoPorTurno } from "./vagas.js";\nconsole.log(maximoPorTurno);', '4', 'O módulo de origem continua exportando limite.'),
  ex('Corrija o ponto de partida', 'Em index.html, corrija a tag que carrega app.js e encontra um import.', '<script type="module" src="./app.js"></script>', 'O navegador interpreta app.js como módulo.', 'O atributo type define a forma de carregar e interpretar o arquivo.'),
  ex('Ajuste o caminho relativo', 'app.js está na raiz e vagas.js em util/; escreva o caminho correto na importação.', 'import { limite } from "./util/vagas.js";\nconsole.log(limite);', '4 quando util/vagas.js exporta limite = 4.', 'O caminho começa na pasta do módulo que faz a importação.'),
  ex('Corrija uma exportação ausente', 'app.js busca dobro. Exporte a função do módulo matematica.js.', 'export function dobro(valor) {\n  return valor * 2;\n}', 'Outros módulos podem importar dobro pelo nome.', 'Sem export, o nome existe apenas dentro do módulo.'),
  ex('Preserve uma regra privada', 'Deixe taxa interna e exporte apenas total em taxas.js.', 'const taxa = 4;\nexport function total(valor) {\n  return valor + taxa;\n}', 'Uma chamada a total(10) devolve 14. Apenas total é exportado.', 'Compartilhe o comportamento necessário e mantenha seus detalhes locais.'),
  ex('Reconheça uma exportação padrão', 'O arquivo cartao.js contém export default function montar(). Importe-a como montarCartao.', 'import montarCartao from "./cartao.js";', 'O valor exportado como padrão recebe o nome local montarCartao.', 'A importação padrão não usa chaves.'),
  ex('Depure uma importação', 'Se agenda.js exporta metaMinutos, corrija import { meta } from "./agenda.js".', 'import { metaMinutos as meta } from "./agenda.js";\nconsole.log(meta);', '60 com o módulo do exemplo.', 'Use o nome exportado antes do as.'),
  ex('Divida um problema novo', 'Crie formatarDuracao em duracao.js para produzir “30 min” a partir de 30. Em app.js, importe e confira com outro valor.', '//! arquivo duracao.js\nexport function formatarDuracao(minutos) {\n  return minutos + " min";\n}\n\n//! arquivo app.js\nimport { formatarDuracao } from "./duracao.js";\nconsole.log(formatarDuracao(45));', '45 min', 'Copie cada trecho apenas para o arquivo indicado. A regra pode ser reutilizada em outros módulos.'),
], [{ label: 'Módulos JavaScript (MDN)', url: jsGuide + '/Modules' }]);


const assincrono = lesson('async-js', 'Busque dados e trate espera, vazio e erro', 'Aplicações no navegador', [
  'Uma busca na rede demora. Uma Promise representa um resultado que ainda pode chegar ou falhar. Enquanto a página espera, o navegador continua livre para responder a outras interações.',
  'Uma função async devolve uma Promise. Dentro dela, await espera o resultado da operação naquela função. Para aproveitar o valor retornado em outra função async, use await no ponto de chamada.',
  'fetch pede um recurso e entrega uma resposta. Confira resposta.ok antes de chamar resposta.json(). Um HTTP 404 pode chegar como resposta da rede sem rejeitar a Promise. Já uma falha de conexão pode rejeitá-la.',
  'JSON é um formato de texto. Após converter com resposta.json(), confirme se o valor tem o formato esperado. Uma resposta válida também pode trazer uma lista vazia. Nesse caso, mostre uma mensagem própria para dados vazios.',
  'Use try/catch para tratar uma operação que pode falhar. Coloque a mensagem de carregamento antes do await e atualize a tela no sucesso ou no erro. Use finally para reativar o botão tanto no sucesso quanto na falha.',
], [
  example('Compare a ordem antes e depois de await', 'async function listar() {\n  console.log("Busca iniciada");\n  const dados = await Promise.resolve(["HTML", "CSS"]);\n  console.log(dados.join(", "));\n}\n\nlistar();\nconsole.log("O restante do programa continua");', 'Busca iniciada\nO restante do programa continua\nHTML, CSS', 'A continuação depois de await ocorre mais tarde, mesmo quando a Promise do exemplo já está resolvida.'),
  example('Busque oficinas em um arquivo JSON', 'const botao = document.querySelector("#buscar");\nconst estado = document.querySelector("#estado");\nbotao.addEventListener("click", async () => {\n  botao.disabled = true;\n  estado.textContent = "Buscando oficinas…";\n  try {\n    const resposta = await fetch("./oficinas.json");\n    if (!resposta.ok) throw new Error("HTTP " + resposta.status);\n    const oficinas = await resposta.json();\n    if (!Array.isArray(oficinas) || !oficinas.every((nome) => typeof nome === "string")) {\n      throw new Error("Formato inesperado");\n    }\n    estado.textContent = oficinas.length ? oficinas.join(", ") : "Ainda não há oficinas.";\n  } catch (erro) {\n    console.error(erro);\n    estado.textContent = "Não foi possível buscar. Tente novamente.";\n  } finally {\n    botao.disabled = false;\n  }\n});', 'Ao clicar, a página indica espera e depois mostra oficinas, lista vazia ou falha.', 'Sirva index.html com button id buscar e p id estado role status. Crie oficinas.json ao lado dele com ["Robótica", "Astronomia"]. Experimente [] e um caminho incorreto.'),
], 'Mostre quatro estados da busca em sua página: antes do primeiro clique, durante a espera, com uma lista válida vazia e após um erro. Use o painel Rede para investigar o erro.', [
  ex('Preveja o resultado resolvido', 'Use uma função assíncrona para retornar “pronto” e leia o valor com then.', 'async function preparar() { return "pronto"; }\npreparar().then((valor) => console.log(valor));', 'pronto', 'then recebe o valor quando a Promise é cumprida.'),
  ex('Espere um valor', 'Aguarde Promise.resolve(3) dentro de async e mostre seu dobro.', 'async function calcular() {\n  const valor = await Promise.resolve(3);\n  console.log(valor * 2);\n}\ncalcular();', '6', 'Depois de await, valor é o número 3.'),
  ex('Mostre a espera na hora certa', 'Use promises para mostrar “carregando” antes de await e “pronto” depois.', 'async function carregar() {\n  console.log("carregando");\n  await Promise.resolve();\n  console.log("pronto");\n}\ncarregar();', 'carregando\npronto', 'Uma interface pode atualizar sua mensagem antes da operação demorada.'),
  ex('Detecte HTTP 404', 'Com uma resposta simulada 404, mostre se ela é ok e seu status.', 'const resposta = new Response(null, { status: 404 });\nconsole.log(resposta.ok, resposta.status);', 'false 404', 'Response cria um objeto de demonstração sem usar a rede.'),
  ex('Converta um corpo JSON', 'Leia ["HTML"] de uma resposta simulada e mostre o primeiro elemento.', 'async function ler() {\n  const resposta = new Response(\'["HTML"]\');\n  const dados = await resposta.json();\n  console.log(dados[0]);\n}\nler();', 'HTML', 'json() devolve uma Promise com o valor convertido do corpo.'),
  ex('Distinga lista vazia de falha', 'Para [] convertido corretamente, mostre “Sem oficinas”.', 'const oficinas = JSON.parse("[]");\nconsole.log(oficinas.length ? oficinas.join(", ") : "Sem oficinas");', 'Sem oficinas', 'O texto é JSON válido. Uma busca sem itens pode ser um sucesso.'),
  ex('Trate um JSON inválido', 'Tente ler o texto "{", capturando o erro e mostrando uma orientação.', 'try {\n  JSON.parse("{");\n} catch {\n  console.log("Formato inválido");\n}', 'Formato inválido', 'O bloco catch oferece um caminho alternativo para o erro.'),
  ex('Termine o estado de espera', 'Simule uma falha e mostre que o bloco finally executou.', 'try {\n  throw new Error("Falha");\n} catch {\n  console.log("Erro tratado");\n} finally {\n  console.log("Busca encerrada");\n}', 'Erro tratado\nBusca encerrada', 'Reative um botão em finally quando todos os resultados precisarem dessa ação.'),
  ex('Valide o formato', 'Recuse o objeto JSON {"nome":"Lia"} quando espera uma lista.', 'const dados = JSON.parse(\'{"nome":"Lia"}\');\nconsole.log(Array.isArray(dados) ? "Lista recebida" : "Formato inesperado");', 'Formato inesperado', 'Um objeto válido não satisfaz a regra de que os dados precisam ser um array.'),
  ex('Construa um resumo de rede', 'Em um teste local, crie uma função async que leia a resposta HTTP e devolva uma mensagem para sucesso com itens, sucesso vazio, erro HTTP e falha de formato.', 'async function resumo(resposta) {\n  if (!resposta.ok) return "Erro HTTP " + resposta.status;\n  try {\n    const dados = await resposta.json();\n    if (!Array.isArray(dados)) return "Formato inesperado";\n    return dados.length ? "Itens: " + dados.length : "Sem itens";\n  } catch {\n    return "Formato inesperado";\n  }\n}\nresumo(new Response("[1,2]")).then(console.log);\nresumo(new Response("[]")).then(console.log);\nresumo(new Response(null, { status: 500 })).then(console.log);\nresumo(new Response("{")).then(console.log);', 'Mensagens das quatro chamadas: “Itens: 2”, “Sem itens”, “Erro HTTP 500” e “Formato inesperado”. A ordem dos logs pode variar.', 'A função recebe uma resposta. No código que chama fetch, um catch externo também precisa lidar com falha de conexão.'),
], [{ label: 'Usando Fetch (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' }]);

export const javascriptBook = {
  id: 'javascript',
  title: 'JavaScript: páginas que respondem',
  subtitle: 'Da primeira variável a um projeto interativo com HTML, CSS e JavaScript.',
  lessons: [
    ambiente,

    lesson('fundamentos', 'Dados, variáveis e expressões', 'Primeiros passos', [
      'Você precisa mostrar o nome de uma pessoa e sua pontuação. Guarde o nome como texto, também chamado string, e os pontos como número. Coloque textos entre aspas e escreva números sem aspas.',
      'Use const para associar um nome a um valor que não receberá nova atribuição. Escreva let quando esse nome puder receber outro valor. Em pontos = pontos + 3, o programa lê o valor atual, soma 3 e guarda o resultado no mesmo nome.',
      'Uma expressão é um trecho que produz um valor. Em 2 * 15 + 4, a multiplicação acontece antes da soma. Use parênteses para indicar outra ordem. O operador % obtém o resto de uma divisão inteira.',
      'O operador + também junta textos. Compare "14" + 2, que resulta em "142", com Number("14") + 2, que resulta em 16. Use typeof para saber o tipo e Number.isNaN quando precisar identificar uma conversão que falhou.',
      'Um booleano é true ou false. >= compara dois valores e inclui o limite. === verifica igualdade sem converter o tipo. Por exemplo, "16" === 16 resulta em false.',
      'Uma string entre crases pode incluir valores na forma ${expressao}. No primeiro exemplo, ${nome} e ${pontos} calculam seus valores no momento em que a frase é criada.',
    ], [
      example('Texto e número', 'const nome = "Lia";\nconst pontos = 12;\nconsole.log(`${nome} fez ${pontos} pontos.`);', 'Lia fez 12 pontos.', 'A crase permite inserir valores em um texto com ${...}.'),
      example('Uma comparação', 'const idade = 16;\nconsole.log(idade >= 18);', 'false', 'A comparação produz um valor lógico: true ou false.'),
    ], 'Altere nome e pontos em script.js no VS Code. Antes de executar `node script.js` no terminal integrado, diga qual frase espera ver.', [
      ex('Mostre uma saudação', 'Crie uma constante chamada nome com “Ravi” e mostre uma saudação no console.', 'const nome = "Ravi";\nconsole.log(`Olá, ${nome}!`);', 'Olá, Ravi!', 'A constante guarda o texto. O template string combina a saudação e o valor.'),
      ex('Some dois números', 'Guarde 8 e 5 em duas constantes e mostre a soma.', 'const primeiro = 8;\nconst segundo = 5;\nconsole.log(primeiro + segundo);', '13', 'O operador + soma números. O código mantém os dados em nomes que explicam sua função.'),
      ex('Atualize um placar', 'Comece com 10 pontos e acrescente 3 usando uma variável que pode mudar.', 'let pontos = 10;\npontos = pontos + 3;\nconsole.log(pontos);', '13', 'Como o valor será reatribuído, let é adequado. A expressão lê o valor anterior e soma 3.'),
      ex('Calcule uma média simples', 'Calcule a média das notas 7 e 9.', 'const media = (7 + 9) / 2;\nconsole.log(media);', '8', 'Os parênteses deixam claro que a soma deve acontecer antes da divisão.'),
      ex('Monte uma mensagem', 'Use nome “Bia” e atividade “robótica” para montar uma frase com template string.', 'const pessoa = "Bia";\nconst atividade = "robótica";\nconsole.log(`${pessoa} escolheu ${atividade}.`);', 'Bia escolheu robótica.', 'Cada ${...} é substituído pelo valor da variável.'),
      ex('Converta uma entrada', 'Uma entrada de formulário chega como texto “14”. Converta-a para número e some 2.', 'const idadeDigitada = "14";\nconst idade = Number(idadeDigitada);\nconsole.log(idade + 2);', '16', 'Number transforma um texto numérico em número. Sem a conversão, + poderia juntar textos.'),
      ex('Compare valores', 'Guarde 18 em idade e verifique se a pessoa tem pelo menos 16 anos.', 'const idade = 18;\nconsole.log(idade >= 16);', 'true', 'O operador >= inclui o limite 16 e retorna um booleano.'),
      ex('Descubra o tipo', 'Mostre o tipo de dado do valor true.', 'console.log(typeof true);', 'boolean', 'typeof ajuda a observar o tipo de um valor durante a aprendizagem e a depuração.'),
      ex('Calcule o restante', 'Há 17 cartões para repartir em grupos de 5. Mostre quantos sobram.', 'console.log(17 % 5);', '2', '% calcula o resto da divisão inteira.'),
      ex('Combine os conceitos', 'Calcule o preço de 2 ingressos de 15 reais e uma taxa única de 4 reais. Mostre o total formatado.', 'const quantidade = 2;\nconst preco = 15;\nconst taxa = 4;\nconst total = quantidade * preco + taxa;\nconsole.log(`Total: R$ ${total.toFixed(2)}`);', 'Total: R$ 34.00', 'A multiplicação calcula os ingressos; depois a taxa é somada. toFixed formata casas decimais como texto, mas dinheiro real exige cuidado adicional com centavos inteiros.'),
    ], [{ label: 'Guia de JavaScript (MDN)', url: jsGuide }]),

    funcoes,

    lesson('decisoes_funcoes', 'Condições, funções e formulários', 'Lógica no navegador', [
      'Uma condição permite escolher um caminho. Em if (nota >= 6), o bloco seguinte é executado quando a expressão é verdadeira. Se ela for falsa, o bloco else é executado quando existe.',
      'Use === para igualdade estrita e !== para diferença estrita. Teste os limites: se a regra aceita a idade 16, confira 15, 16 e 17.',
      'Combine comparações com && para exigir as duas condições ou || para aceitar pelo menos uma delas. ! inverte o resultado lógico. Leia cada teste em voz alta antes de combiná-los.',
      'Uma função dá nome a uma tarefa. Parâmetros recebem dados e return devolve um resultado. No cálculo de desconto, verifique o valor retornado antes de usá-lo em uma decisão.',
      'Um campo pode conter apenas espaços ou um número inválido. trim limpa as extremidades do texto. Number.isFinite ajuda a conferir a conversão. Como Number("") dá zero, verifique a entrada vazia separadamente.',
      'O exemplo de formulário antecipa o que faremos no DOM. Para acompanhar no navegador, use um input com id nome. Nos exercícios de lógica, escolha valores escritos diretamente no código.',
    ], [
      example('Função que calcula', 'function calcularDesconto(preco, percentual) {\n  return preco * percentual / 100;\n}\nconsole.log(calcularDesconto(80, 10));', '8', 'A função retorna o valor do desconto, sem decidir como ele será apresentado.'),
      example('Verifique campo vazio', 'const nome = document.querySelector("#nome").value.trim();\nif (nome === "") {\n  console.log("Digite seu nome.");\n} else {\n  console.log(`Olá, ${nome}!`);\n}', 'Mostra uma orientação para texto vazio; caso contrário, cumprimenta.', 'trim remove espaços nas extremidades antes da comparação.'),
    ], 'Pense em dois casos para um formulário: um válido e outro incompleto. Escreva a regra em linguagem comum antes do código.', [
      ex('Classifique uma nota', 'Mostre “Aprovado” para nota a partir de 6; caso contrário, “Revisar”.', 'const nota = 7;\nif (nota >= 6) {\n  console.log("Aprovado");\n} else {\n  console.log("Revisar");\n}', 'Aprovado', 'O limite foi incluído com >=. Teste também nota 6 e nota 5.'),
      ex('Valide um texto', 'Verifique se o nome contém algum caractere depois de remover espaços externos.', 'const nome = "   Ana   ".trim();\nconsole.log(nome.length > 0);', 'true', 'trim evita considerar espaços sozinhos como um nome preenchido.'),
      ex('Crie uma função de dobro', 'Escreva dobrar(valor), que devolve o dobro do argumento.', 'function dobrar(valor) {\n  return valor * 2;\n}\nconsole.log(dobrar(6));', '12', 'return envia o resultado para quem chamou a função.'),
      ex('Use um retorno em decisão', 'Crie obterSituacao(idade), que devolve “Maior de idade” ou “Menor de idade”.', 'function obterSituacao(idade) {\n  if (idade >= 18) return "Maior de idade";\n  return "Menor de idade";\n}\nconsole.log(obterSituacao(17));', 'Menor de idade', 'Cada chamada recebe sua própria idade. O primeiro return encerra a função.'),
      ex('Converta com cuidado', 'Receba o texto “abc”, converta para número e reconheça que o resultado é inválido.', 'const quantidade = Number("abc");\nif (Number.isNaN(quantidade)) {\n  console.log("Digite um número válido.");\n}', 'Digite um número válido.', 'Number.isNaN detecta o valor especial NaN que indica conversão numérica inválida.'),
      ex('Valide limite de idade', 'Crie uma função que devolve true apenas para uma idade numérica entre 0 e 120, inclusive.', 'function idadeValida(idade) {\n  return Number.isInteger(idade) && idade >= 0 && idade <= 120;\n}\nconsole.log(idadeValida(25));', 'true', 'A condição exige inteiro e aplica os dois limites.'),
      ex('Calcule um total', 'Crie calcularTotal(preco, quantidade). Retorne null para preço inválido ou quantidade que não seja um inteiro não negativo.', 'function calcularTotal(preco, quantidade) {\n  if (!Number.isFinite(preco) || preco < 0 || !Number.isInteger(quantidade) || quantidade < 0) return null;\n  return preco * quantidade;\n}\nconsole.log(calcularTotal(12, 3));\nconsole.log(calcularTotal("abc", 3));', '36\nnull', 'Number.isFinite garante que o preço recebido seja um número válido para o cálculo.'),
      ex('Mostre mensagem por formulário', 'Ao enviar #inscricao, leia #email e escreva um estado simples. Considere campo vazio.', 'document.querySelector("#inscricao").addEventListener("submit", (evento) => {\n  evento.preventDefault();\n  const email = document.querySelector("#email").value.trim();\n  const estado = document.querySelector("#estado");\n  estado.textContent = email ? "Confira seu e-mail." : "Informe seu e-mail.";\n});', 'O estado depende de o campo conter texto.', 'A condição curta funciona, mas um formulário real também deve usar label, type=email e validação de servidor.'),
      ex('Evite repetir uma regra', 'Use uma função podeParticipar que recebe idade e autorização. Exija idade >= 16 ou autorização verdadeira.', 'function podeParticipar(idade, autorizacao) {\n  return idade >= 16 || autorizacao === true;\n}\nconsole.log(podeParticipar(14, true));', 'true', '|| significa “ou”. A decisão fica reunida em uma função com nome claro.'),
      ex('Combine função e formulário', 'Leia o preço em texto, rejeite vazio ou conversão inválida e mostre preço com duas casas.', 'function formatarPreco(texto) {\n  const entrada = texto.trim();\n  const valor = Number(entrada);\n  if (entrada === "" || !Number.isFinite(valor) || valor < 0) return "Confira o preço.";\n  return `R$ ${valor.toFixed(2)}`;\n}\nconsole.log(formatarPreco("19.9"));\nconsole.log(formatarPreco(" "));', 'R$ 19.90\nConfira o preço.', 'A verificação de entrada vazia evita aceitar zero por engano. Em um sistema de pagamento, use regras próprias para trabalhar em centavos.'),
    ], [{ label: 'Funções em JavaScript (MDN)', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Functions' }]),

    lacos,

    lesson('colecoes', 'Arrays, objetos e transformação de dados', 'Organização de dados', [
      'Um array mantém valores em sequência. Em ["Lia", "Ravi"], o índice 0 aponta para Lia e o índice 1 aponta para Ravi. length representa a quantidade de itens. Ler o índice 2 nesse array devolve undefined.',
      'Um objeto organiza valores por nome. Cada par chave: valor descreve uma propriedade. Em { titulo: "Ler", feita: false }, leia a tarefa com tarefa.titulo e consulte seu estado com tarefa.feita.',
      'É comum formar um array de objetos quando cada item guarda mais de uma informação. Um id estável permite localizar uma tarefa mesmo depois de reordenar a lista ou mudar o título.',
      'Alterar uma propriedade muda o objeto existente. Se quiser preservar a versão anterior, pode criar um novo objeto com { ...tarefa, feita: true }. Os três pontos copiam as propriedades do primeiro nível.',
      'Os mesmos três pontos em [...tarefas, nova] montam uma lista nova com os itens anteriores e o novo. Objetos internos ainda são compartilhados. Para alterar só um, copie também o objeto correspondente.',
      'Um método é uma função encontrada em um valor. map transforma cada item e filter escolhe quais itens ficam. Compare os dois exemplos e observe se muda a quantidade ou o formato dos dados.',
    ], [
      example('Percorra com map', 'const nomes = ["Lia", "Ravi"];\nconst mensagens = nomes.map((nome) => `Olá, ${nome}!`);\nconsole.log(mensagens);', '["Olá, Lia!", "Olá, Ravi!"]', 'map produz um novo array com o resultado de cada chamada.'),
      example('Filtre tarefas', 'const tarefas = [\n  { titulo: "Ler", feita: true },\n  { titulo: "Praticar", feita: false },\n];\nconsole.log(tarefas.filter((tarefa) => !tarefa.feita));', 'Um array com a tarefa “Praticar”.', 'filter mantém os itens para os quais a função retorna true.'),
    ], 'Escolha três tarefas e anote quais campos cada uma precisa ter antes de montar o array.', [
      ex('Leia uma posição', 'Mostre o segundo nome do array [“Lia”, “Ravi”, “Bia”].', 'const nomes = ["Lia", "Ravi", "Bia"];\nconsole.log(nomes[1]);', 'Ravi', 'Como índices começam em zero, a segunda posição é 1.'),
      ex('Conte itens', 'Mostre a quantidade de cores em [“azul”, “verde”].', 'const cores = ["azul", "verde"];\nconsole.log(cores.length);', '2', 'length conta itens; não é necessário percorrer o array.'),
      ex('Adicione um item sem alterar o original', 'Crie um novo array juntando “Matemática” a uma lista de dois livros.', 'const livros = ["HTML", "CSS"];\nconst atualizados = [...livros, "Matemática"];\nconsole.log(atualizados);', '["HTML", "CSS", "Matemática"]', 'O spread copia os itens para um novo array antes de acrescentar o título.'),
      ex('Transforme os valores', 'Converta [2, 4, 6] em [4, 8, 12] usando map.', 'const valores = [2, 4, 6];\nconst dobrados = valores.map((valor) => valor * 2);\nconsole.log(dobrados);', '[4, 8, 12]', 'map preserva a quantidade e cria um resultado para cada item.'),
      ex('Filtre números', 'Mantenha somente números acima de 5 em [3, 7, 9].', 'const valores = [3, 7, 9];\nconst maiores = valores.filter((valor) => valor > 5);\nconsole.log(maiores);', '[7, 9]', 'A função de filter responde true ou false para cada valor.'),
      ex('Procure um objeto', 'Encontre no array de alunos o objeto cujo id é 2.', 'const alunos = [{ id: 1, nome: "Lia" }, { id: 2, nome: "Ravi" }];\nconst aluno = alunos.find((item) => item.id === 2);\nconsole.log(aluno.nome);', 'Ravi', 'find retorna o primeiro item correspondente ou undefined se não encontrar.'),
      ex('Atualize um objeto com cópia', 'Aumente prioridade de uma tarefa para 2 sem modificar o objeto original.', 'const tarefa = { titulo: "Estudar", prioridade: 1 };\nconst atualizada = { ...tarefa, prioridade: 2 };\nconsole.log(atualizada);', '{ titulo: "Estudar", prioridade: 2 }', 'O spread cria uma cópia rasa e a propriedade escrita depois substitui o valor anterior.'),
      ex('Ordene sem surpresa', 'Crie uma nova lista com os números 9, 2 e 10 em ordem crescente.', 'const valores = [9, 2, 10];\nconst ordenados = [...valores].sort((a, b) => a - b);\nconsole.log(ordenados);', '[2, 9, 10]', 'sort altera o array original. A cópia e a função de comparação numérica evitam os dois problemas comuns.'),
      ex('Some uma coleção', 'Some as durações 20, 15 e 25 usando reduce, começando em zero.', 'const duracoes = [20, 15, 25];\nconst total = duracoes.reduce((soma, valor) => soma + valor, 0);\nconsole.log(total);', '60', 'reduce acumula um resultado. O valor inicial 0 torna explícita a soma de uma lista vazia.'),
      ex('Combine transformação e filtro', 'A partir de [{titulo:“Ler”,feita:true},{titulo:“Praticar”,feita:false}], obtenha apenas os títulos não concluídos.', 'const tarefas = [{ titulo: "Ler", feita: true }, { titulo: "Praticar", feita: false }];\nconst pendentes = tarefas.filter((item) => !item.feita).map((item) => item.titulo);\nconsole.log(pendentes);', '["Praticar"]', 'Primeiro a seleção reduz a lista; depois map converte os objetos em títulos.'),
    ], [{ label: 'Guia de JavaScript (MDN)', url: jsGuide }]),

    transformacoes,

    lesson('dom', 'Selecione elementos e reaja a eventos', 'Interação com a página', [
      'O navegador organiza o HTML como uma árvore chamada DOM. O documento contém elementos, e um elemento pode conter outros. As Ferramentas do Desenvolvedor mostram essa árvore na aba Elementos.',
      'document.querySelector recebe um seletor CSS. "#saudar" procura por id; ".cartao" procura por classe. O método devolve o primeiro elemento encontrado ou null, caso não encontre nenhum.',
      'Antes de ler uma propriedade de um elemento, confira se ele existe e se o HTML já foi lido. Se querySelector retornar null, procure por uma diferença de nome ou um script carregado cedo demais.',
      'Um evento é algo que aconteceu, como um clique. addEventListener registra uma função para responder depois. O trecho () => { ... } cria uma função que o navegador chama quando ocorre o evento.',
      'Use textContent para mostrar texto digitado, inclusive quando ele contém sinais que lembram HTML. Use createElement para criar uma nova estrutura e append para anexá-la ao elemento pai.',
      'classList.toggle alterna uma classe. O CSS decide como essa classe muda a aparência. Assim você separa o comportamento no JavaScript do estilo na folha CSS.',
    ], [
      example('Troque um texto ao clicar', 'const botao = document.querySelector("#saudar");\nconst mensagem = document.querySelector("#mensagem");\nbotao.addEventListener("click", () => {\n  mensagem.textContent = "Olá!";\n});', 'Ao clicar, a área #mensagem passa a mostrar “Olá!”.', 'Este exemplo depende de elementos com esses IDs no HTML.'),
      example('Alternar uma classe', 'const cartao = document.querySelector(".cartao");\ncartao.classList.toggle("favorito");', 'A classe favorito é adicionada ou removida.', 'CSS pode usar .cartao.favorito para destacar o item.'),
    ], 'Imagine o HTML de um botão e uma área de mensagem. Que IDs você criaria para o exemplo funcionar?', [
      ex('Encontre um título', 'Selecione o primeiro elemento com id resumo e guarde-o em uma constante.', 'const resumo = document.querySelector("#resumo");', 'A constante resumo aponta para o elemento ou recebe null se ele não existir.', 'querySelector recebe um seletor CSS. Confira se o elemento existe antes de usá-lo.'),
      ex('Mude uma mensagem', 'Selecione #aviso e troque seu texto por “Inscrição recebida”.', 'const aviso = document.querySelector("#aviso");\naviso.textContent = "Inscrição recebida";', 'A área #aviso mostra Inscrição recebida.', 'textContent altera o conteúdo textual sem interpretar tags.'),
      ex('Responda a um clique', 'Faça o botão #somar aumentar em 1 o número mostrado em #valor, que começa em 0.', 'const botao = document.querySelector("#somar");\nconst valor = document.querySelector("#valor");\nlet total = 0;\nbotao.addEventListener("click", () => {\n  total += 1;\n  valor.textContent = total;\n});', 'Depois de três cliques, #valor mostra 3.', 'A função dentro do evento só roda quando o clique acontece.'),
      ex('Adicione uma classe', 'Ao clicar em #marcar, alterne a classe selecionado no cartão #perfil.', 'document.querySelector("#marcar").addEventListener("click", () => {\n  document.querySelector("#perfil").classList.toggle("selecionado");\n});', 'Cada clique alterna o destaque do cartão.', 'classList organiza mudanças de classe sem substituir todas as classes do elemento.'),
      ex('Exiba o campo digitado', 'Ao clicar em #mostrar, copie o valor de #apelido para #saida.', 'const entrada = document.querySelector("#apelido");\nconst saida = document.querySelector("#saida");\ndocument.querySelector("#mostrar").addEventListener("click", () => {\n  saida.textContent = entrada.value;\n});', 'O texto digitado aparece em #saida.', 'A propriedade value lê o conteúdo de um campo de formulário.'),
      ex('Conte cliques', 'Crie uma contagem iniciada em zero e atualize #contador quando #contar for clicado.', 'let cliques = 0;\nconst contador = document.querySelector("#contador");\ndocument.querySelector("#contar").addEventListener("click", () => {\n  cliques += 1;\n  contador.textContent = `Cliques: ${cliques}`;\n});', 'O primeiro clique mostra Cliques: 1.', 'A variável fica fora da função para manter seu valor entre eventos.'),
      ex('Mostre ou esconda', 'No clique de #detalhes, alterne a classe oculto em #texto-extra.', 'document.querySelector("#detalhes").addEventListener("click", () => {\n  document.querySelector("#texto-extra").classList.toggle("oculto");\n});', 'O elemento alterna entre visível e oculto conforme o CSS.', 'Garanta que a classe tenha uma regra CSS e que o botão indique o estado de forma compreensível.'),
      ex('Evite erro de elemento ausente', 'Atualize #resultado somente se o elemento existir.', 'const resultado = document.querySelector("#resultado");\nif (resultado) {\n  resultado.textContent = "Pronto";\n}', '#resultado mostra Pronto quando existe; sem ele, o código não tenta acessar textContent.', 'querySelector pode retornar null. A condição impede uma tentativa inválida.'),
      ex('Trate um formulário', 'Ao enviar #cadastro, impeça o recarregamento e mostre “Enviado” em #estado.', 'const formulario = document.querySelector("#cadastro");\nformulario.addEventListener("submit", (evento) => {\n  evento.preventDefault();\n  document.querySelector("#estado").textContent = "Enviado";\n});', 'A mensagem é mostrada sem recarregar a página.', 'O evento submit também funciona quando a pessoa envia pelo teclado.'),
      ex('Combine várias ações', 'Crie um botão que aumente a contagem, atualize o texto e aplique a classe cheio quando chegar a 3.', 'let pontos = 0;\nconst botao = document.querySelector("#ganhar");\nconst painel = document.querySelector("#painel");\nbotao.addEventListener("click", () => {\n  pontos += 1;\n  painel.textContent = `Pontos: ${pontos}`;\n  painel.classList.toggle("cheio", pontos >= 3);\n});', 'A partir de 3 pontos, o painel tem a classe cheio.', 'O segundo argumento de toggle força o estado: adiciona quando a expressão é verdadeira e remove quando é falsa.'),
    ], [{ label: 'Document Object Model (MDN)', url: domGuide }]),

    eventos,

    formularios,

    modulos,

    assincrono,

    lesson('persistencia', 'Armazenamento, módulos e depuração', 'Aplicações no navegador', [
      'Uma variável guarda dados até a página ser recarregada. localStorage guarda pares de chave e valor em texto no navegador. Os dados pertencem a uma origem, formada pelo esquema, endereço e porta, e podem persistir entre sessões.',
      'Salve texto usando localStorage.setItem(chave, texto). getItem(chave) devolve o texto ou null quando a chave está ausente. Para limpar um rascunho sem afetar outras preferências, use removeItem só naquela chave.',
      'Para guardar um array ou objeto, serialize com JSON.stringify. Leia com JSON.parse. A expressão valor ?? "[]" usa uma lista vazia em texto só quando valor é null ou undefined.',
      'Se o texto salvo for inválido, JSON.parse pode lançar um erro. Você também pode receber JSON válido que contém um objeto em vez de lista. Trate a leitura com try/catch e confirme o formato com Array.isArray antes de usar os dados.',
      'O próprio acesso ao armazenamento pode falhar. Uma aplicação pode continuar funcionando com a lista em memória e avisar que alterações daquela sessão não foram salvas.',
      'Quando encontrar um comportamento inesperado, reproduza-o com entradas pequenas, observe o valor e o tipo no console e compare com o que previu. Em um projeto modular, confira primeiro se o erro ocorreu ao carregar o arquivo, ao ler o dado ou ao desenhar a tela.',
    ], [
      example('Guarde uma preferência', 'localStorage.setItem("tema", "escuro");\nconst temaSalvo = localStorage.getItem("tema");\nconsole.log(temaSalvo);', 'escuro', 'O valor guardado é texto e é separado por origem do site.'),
      example('Guarde uma lista', 'const tarefas = ["Ler", "Praticar"];\nlocalStorage.setItem("tarefas", JSON.stringify(tarefas));\nconst lidas = JSON.parse(localStorage.getItem("tarefas") ?? "[]");\nconsole.log(lidas.length);', '2', 'O operador ?? fornece uma lista vazia quando não há valor. Dados salvos ainda devem ser tratados como entrada não confiável.'),
    ], 'Explique a diferença entre manter um valor numa variável e salvá-lo no navegador. O que acontece se o armazenamento não tiver a chave?', [
      ex('Salve uma preferência', 'Armazene a preferência “claro” na chave tema.', 'localStorage.setItem("tema", "claro");', 'A chave tema passa a conter o texto claro para aquela origem.', 'setItem recebe uma chave e um valor em texto.'),
      ex('Leia com padrão', 'Leia a chave idioma e use “pt-BR” quando não existir.', 'const idioma = localStorage.getItem("idioma") ?? "pt-BR";\nconsole.log(idioma);', 'Mostra o valor existente; se for null, mostra pt-BR.', 'nullish coalescing só usa o padrão para null ou undefined.'),
      ex('Salve um objeto', 'Converta { tema: “escuro” } para texto JSON e salve em preferencias.', 'const preferencias = { tema: "escuro" };\nlocalStorage.setItem("preferencias", JSON.stringify(preferencias));', 'A chave preferencias contém um texto JSON.', 'Storage armazena strings. stringify converte o objeto antes de salvar.'),
      ex('Leia JSON opcional', 'Leia a lista de favoritos ou use um array vazio quando ela não existir.', 'const texto = localStorage.getItem("favoritos");\nconst favoritos = texto ? JSON.parse(texto) : [];', 'favoritos é o array salvo ou um array vazio.', 'JSON.parse pode falhar com texto inválido. Em aplicação real, use try/catch e valide o formato.'),
      ex('Remova um dado', 'Apague apenas a chave rascunho.', 'localStorage.removeItem("rascunho");', 'A chave rascunho é removida.', 'removeItem não apaga as outras preferências.'),
      ex('Trate JSON inválido', 'Tente ler a lista tarefas e use [] quando o texto salvo não for JSON válido.', 'let tarefas = [];\ntry {\n  tarefas = JSON.parse(localStorage.getItem("tarefas") ?? "[]");\n  if (!Array.isArray(tarefas)) tarefas = [];\n} catch {\n  tarefas = [];\n}', 'A aplicação mantém uma lista segura mesmo se o armazenamento estiver corrompido.', 'try/catch trata erro de parse e a verificação exige um array.'),
      ex('Proteja o acesso ao storage', 'Trate uma falha ao salvar uma preferência e registre uma orientação.', 'try {\n  localStorage.setItem("tema", "escuro");\n  console.log("Preferência salva.");\n} catch {\n  console.log("Não foi possível salvar nesta sessão.");\n}', 'Mostra sucesso ou uma orientação conforme o acesso permitido.', 'O navegador ou suas configurações podem impedir o armazenamento.'),
      ex('Separe uma função', 'Escreva e exporte uma função formatarNome em modulo.js.', 'export function formatarNome(nome) {\n  return nome.trim().toLocaleUpperCase("pt-BR");\n}', 'O módulo disponibiliza formatarNome para outros arquivos.', 'export nomeia a função que poderá ser importada.'),
      ex('Importe uma função', 'Em app.js, importe formatarNome de ./modulo.js e use-a.', 'import { formatarNome } from "./modulo.js";\nconsole.log(formatarNome(" lia "));', 'LIA', 'A chave no import precisa corresponder ao nome exportado. Use módulos com o projeto servido por um servidor local.'),
      ex('Investigue um erro', 'O código falha em total.toFixed(2). Escreva uma sequência curta de depuração para descobrir a causa.', 'console.log({ total, tipo: typeof total });\nif (typeof total !== "number" || !Number.isFinite(total)) {\n  console.error("Confira a origem do total.");\n}', 'O console revela o valor e o tipo antes da formatação.', 'Observe a mensagem e a variável na linha do erro. Evite corrigir às cegas; confirme dados e tipos.'),
    ], [
      { label: 'Web Storage API (MDN)', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Web_Storage_API' },
      { label: 'Módulos JavaScript (MDN)', url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules' },
    ]),

    lesson('projeto', 'Projeto final: planejador de estudos', 'Projeto passo a passo', [
      "Vamos criar um planejador que você pode usar durante o curso. Ao final, será possível cadastrar tarefas, marcar a conclusão, escolher um filtro, restaurar a lista e buscar sugestões. O resultado é seu primeiro projeto completo de HTML, CSS e JavaScript.",
      "Crie index.html, style.css e app.js na mesma pasta. Se tiver Python 3, execute python -m http.server 8000 --bind 127.0.0.1 no terminal integrado, dentro da pasta do projeto, e abra http://127.0.0.1:8000/. Use sempre o mesmo endereço ao testar a persistência.",
      "Etapa 1. Monte o HTML e dê rótulos aos campos. Etapa 2. Aplique CSS e tente chegar a todos os controles com Tab. O indicador de foco mostra qual controle recebe a próxima ação.",
      "Etapas 3 a 6. Crie o estado tarefas, valide a entrada e apresente uma caixa por tarefa. A função desenhar converte dados em elementos. O filtro altera o que aparece na tela e mantém a lista original.",
      "Etapas 7 a 9. Acrescente o trecho de armazenamento ao final de app.js. Feche e reabra a página pelo mesmo endereço. Se a lista não voltar, verifique o console e a origem onde salvou. Os dados ficam neste navegador.",
      "Etapa 10. Acrescente uma leitura de sugestões por fetch. Crie o arquivo JSON indicado no exemplo. No navegador, simule uma resposta lenta pelo painel Rede para observar a espera e compare lista preenchida, lista vazia e caminho errado.",
      "Desafio de transferência. Em outra pasta, reaproveite a mesma ideia para organizar oficinas com título e vagas. Demonstre o projeto com teclado e explique de onde vêm os dados, como a tela é desenhada e o que acontece quando os dados faltam.",
    ], [
      example("Etapa 1 · estrutura HTML", "<!doctype html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Meu plano de estudos</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n  <script type=\"module\" src=\"app.js\"></script>\n</head>\n<body>\n  <main class=\"planner\">\n    <h1>Meu plano de estudos</h1>\n    <form id=\"form-tarefa\">\n      <label for=\"nova-tarefa\">Nova tarefa</label>\n      <input id=\"nova-tarefa\" name=\"tarefa\" required maxlength=\"80\">\n      <button type=\"submit\">Adicionar</button>\n    </form>\n    <label for=\"filtro\">Mostrar tarefas</label>\n    <select id=\"filtro\">\n      <option value=\"todas\">Todas</option>\n      <option value=\"pendentes\">Pendentes</option>\n      <option value=\"concluidas\">Concluídas</option>\n    </select>\n    <p id=\"vazio\">Inclua sua primeira tarefa.</p>\n    <ul id=\"lista-tarefas\"></ul>\n    <p id=\"avisos\" role=\"status\"></p>\n    <button id=\"sugerir\" type=\"button\" hidden>Buscar sugestão</button>\n    <p id=\"sugestao\" role=\"status\"></p>\n  </main>\n</body>\n</html>", "A tela contém os campos da tarefa, o filtro, a mensagem de lista vazia e uma área de feedback.", "Salve como index.html. O botão de sugestões começa oculto e aparece quando o último trecho JavaScript estiver pronto."),
      example("Etapa 2 · aparência CSS", "* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  padding: 1.5rem 1rem;\n  background: #f4f6f8;\n  color: #1f2937;\n  font: 1rem/1.55 system-ui, sans-serif;\n}\n.planner {\n  width: min(100%, 42rem);\n  margin-inline: auto;\n  padding: clamp(1rem, 4vw, 1.5rem);\n  border-radius: 1rem;\n  background: white;\n  box-shadow: 0 8px 24px #1322381a;\n}\nform { display: grid; gap: .5rem; margin-block: 1rem; }\ninput, button, select { font: inherit; padding: .35rem; }\ninput[type=\"checkbox\"] { margin-inline-end: .6rem; }\n:focus-visible { outline: 3px solid #1769aa; outline-offset: 2px; }", "O formulário ganha espaçamento, o conteúdo cabe em telas estreitas e o foco fica visível.", "Salve como style.css. Ajuste a largura do navegador para conferir o cartão."),
      example("Etapas 3 a 6 · módulo de tarefas", "const formulario = document.querySelector(\"#form-tarefa\");\nconst campo = document.querySelector(\"#nova-tarefa\");\nconst lista = document.querySelector(\"#lista-tarefas\");\nconst filtro = document.querySelector(\"#filtro\");\nconst vazio = document.querySelector(\"#vazio\");\nconst avisos = document.querySelector(\"#avisos\");\n\nlet tarefas = [];\nlet persistir = () => {};\n\nfunction tarefasVisiveis() {\n  if (filtro.value === \"pendentes\") return tarefas.filter((t) => !t.feita);\n  if (filtro.value === \"concluidas\") return tarefas.filter((t) => t.feita);\n  return tarefas;\n}\n\nfunction desenhar(idComFoco) {\n  const visiveis = tarefasVisiveis();\n  lista.replaceChildren();\n  vazio.hidden = visiveis.length > 0;\n  vazio.textContent = tarefas.length\n    ? \"O filtro não encontrou tarefas.\"\n    : \"Inclua sua primeira tarefa.\";\n\n  let focoRestaurado = false;\n  for (const tarefa of visiveis) {\n    const item = document.createElement(\"li\");\n    const rotulo = document.createElement(\"label\");\n    const caixa = document.createElement(\"input\");\n    caixa.type = \"checkbox\";\n    caixa.checked = tarefa.feita;\n    rotulo.textContent = tarefa.titulo;\n    rotulo.prepend(caixa);\n    item.append(rotulo);\n    lista.append(item);\n\n    caixa.addEventListener(\"change\", () => {\n      alterarEstado(tarefa.id, caixa.checked);\n    });\n\n    if (tarefa.id === idComFoco) {\n      caixa.focus();\n      focoRestaurado = true;\n    }\n  }\n\n  if (idComFoco && !focoRestaurado) filtro.focus();\n}\n\nfunction alterarEstado(id, feita) {\n  tarefas = tarefas.map((t) => t.id === id ? { ...t, feita } : t);\n  avisos.textContent = feita ? \"Tarefa concluída.\" : \"Tarefa pendente.\";\n  persistir();\n  desenhar(id);\n}\n\nformulario.addEventListener(\"submit\", (evento) => {\n  evento.preventDefault();\n  const titulo = campo.value.trim();\n  if (!titulo || titulo.length > 80) {\n    avisos.textContent = \"Digite um título com 1 a 80 caracteres.\";\n    campo.focus();\n    return;\n  }\n\n  tarefas = [...tarefas, { id: crypto.randomUUID(), titulo, feita: false }];\n  campo.value = \"\";\n  filtro.value = \"todas\";\n  avisos.textContent = \"Tarefa adicionada.\";\n  persistir();\n  desenhar();\n  campo.focus();\n});\n\nfiltro.addEventListener(\"change\", () => desenhar());\ndesenhar();", "A página aceita títulos válidos, alterna a conclusão com caixas de seleção e filtra o que está visível.", "Salve como app.js. Confira uma tarefa em cada filtro. Ao começar, persistir é uma função vazia para que o programa rode antes de implementar armazenamento. crypto.randomUUID exige um contexto seguro, como localhost."),
      example("Etapas 7 a 9 · estado e persistência", "const chaveTarefas = \"plano-estudos\";\n\nfunction tarefaValida(item) {\n  return item && typeof item.id === \"string\" && item.id.length > 0\n    && typeof item.titulo === \"string\" && item.titulo.trim().length > 0\n    && item.titulo.length <= 80 && typeof item.feita === \"boolean\";\n}\n\nfunction carregar() {\n  try {\n    const dados = JSON.parse(localStorage.getItem(chaveTarefas) ?? \"[]\");\n    if (!Array.isArray(dados) || !dados.every(tarefaValida)) {\n      throw new Error(\"Lista salva em formato inesperado\");\n    }\n    if (new Set(dados.map((tarefa) => tarefa.id)).size !== dados.length) {\n      throw new Error(\"Identificadores repetidos\");\n    }\n    tarefas = dados;\n  } catch (erro) {\n    console.error(erro);\n    avisos.textContent = \"Não foi possível restaurar a lista neste navegador.\";\n  }\n}\n\nfunction salvar() {\n  try {\n    localStorage.setItem(chaveTarefas, JSON.stringify(tarefas));\n  } catch (erro) {\n    console.error(erro);\n    avisos.textContent = \"A alteração apareceu na tela, mas não foi salva.\";\n  }\n}\n\ncarregar();\npersistir = salvar;\ndesenhar();", "Ao recarregar no mesmo endereço, as tarefas voltam. Com armazenamento indisponível, o aluno ainda consegue editar a lista em memória e recebe um aviso.", "Acrescente este trecho no fim do app.js anterior. Um Set guarda IDs únicos e nos permite rejeitar uma lista salva com IDs repetidos. Atribuir salvar a persistir liga a gravação a cada alteração."),
      example("Etapa 10 · sugestões e estados de rede", "const sugerir = document.querySelector(\"#sugerir\");\nconst sugestao = document.querySelector(\"#sugestao\");\n\nsugerir.hidden = false;\nsugerir.addEventListener(\"click\", async () => {\n  sugerir.disabled = true;\n  sugestao.textContent = \"Buscando sugestão…\";\n\n  try {\n    const resposta = await fetch(\"./sugestoes.json\");\n    if (!resposta.ok) throw new Error(\"HTTP \" + resposta.status);\n    const dados = await resposta.json();\n    if (!Array.isArray(dados) || !dados.every((item) => typeof item === \"string\")) {\n      throw new Error(\"Formato inesperado\");\n    }\n    sugestao.textContent = dados[0] ? \"Sugestão: \" + dados[0] : \"Sem sugestões disponíveis.\";\n  } catch (erro) {\n    console.error(erro);\n    sugestao.textContent = \"A busca falhou. Você pode continuar com suas tarefas.\";\n  } finally {\n    sugerir.disabled = false;\n  }\n});", "O botão aparece e a página informa quando está buscando, quando recebe uma sugestão, quando a resposta está vazia e quando a busca falha.", "Acrescente ao fim de app.js. No arquivo sugestoes.json da mesma pasta, coloque [\"Releia suas anotações\", \"Pratique um formulário\"]. Para ensaiar a resposta vazia, use []. Para ensaiar o erro, altere o caminho em fetch e compare o aviso com a mensagem no console."),
    ], 'Complete o planejador em passos pequenos. Confirme cada comportamento manualmente e explique quais dados ficam no navegador.', [
      ex('Crie o formulário', 'Escreva um formulário com label associado, campo obrigatório e botão de adicionar.', '<form id="form-tarefa">\n  <label for="nova-tarefa">Nova tarefa</label>\n  <input id="nova-tarefa" required maxlength="80">\n  <button type="submit">Adicionar</button>\n</form>', 'A pessoa pode identificar e preencher a tarefa; a validação HTML impede envio vazio no fluxo comum.', 'O label visível também ajuda pessoas que usam leitor de tela e amplia a área de clique.'),
      ex('Crie uma tarefa', 'Represente a leitura de HTML como objeto pendente com ID, título e estado.', 'const tarefa = { id: crypto.randomUUID(), titulo: "Ler HTML", feita: false };', 'Um objeto com id, titulo e feita.', 'O ID distingue tarefas com títulos iguais. Em navegadores/contextos incompatíveis, providencie alternativa.'),
      ex('Rejeite texto vazio', 'Leia o campo e não adicione nada quando só houver espaços.', 'const titulo = campo.value.trim();\nif (!titulo) {\n  campo.focus();\n  return;\n}', 'O foco retorna ao campo e nenhuma tarefa vazia é criada.', 'trim remove espaços externos; focus ajuda a pessoa a corrigir o campo.'),
      ex('Renderize texto com segurança', 'Crie um item de lista e mostre título sem interpretar caracteres como marcação.', 'const item = document.createElement("li");\nitem.textContent = tarefa.titulo;\nlista.append(item);', 'O título é mostrado como texto.', 'textContent evita tratar texto digitado como HTML executável.'),
      ex('Alterne uma tarefa', 'Inverta o estado feita da tarefa com ID recebido.', 'tarefas = tarefas.map((tarefa) =>\n  tarefa.id === id ? { ...tarefa, feita: !tarefa.feita } : tarefa\n);', 'Somente a tarefa cujo ID corresponde muda de estado.', 'map permite produzir uma nova lista com o estado atualizado.'),
      ex('Filtre pendentes', 'Crie uma lista apenas com tarefas ainda não concluídas.', 'const pendentes = tarefas.filter((tarefa) => !tarefa.feita);', 'pendentes contém tarefas com feita igual a false.', 'filter não apaga nem altera a lista original.'),
      ex('Salve as tarefas', 'Converta tarefas em JSON e salve na chave plano-estudos.', 'localStorage.setItem("plano-estudos", JSON.stringify(tarefas));', 'A chave recebe um texto JSON que representa a lista.', 'O navegador guarda texto; não guarde senhas ou informações privadas nessa área.'),
      ex('Carregue com proteção', 'Leia a chave e use lista vazia se não houver dados ou se o JSON estiver inválido.', 'let tarefas = [];\ntry {\n  const dados = JSON.parse(localStorage.getItem("plano-estudos") ?? "[]");\n  if (Array.isArray(dados)) tarefas = dados;\n} catch {\n  tarefas = [];\n}', 'O estado inicial é uma lista, mesmo com armazenamento ausente ou inválido.', 'Também é importante validar cada item individual se os dados forem usados em contextos mais sensíveis.'),
      ex('Adicione um filtro', 'Defina a seleção todas, pendentes ou concluídas para escolher quais tarefas renderizar.', 'function filtrar(tarefas, filtro) {\n  if (filtro === "pendentes") return tarefas.filter((t) => !t.feita);\n  if (filtro === "concluidas") return tarefas.filter((t) => t.feita);\n  return tarefas;\n}', 'A função devolve a lista correspondente ao filtro escolhido.', 'A regra fica isolada e pode ser chamada quando o filtro muda ou quando uma tarefa é atualizada.'),
      ex('Conclua uma revisão', 'Use apenas o teclado para criar uma tarefa, marcá-la, filtrar e recarregar. Simule também carregamento lento e erro na busca de sugestões. Anote resultado observado e esperado por caso.', 'console.table([\n  { caso: "Tarefa única no filtro pendentes", esperado: "Ao concluir, aparece a mensagem de filtro vazio" },\n  { caso: "Recarregar", esperado: "A tarefa continua concluída" },\n  { caso: "Rede lenta", esperado: "A busca mostra o estado de espera" },\n  { caso: "Arquivo ausente", esperado: "O erro da sugestão não interrompe o cadastro" },\n]);', 'Uma tabela no console organiza os quatro resultados esperados para comparar com os resultados observados.', 'Acrescente uma coluna com o que viu em cada caso. Se houver diferença, reproduza com uma única tarefa e tente localizar se falhou a regra, a renderização ou a leitura de dados.'),
    ], [{ label: 'Web Storage API (MDN)', url: 'https://developer.mozilla.org/pt-BR/docs/Web/API/Web_Storage_API' }]),
  ],
};

export default javascriptBook;
