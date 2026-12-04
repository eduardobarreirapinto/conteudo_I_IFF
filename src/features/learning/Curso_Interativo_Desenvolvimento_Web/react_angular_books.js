const exerciseSet = (items) => items.map(([title, prompt, solution, output, commentary]) => ({
  title, prompt, solution, output, commentary,
}));

const lesson = (id, title, section, explanation, examples, mission, exercises, references = []) => ({
  id, title, section, explanation, examples, mission,
  exercises: exerciseSet(exercises), references,
});

const reactRefs = [
  { label: 'Documentação React: Começando', url: 'https://react.dev/learn' },
  { label: 'React: Criando um projeto', url: 'https://react.dev/learn/creating-a-react-app' },
  { label: 'Vite: guia oficial', url: 'https://vite.dev/guide/' },
];
const angularRefs = [
  { label: 'Angular: instalação', url: 'https://angular.dev/installation' },
  { label: 'Angular: componentes', url: 'https://angular.dev/essentials/components' },
  { label: 'Angular: templates', url: 'https://angular.dev/essentials/templates' },
  { label: 'Angular: injeção de dependências', url: 'https://angular.dev/essentials/dependency-injection' },
];

const reactLessons = [
  lesson('ambiente', 'Preparar o ambiente e entender React', 'Fundamentos', [
    'React é uma biblioteca JavaScript para construir interfaces a partir de componentes. Ele não determina sozinho rotas, acesso a dados ou a arquitetura completa de uma aplicação.',
    'A documentação do React recomenda começar aplicações completas com um framework. Para aprender os fundamentos ou criar uma SPA enxuta, Vite é uma opção válida de ferramenta de desenvolvimento e empacotamento; Vite não é o React.',
    'Com Node.js instalado, crie o projeto com `npm create vite@latest minha-app -- --template react`, entre na pasta, execute `npm install` e `npm run dev`. Os comandos e versões mudam: confira a documentação oficial antes de iniciar um projeto real.',
  ], [
    { title: 'Criar projeto React com Vite', code: 'npm create vite@latest minha-app -- --template react\ncd minha-app\nnpm install\nnpm run dev', output: 'Vite inicia um servidor local e informa o endereço no terminal.', comment: 'Abra a pasta criada no VS Code e execute os comandos no terminal integrado; o endereço informado abre a aplicação no navegador.' },
    { title: 'Separar responsabilidade', code: 'src/\n  App.jsx\n  main.jsx', output: 'main.jsx monta a aplicação; App.jsx descreve a interface inicial.', comment: 'A organização exata pode variar conforme o template.' },
  ], 'Descreva o que é React e prepare um projeto Vite React local seguindo o guia oficial.', [
    ['Reconhecer a biblioteca', 'Explique em uma frase para que serve React.', 'React ajuda a construir interfaces usando componentes reutilizáveis.', 'Uma biblioteca para interfaces.', 'A resposta não atribui ao React decisões de servidor, rotas ou backend.'],
    ['Distinguir ferramenta', 'Classifique React e Vite.', 'React é uma biblioteca de interface; Vite é uma ferramenta de desenvolvimento e build.', 'React: interface; Vite: servidor de desenvolvimento e build.', 'São ferramentas com responsabilidades diferentes.'],
    ['Escolher ponto de partida', 'Você quer aprender componentes numa SPA pequena. Sugira uma opção.', 'Vite com o template React é uma opção válida para esse objetivo.', 'npm create vite@latest minha-app -- --template react', 'Para uma aplicação completa, a documentação React também recomenda considerar um framework.'],
    ['Instalar dependências', 'Depois de criar e acessar a pasta, qual comando instala dependências?', 'npm install', 'Dependências instaladas conforme package.json.', 'O comando depende de um gerenciador compatível e de Node instalado.'],
    ['Iniciar servidor local', 'Qual script padrão inicia o servidor de desenvolvimento Vite?', 'npm run dev', 'O terminal mostra um endereço local.', 'O navegador acessa o servidor iniciado localmente.'],
    ['Identificar montagem', 'Qual arquivo costuma conectar a raiz HTML à aplicação React no template?', 'src/main.jsx', 'main.jsx monta <App /> na raiz.', 'O nome é convenção do template, não regra do React.'],
    ['Inspecionar configuração', 'Onde conferir os scripts disponíveis do projeto?', 'No campo scripts de package.json.', '"scripts": { "dev": "vite" }', 'Os scripts dependem do template instalado.'],
    ['Corrigir confusão', 'Alguém diz “Vite é o framework React”. Corrija.', 'Vite é uma ferramenta de desenvolvimento e build; React é a biblioteca de interface.', 'React e Vite têm papéis distintos.', 'Framework é outra categoria; apps completas podem usar frameworks React.'],
    ['Checar compatibilidade', 'O que fazer se o template pedir versão de Node diferente da sua?', 'Consultar requisitos atuais na documentação e instalar uma versão compatível.', 'Node compatível antes de npm install.', 'Requisitos de ferramentas mudam com o tempo.'],
    ['Preparar projeto', 'Escreva a sequência usual de quatro passos para iniciar.', 'Criar com o template React, entrar na pasta, instalar dependências e iniciar o servidor.', 'npm create vite@latest app -- --template react; cd app; npm install; npm run dev', 'Confira Vite e React oficiais para versões e comandos atuais.'],
  ], reactRefs),
  lesson('componentes-jsx', 'Componentes e JSX', 'Construindo a interface', [
    'Um componente React é uma função JavaScript que retorna elementos React. Por convenção, o nome começa com letra maiúscula e pode ser usado como uma tag JSX.',
    'JSX é uma sintaxe que lembra HTML, mas segue regras próprias: retorne um único elemento raiz, use `className` para classes CSS e feche tags. Expressões JavaScript ficam entre chaves.',
    'Componentes descrevem a interface. Eles não são arquivos HTML independentes e, neste material, os exemplos são código para estudar, não algo executado pela página.',
  ], [
    { title: 'Componente simples', code: 'function Saudacao() {\n  return <h1>Olá!</h1>;\n}', output: 'Uma função de componente que descreve um título.', comment: 'Para exibi-la, outro componente pode retornar <Saudacao />.' },
    { title: 'JSX com expressão', code: 'function Aviso() {\n  const nome = "Lia";\n  return <p className="aviso">Bem-vinda, {nome}!</p>;\n}', output: 'Um parágrafo com classe aviso e o nome interpolado.', comment: 'Chaves permitem expressões JavaScript dentro do JSX.' },
  ], 'Crie uma pequena interface composta por componentes com nomes claros e JSX válido.', [
    ['Função de componente', 'Escreva um componente que mostre “Olá, turma!”.', 'function BoasVindas() { return <p>Olá, turma!</p>; }', '<p>Olá, turma!</p>', 'O nome inicia com maiúscula e a função retorna JSX.'],
    ['Usar componente', 'Como inserir BoasVindas dentro de App?', 'function App() { return <BoasVindas />; }', '<BoasVindas />', 'Componentes são usados como elementos JSX.'],
    ['Corrigir nome', 'Por que `function cartao()` não segue a convenção de componente React?', 'Nomes de componentes começam com letra maiúscula: `function Cartao()`.', 'Cartao', 'A capitalização permite distinguir componente de tag HTML nativa.'],
    ['Raiz única', 'Corrija o retorno com dois irmãos: `<h1>A</h1><p>B</p>`.', 'return <><h1>A</h1><p>B</p></>;', 'Um fragmento envolve os dois elementos.', 'Fragmentos agrupam sem adicionar elemento ao DOM.'],
    ['Atributo de classe', 'Qual atributo JSX define uma classe CSS?', 'Use `className="destaque"`.', 'class="destaque" no DOM', 'JSX usa className no lugar de class.'],
    ['Fechar elemento', 'Corrija `<img src="foto.png">` em JSX.', 'Use `<img src="foto.png" />`.', 'Imagem com src foto.png.', 'Elementos sem conteúdo precisam ser fechados em JSX.'],
    ['Interpolar variável', 'Insira a variável cidade num parágrafo JSX.', 'return <p>Local: {cidade}</p>;', 'Local: valor de cidade', 'Chaves avaliam expressões JavaScript.'],
    ['Separar componente', 'Transforme um título repetível em componente `Titulo`.', 'function Titulo() { return <h2>Catálogo</h2>; }', '<h2>Catálogo</h2>', 'Componentes ajudam a organizar e reutilizar a interface.'],
    ['Misturar texto e expressão', 'Mostre “Total: ” seguido da variável total.', 'return <p>Total: {total}</p>;', 'Total: valor de total', 'Texto e expressão podem coexistir no mesmo elemento.'],
    ['Diagnosticar JSX', 'Aponte dois ajustes em `<p class="x">Oi`.', 'Use `<p className="x">Oi</p>`.', 'Parágrafo válido com classe x.', 'Atributo correto e tag fechada tornam o JSX válido.'],
  ], reactRefs),
  lesson('props-listas', 'Props e listas', 'Dados e composição', [
    'Props são valores recebidos por um componente do seu componente pai. O componente deve tratá-las como somente leitura; para mudar um valor ao longo do tempo, use estado.',
    'Uma lista pode ser produzida com `map`. Cada item precisa de uma `key` estável e única entre irmãos, geralmente um identificador do dado, para React acompanhar inserções e alterações.',
    'Props permitem criar componentes genéricos. Elas não devem ser usadas como mecanismo para um filho alterar diretamente os dados do pai.',
  ], [
    { title: 'Receber props', code: 'function Saudacao({ nome }) {\n  return <p>Olá, {nome}!</p>;\n}\n<Saudacao nome="Bia" />', output: 'O componente recebe nome="Bia" e descreve “Olá, Bia!”.', comment: 'O componente recebe o valor por uma prop.' },
    { title: 'Renderizar lista', code: 'const nomes = ["Ana", "Bia"];\n<ul>{nomes.map(nome => <li key={nome}>{nome}</li>)}</ul>', output: 'Uma lista com Ana e Bia.', comment: 'A key deve ser estável e única entre os itens irmãos.' },
  ], 'Passe dados por props e transforme uma coleção em elementos com chaves apropriadas.', [
    ['Prop textual', 'Defina uma prop nome e exiba-a em Saudacao.', 'function Saudacao({ nome }) { return <p>Olá, {nome}!</p>; }', 'Olá, valor recebido.', 'Props chegam ao componente como propriedades.'],
    ['Enviar prop', 'Passe nome="Ivo" ao componente Saudacao.', '<Saudacao nome="Ivo" />', 'Saudacao recebe nome Ivo.', 'A prop é escrita como atributo JSX.'],
    ['Prop numérica', 'Envie idade como número 12.', '<Perfil idade={12} />', 'idade recebe o número 12.', 'Chaves indicam expressão JavaScript, não texto literal.'],
    ['Desestruturar props', 'Receba as props titulo e categoria no componente Livro.', 'function Livro({ titulo, categoria }) { return <article><h2>{titulo}</h2><p>{categoria}</p></article>; }', 'Cartão com título e categoria recebidos.', 'Desestruturação torna explícitos os dados usados.'],
    ['Mapear array', 'Renderize nomes numa lista usando map.', 'nomes.map(nome => <li key={nome}>{nome}</li>)', 'Um item li por nome.', 'map transforma cada valor em um elemento.'],
    ['Adicionar key', 'Inclua chave id na renderização de produtos.', 'produtos.map(produto => <li key={produto.id}>{produto.nome}</li>)', 'Itens identificados pelo id.', 'Prefira id estável a índice quando a lista pode mudar.'],
    ['Compor lista', 'Envolva os itens mapeados numa lista não ordenada.', '<ul>{produtos.map(p => <li key={p.id}>{p.nome}</li>)}</ul>', 'Lista de produtos.', 'O retorno JSX precisa de um elemento raiz.'],
    ['Dados imutáveis', 'Um componente quer alterar diretamente props.quantidade. Qual correção conceitual?', 'Não altere a prop; solicite atualização ao pai ou mantenha estado apropriado.', 'A prop permanece somente leitura.', 'A fonte dos dados deve controlar a atualização.'],
    ['Usar componente em map', 'Renderize cada curso como <Curso> com id e nome.', 'cursos.map(curso => <Curso key={curso.id} nome={curso.nome} />)', 'Um componente por curso.', 'Passe a key no elemento criado diretamente pelo map.'],
    ['Escolher chave', 'Qual key usar se cada tarefa tem id único?', 'Use `key={tarefa.id}`.', 'Cada tarefa tem chave estável.', 'Uma chave correta ajuda React a identificar itens em atualizações.'],
  ], reactRefs),
  lesson('estado-eventos', 'Estado, eventos e formulários', 'Interação', [
    'Estado guarda dados que podem mudar e cuja atualização deve redesenhar a interface. Em componentes funcionais, `useState` devolve o valor atual e uma função para solicitar a atualização.',
    'Eventos JSX usam nomes como `onClick` e recebem uma função. Passe a função, por exemplo `onClick={incrementar}`, em vez de chamar a função durante a renderização.',
    'Um campo controlado recebe `value` do estado e atualiza esse estado em `onChange`. Atualizações baseadas no valor anterior podem usar a forma funcional, como `setCount(c => c + 1)`.',
  ], [
    { title: 'Contador', code: 'const [count, setCount] = useState(0);\n<button onClick={() => setCount(c => c + 1)}>Somar</button>', output: 'A cada clique, o estado solicitado aumenta em um.', comment: 'useState deve ser chamado no topo do componente; o navegador atualiza a interface na aplicação React.' },
    { title: 'Campo controlado', code: 'const [nome, setNome] = useState("");\n<input value={nome} onChange={e => setNome(e.target.value)} />', output: 'O texto do campo acompanha o estado nome.', comment: 'Coloque o trecho dentro de um componente em App.jsx, execute o projeto React pelo terminal integrado do VS Code e confira o campo no navegador.' },
  ], 'Modele uma interface interativa pequena com estado e eventos declarativos.', [
    ['Criar estado', 'Inicie estado texto com string vazia.', 'const [texto, setTexto] = useState("");', 'texto começa como "".', 'useState retorna valor atual e função atualizadora.'],
    ['Exibir estado', 'Mostre texto dentro de um parágrafo.', '<p>{texto}</p>', 'O parágrafo reflete o valor atual.', 'Quando o estado muda, React pode renderizar novamente.'],
    ['Associar clique', 'Faça um botão chamar a função salvar ao clicar.', '<button onClick={salvar}>Salvar</button>', 'O evento chama salvar após o clique.', 'Passe a referência da função, não salvar().'],
    ['Contador', 'Aumente count em um ao clicar.', '<button onClick={() => setCount(c => c + 1)}>+1</button>', 'count recebe o valor anterior mais um.', 'A forma funcional usa o estado anterior mais recente.'],
    ['Campo controlado', 'Associe input ao estado nome.', '<input value={nome} onChange={e => setNome(e.target.value)} />', 'Cada mudança envia o texto para setNome.', 'value e onChange mantêm campo e estado sincronizados.'],
    ['Impedir envio padrão', 'Num formulário, evite recarregar a página ao enviar.', 'function enviar(event) { event.preventDefault(); }', 'O envio fica sob controle da aplicação.', 'preventDefault cancela a ação padrão do evento.'],
    ['Atualizar booleano', 'Alterne estado aberto entre verdadeiro e falso.', 'setAberto(valor => !valor);', 'true passa a false e vice-versa.', 'A atualização funcional evita depender de um valor capturado antigo.'],
    ['Capturar formulário', 'Mostre a função de submissão no form.', '<form onSubmit={enviar}>...</form>', 'enviar recebe o evento do formulário.', 'A função pode validar e então atualizar os dados.'],
    ['Não chamar durante render', 'Corrija `onClick={salvar()}`.', 'Use `onClick={salvar}`.', 'A função é chamada quando ocorre o clique.', 'Chamá-la no JSX executaria durante a renderização.'],
    ['Combinar estado e campo', 'Crie um input controlado para email com valor inicial vazio.', 'const [email, setEmail] = useState("");\n<input type="email" value={email} onChange={e => setEmail(e.target.value)} />', 'O campo reflete email e o atualiza a cada edição.', 'type=email ajuda o navegador; validação completa ainda é necessária.'],
  ], reactRefs),
  lesson('efeitos', 'Efeitos e sincronização', 'Integração com o exterior', [
    'Renderização deve calcular a interface a partir de props e estado. Um efeito (`useEffect`) é apropriado para sincronizar um componente com algo externo, como título da aba, temporizador ou assinatura de evento.',
    'Muitos efeitos são desnecessários: valores derivados podem ser calculados durante a renderização, e ações de usuário normalmente pertencem ao manipulador do evento. Dependências indicam quais valores usados pelo efeito exigem nova sincronização.',
    'Se um efeito cria um recurso, retorne limpeza para desfazê-lo. Exemplos de código não significam que esta página executa React.',
  ], [
    { title: 'Sincronizar título', code: 'useEffect(() => {\n  document.title = `Itens: ${count}`;\n}, [count]);', output: 'Na aplicação, o título da aba acompanha count.', comment: 'O efeito sincroniza React com uma API externa do navegador.' },
    { title: 'Limpar temporizador', code: 'useEffect(() => {\n  const id = setInterval(atualizar, 1000);\n  return () => clearInterval(id);\n}, []);', output: 'Cria um temporizador ao iniciar e o limpa ao encerrar.', comment: 'Recursos externos precisam de limpeza para evitar trabalho pendente.' },
  ], 'Decida quando um efeito é necessário e descreva a sincronização e a limpeza.', [
    ['Calcular durante render', 'O total é quantidade vezes preço. Precisa de efeito?', 'Não. Calcule `const total = quantidade * preco` durante a renderização.', 'total acompanha os valores atuais.', 'Estado derivado simples não precisa de sincronização externa.'],
    ['Identificar efeito', 'Atualizar document.title quando contador muda é sincronização externa?', 'Sim; use um efeito com count na lista de dependências.', 'O título acompanha count.', 'O DOM externo ao React é o sistema sincronizado.'],
    ['Declarar efeito', 'Esboce o efeito que atualiza o título com count.', 'useEffect(() => { document.title = `Contagem: ${count}`; }, [count]);', 'Título atualizado quando count muda.', 'Toda variável reativa usada deve ser considerada nas dependências.'],
    ['Evento ou efeito', 'Salvar formulário após clique deve ser efeito ou manipulador?', 'Manipulador de envio, pois a ação responde a uma interação específica.', 'onSubmit={salvar}', 'Efeitos não são substitutos de eventos.'],
    ['Criar limpeza', 'O efeito registra um listener de resize. O que deve retornar?', 'Retorne uma função que remova o mesmo listener com removeEventListener.', 'Listener removido na limpeza.', 'A limpeza evita listeners acumulados.'],
    ['Timer', 'Qual API remove o intervalo retornado por setInterval?', 'clearInterval(id).', 'Intervalo cancelado.', 'Guarde o identificador criado pelo efeito.'],
    ['Dependências', 'O efeito lê count. Que dependência deve declarar?', '[count].', 'O efeito sincroniza quando count muda.', 'A lista deve refletir valores reativos lidos pelo efeito.'],
    ['Array vazio', 'O que significa [] como dependências em uma configuração comum?', 'O efeito não depende de valores reativos variáveis e é configurado para montagem, com limpeza no ciclo de desmontagem.', 'Configuração inicial e limpeza no fim.', 'O comportamento de desenvolvimento pode incluir verificações adicionais do Strict Mode.'],
    ['Evitar efeito em cadeia', 'Um efeito só copia prop x para estado y. Há alternativa?', 'Use x diretamente na renderização se y for apenas derivado.', 'y derivado de x sem estado redundante.', 'Estado duplicado cria risco de valores divergentes.'],
    ['Escolher necessidade', 'Uma busca ocorre após o clique no botão. Onde iniciar a ação?', 'No manipulador do clique, gerenciando estados de carregamento e resultado; use efeitos apenas se a busca representar sincronização ligada à tela.', 'A busca começa em onClick.', 'A escolha depende de quando a busca deve ocorrer e de seu ciclo de vida.'],
  ], reactRefs),
  lesson('projeto-final', 'Projeto final: catálogo de cursos', 'Projeto guiado', [
    'Vamos planejar um catálogo local com título, cartões de curso, filtro por texto e formulário de cadastro. O objetivo é combinar componentes, props, lista, estado e eventos.',
    'Etapas: (1) criar projeto Vite React e inspecionar arquivos; (2) definir dados iniciais com id, título e categoria; (3) separar componentes Cabeçalho, Filtro e Curso; (4) renderizar lista com key; (5) controlar filtro e formulário por estado; (6) revisar acessibilidade básica e executar localmente.',
    'Este roteiro fornece código e respostas para estudo; a página não instala nem executa frameworks. Consulte as referências para comandos e versões atuais.',
  ], [
    { title: 'Dados e cartões', code: 'const cursos = [{ id: 1, titulo: "React", categoria: "Web" }];\nfunction Curso({ curso }) { return <article><h2>{curso.titulo}</h2><p>{curso.categoria}</p></article>; }', output: 'Um cartão é descrito para cada curso.', comment: 'Em App, mapeie dados e forneça key={curso.id}.' },
    { title: 'Filtrar coleção', code: 'const visiveis = cursos.filter(c => c.titulo.toLowerCase().includes(filtro.toLowerCase()));', output: 'visiveis contém títulos que incluem o filtro.', comment: 'Mantenha filtro em estado e derive a coleção durante renderização.' },
  ], 'Implemente localmente o catálogo e valide cada etapa no navegador usando o servidor Vite.', [
    ['Etapa 1: criar projeto', 'Qual comando cria o esqueleto Vite com React?', 'npm create vite@latest catalogo -- --template react', 'Projeto catalogo criado.', 'Depois instale dependências e rode npm run dev; confirme os passos atuais no guia.'],
    ['Etapa 2: modelo de curso', 'Proponha um objeto de curso com identificador, título e categoria.', '{ id: 1, titulo: "React", categoria: "Web" }', 'Um dado identificável e apresentável.', 'O id será útil como key estável.'],
    ['Etapa 3: componente cartão', 'Crie Curso recebendo um objeto curso e mostrando título.', 'function Curso({ curso }) { return <article><h2>{curso.titulo}</h2></article>; }', 'Cartão com o título recebido.', 'Componente recebe seus dados por props.'],
    ['Etapa 4: renderizar lista', 'Renderize cursos como Curso com chave id.', 'cursos.map(curso => <Curso key={curso.id} curso={curso} />)', 'Um cartão por curso.', 'A key vai no elemento produzido diretamente por map.'],
    ['Etapa 5: estado do filtro', 'Crie estado filtro iniciado vazio.', 'const [filtro, setFiltro] = useState("");', 'Filtro começa vazio.', 'Estado reativo controla o campo.'],
    ['Etapa 6: campo de busca', 'Ligue input ao filtro e sua função atualizadora.', '<input value={filtro} onChange={e => setFiltro(e.target.value)} aria-label="Filtrar cursos" />', 'Digitação atualiza filtro.', 'Rótulo acessível identifica o campo.'],
    ['Etapa 7: filtrar dados', 'Filtre cursos pelo título sem diferenciar maiúsculas.', 'const visiveis = cursos.filter(c => c.titulo.toLowerCase().includes(filtro.toLowerCase()));', 'Só os títulos correspondentes permanecem.', 'Essa lista é derivada; não precisa de efeito.'],
    ['Etapa 8: formulário', 'Qual evento usar para tratar envio de cadastro?', '<form onSubmit={adicionar}>...</form>', 'adicionar recebe evento de submissão.', 'A função deve impedir recarga padrão e validar os campos.'],
    ['Etapa 9: confirmar vazio', 'O que exibir quando visiveis não tem itens?', '{visiveis.length === 0 ? <p>Nenhum curso encontrado.</p> : visiveis.map(c => <Curso key={c.id} curso={c} />)}', 'Mensagem vazia ou cartões.', 'A condição expressa dois estados visuais.'],
    ['Etapa 10: executar e revisar', 'Como iniciar a revisão local e que duas verificações fazer?', 'Rode `npm run dev`; confira filtro, envio do formulário e uso de key em cada item.', 'Servidor local e interações disponíveis no projeto instalado.', 'Abra o projeto no VS Code, execute `npm run dev` no terminal integrado e confira os fluxos no navegador; consulte a documentação atual.'],
  ], reactRefs),
];

const angularLessons = [
  lesson('ambiente', 'Preparar Angular e TypeScript', 'Fundamentos', [
    'Angular é um framework para aplicações web. O CLI oficial cria e serve projetos. Instale uma versão de Node.js compatível com a versão atual do Angular, instale o CLI e crie um projeto com `ng new meu-app`.',
    'Entre na pasta e execute `ng serve --open` para iniciar o servidor de desenvolvimento e abrir o navegador. Os comandos, requisitos e opções podem mudar; confira o guia oficial antes de começar.',
    'Projetos Angular modernos usam componentes standalone por padrão em muitos fluxos atuais. Standalone significa que componentes podem declarar suas dependências sem precisar ser declarados em um NgModule.',
    'No Windows, o PowerShell pode bloquear a execução de alguns comandos npm globais. Leia a orientação oficial antes de alterar qualquer política; também é possível usar outro terminal já disponível no computador.',
  ], [
    { title: 'Instalar CLI e criar projeto', code: 'npm install -g @angular/cli\nng new meu-app\ncd meu-app\nng serve --open', output: 'CLI cria o projeto; ng serve inicia servidor e solicita abrir o navegador.', comment: 'Requisitos de Node e opções de criação mudam; verifique angular.dev.' },
    { title: 'Tipo TypeScript', code: 'const titulo: string = "Meu catálogo";\nconst quantidade: number = 3;', output: 'Variáveis declaradas com tipos string e number.', comment: 'TypeScript adiciona verificação estática; os tipos são verificados durante desenvolvimento/build.' },
  ], 'Prepare localmente um projeto Angular e reconheça a função do CLI e do TypeScript.', [
    ['Linguagem', 'Angular usa qual linguagem central para escrever lógica?', 'TypeScript, que é JavaScript com recursos de tipos e ferramentas de desenvolvimento.', 'TypeScript.', 'O código é compilado para JavaScript para execução no navegador.'],
    ['Requisitos', 'O que consultar antes de instalar Angular CLI?', 'A versão de Node.js compatível com a versão atual do Angular.', 'Requisitos oficiais atuais.', 'Compatibilidade muda entre versões.'],
    ['Instalar CLI', 'Escreva o comando global usual para instalar Angular CLI.', 'npm install -g @angular/cli', 'CLI disponível no terminal.', 'Confira a documentação por possíveis opções atuais de instalação.'],
    ['Criar projeto', 'Qual comando inicia novo projeto chamado painel?', 'ng new painel', 'Estrutura de aplicação painel criada.', 'O CLI pode perguntar por opções de configuração.'],
    ['Entrar na pasta', 'Após criar painel, como acessar sua pasta?', 'cd painel', 'Terminal dentro do projeto.', 'Comandos seguintes devem rodar na pasta correta.'],
    ['Servir aplicação', 'Qual comando serve e abre o projeto?', 'ng serve --open', 'Servidor de desenvolvimento iniciado; navegador solicitado.', 'Se a opção ou comportamento mudar, consulte guia do CLI.'],
    ['Tipar texto', 'Declare uma constante titulo textual em TypeScript.', 'const titulo: string = "Aulas";', 'titulo contém texto.', 'O tipo string documenta e verifica o valor.'],
    ['Tipar quantidade', 'Declare quantidade como número 4.', 'const quantidade: number = 4;', 'quantidade contém 4.', 'number aceita valores numéricos.'],
    ['Standalone', 'Explique em termos simples um componente standalone.', 'É um componente que declara diretamente dependências necessárias e não precisa ser declarado em um NgModule.', 'Componente autônomo na configuração.', 'É o padrão moderno comum, mas projetos antigos podem usar módulos.'],
    ['Atualizar instruções', 'Um tutorial antigo usa opções diferentes de ng new. Como proceder?', 'Conferir documentação oficial da versão instalada e adaptar o comando.', 'Comando compatível com CLI atual.', 'Opções e versões mudam ao longo do tempo.'],
  ], angularRefs),
  lesson('componentes', 'Componentes, templates e binding', 'Construindo a interface', [
    'Um componente Angular combina uma classe TypeScript, um template e metadados como selector. Em projetos standalone, `standalone: true` e `imports` deixam explícitas dependências do template.',
    'Templates usam binding para conectar dados e ações: `{{ }}` exibe texto, `[property]` envia valor a uma propriedade e `(event)` escuta um evento. `[(ngModel)]` combina leitura e atualização para formulário template-driven, com a dependência FormsModule.',
    'O template é HTML estendido com sintaxe Angular. Interpolação de texto escapa conteúdo de forma apropriada; evite tratar entrada de usuário como HTML confiável.',
  ], [
    { title: 'Componente standalone', code: '@Component({\n  selector: "app-saudacao",\n  standalone: true,\n  template: `<h1>{{ titulo }}</h1>`\n})\nexport class SaudacaoComponent { titulo = "Olá"; }', output: 'O template exibe o valor titulo.', comment: 'Código simplificado. Em projetos standalone, importe componentes e diretivas usados conforme necessário.' },
    { title: 'Property e event binding', code: '<button [disabled]="ocupado" (click)="salvar()">Salvar</button>', output: 'Botão desabilitado quando ocupado; clique chama salvar.', comment: 'Colchetes enviam valor; parênteses escutam evento.' },
  ], 'Escreva um componente standalone com valor interpolado e botão ligado a método.', [
    ['Metadado', 'Qual decorador configura metadados de um componente Angular?', '@Component(...)', 'Metadados incluem seletor, template e configuração.', 'O decorador conecta a classe à infraestrutura Angular.'],
    ['Classe', 'Declare classe SaudacaoComponent exportável.', 'export class SaudacaoComponent {}', 'Classe disponível para importação.', 'O decorador @Component costuma preceder a declaração.'],
    ['Interpolação', 'Mostre a propriedade nome no template.', '{{ nome }}', 'O valor de nome aparece como texto.', 'Interpolação de template exibe uma expressão.'],
    ['Property binding', 'Desabilite botão com booleano ocupado.', '<button [disabled]="ocupado">Enviar</button>', 'disabled recebe o valor de ocupado.', 'Property binding passa valor de classe ao elemento.'],
    ['Event binding', 'Chame salvar quando houver clique.', '<button (click)="salvar()">Salvar</button>', 'O método responde ao clique.', 'Parênteses declaram escuta de evento.'],
    ['Combinar bindings', 'Desabilite botão enquanto enviando e chame enviar no clique.', '<button [disabled]="enviando" (click)="enviar()">Enviar</button>', 'Ação fica indisponível enquanto enviando.', 'Estado e evento podem coexistir.'],
    ['Selector', 'Escolha tag selector app-cartao no HTML.', '<app-cartao></app-cartao>', 'Angular identifica o componente pelo selector.', 'Selector precisa corresponder à configuração do componente.'],
    ['Template externo', 'Como apontar para um arquivo template separado?', 'Use `templateUrl: "./cartao.html"` nos metadados.', 'O template é carregado do arquivo indicado pelo projeto.', 'Caminho relativo à definição do componente.'],
    ['FormsModule', 'O que importar para usar ngModel num componente standalone?', 'Importe FormsModule no array imports do componente.', 'ngModel fica disponível no template.', 'Também é necessário nomear controle quando usado dentro de form em certos cenários.'],
    ['Segurança de texto', 'É seguro inserir texto de usuário via interpolação normal?', 'Interpolação normal exibe texto com tratamento de segurança Angular; não use bypass de sanitização sem necessidade e confiança justificada.', 'Entrada aparece como texto.', 'Nunca marque conteúdo não confiável como HTML seguro.'],
  ], angularRefs),
  lesson('controle', 'Controle de fluxo e listas', 'Templates dinâmicos', [
    'Templates Angular atuais oferecem `@if` para trechos condicionais e `@for` para listas. Essas construções de controle modernas são parte do template Angular; tutoriais antigos podem mostrar as diretivas estruturais `*ngIf` e `*ngFor`.',
    'Use `@for (item of itens; track item.id)` para acompanhar elementos com uma identidade estável. O `track` permite ao Angular relacionar itens de dados e elementos DOM durante atualizações.',
    'Condições e listas deixam o template legível, mas lógica complexa deve ser preparada na classe ou em funções auxiliares.',
  ], [
    { title: 'Condição @if', code: '@if (carregando) {\n  <p>Carregando...</p>\n} @else {\n  <p>Pronto</p>\n}', output: 'Exibe uma mensagem conforme carregando.', comment: 'Sintaxe moderna de controle de fluxo do template.' },
    { title: 'Lista @for', code: '@for (curso of cursos; track curso.id) {\n  <p>{{ curso.titulo }}</p>\n}', output: 'Um parágrafo por curso.', comment: 'Use uma chave de rastreamento estável para itens da coleção.' },
  ], 'Adapte uma interface simples para representar estados vazio, carregando e lista de dados.', [
    ['Condição simples', 'Exiba “Sem dados” quando vazio for verdadeiro usando @if.', '@if (vazio) { <p>Sem dados</p> }', 'Mensagem aparece quando vazio é true.', 'A expressão é avaliada pelo template.'],
    ['Alternativa', 'Inclua mensagem “Há dados” no ramo else.', '@if (vazio) { <p>Sem dados</p> } @else { <p>Há dados</p> }', 'Um dos dois estados é apresentado.', 'else cobre o caso complementar.'],
    ['Iterar array', 'Mostre cada item de itens com @for.', '@for (item of itens; track item.id) { <p>{{ item.nome }}</p> }', 'Um parágrafo por item.', 'Use item.id estável e único.'],
    ['Lista vazia', 'Mostre “Nenhum curso” quando lista vazia.', '@for (curso of cursos; track curso.id) { <p>{{ curso.titulo }}</p> } @empty { <p>Nenhum curso</p> }', 'Lista ou mensagem vazia.', '@empty é o ramo para coleção sem itens.'],
    ['Carregamento', 'Escolha ordem de estados: carregando, sem resultados e lista.', '@if (carregando) { <p>Carregando</p> } @else if (cursos.length === 0) { <p>Sem resultados</p> } @else { @for (curso of cursos; track curso.id) { <p>{{ curso.titulo }}</p> } }', 'Estados mutuamente apropriados.', 'Evita mostrar conteúdo vazio durante carregamento.'],
    ['Identidade', 'Por que track id é preferível ao índice numa lista que muda?', 'O id estável mantém associação correta entre dados e elementos quando há inserções, remoções ou reordenação.', 'Itens preservam identidade.', 'Índices podem mudar após edição da lista.'],
    ['Sintaxe antiga', 'Um projeto antigo usa *ngFor. Isso prova que está errado?', 'Não; *ngFor é sintaxe tradicional válida em muitos projetos, enquanto @for é a sintaxe moderna atual.', 'Escolha a sintaxe compatível com versão e estilo do projeto.', 'Verifique a documentação da versão usada.'],
    ['Booleano', 'Qual expressão deve controlar um @if para variável ativo?', '@if (ativo) { ... }', 'Bloco aparece quando ativo é verdadeiro.', 'Expressões booleanas definem o ramo.'],
    ['Lista de cartões', 'Renderize componente app-curso dentro de @for.', '@for (curso of cursos; track curso.id) { <app-curso [curso]="curso" /> }', 'Um cartão por curso com dado associado.', 'Property binding fornece o objeto ao filho.'],
    ['Evitar lógica complexa', 'O template tem uma condição longa e difícil. Onde simplificar?', 'Prepare um getter ou propriedade computada clara na classe e use essa propriedade no template.', 'Template verifica uma condição legível.', 'A classe concentra lógica e melhora leitura.'],
  ], angularRefs),
  lesson('servicos-forms', 'Serviços, injeção e formulários', 'Dados e interação', [
    'Serviços são classes adequadas para lógica compartilhada, como acesso a dados. `@Injectable({ providedIn: "root" })` registra um serviço no injetor raiz; um componente pode recebê-lo pelo construtor ou pela função `inject`.',
    'Injeção de dependências permite fornecer implementações sem o componente criar diretamente toda dependência. Em formulários, Angular oferece abordagens template-driven e reativa; a abordagem reativa modela controles explicitamente com ReactiveFormsModule.',
    'Valide dados no cliente para orientar a pessoa, mas validações importantes também precisam existir no servidor da aplicação real.',
  ], [
    { title: 'Serviço', code: '@Injectable({ providedIn: "root" })\nexport class CursoService {\n  listar() { return ["Angular", "TypeScript"]; }\n}', output: 'Um serviço retorna coleção simples de cursos.', comment: 'Em aplicações reais, dados podem vir de um backend via HttpClient.' },
    { title: 'Formulário reativo', code: 'form = new FormGroup({ nome: new FormControl("", Validators.required) });', output: 'Grupo de formulário com campo nome obrigatório.', comment: 'Importe os tipos e ReactiveFormsModule conforme configuração standalone atual.' },
  ], 'Separe acesso a dados em serviço e modele um formulário com validação apropriada.', [
    ['Definir serviço', 'Declare serviço Angular que possa ser injetado pela raiz.', '@Injectable({ providedIn: "root" })\nexport class AvisoService {}', 'Serviço registrado no injetor raiz.', 'O decorador comunica dependências ao sistema de DI.'],
    ['Método de dados', 'Adicione método listar que retorna array vazio tipado como string[].', 'listar(): string[] { return []; }', 'Método retorna lista de texto.', 'Tipos de retorno documentam contrato.'],
    ['Injetar serviço', 'Injete AvisoService num componente usando inject.', 'private avisoService = inject(AvisoService);', 'Componente recebe serviço do injetor.', 'Importe inject e AvisoService; forma de injeção varia conforme estilo.'],
    ['Chamar serviço', 'Carregue lista pelo método listar do serviço.', 'avisos = this.avisoService.listar();', 'avisos recebe lista retornada.', 'Para fluxo assíncrono real, modele Observable ou Promise.'],
    ['Template driven', 'Que módulo habilita ngModel?', 'FormsModule.', 'Binding ngModel disponível.', 'Importe no componente standalone que usa a diretiva.'],
    ['Criar controle', 'Qual classe representa um campo num formulário reativo?', 'FormControl.', 'Um controle individual de formulário.', 'Pode receber valor inicial e validadores.'],
    ['Campo obrigatório', 'Associe validador obrigatório ao campo nome.', 'new FormControl("", Validators.required)', 'Campo inválido quando vazio.', 'A validação facilita feedback de interface.'],
    ['Grupo', 'Agrupe controle nome num formulário.', 'new FormGroup({ nome: new FormControl("") })', 'Grupo contém campo nome.', 'FormGroup representa conjunto de controles.'],
    ['Imports reativos', 'Que módulo habilita formulários reativos no template standalone?', 'ReactiveFormsModule.', 'Diretivas de formulário reativo disponíveis.', 'Importe também as classes necessárias para a lógica.'],
    ['Validar servidor', 'A validação do navegador basta para proteger um cadastro?', 'Não. O servidor precisa validar dados e autorização também.', 'Cliente orienta; servidor aplica regras confiáveis.', 'Cliente pode ser contornado.'],
  ], angularRefs),
  lesson('rotas', 'Roteamento e organização', 'Navegação', [
    'O roteador Angular associa URLs a componentes e permite navegação na SPA. Uma configuração de rotas pode associar o caminho `cursos` a CursosComponent e apresentar o destino em `<router-outlet>`.',
    'Em configuração standalone, forneça as rotas com `provideRouter(routes)` na inicialização e importe RouterOutlet/RouterLink onde forem usados. `routerLink` navega sem recarregar a página inteira.',
    'Roteamento não substitui autorização no servidor. Guardas ajudam na experiência de navegação, mas a API deve proteger recursos privados.',
  ], [
    { title: 'Definir rotas', code: 'const routes: Routes = [\n  { path: "cursos", component: CursosComponent }\n];', output: 'URL /cursos associa a CursosComponent.', comment: 'A configuração é registrada com provideRouter na inicialização standalone.' },
    { title: 'Link e outlet', code: '<a routerLink="/cursos">Cursos</a>\n<router-outlet />', output: 'O link navega e o destino aparece no outlet.', comment: 'Importe RouterLink e RouterOutlet onde o template os usa.' },
  ], 'Planeje duas rotas para o catálogo e navegue entre elas com links do Angular.', [
    ['Tipo de rota', 'O que uma rota associa numa SPA Angular?', 'Um caminho de URL a um componente ou outra configuração de navegação.', 'URL determina tela de destino.', 'Rotas podem ter parâmetros e outras opções.'],
    ['Rota inicial', 'Associe path cursos a CursosComponent.', '{ path: "cursos", component: CursosComponent }', '/cursos mostra CursosComponent.', 'Componente precisa estar corretamente importado.'],
    ['Rota de detalhe', 'Associe path curso/:id ao componente DetalheComponent.', '{ path: "curso/:id", component: DetalheComponent }', '/curso/42 abre tela de detalhe com id 42.', 'Parâmetro identifica recurso pela URL.'],
    ['Outlet', 'Qual elemento mostra o componente da rota ativa?', '<router-outlet />', 'Destino da rota aparece no outlet.', 'Importe RouterOutlet no componente que o contém.'],
    ['Link', 'Crie link de template para /cursos.', '<a routerLink="/cursos">Cursos</a>', 'Link navega para cursos.', 'Importe RouterLink no componente standalone.'],
    ['Configurar roteador', 'Qual provider registra routes numa aplicação standalone?', 'provideRouter(routes)', 'Roteador recebe tabela de rotas.', 'É configurado na inicialização da aplicação.'],
    ['Fallback', 'O que fazer com caminho desconhecido?', 'Adicionar rota curinga no fim da configuração, por exemplo `{ path: "**", component: NaoEncontradoComponent }`.', 'Página de não encontrado.', 'A ordem importa; curinga deve vir depois das rotas específicas.'],
    ['Navegar com id', 'Que URL corresponde ao id 7 em curso/:id?', '/curso/7', 'Segmento 7 é parâmetro id.', 'O componente pode ler parâmetros via API do roteador.'],
    ['SPA', 'O link routerLink geralmente recarrega o documento inteiro?', 'Não; ele solicita navegação interna controlada pelo roteador.', 'O destino troca dentro da aplicação.', 'O servidor ainda precisa servir a SPA para URLs diretas.'],
    ['Segurança de rota', 'Uma guarda de rota substitui autorização da API?', 'Não. A API deve validar autenticação e permissão independentemente da interface.', 'Proteção real no backend.', 'Guardas melhoram fluxo de navegação, não são barreira de segurança suficiente.'],
  ], angularRefs),
  lesson('projeto-final', 'Projeto final: catálogo de cursos', 'Projeto guiado', [
    'O projeto combina uma página de catálogo, detalhe, serviço de dados e formulário reativo. Configure CLI, componentes standalone e rotas antes de detalhar a apresentação.',
    'Etapas: (1) conferir Node e Angular CLI oficiais; (2) criar com `ng new catalogo`; (3) planejar cursos com id e título; (4) criar CursoService; (5) criar componentes standalone de lista e detalhe; (6) definir rotas e outlet; (7) adicionar formulário de cadastro com validação; (8) executar ng serve --open e revisar navegação.',
    'Abra o projeto Angular no VS Code. Os exemplos desta aula orientam a edição dos arquivos; execute o servidor de desenvolvimento pelo terminal integrado e confira a aplicação no navegador. Use a documentação oficial para adaptar APIs e sintaxe à versão instalada.',
  ], [
    { title: 'Modelo e serviço', code: 'export interface Curso { id: number; titulo: string; }\n@Injectable({ providedIn: "root" })\nexport class CursoService { cursos: Curso[] = []; }', output: 'Um contrato de curso e serviço compartilhado.', comment: 'Um serviço real deve encapsular regras de leitura e atualização.' },
    { title: 'Rotas do catálogo', code: 'const routes: Routes = [\n  { path: "cursos", component: ListaComponent },\n  { path: "curso/:id", component: DetalheComponent }\n];', output: 'Lista e detalhe ficam em URLs separadas.', comment: 'Registre routes com provideRouter e exiba conteúdo em RouterOutlet.' },
  ], 'Implemente localmente o catálogo, rotas e formulário, executando e revisando cada parte no projeto Angular.', [
    ['Etapa 1: criar', 'Qual comando cria projeto Angular catálogo?', 'ng new catalogo', 'CLI gera a estrutura inicial.', 'Responda às opções e consulte o CLI atual.'],
    ['Etapa 2: servir', 'Como iniciar servidor e abrir navegador?', 'ng serve --open', 'Aplicação fica disponível localmente.', 'Execute na pasta do projeto.'],
    ['Etapa 3: contrato', 'Defina interface Curso com id numérico e titulo textual.', 'interface Curso { id: number; titulo: string; }', 'Tipo Curso documenta os campos.', 'TypeScript ajuda a identificar incompatibilidades durante desenvolvimento.'],
    ['Etapa 4: serviço', 'Crie serviço singleton de catálogo.', '@Injectable({ providedIn: "root" })\nexport class CursoService { listar(): Curso[] { return []; } }', 'Serviço oferece listar.', 'Projeto maior pode buscar dados de API em vez de array local.'],
    ['Etapa 5: componente lista', 'Que classe de componente exibe coleção?', 'ListaComponent recebe CursoService e mantém cursos para exibição.', 'Componente apresenta lista.', 'Em standalone, importe diretivas e componentes do template.'],
    ['Etapa 6: template', 'Renderize a lista usando @for e id.', '@for (curso of cursos; track curso.id) { <a [routerLink]="[\'/curso\', curso.id]">{{ curso.titulo }}</a> }', 'Um link de detalhe por curso.', 'Importe RouterLink e use sintaxe compatível com versão.'],
    ['Etapa 7: rotas', 'Configure lista em /cursos e detalhe em /curso/:id.', '[{ path: "cursos", component: ListaComponent }, { path: "curso/:id", component: DetalheComponent }]', 'Duas telas acessíveis por URL.', 'Registre-as com provideRouter(routes).'],
    ['Etapa 8: outlet', 'Onde renderizar tela ativa?', 'Inclua `<router-outlet />` no componente raiz.', 'Rota ativa aparece no espaço reservado.', 'Importe RouterOutlet.'],
    ['Etapa 9: formulário', 'Como exigir título num formulário reativo?', 'new FormControl("", Validators.required)', 'Título vazio torna controle inválido.', 'Mostre erro de forma acessível e bloqueie envio inválido.'],
    ['Etapa 10: revisão', 'Liste três revisões antes de considerar projeto funcionando.', 'Verifique rota da lista, navegação para detalhe e validação do formulário após `ng serve --open`.', 'Fluxos principais revisados no navegador local.', 'No VS Code, rode `ng serve --open` no terminal integrado e confira esses fluxos no navegador; valide os comandos na documentação da versão instalada.'],
  ], angularRefs),
];

export const reactBook = {
  id: 'react',
  title: 'React: interfaces por componentes',
  subtitle: 'Um caminho progressivo de JSX a um catálogo de cursos. Comandos e versões mudam; confira a documentação oficial.',
  lessons: reactLessons,
};

export const angularBook = {
  id: 'angular',
  title: 'Angular: aplicações web estruturadas',
  subtitle: 'Um caminho progressivo de TypeScript e templates a um catálogo com rotas. Comandos e versões mudam; confira a documentação oficial.',
  lessons: angularLessons,
};
