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
  { label: 'React: Estrutura do estado', url: 'https://react.dev/learn/choosing-the-state-structure' },
  { label: 'React: Não precisa de efeito?', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
  { label: 'React Router: roteamento declarativo', url: 'https://reactrouter.com/start/declarative/installation' },
  { label: 'Testing Library: React', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
  { label: 'Vite: guia oficial', url: 'https://vite.dev/guide/' },
];
const angularRefs = [
  { label: 'Angular: instalação', url: 'https://angular.dev/installation' },
  { label: 'Angular: componentes', url: 'https://angular.dev/essentials/components' },
  { label: 'Angular: templates', url: 'https://angular.dev/essentials/templates' },
  { label: 'Angular: configuração de produção', url: 'https://angular.dev/tools/cli/deployment' },
  { label: 'TypeScript: handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
  { label: 'Angular: formulários', url: 'https://angular.dev/guide/forms' },
  { label: 'Angular: TypeScript', url: 'https://angular.dev/essentials/typescript' },
  { label: 'Angular: sinais reativos', url: 'https://angular.dev/guide/signals' },
  { label: 'Angular: requisições HTTP', url: 'https://angular.dev/guide/http' },
  { label: 'Angular: roteamento', url: 'https://angular.dev/guide/routing' },
  { label: 'Angular: testes', url: 'https://angular.dev/guide/testing' },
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
  lesson('estado-derivado', 'Modelar estado sem duplicar dados', 'Estado confiável', [
    'Estado é a fonte dos dados que mudam. Antes de criar um `useState`, pergunte se o valor pode ser calculado a partir de props e de outro estado. Guardar as duas coisas cria mais chances de ficarem diferentes.',
    'Para listas, atualize sem alterar o array ou objeto original. `map`, `filter` e a sintaxe de espalhamento criam novos valores; a forma funcional do setter usa a versão mais recente do estado.',
    'Quando dois componentes precisam compartilhar o mesmo estado, ele sobe para o ancestral comum. O pai mantém o dado e envia valor e callbacks por props; filhos apresentam os dados e comunicam ações.',
  ], [
    { title: 'Atualizar item sem mutação', code: 'const [tarefas, setTarefas] = useState([{ id: 1, titulo: "Ler JSX", concluida: false }]);\nfunction alternar(id) {\n  setTarefas(atuais => atuais.map(t =>\n    t.id === id ? { ...t, concluida: !t.concluida } : t\n  ));\n}', output: 'O item com id 1 recebe um novo objeto; os demais permanecem iguais.', comment: 'map cria outro array e o espalhamento preserva os campos do item. Não use tarefas[0].concluida = true.' },
    { title: 'Calcular lista visível', code: 'const [filtro, setFiltro] = useState("");\nconst visiveis = cursos.filter(curso =>\n  curso.titulo.toLowerCase().includes(filtro.toLowerCase())\n);', output: 'visiveis é recalculado a partir dos dados e do filtro atuais.', comment: 'A lista filtrada não precisa ser outro estado nem de useEffect: é um valor derivado durante a renderização.' },
  ], 'No catálogo, implemente marcar curso como concluído e derive as listas “todos” e “pendentes” a partir de um único array de cursos.', [
    ['Estado ou cálculo', 'A contagem de itens é o tamanho do array cursos. Você criaria outro useState?', 'Não. Use `const total = cursos.length` durante a renderização.', 'total acompanha cursos.', 'Não armazene um valor que pode ser calculado a partir de outro estado.'],
    ['Imutabilidade', 'Por que `cursos.push(novoCurso)` não é a atualização adequada do estado?', 'push altera o array existente. Crie outro: `setCursos(atuais => [...atuais, novoCurso])`.', 'Um novo array contém o curso.', 'React compara referências para reconhecer atualizações.'],
    ['Atualização funcional', 'Aumente pontos usando o valor mais recente do contador.', 'setPontos(atual => atual + 1)', 'O valor anterior aumenta em um.', 'A função evita depender de uma captura antiga quando há atualizações próximas.'],
    ['Editar por id', 'Marque como concluída apenas a tarefa cujo id é 8.', 'setTarefas(lista => lista.map(t => t.id === 8 ? { ...t, concluida: true } : t))', 'Somente tarefa 8 muda.', 'map mantém a identidade dos demais objetos.'],
    ['Remover por id', 'Retire tarefa 8 sem alterar o array atual.', 'setTarefas(lista => lista.filter(t => t.id !== 8))', 'Uma nova lista omite tarefa 8.', 'filter devolve um novo array.'],
    ['Valor derivado', 'Calcule quantos cursos estão publicados.', 'const publicados = cursos.filter(curso => curso.publicado).length;', 'Contagem derivada dos cursos.', 'Uma contagem simples não requer estado duplicado.'],
    ['Estado mínimo', 'Uma tela mostra cursos, filtro e cursos filtrados. O que guardar?', 'Guarde cursos e filtro; calcule os cursos filtrados durante a renderização.', 'Uma fonte para dados e outra para o critério.', 'Estado mínimo reduz inconsistências.'],
    ['Subir estado', 'Irmãos precisam do mesmo filtro. Onde manter filtro?', 'No componente ancestral comum, passando o valor e a função por props.', 'Os dois irmãos observam o mesmo filtro.', 'Esse padrão é conhecido como elevar o estado.'],
    ['Callback de filho', 'Como o filho informa ao pai que o id 3 deve ser removido?', 'Receba uma prop callback, como `onRemover`, e chame `onRemover(3)` no evento.', 'A ação chega ao componente que possui o estado.', 'Filhos não alteram diretamente props.'],
    ['Evitar estado inconsistente', 'A tela guarda `cursos`, `total` e `visiveis`, mas os dois últimos são calculáveis. Como simplificar?', 'Mantenha cursos e filtro; derive total e visiveis. Atualize cursos de modo imutável.', 'Menos estado e menos sincronização.', 'Uma única fonte de verdade facilita depuração.'],
  ], reactRefs),
  lesson('formularios-validacao', 'Formulários, validação e retorno claro', 'Interação acessível', [
    'Use `<form onSubmit>` para que Enter e o botão de envio acionem o mesmo fluxo. A função recebe o evento, impede o recarregamento padrão quando o envio é local e valida os dados antes de atualizar a interface.',
    'Um campo controlado recebe `value` do estado e atualiza esse estado em `onChange`. Dê a cada campo um rótulo associado; mensagens de erro precisam explicar como corrigir o campo e ser anunciadas por tecnologia assistiva.',
    'Validação no navegador melhora a experiência, mas não protege dados. O servidor deve validar novamente. Evite limpar os campos ou mostrar sucesso antes de saber que a operação realmente terminou.',
  ], [
    { title: 'Validar antes de salvar', code: 'const [email, setEmail] = useState("");\nconst [erro, setErro] = useState("");\nconst [mensagem, setMensagem] = useState("");\nfunction enviar(event) {\n  event.preventDefault();\n  if (!event.currentTarget.reportValidity()) return;\n  setErro("");\n  setMensagem(`Inscrição pronta para ${email}.`);\n}', output: 'O navegador verifica required/type=email; o React atualiza a mensagem após um envio válido.', comment: 'Este exemplo não envia dados a um servidor. O feedback “pronta” não deve ser confundido com cadastro persistido.' },
    { title: 'Associar erro ao campo', code: '<label htmlFor="email">E-mail</label>\n<input id="email" type="email" value={email}\n  aria-invalid={Boolean(erro)} aria-describedby="email-ajuda email-erro"\n  onChange={event => setEmail(event.target.value)} />\n<p id="email-ajuda">Use um endereço que você acompanha.</p>\n<p id="email-erro" role="status">{erro}</p>', output: 'O rótulo, a ajuda e o erro ficam ligados ao campo.', comment: 'Em uma aplicação real, escolha quando mostrar erro (por exemplo, após tentativa de envio) e mova o foco quando necessário.' },
  ], 'Acrescente ao catálogo um formulário de inscrição com campos obrigatórios, mensagens específicas, validação antes de salvar e estado de sucesso que só aparece após envio válido.', [
    ['Evento correto', 'Que evento do form trata clique no botão e envio pela tecla Enter?', 'Use `onSubmit` no elemento `<form>`.', 'Uma função trata as duas formas de envio.', 'O formulário tem comportamento nativo útil para teclado.'],
    ['Evitar recarga local', 'Qual linha evita o envio tradicional ao processar dados localmente?', 'event.preventDefault()', 'A tela não recarrega neste fluxo local.', 'Uma API remota ainda exige uma requisição explícita.'],
    ['Rótulo', 'Associe o label “Nome completo” ao campo id nome.', '<label htmlFor="nome">Nome completo</label><input id="nome" />', 'Campo recebe um nome acessível.', 'Em JSX, o atributo é htmlFor.'],
    ['Campo controlado', 'Que par mantém um campo texto sincronizado com nome?', 'value={nome} e onChange={event => setNome(event.target.value)}', 'Digitação atualiza o estado.', 'O valor exibido vem do estado.'],
    ['Validação nativa', 'Que atributos pedem e-mail e preenchimento ao navegador?', '<input type="email" required />', 'O navegador verifica formato básico e presença.', 'A API de validação melhora UX, mas não substitui o servidor.'],
    ['Mensagem associada', 'Como ligar ajuda de id email-ajuda ao campo?', 'Inclua `aria-describedby="email-ajuda"` no input e mantenha esse id no texto de ajuda.', 'Tecnologia assistiva pode anunciar a ajuda.', 'O id precisa existir e ser único na página.'],
    ['Erro compreensível', 'O campo está inválido. “Erro 422” é uma mensagem útil ao aluno?', 'Não. Explique o problema e a ação, por exemplo “Informe um e-mail válido”.', 'A pessoa sabe como corrigir.', 'Mensagens devem apontar o próximo passo.'],
    ['Não anunciar sucesso cedo', 'A API está carregando. Quando mostrar “Inscrição concluída”?', 'Somente depois de uma resposta bem-sucedida do servidor.', 'Sucesso corresponde ao resultado real.', 'Diferencie estado de envio e estado concluído.'],
    ['Estado do envio', 'Quais estados visuais mínimos um envio assíncrono precisa representar?', 'Pronto, enviando, erro e sucesso.', 'Cada resultado tem feedback.', 'A pessoa não fica sem saber se a ação funcionou.'],
    ['Proteção de dados', 'Validar um formulário apenas no navegador impede entradas indevidas?', 'Não. O servidor deve validar e autorizar cada operação.', 'Validação no cliente orienta; servidor aplica regras confiáveis.', 'O navegador pode ser alterado pelo usuário.'],
  ], reactRefs),
  lesson('dados-remotos', 'Buscar dados e tratar estados de rede', 'Aplicação real', [
    'Uma chamada HTTP pode demorar, falhar ou devolver uma lista vazia. Modele esses resultados separadamente: carregando, erro, vazio e conteúdo. Isso evita telas em branco e permite que a pessoa tente novamente.',
    'Para um exemplo didático com Vite, `fetch` pode começar num efeito quando a tela aparece. A função de efeito não deve ser `async`; declare uma função assíncrona dentro dela. Use `AbortController` ou uma limpeza equivalente para não aplicar uma resposta antiga depois que a tela mudou.',
    'Confira `response.ok`: `fetch` não rejeita a Promise apenas porque recebeu, por exemplo, um status 404. Em uma aplicação de produção, uma biblioteca/framework pode oferecer cache, carregamento no servidor e revalidação mais completos.',
  ], [
    { title: 'Carregar e tratar resposta HTTP', code: 'const [estado, setEstado] = useState({ tipo: "carregando", cursos: [] });\nuseEffect(() => {\n  const controller = new AbortController();\n  async function carregar() {\n    try {\n      const resposta = await fetch("/api/cursos", { signal: controller.signal });\n      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);\n      const dados = await resposta.json();\n      if (!Array.isArray(dados)) throw new Error("A API não retornou uma lista de cursos.");\n      const cursos = dados;\n      setEstado({ tipo: cursos.length ? "sucesso" : "vazio", cursos });\n    } catch (erro) {\n      if (erro.name !== "AbortError") setEstado({ tipo: "erro", cursos: [] });\n    }\n  }\n  carregar();\n  return () => controller.abort();\n}, []);', output: 'A interface pode distinguir resposta com cursos, lista vazia, erro e carregamento.', comment: 'O caminho /api/cursos é ilustrativo; esta prévia não acessa rede. A limpeza cancela a requisição quando o componente sai.' },
    { title: 'Mostrar quatro estados', code: '{estado.tipo === "carregando" && <p role="status">Carregando cursos…</p>}\n{estado.tipo === "erro" && <p role="alert">Não foi possível carregar. Tente novamente.</p>}\n{estado.tipo === "vazio" && <p>Nenhum curso publicado ainda.</p>}\n{estado.tipo === "sucesso" && <Lista cursos={estado.cursos} />}', output: 'Cada estado da chamada recebe conteúdo e semântica próprios.', comment: 'Em uma tela real, o botão “Tentar novamente” inicia nova chamada e recebe foco previsível.' },
  ], 'Substitua dados fixos do catálogo por uma chamada demonstrativa. Exiba carregamento, erro, lista vazia e sucesso; adicione nova tentativa e não mostre falha como se fosse lista vazia.', [
    ['Tempo de rede', 'Por que a resposta de uma API não deve ser tratada como imediata?', 'A rede pode levar tempo ou falhar; a interface precisa comunicar carregamento e resultado.', 'A tela mostra o andamento da operação.', 'A latência varia entre conexões.'],
    ['Checar status', 'O que `fetch` faz com um status HTTP 404?', 'Resolve a Promise com Response; verifique `resposta.ok` e trate status não bem-sucedido.', 'A aplicação reconhece falha HTTP.', 'Rejeição automática ocorre para falha de rede, não para todo status de erro.'],
    ['Ler JSON', 'Qual método converte corpo JSON em dados JavaScript?', 'await resposta.json()', 'O corpo é analisado como dados.', 'Formato e esquema ainda devem ser verificados.'],
    ['Estados', 'Liste quatro estados de interface para uma coleção remota.', 'Carregando, erro, vazio e sucesso com resultados.', 'Quatro situações explicitamente modeladas.', 'Uma mensagem vazia não deve mascarar falha.'],
    ['Abortar', 'Por que cancelar fetch em limpeza do efeito?', 'Para interromper trabalho que ficou obsoleto quando componente saiu ou a consulta mudou.', 'A resposta antiga deixa de atualizar a tela.', 'AbortController fornece um sinal de cancelamento.'],
    ['Função async', 'Pode escrever `useEffect(async () => {...})`?', 'Não; o efeito deve retornar vazio ou uma função de limpeza. Crie e chame uma função async dentro dele.', 'O efeito consegue devolver limpeza síncrona.', 'Uma Promise não é uma função de limpeza.'],
    ['Vazio vs erro', 'A API retornou erro. É correto exibir “Ainda não há cursos”?', 'Não. Mostre erro e ofereça nova tentativa; vazio descreve uma resposta bem-sucedida sem itens.', 'Estados não confundem causas distintas.', 'Uma UI honesta facilita diagnóstico e confiança.'],
    ['Repetir chamada', 'Qual ação inicia a tentativa após um erro?', 'Chame novamente a função de carregamento e retorne ao estado carregando.', 'A pessoa pode recuperar-se de falha temporária.', 'O novo fluxo deve atualizar o feedback.'],
    ['Dados não confiáveis', 'A anotação TypeScript ou estrutura JSON garante que a API enviou dados corretos?', 'Não. Verifique o formato recebido e trate valores ausentes/inválidos.', 'Dados externos precisam de validação.', 'Tipos no cliente não validam o servidor em tempo de execução.'],
    ['Separar responsabilidades', 'Onde colocar regra reutilizável de carregar cursos?', 'Em uma função de dados ou serviço/hook dedicado, mantendo a tela responsável por apresentar os estados.', 'Regra reutilizável; componente apresenta resultado.', 'Separar lógica torna manutenção mais simples.'],
  ], reactRefs),
  lesson('rotas-react', 'Rotas, links e URL compartilhável', 'Navegação da aplicação', [
    'Uma aplicação com lista e detalhes precisa de URLs que a pessoa possa atualizar, salvar e compartilhar. React Router conecta caminhos a componentes sem recarregar o documento inteiro.',
    'Para o projeto didático com Vite, instale `react-router` e envolva a aplicação com `BrowserRouter`. `Routes` e `Route` descrevem destinos; `Link` mantém a navegação interna. O guia oficial também apresenta modos de dados e de framework para aplicações mais completas.',
    'Um parâmetro como `/cursos/7` identifica o curso 7. Trate id inexistente com uma tela de não encontrado. Em produção, configure o servidor para encaminhar URLs da SPA ao `index.html`, e proteja dados na API; esconder uma tela não é controle de acesso.',
  ], [
    { title: 'Lista e detalhe por rota', code: 'import { BrowserRouter, Routes, Route, Link } from "react-router";\nfunction App() {\n  return <BrowserRouter><nav><Link to="/cursos">Cursos</Link></nav>\n    <Routes>\n      <Route path="/cursos" element={<ListaCursos />} />\n      <Route path="/cursos/:id" element={<DetalheCurso />} />\n      <Route path="*" element={<NaoEncontrado />} />\n    </Routes>\n  </BrowserRouter>;\n}', output: 'O caminho escolhe lista, detalhe ou página de rota inexistente.', comment: 'Instale `npm i react-router`. Em projetos completos, avalie o modo framework recomendado pelo React Router.' },
    { title: 'Ler o parâmetro', code: 'import { useParams } from "react-router";\nfunction DetalheCurso() {\n  const { id } = useParams();\n  const curso = cursos.find(item => item.id === Number(id));\n  if (!curso) return <p>Curso não encontrado.</p>;\n  return <article><h1>{curso.titulo}</h1><p>{curso.resumo}</p></article>;\n}', output: 'A URL fornece id; a tela mostra o curso correspondente ou um estado de não encontrado.', comment: 'Verifique o parâmetro e o dado. Um parâmetro na URL não comprova autorização para acessar um recurso.' },
  ], 'Crie no projeto rotas para lista, detalhe por id e rota inexistente. Confira navegação por teclado, atualização da página e URL direta, com fallback de servidor para a SPA.', [
    ['Por que rota', 'Qual vantagem de usar /cursos/7 para detalhe?', 'A URL identifica a tela e pode ser atualizada, favoritada e compartilhada.', 'A rota representa o destino.', 'URLs ajudam navegação e comunicação.'],
    ['Instalar router', 'Qual pacote atual a instalação declarativa documentada usa?', '`npm i react-router` e depois importe os recursos de `react-router`.', 'A dependência é registrada no projeto.', 'Confirme as instruções da versão instalada.'],
    ['BrowserRouter', 'Onde envolver a árvore com BrowserRouter?', 'No ponto de entrada, envolvendo `<App />`.', 'Componentes abaixo têm contexto de roteamento.', 'Essa configuração usa a History API do navegador.'],
    ['Definir rota', 'Associe /cursos a ListaCursos.', '<Route path="/cursos" element={<ListaCursos />} />', 'A lista aparece nesse caminho.', 'Routes escolhe a correspondência.'],
    ['Link interno', 'Como navegar sem recarregar todo o documento?', 'Use `<Link to="/cursos">Cursos</Link>`.', 'O router controla a navegação interna.', 'Link ainda funciona como elemento navegável acessível.'],
    ['Parâmetro', 'Qual rota recebe um identificador variável?', '`<Route path="/cursos/:id" element={<DetalheCurso />} />`.', 'id é variável do caminho.', 'Use hook de roteador para lê-lo.'],
    ['Dado ausente', 'A busca por id não encontrou resultado. O que mostrar?', 'Uma página/estado “Curso não encontrado” com navegação de volta.', 'A tela não tenta ler propriedades de undefined.', 'Trate ausência explicitamente.'],
    ['Rota curinga', 'Qual propósito de uma rota path="*"?', 'Apresentar fallback para endereço não reconhecido.', 'Pessoa recebe orientação em vez de página vazia.', 'Posicione o fallback após rotas específicas.'],
    ['Fallback de hospedagem', 'Links internos funcionam, mas atualizar /cursos dá 404 no servidor. O que revisar?', 'Configure o servidor de hospedagem para encaminhar rotas da SPA a index.html.', 'URLs diretas carregam o app para resolução no cliente.', 'Essa regra é específica da plataforma de hospedagem.'],
    ['Autorização', 'Uma rota escondida impede acesso seguro ao dado privado?', 'Não. A API precisa verificar identidade e permissão a cada requisição.', 'Interface organiza navegação; servidor autoriza.', 'Código cliente é controlado pelo usuário.'],
  ], reactRefs),
  lesson('acessibilidade-react', 'Semântica, foco e estados anunciados', 'Qualidade para todas as pessoas', [
    'Componentes visuais devem continuar utilizáveis com teclado e leitor de tela. Prefira elementos HTML que já têm comportamento: botão para ação, link para navegar, label para campo, listas para coleções.',
    'Use foco visível e uma ordem lógica. Ao abrir diálogo ou mudar de fluxo, decida onde o foco deve ir e como retorna. Para atualizações como envio, `role="status"` pode anunciar uma mensagem sem deslocar a navegação; erros urgentes podem usar `role="alert"` com moderação.',
    'Acessibilidade se verifica no navegador: navegue sem mouse, amplie a tela, confira contraste e leia os controles com tecnologia assistiva. ARIA complementa HTML semântico; não substitui elementos corretos.',
  ], [
    { title: 'Estado anunciado', code: '<form onSubmit={salvar}>\n  <label htmlFor="titulo">Título do curso</label>\n  <input id="titulo" value={titulo} onChange={e => setTitulo(e.target.value)} />\n  <button type="submit">Adicionar curso</button>\n</form>\n<p role="status" aria-live="polite">{mensagem}</p>', output: 'Campo tem nome associado; o resultado do envio tem região de status.', comment: 'Não use aria-live em tudo: anúncios excessivos atrapalham. Mantenha a mensagem presente e atualize seu texto.' },
    { title: 'Ação e navegação', code: '<nav aria-label="Catálogo de cursos">\n  <a href="/cursos">Ver cursos</a>\n</nav>\n<button type="button" onClick={limparFiltro}>Limpar filtro</button>', output: 'Link representa navegação; botão representa uma ação.', comment: 'Não simule botão com div clicável: teclado, foco e semântica deixam de vir prontos.' },
  ], 'Revise as telas do catálogo usando só teclado. Corrija controles sem rótulo, ordem de foco, mensagens de status e semântica de links/botões; registre verificações no navegador.', [
    ['Escolher elemento', 'Abrir a página Cursos é navegação ou ação?', 'Navegação: use um link, como `<a href="/cursos">Cursos</a>` ou Link do roteador.', 'O navegador reconhece destino.', 'Link tem semântica e interação de teclado próprias.'],
    ['Botão real', 'Uma div recebe onClick para excluir. Que elemento usar?', 'Um `<button type="button">` com nome acessível.', 'A ação funciona com mouse, teclado e tecnologias assistivas.', 'Elementos nativos reduzem trabalho manual.'],
    ['Rótulo de campo', 'Como associar campo busca a “Buscar curso”?', '<label htmlFor="busca">Buscar curso</label><input id="busca" />', 'Nome acessível disponível.', 'O id precisa corresponder.'],
    ['Foco visível', 'Por que não remover outline sem substituí-lo?', 'Pessoas que navegam pelo teclado precisam saber qual controle está ativo.', 'O foco continua perceptível.', 'Se personalizar, preserve contraste claro.'],
    ['Status não urgente', 'Como anunciar “Filtro aplicado” sem mover foco?', 'Atualize uma região persistente com `role="status"` ou aria-live polite.', 'Leitor de tela recebe atualização.', 'Use regiões vivas com moderação.'],
    ['Erro urgente', 'Qual semântica pode anunciar uma falha de envio importante?', 'Um texto próximo ao formulário com `role="alert"`, além da associação com o campo quando aplicável.', 'A falha é comunicada.', 'Não dependa apenas de cor.'],
    ['Não usar só cor', 'Um campo inválido fica apenas vermelho. O que falta?', 'Mensagem textual e uma relação acessível, por exemplo aria-invalid e aria-describedby.', 'Problema pode ser identificado sem perceber cor.', 'Cor não deve ser o único indicador.'],
    ['Teclado', 'Que sequência manual verifica controles acessíveis?', 'Use Tab/Shift+Tab para percorrer, Enter/Espaço para ativar e confira o foco visual.', 'Fluxo pode ser testado sem mouse.', 'Inspecione ordem lógica e ausência de armadilhas.'],
    ['ARIA com cuidado', 'ARIA transforma qualquer elemento em botão plenamente funcional?', 'Não. Ela acrescenta semântica, mas não implementa sozinha foco e teclado.', 'HTML nativo continua preferível.', 'ARIA não corrige interação incompleta.'],
    ['Auditoria breve', 'Cite quatro verificações para a tela final.', 'Nomes e rótulos, teclado/foco, contraste, mensagens de estado e responsividade.', 'Uma revisão observável e repetível.', 'Acessibilidade melhora com ciclos de verificação.'],
  ], reactRefs),
  lesson('testes-react', 'Testar o comportamento que a pessoa usa', 'Confiabilidade', [
    'Teste automatizado verifica comportamento sem depender de memória. Um teste de componente renderiza a interface, localiza controles pelo nome visível/acessível e simula uma interação para confirmar o resultado.',
    'React Testing Library incentiva testes parecidos com o uso real. O teste não deve exigir detalhes internos como nomes de estado ou estrutura privada do componente; isso torna a suíte menos frágil a refatorações.',
    'Vite e as bibliotecas de teste precisam de configuração apropriada. O exemplo mostra o padrão de interação; instale e configure as dependências conforme suas versões oficiais antes de executá-lo. Também mantenha uma revisão manual no navegador.',
  ], [
    { title: 'Verificar adição por formulário', code: 'import { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { expect, test } from "vitest";\nimport Catalogo from "./Catalogo";\n\ntest("adiciona curso pelo formulário", async () => {\n  const user = userEvent.setup();\n  render(<Catalogo />);\n  await user.type(screen.getByRole("textbox", { name: /título do curso/i }), "Acessibilidade");\n  await user.click(screen.getByRole("button", { name: /adicionar curso/i }));\n  expect(screen.getByRole("heading", { name: "Acessibilidade" })).toBeTruthy();\n});', output: 'O teste simula digitação e clique, depois procura o curso visível.', comment: 'Configure Vitest com ambiente DOM e React Testing Library no projeto. Os comandos de configuração variam.' },
    { title: 'Testar validação observável', code: 'test("não adiciona título vazio", async () => {\n  const user = userEvent.setup();\n  render(<Catalogo />);\n  await user.click(screen.getByRole("button", { name: /adicionar curso/i }));\n  expect(screen.getByRole("alert").textContent).toMatch(/informe/i);\n});', output: 'A asserção procura uma mensagem compreensível apresentada na tela.', comment: 'Teste estado inválido por seu resultado de interface, sem inspecionar useState.' },
  ], 'Crie testes para listar, filtrar, adicionar e rejeitar um curso inválido. Rode cada teste no VS Code e corrija primeiro o comportamento percebido pela pessoa.', [
    ['Objetivo de teste', 'Qual parte é mais útil testar: `useState` existe ou a pessoa vê o curso após salvar?', 'Teste o comportamento visível após salvar.', 'O teste cobre o resultado.', 'Detalhes internos podem mudar sem alterar a experiência.'],
    ['Localizar botão', 'Qual consulta representa encontrar botão por nome acessível?', 'screen.getByRole("button", { name: /adicionar curso/i })', 'Consulta semelhante ao uso por tecnologia assistiva.', 'Prefira semântica e nome ao seletor de classe.'],
    ['Localizar campo', 'Como encontrar campo texto chamado “Título do curso”?', 'screen.getByRole("textbox", { name: /título do curso/i })', 'O label identifica o campo.', 'Rótulos também melhoram acessibilidade.'],
    ['Interação assíncrona', 'Por que aguardar user.type ou user.click?', 'A interação pode atualizar React de modo assíncrono; aguarde a Promise da biblioteca.', 'O teste sincroniza com a interação.', 'Não dependa de temporizadores arbitrários.'],
    ['Asserção observável', 'Após salvar, o que verificar?', 'Que o título ou cartão do curso aparece na tela.', 'O usuário vê o resultado esperado.', 'Asserções devem expressar requisitos.'],
    ['Caso inválido', 'Que caso negativo incluir para formulário?', 'Tentar enviar título vazio e verificar mensagem e ausência de item.', 'Validação evita dado incompleto.', 'Teste sucesso e falha.'],
    ['Filtro', 'Como testar filtro sem consultar o estado interno?', 'Digitar no campo e verificar que apenas os cartões correspondentes ficam visíveis.', 'Resultado visível confirma filtro.', 'Simule entrada e observe a tela.'],
    ['Teste frágil', 'Por que selecionar `div:nth-child(3)` é frágil?', 'Estrutura visual muda e o seletor não comunica intenção de uso.', 'Teste procura por role, label ou texto.', 'Consultas semânticas facilitam manutenção.'],
    ['Pré-condições', 'Um teste falha porque precisa de RouterProvider. Como resolver?', 'Renderize o componente dentro do provider necessário ou extraia a parte testável com um setup explícito.', 'O componente recebe contexto válido.', 'Dependências devem ser preparadas intencionalmente.'],
    ['Revisar manualmente', 'Testes automatizados eliminam a revisão no navegador?', 'Não. Use testes para regressões e faça revisão manual de layout, teclado e responsividade.', 'Duas formas de verificação complementares.', 'Nem todo efeito visual é capturado por teste unitário.'],
  ], reactRefs),
  lesson('build-publicacao', 'Preparar a aplicação para publicação', 'Entrega e manutenção', [
    'Servidor de desenvolvimento ajuda a criar; não é o servidor de produção. O build gera arquivos estáticos otimizados, mas ainda é preciso escolher hospedagem, configurar rotas, HTTPS, domínio e variáveis de ambiente.',
    'Em Vite, `npm run build` costuma gerar `dist`. Confira o resultado local com o comando de prévia do próprio projeto. Nunca coloque segredo de API em variável exposta ao navegador; credenciais devem ficar no servidor.',
    'Antes de publicar, revise links e rotas diretas, funcionamento em larguras diferentes, console, acessibilidade, licença de imagens, erros de rede e presença de dados pessoais. Uma versão publicada deve apontar para serviços e configurações reais, não para exemplos locais.',
  ], [
    { title: 'Build e prévia local', code: 'npm run build\nnpm run preview', output: 'O primeiro comando cria o pacote de produção; o segundo permite inspecioná-lo localmente.', comment: 'Vite gera `dist` por padrão, salvo configuração diferente. Isso não publica a aplicação na internet.' },
    { title: 'Variável pública não é segredo', code: 'const apiBase = import.meta.env.VITE_API_URL;\n// Nunca coloque uma chave privada VITE_SECRET aqui.', output: 'A URL pública de API pode ser configurada por ambiente; qualquer variável do bundle fica visível ao visitante.', comment: 'Autenticação e segredos devem ser tratados por um backend seguro, nunca escondidos no JavaScript enviado ao navegador.' },
  ], 'Gere uma build, examine a prévia local e prepare uma lista de publicação para uma plataforma estática, incluindo fallback de rotas, HTTPS, configuração pública e proteção de segredos.', [
    ['Dev vs produção', 'O servidor `npm run dev` é o destino de produção?', 'Não. Use build otimizada e publique os artefatos gerados numa hospedagem apropriada.', 'Build e hospedagem são etapas separadas.', 'Servidor de desenvolvimento é para edição local.'],
    ['Build', 'Qual comando Vite costuma gerar artefatos?', 'npm run build', 'Arquivos otimizados na pasta dist.', 'Confira o script definido em package.json.'],
    ['Prévia', 'Como inspecionar build localmente antes de enviar?', 'Execute o script de prévia, por exemplo `npm run preview`.', 'A build é servida localmente para conferência.', 'Prévia não substitui hospedagem e HTTPS.'],
    ['Segredo no cliente', 'Uma variável VITE_API_SECRET fica privada?', 'Não. Variáveis entregues ao navegador podem ser inspecionadas.', 'Não incluir credenciais privadas no bundle.', 'Use backend para segredos e operações protegidas.'],
    ['Rotas diretas', 'Por que testar recarga em /cursos/7?', 'A hospedagem precisa encaminhar a URL da SPA ao ponto de entrada para o router resolver o caminho.', 'Link direto funciona após publicação.', 'A regra depende da hospedagem.'],
    ['Caminho base', 'O app ficará em subpasta e CSS/imagens somem. O que revisar?', 'A configuração `base` do Vite e os caminhos de ativos/rotas.', 'Recursos resolvem sob o endereço implantado.', 'Configure de acordo com a URL real.'],
    ['HTTPS', 'Qual protocolo usar em site publicado?', 'HTTPS, com certificado válido configurado pela hospedagem.', 'Conexão cifrada e origem confiável.', 'Muitas APIs exigem origem segura.'],
    ['Monitorar erro', 'O que conferir quando a publicação funciona localmente mas falha online?', 'Console/rede do navegador, URLs de API, variáveis públicas, caminhos e logs da hospedagem.', 'Diagnóstico parte do ambiente de produção.', 'Configuração local pode diferir.'],
    ['Imagens/licença', 'Toda imagem encontrada na web pode ser publicada?', 'Não. Confira licença, atribuição e permissão de uso.', 'Conteúdo visual respeita direitos.', 'Prefira recursos com licença adequada.'],
    ['Checklist', 'Cite quatro verificações antes da entrega.', 'Build, rotas diretas, telas responsivas/acessíveis, erros de API, HTTPS e proteção de segredos.', 'Checklist reproduzível.', 'Publicar é uma etapa do ciclo de manutenção.'],
  ], reactRefs),
  lesson('projeto-final', 'Projeto final: catálogo de cursos', 'Projeto guiado', [
    'O projeto será um catálogo de cursos com busca, cadastro e páginas de lista e detalhe. Ele combina componentes, props, estado, eventos, formulários e navegação em uma aplicação coerente.',
    'Comece com dados locais e componentes pequenos. Depois trate validação, estados de carregamento e erro, rotas, testes e build. Cada etapa deve continuar utilizável e fácil de revisar.',
    'No VS Code, crie uma pasta para o projeto Vite React e avance arquivo por arquivo. As prévias ilustram a interface; execute os exemplos React no seu projeto para experimentar o framework. Confira as instruções oficiais para a versão instalada.',
    'Critérios de conclusão: navegação por teclado, mensagens para erro e lista vazia, detalhe acessível por URL, formulário que aceita somente dados válidos, testes de comportamento e build de produção.',
  ], [
    { title: 'Modelo e cartão do catálogo', code: 'const cursos = [{ id: 1, titulo: "HTML", categoria: "Web", resumo: "Estruture páginas." }];\n\nfunction CursoCard({ curso }) {\n  return <article aria-labelledby={`curso-${curso.id}`}>\n    <h2 id={`curso-${curso.id}`}>{curso.titulo}</h2>\n    <p>{curso.resumo}</p>\n    <p>Categoria: {curso.categoria}</p>\n  </article>;\n}', output: 'O objeto fornece os dados de um cartão com título identificável, resumo e categoria.', comment: 'Em App, mapeie dados e use key={curso.id} no elemento retornado diretamente.' },
    { title: 'Busca derivada e lista vazia', code: 'const [filtro, setFiltro] = useState("");\nconst normalizar = texto => texto.trim().toLocaleLowerCase("pt-BR");\nconst visiveis = cursos.filter(curso => normalizar(curso.titulo).includes(normalizar(filtro)));\n\n<label htmlFor="busca">Buscar curso</label>\n<input id="busca" value={filtro} onChange={evento => setFiltro(evento.target.value)} />\n{visiveis.length === 0 ? <p role="status">Nenhum curso encontrado.</p> : visiveis.map(curso => <CursoCard key={curso.id} curso={curso} />)}', output: 'A busca ignora diferenças de caixa e mostra uma mensagem quando não há correspondência.', comment: 'A lista visível é calculada a partir dos cursos e do filtro. Não precisa ser copiada para outro estado nem sincronizada com useEffect.' },
    { title: 'Cadastro com validação e retorno', code: 'function adicionar(evento) {\n  evento.preventDefault();\n  const titulo = novoTitulo.trim();\n  if (titulo.length < 3) {\n    setMensagem("Use ao menos 3 caracteres.");\n    return;\n  }\n  setCursos(lista => [...lista, { id: crypto.randomUUID(), titulo, categoria: "Web" }]);\n  setNovoTitulo("");\n  setMensagem(`Curso ${titulo} adicionado.`);\n}', output: 'Um título curto recebe orientação; um título válido vira um novo cartão e recebe confirmação.', comment: 'Ligue a função a form onSubmit. Use label para o campo e role="status" para anunciar a confirmação sem deslocar o foco.' },
    { title: 'Estados da busca remota', code: 'if (estado === "carregando") return <p role="status">Carregando cursos…</p>;\nif (estado === "erro") return <section role="alert"><p>{erro}</p><button onClick={carregarCursos}>Tentar novamente</button></section>;\nif (cursos.length === 0) return <p>Nenhum curso publicado.</p>;\nreturn <ListaCursos cursos={cursos} />;', output: 'Carregamento, erro recuperável, resposta vazia e lista são estados distintos.', comment: 'No projeto local, trate requisição, resposta inválida e cancelamento na camada de dados. A prévia permite comparar os estados visualmente.' },
  ], 'Implemente localmente o catálogo e valide cada etapa no navegador usando o servidor Vite.', [
    ['Etapa 1: criar projeto', 'Qual comando cria o esqueleto Vite com React?', 'npm create vite@latest catalogo -- --template react', 'Projeto catalogo criado.', 'Depois instale dependências e rode npm run dev; confirme os passos atuais no guia.'],
    ['Etapa 2: modelo de curso', 'Proponha um objeto de curso com identificador, título e categoria.', '{ id: 1, titulo: "React", categoria: "Web" }', 'Um dado identificável e apresentável.', 'O id será útil como key estável.'],
    ['Etapa 3: componente cartão', 'Crie Curso recebendo um objeto curso e mostrando título.', 'function Curso({ curso }) { return <article><h2>{curso.titulo}</h2></article>; }', 'Cartão com o título recebido.', 'Componente recebe seus dados por props.'],
    ['Etapa 4: renderizar lista', 'Renderize cursos como Curso com chave id.', 'cursos.map(curso => <Curso key={curso.id} curso={curso} />)', 'Um cartão por curso.', 'A key vai no elemento produzido diretamente por map.'],
    ['Etapa 5: estado do filtro', 'Crie estado filtro iniciado vazio.', 'const [filtro, setFiltro] = useState("");', 'Filtro começa vazio.', 'Estado reativo controla o campo.'],
    ['Etapa 6: campo de busca', 'Ligue input ao filtro e sua função atualizadora.', '<input value={filtro} onChange={e => setFiltro(e.target.value)} aria-label="Filtrar cursos" />', 'Digitação atualiza filtro.', 'Rótulo acessível identifica o campo.'],
    ['Etapa 7: filtrar dados', 'Filtre cursos pelo título sem diferenciar maiúsculas.', 'const visiveis = cursos.filter(c => c.titulo.toLowerCase().includes(filtro.toLowerCase()));', 'Só os títulos correspondentes permanecem.', 'Essa lista é derivada; não precisa de efeito.'],
    ['Etapa 8: rotas de lista e detalhe', 'Como representar lista e detalhe do curso em URLs distintas?', 'Configure /cursos para a lista e /cursos/:id para DetalheCurso com BrowserRouter, Routes e Route.', 'A pessoa pode abrir o catálogo ou um detalhe por endereço.', 'Confira a instalação declarativa oficial do React Router e teste recarregar uma URL de detalhe.'],
    ['Etapa 9: revisar comportamento', 'Que ações precisam de um teste de interface?', 'Filtrar a lista, rejeitar título curto, adicionar curso válido e mostrar erro recuperável de API.', 'Os testes verificam resultados que a pessoa vê.', 'Prefira consultar controles por role e label e simular digitação/clique com a biblioteca recomendada.'],
    ['Etapa 10: entregar', 'Como conferir acessibilidade, build e navegação direta antes de publicar?', 'Execute npm run dev, npm run build e npm run preview; percorra com teclado e abra /cursos/ID diretamente.', 'Layout, rotas e build foram revisados no navegador local.', 'No VS Code, verifique foco visível, mensagens acessíveis, tela estreita, HTTPS e fallback da hospedagem. Segredos não devem estar no bundle.'],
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
  lesson('typescript-modelos', 'TypeScript para modelar dados', 'Fundamentos de programação', [
    'TypeScript acrescenta tipos estáticos a JavaScript. Uma anotação como `: number` ajuda o editor e o compilador a apontar incompatibilidades antes da execução. Quando o valor inicial já deixa o tipo claro, o TypeScript consegue inferi-lo.',
    'Uma `interface` descreve o formato esperado de um objeto. Propriedades opcionais levam `?`; uma união como `"rascunho" | "publicado"` limita estados a alternativas válidas. Tipos ajudam a documentar decisões, mas não validam automaticamente JSON recebido do servidor.',
    'Comece pelo modelo do domínio: o que é um Curso, quais valores são possíveis e quais dados podem faltar? Um modelo pequeno e explícito torna componentes e serviços mais fáceis de entender.',
  ], [
    { title: 'Definir domínio e união', code: 'type StatusCurso = "rascunho" | "publicado";\ninterface Curso {\n  id: number;\n  titulo: string;\n  resumo?: string;\n  status: StatusCurso;\n}\nconst curso: Curso = { id: 1, titulo: "HTML", status: "publicado" };', output: 'O objeto contém propriedades obrigatórias e pode omitir resumo.', comment: 'Tentar status: "ativo" gera erro de tipo. Essa verificação ocorre no desenvolvimento; o objeto JSON ainda deve ser validado em tempo de execução.' },
    { title: 'Narrowing de estado', code: 'function rotulo(status: StatusCurso): string {\n  if (status === "publicado") return "Disponível";\n  return "Em preparação";\n}', output: 'Cada alternativa da união recebe um texto claro.', comment: 'A comparação restringe as possibilidades conhecidas pelo TypeScript dentro de cada ramo.' },
  ], 'Modele Curso e estados da publicação com TypeScript. Use o mesmo contrato na lista, no cartão e no serviço e resolva avisos do editor sem recorrer a `any`.', [
    ['Inferência', 'O TypeScript recebe `const titulo = "CSS"`. Qual tipo ele infere?', 'string, pois o valor inicial é texto.', 'O editor reconhece uma string.', 'Tipos explícitos não são necessários em cada variável.'],
    ['Anotação', 'Declare quantidade como número.', 'const quantidade: number = 5;', 'quantidade só aceita valor numérico.', 'Uma anotação expõe intenção e ajuda o editor.'],
    ['Interface', 'Modele Curso com id number e titulo string.', 'interface Curso { id: number; titulo: string; }', 'Contrato define os campos.', 'Objetos usados como Curso precisam respeitar esse formato.'],
    ['Campo opcional', 'Um curso pode não ter resumo. Como indicar?', 'Inclua `resumo?: string` na interface.', 'resumo pode faltar ou ser texto.', 'O código deve verificar antes de usar um valor que pode faltar.'],
    ['União literal', 'Status só pode ser rascunho ou publicado. Escreva o tipo.', 'type Status = "rascunho" | "publicado";', 'Valores fora da união são rejeitados na checagem.', 'Uniões limitam estados inválidos.'],
    ['Array tipado', 'Declare cursos como lista de Curso.', 'const cursos: Curso[] = [];', 'A lista contém Curso.', 'A notação de array também pode ser Array<Curso>.'],
    ['Erro de tipo', 'Um objeto tem id: "7", mas Curso exige number. O que corrigir?', 'Converta/obtenha id numérico na origem ou ajuste o contrato se a API realmente envia texto.', 'O modelo e o dado passam a concordar.', 'Não esconda o erro com `as any`.'],
    ['Não é validação da API', 'O tipo Curso garante que JSON recebido contém titulo?', 'Não. Tipos TypeScript desaparecem no JavaScript; valide dados externos em tempo de execução.', 'API continua sendo uma fronteira não confiável.', 'Uma anotação genérica não inspeciona a resposta.'],
    ['Readonly', 'Um parâmetro de função não deve alterar uma lista. Como sinalizar intenção?', 'Use `readonly Curso[]` como tipo de entrada.', 'A função só deve ler a lista.', 'Imutabilidade ajuda a evitar efeitos colaterais.'],
    ['Corrigir any', 'Um dado da API tem tipo any. Qual é a primeira melhoria?', 'Trate como `unknown` e verifique formato/campos antes de usar.', 'Acesso exige checagem explícita.', 'unknown evita aceitar qualquer operação sem validação.'],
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
  lesson('sinais-estado', 'Sinais e estado derivado', 'Reatividade', [
    'Um signal guarda um valor reativo. Leia com chamada, por exemplo `cursos()`, e atualize com `.set()` ou `.update()`. Quando um template lê o sinal, Angular acompanha essa dependência e atualiza a interface ao mudar.',
    '`computed` descreve um valor que depende de outros sinais, como cursos filtrados ou contagem de pendentes. O cálculo é somente leitura e memoizado; mantenha uma única fonte de verdade em vez de copiar valores entre sinais.',
    'Use `effect` apenas quando for preciso sincronizar estado com algo externo. Para filtrar uma coleção ou calcular totais, prefira `computed`; isso evita atualizações em cascata e estado duplicado.',
  ], [
    { title: 'Sinal e cálculo', code: 'import { signal, computed } from "@angular/core";\nconst cursos = signal([\n  { id: 1, titulo: "HTML", publicado: true },\n  { id: 2, titulo: "Angular", publicado: false },\n]);\nconst publicados = computed(() => cursos().filter(curso => curso.publicado));', output: 'publicados contém só cursos marcados como publicados e acompanha mudanças de cursos.', comment: 'computed é derivado. Não mantenha uma segunda lista sincronizada manualmente.' },
    { title: 'Atualização imutável', code: 'function publicar(id: number) {\n  cursos.update(lista => lista.map(curso =>\n    curso.id === id ? { ...curso, publicado: true } : curso\n  ));\n}', output: 'A atualização cria um novo array e um novo objeto para o item alterado.', comment: 'Evite alterar o array existente com push ou atribuição direta em curso.publicado.' },
  ], 'Implemente filtro e publicação de cursos com `signal` e `computed`. Mostre por que a lista visível é calculada em vez de armazenada separadamente.', [
    ['Criar sinal', 'Crie um sinal de contador iniciado em zero.', 'const contador = signal(0);', 'contador() retorna 0.', 'Lembre-se de chamar o sinal para ler seu valor.'],
    ['Ler valor', 'Como interpolar um signal contador no template?', '{{ contador() }}', 'Template acompanha dependência.', 'O sinal é uma função de leitura.'],
    ['Definir', 'Defina filtro para “CSS”.', 'filtro.set("CSS");', 'O sinal passa a conter CSS.', '.set substitui o valor.'],
    ['Atualizar', 'Some um item ao sinal total.', 'total.update(valor => valor + 1);', 'O contador aumenta com o valor atual.', '.update recebe o valor anterior.'],
    ['Computar', 'Calcule total como número de cursos.', 'const total = computed(() => cursos().length);', 'total reflete tamanho atual.', 'Derivação não é outro estado gravável.'],
    ['Filtrar', 'Derive cursos publicados.', 'const publicados = computed(() => cursos().filter(curso => curso.publicado));', 'Só publicados são expostos.', 'A leitura de cursos cria dependência reativa.'],
    ['Imutabilidade', 'Marque um item por id mantendo a lista original intacta.', 'cursos.update(lista => lista.map(c => c.id === id ? { ...c, publicado: true } : c));', 'Novo array contém item atualizado.', 'Crie novas referências nos níveis alterados.'],
    ['Evitar effect', 'Uma contagem é calculada a partir de lista. signal + effect ou computed?', 'computed, pois a contagem deriva de outro valor.', 'Sem sincronização imperativa extra.', 'Efeitos servem a fronteiras externas.'],
    ['Estabilidade', 'Um computed recalcula mesmo sem mudança de dependências?', 'O resultado é cacheado e invalidado quando dependências lidas mudam.', 'Cálculo é lazy e memoizado.', 'O grafo é rastreado pelo Angular.'],
    ['Debug visual', 'Como investigar relações entre signals em um projeto Angular?', 'Angular DevTools pode visualizar o grafo de sinais e dependências.', 'Ferramenta ajuda a explorar reatividade.', 'Use DevTools conforme a versão instalada.'],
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
  lesson('formularios-validacao', 'Formulários reativos e validação útil', 'Interação', [
    'Um formulário reativo guarda os campos e o estado de validação em uma estrutura TypeScript. Validadores como `required` e `minLength` permitem impedir envio incompleto e explicar o que falta.',
    'Um campo pode estar pristine, dirty, untouched, touched, valid ou invalid. Use esses estados para não exibir erros antes da hora; após tentativa de envio, marque os controles como tocados para mostrar o que precisa ser corrigido.',
    'Associe cada controle a um label e relacione ajuda/erro com `aria-describedby`. O cliente orienta a pessoa; as regras críticas também precisam ser repetidas no servidor.',
  ], [
    { title: 'FormGroup com regras', code: 'form = new FormGroup({\n  titulo: new FormControl("", {\n    nonNullable: true,\n    validators: [Validators.required, Validators.minLength(3)],\n  }),\n});\n\nfunction salvar() {\n  if (form.invalid) { form.markAllAsTouched(); return; }\n  console.log(form.getRawValue());\n}', output: 'O título é obrigatório e precisa ter ao menos três caracteres.', comment: 'Importe ReactiveFormsModule no componente standalone e Validators/FormControl/FormGroup na classe.' },
    { title: 'Erro ligado ao campo', code: '<form [formGroup]="form" (ngSubmit)="salvar()">\n  <label for="titulo">Título do curso</label>\n  <input id="titulo" formControlName="titulo"\n    [attr.aria-invalid]="form.controls.titulo.invalid && form.controls.titulo.touched"\n    aria-describedby="titulo-ajuda titulo-erro" />\n  <small id="titulo-ajuda">Use pelo menos três caracteres.</small>\n  @if (form.controls.titulo.touched && form.controls.titulo.hasError("minlength")) {\n    <p id="titulo-erro" role="alert">Digite três caracteres ou mais.</p>\n  }\n  <button type="submit">Salvar curso</button>\n</form>', output: 'A orientação fica disponível e o erro aparece após interação com o campo.', comment: 'O estado do controle pode guiar quando mostrar a mensagem. Evite depender apenas de borda vermelha.' },
  ], 'Adicione ao catálogo um formulário reativo com campos título, resumo e categoria. Valide, informe erros junto dos campos, impeça envio inválido e confirme sucesso apenas depois de salvar.', [
    ['FormGroup', 'Que estrutura agrupa controles de um formulário reativo?', 'FormGroup.', 'Um conjunto de controles e seu estado.', 'O grupo também agrega erros e validade.'],
    ['Control', 'Qual classe representa um campo individual?', 'FormControl.', 'Um controle armazena valor e estado.', 'FormBuilder pode reduzir a criação repetitiva.'],
    ['Obrigatório', 'Adicione validador required a título.', 'validators: [Validators.required]', 'Vazio torna o campo inválido.', 'Importe Validators.'],
    ['Comprimento', 'Exija ao menos 3 caracteres.', 'Validators.minLength(3)', 'Texto curto recebe erro de comprimento.', 'A mensagem deve explicar a regra.'],
    ['Standalone import', 'O que habilita a diretiva formGroup no template standalone?', 'ReactiveFormsModule no array imports do componente.', 'Binding do formulário fica disponível.', 'Também importe os tipos usados na classe.'],
    ['Mostrar erro', 'Quando exibir a mensagem “obrigatório”?', 'Quando o campo está inválido e foi tocado, ou após tentativa de envio.', 'Erro aparece no momento útil.', 'Não assuste antes de a pessoa começar.'],
    ['Submit inválido', 'O que fazer ao tentar enviar um FormGroup inválido?', 'Marcar controles como tocados e interromper o salvamento.', 'Campos inválidos ficam visíveis.', 'Não envie valores que falham as regras do cliente.'],
    ['Acessibilidade', 'Como ligar ajuda e erro ao campo?', 'Aponte aria-describedby para os ids de ajuda/erro e inclua label associado.', 'Campo recebe nome e instrução.', 'Mantenha ids válidos e mensagem textual.'],
    ['Estado assíncrono', 'O backend ainda está salvando. O que comunicar?', 'Mostre estado enviando, desabilite envio duplicado e preserve valores.', 'A pessoa entende que ação está em andamento.', 'Depois mostre sucesso ou erro do servidor.'],
    ['Servidor', 'O formulário válido no Angular garante entrada confiável?', 'Não. O servidor deve repetir validação e autorização.', 'Client-side é orientação, não segurança.', 'Requisições podem ser feitas sem a interface.'],
  ], angularRefs),
  lesson('http-estados', 'HttpClient e estados de API', 'Dados remotos', [
    'Angular oferece `HttpClient` para chamadas HTTP. Configure `provideHttpClient()` na inicialização, injete o cliente num serviço e deixe o componente apresentar o resultado. O serviço mantém a regra de acesso a dados fora da tela.',
    'Cada método HTTP retorna um Observable frio: a requisição começa ao haver inscrição. O `async` pipe pode assinar e limpar a inscrição junto do template. Se usar `subscribe` manual, planeje cancelamento quando a tela for destruída.',
    'Tipo genérico (`get<Curso[]>`) documenta o formato esperado, mas não confere o JSON real. Trate carregamento, erro, lista vazia e sucesso; confira a resposta e nunca trate status HTTP de erro como se fosse um sucesso.',
  ], [
    { title: 'Serviço de leitura', code: '@Service()\nexport class CursosService {\n  private http = inject(HttpClient);\n  listar(): Observable<Curso[]> {\n    return this.http.get<Curso[]>("/api/cursos");\n  }\n}', output: 'O serviço descreve uma chamada que, ao ser assinada, solicita cursos.', comment: 'Em Angular anterior a v22.1, use a forma suportada pela versão instalada, como @Injectable({ providedIn: "root" }). Configure provideHttpClient() e imports.' },
    { title: 'Converter resposta em estado', code: 'type Estado =\n  | { tipo: "carregando" }\n  | { tipo: "erro"; mensagem: string }\n  | { tipo: "ok"; cursos: Curso[] };\n\nestado$ = cursosService.listar().pipe(\n  map(cursos => ({ tipo: "ok", cursos }) as Estado),\n  startWith({ tipo: "carregando" } as Estado),\n  catchError(() => of({ tipo: "erro", mensagem: "Tente novamente." } as Estado)),\n);', output: 'O fluxo publica carregamento, erro e resultado, sem confundir erro com lista vazia.', comment: 'O template pode ler `estado$ | async`; acrescente o caso de sucesso sem resultados.' },
  ], 'Ligue o catálogo a um endpoint fictício por serviço. Apresente carregamento, erro recuperável, vazio e dados; verifique novamente o formato externo antes de confiar no contrato.', [
    ['Configurar', 'Qual provider habilita HttpClient em inicialização standalone?', 'provideHttpClient() em providers da configuração da aplicação.', 'Serviço pode injetar HttpClient.', 'Siga a instalação oficial da versão usada.'],
    ['GET tipado', 'Como declarar leitura de Curso[]?', 'http.get<Curso[]>("/api/cursos")', 'Observable anuncia o formato esperado.', 'O genérico não valida a resposta recebida.'],
    ['Observable frio', 'Quando a requisição HttpClient começa?', 'Quando alguém assina o Observable.', 'A chamada só dispara com inscrição.', 'Uma inscrição nova pode gerar nova chamada.'],
    ['Separação', 'Onde colocar a URL e regra reutilizável de acesso a cursos?', 'Num serviço de dados injetável, deixando a tela apresentar estados.', 'Componente fica menos acoplado a HTTP.', 'Serviços encapsulam acesso e podem ser substituídos em testes.'],
    ['Async pipe', 'Que benefício `async` oferece no template?', 'Assina o fluxo e gerencia a inscrição junto do ciclo do template.', 'Valor aparece quando chega.', 'Também simplifica limpeza ao trocar/sair da tela.'],
    ['Estado carregando', 'O que deve aparecer enquanto a requisição ainda não respondeu?', 'Indicador ou texto de carregamento acessível.', 'A espera fica explícita.', 'Evita uma página aparentemente quebrada.'],
    ['Erro', 'HTTP 500 veio da API. Qual estado mostrar?', 'Mensagem de erro com opção de tentar novamente, sem anunciar lista vazia.', 'Falha permanece distinta de resultado vazio.', 'Mensagem precisa orientar próximo passo.'],
    ['Vazio', 'A API respondeu 200 com array vazio. Qual estado é correto?', 'Vazio: explicar que ainda não há cursos.', 'Sucesso sem itens.', 'A resposta foi válida, mas não contém registros.'],
    ['Tipo vs validação', 'Curso[] como genérico confirma que cada objeto tem id e titulo?', 'Não. Faça validação em tempo de execução na fronteira externa.', 'Formato real é verificado antes de usar.', 'TypeScript não transforma nem inspeciona dados.'],
    ['Cancelar stale request', 'A tela troca de id enquanto carrega. Como evitar aplicação de resposta obsoleta?', 'Use async pipe/unsubscribe ou operador como switchMap conforme o fluxo.', 'A requisição anterior é descartada/cancelada.', 'Gerencie concorrência de pesquisa e navegação.'],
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
  lesson('rotas-avancadas', 'Parâmetros, páginas de erro e carregamento sob demanda', 'Navegação robusta', [
    'Uma rota dinâmica como `/cursos/:id` representa detalhes de vários cursos com uma única tela. Leia o parâmetro, procure o registro e trate um identificador desconhecido sem deixar a página quebrar.',
    'Caminhos aninhados compartilham um layout; a rota filha aparece num outlet dentro desse layout. Rotas sob demanda carregam um componente quando necessário e ajudam aplicações grandes a dividir o JavaScript em partes.',
    'Links e rotas precisam funcionar ao colar ou atualizar uma URL. Adicione um destino para caminhos não encontrados, mantenha foco e título coerentes ao navegar e configure o servidor de produção para encaminhar rotas da aplicação.',
  ], [
    { title: 'Rota filha com parâmetro', code: 'const routes: Routes = [\n  {\n    path: "cursos", component: LayoutCursos, children: [\n      { path: "", component: ListaCursos },\n      { path: ":id", component: DetalheCurso },\n    ],\n  },\n  { path: "**", component: NaoEncontrado },\n];', output: 'Lista e detalhe compartilham LayoutCursos; caminho inválido vai à tela de fallback.', comment: 'O template de LayoutCursos precisa ter router-outlet para renderizar a rota filha.' },
    { title: 'Carregar detalhe quando solicitado', code: 'const routes: Routes = [\n  {\n    path: "relatorios",\n    loadComponent: () => import("./relatorios/relatorios")\n      .then(modulo => modulo.Relatorios),\n  },\n];', output: 'O componente de relatórios pode ser baixado só quando a rota é aberta.', comment: 'Confirme o nome exportado e a configuração standalone gerada pelo CLI da versão usada.' },
  ], 'Organize lista e detalhe sob um layout. Teste id válido, id inexistente, rota inválida, acesso direto e uma rota carregada sob demanda.', [
    ['Parâmetro dinâmico', 'Qual caminho indica um parâmetro id?', 'cursos/:id', 'id assume um valor do endereço.', 'O parâmetro precisa ser validado antes de consultar dados.'],
    ['Id válido', 'Como tratar id que existe?', 'Buscar o curso e apresentar nome, resumo e ações permitidas.', 'Detalhe corresponde ao dado.', 'Mantenha conteúdo e rota coerentes.'],
    ['Id ausente', 'O caminho é /cursos/999 e o item não existe. O que mostrar?', 'Um estado “Curso não encontrado” e um link para voltar à lista.', 'A tela fornece recuperação.', 'Não tente acessar propriedade de valor indefinido.'],
    ['Rota curinga', 'Onde colocar path "**"?', 'No fim da configuração após rotas mais específicas.', 'Caminhos restantes encontram a tela 404.', 'O roteador escolhe a primeira rota compatível.'],
    ['Layout filho', 'Que elemento o layout precisa para exibir a rota filha?', '<router-outlet />', 'O componente filho aparece no espaço reservado.', 'Importe RouterOutlet no componente standalone.'],
    ['Lazy loading', 'Que propriedade carrega um componente standalone quando a rota é aberta?', 'loadComponent com import dinâmico.', 'O arquivo pode ser dividido em chunk.', 'Use quando reduzir carga inicial tiver benefício.'],
    ['Rota direta', 'A navegação funciona clicando, mas não ao colar URL. O que revisar?', 'Fallback do servidor e configuração do roteador/base href.', 'Entrada direta passa a chegar à SPA.', 'Regras dependem do host.'],
    ['Preservar contexto', 'Ao navegar entre detalhes, o título da página deve ficar genérico?', 'Atualize título/heading para o conteúdo do destino e preserve orientação de navegação.', 'Mudança fica clara para todos.', 'Título pode ser gerenciado com APIs do roteador.'],
    ['Carregamento', 'A navegação ou dado está atrasado. O que informar?', 'Estado de carregamento dentro do layout, com texto ou indicador acessível.', 'A espera não parece falha silenciosa.', 'Evite deslocamento inesperado do foco.'],
    ['Acesso protegido', 'Uma rota privada tem guard. Isso basta para proteger uma API?', 'Não; a API verifica permissão em cada requisição.', 'Segurança vive no backend.', 'O cliente nunca é a autoridade final.'],
  ], angularRefs),
  lesson('acessibilidade-angular', 'Acessibilidade nos templates e fluxos', 'Qualidade para todas as pessoas', [
    'Componentes Angular usam os mesmos fundamentos da plataforma web. Elementos semânticos, nomes de campos, contraste, foco visível e operação por teclado são responsabilidades do produto, não algo resolvido automaticamente pelo framework.',
    'Relacione `<label>` ao controle, descreva erros e estados, e use `@if` para apresentar mensagens no momento certo. Regiões com `role="status"` comunicam resultados não urgentes; mensagens críticas podem usar alert, sem transformar toda alteração em anúncio.',
    'Verifique na própria aplicação: Tab e Shift+Tab devem percorrer uma ordem previsível; Enter/Espaço ativam controles; zoom não esconde conteúdo; foco não desaparece após erro ou mudança de rota.',
  ], [
    { title: 'Formulário com descrição de erro', code: '<label for="titulo">Título do curso</label>\n<input id="titulo" formControlName="titulo"\n  [attr.aria-invalid]="form.controls.titulo.invalid && form.controls.titulo.touched"\n  aria-describedby="titulo-ajuda titulo-erro" />\n<p id="titulo-ajuda">Use de 3 a 60 caracteres.</p>\n@if (form.controls.titulo.touched && form.controls.titulo.invalid) {\n  <p id="titulo-erro" role="alert">Revise o título do curso.</p>\n}', output: 'Nome, instrução e erro estão associados ao campo.', comment: 'Garanta que os ids existam enquanto forem referenciados e que o erro explique como corrigir.' },
    { title: 'Resultado anunciado sem roubar foco', code: '<button type="button" (click)="salvar()" [disabled]="salvando()">\n  {{ salvando() ? "Salvando…" : "Salvar curso" }}\n</button>\n<p role="status" aria-live="polite">{{ mensagem() }}</p>', output: 'A ação e sua situação são comunicadas sem deslocar o foco.', comment: 'Não use apenas cor, ícone ou animação para indicar sucesso/erro.' },
  ], 'Faça revisão manual da lista, do detalhe e do formulário apenas por teclado e com zoom ampliado. Corrija nomes, estados, foco e semântica antes de concluir o catálogo.', [
    ['Rótulo', 'Como associar o texto Curso ao input id curso?', '<label for="curso">Curso</label><input id="curso">', 'Campo ganha nome visível e acessível.', 'O valor do for precisa corresponder ao id.'],
    ['Erro relacionado', 'Qual atributo relaciona uma explicação a um campo?', 'aria-describedby apontando para id(s) de texto de ajuda/erro.', 'Leitor de tela pode conhecer instruções.', 'Mantenha os destinos no DOM quando referenciados.'],
    ['Ação nativa', 'Para salvar dados, use link ou botão?', 'Botão, porque realiza uma ação.', 'Semântica correta e suporte de teclado.', 'Links representam destinos.'],
    ['Navegação', 'Para ir à lista de cursos, use button ou routerLink em âncora?', 'Âncora com routerLink, pois navega para outro destino.', 'Destino é reconhecido pelo navegador.', 'Mantenha o nome do link significativo.'],
    ['Foco', 'Depois de mostrar erro de validação, o que precisa continuar claro?', 'Qual campo falhou, como corrigi-lo e onde está o foco.', 'A pessoa consegue continuar o fluxo.', 'Não dependa apenas de cor.'],
    ['Status', 'Como anunciar “Curso salvo” sem mover o foco?', 'Atualize região persistente com `role="status"`/aria-live polite.', 'Feedback é anunciado discretamente.', 'Regiões vivas devem ser usadas com intenção.'],
    ['Contraste', 'Texto cinza claro em fundo branco pode falhar para quem?', 'Pessoas com baixa visão ou em telas/iluminação desfavoráveis.', 'Contraste permite leitura em condições variadas.', 'Verifique critérios e ferramenta de contraste.'],
    ['Teclado', 'Que teclas conferem navegação e ativação?', 'Tab/Shift+Tab para foco; Enter/Espaço para ativar conforme elemento.', 'Fluxo funciona sem ponteiro.', 'Procure armadilha e ordem inesperada.'],
    ['Zoom', 'O que avaliar com zoom de 200%?', 'Se texto, controles e conteúdo continuam visíveis sem corte ou sobreposição.', 'Layout reflow continua utilizável.', 'Teste largura estreita e ampliação.'],
    ['Automático não basta', 'Angular garante que uma tela é acessível?', 'Não. O framework não substitui decisões semânticas nem revisão com usuários e ferramentas.', 'A equipe precisa verificar a interface real.', 'Acessibilidade exige prática contínua.'],
  ], angularRefs),
  lesson('testes-angular', 'Testar componentes e serviços', 'Confiabilidade', [
    'Um teste automatizado verifica uma regra repetível: o componente mostra o título, um botão chama uma ação ou um serviço transforma dados corretamente. Teste resultados observáveis antes de detalhes privados da implementação.',
    'O CLI Angular instala uma configuração de testes para o projeto novo; a configuração atual documentada usa Vitest. `TestBed` cria o contexto Angular e um fixture combina classe e DOM para que o teste simule uso real.',
    'Execute testes frequentemente no VS Code e mantenha também revisão visual no navegador. Testes de unidade não verificam sozinhos contraste, layout responsivo ou experiência por teclado.',
  ], [
    { title: 'Testar título renderizado', code: 'import { TestBed } from "@angular/core/testing";\nimport { expect, it } from "vitest";\n\nit("mostra o título do curso", async () => {\n  await TestBed.configureTestingModule({ imports: [CursoCard] }).compileComponents();\n  const fixture = TestBed.createComponent(CursoCard);\n  fixture.componentRef.setInput("curso", { id: 1, titulo: "HTML" });\n  fixture.detectChanges();\n  expect(fixture.nativeElement.querySelector("h2").textContent).toContain("HTML");\n});', output: 'O teste cria o componente, fornece uma entrada e verifica o texto que a pessoa vê.', comment: 'Ajuste fixture, inputs e setup de acordo com o template e configuração reais do projeto.' },
    { title: 'Testar resultado do serviço', code: 'it("formata a categoria para exibição", () => {\n  const rotulo = formatarCategoria("desenvolvimento-web");\n  expect(rotulo).toBe("Desenvolvimento web");\n});', output: 'Uma regra de transformação pequena pode ser verificada sem renderizar a tela.', comment: 'Se a função depender do Angular/DI, configure os providers apropriados ou extraia uma função pura.' },
  ], 'Escreva testes para cartão de curso, lista vazia e validação do formulário. Rode a suíte pelo comando de teste do CLI e use o navegador para revisar acessibilidade e layout.', [
    ['CLI', 'Qual comando padrão Angular executa a suíte quando o projeto usa CLI atual?', 'ng test', 'O runner observa e executa os arquivos de teste.', 'A configuração gerada pode variar por versão.'],
    ['TestBed', 'Para que serve TestBed?', 'Configurar contexto Angular para construir componentes/providers em teste.', 'A aplicação de teste recebe dependências necessárias.', 'Não é obrigatório em toda função pura.'],
    ['Fixture', 'O que fixture fornece num teste de componente?', 'A instância do componente e seu elemento DOM de teste.', 'É possível detectar mudanças e observar interface.', 'Componente combina classe e template.'],
    ['Teste observável', 'O cartão recebe curso HTML. Qual afirmação testa a experiência?', 'O título HTML aparece no heading renderizado.', 'Verifica o que foi apresentado.', 'A classe interna pode mudar sem quebrar o contrato visual.'],
    ['Teste de função', 'Uma função pura formata categoria. Precisa criar fixture?', 'Não; teste a função diretamente.', 'Teste unitário simples e rápido.', 'Use configuração Angular apenas para dependências do framework.'],
    ['Lista vazia', 'Que caso de template testar além de lista com itens?', 'Lista vazia e mensagem de orientação.', 'Estado sem dados não fica em branco.', 'Teste os ramos relevantes do fluxo.'],
    ['Form inválido', 'O que verificar ao enviar form inválido?', 'Mensagem de erro e ausência de envio/sucesso.', 'Validação tem efeito visível.', 'Teste casos positivo e negativo.'],
    ['Dependência HTTP', 'Como testar componente sem rede real?', 'Forneça mock/provider de teste ou teste o serviço com ferramentas HTTP de teste suportadas.', 'Resultado é determinístico sem internet.', 'Não faça requisição externa durante teste unitário.'],
    ['Falha diagnóstica', 'Um teste falhou após mudar classe CSS, mas a tela segue igual. O que isso sugere?', 'O teste pode estar acoplado a detalhe de implementação em vez de comportamento.', 'Reescreva consulta pelo role/texto ou requisito.', 'Testes precisam sobreviver a refatorações.'],
    ['Cobertura real', 'Uma suíte passando prova contraste e navegação por teclado?', 'Não. Faça revisão manual e ferramentas específicas para essas propriedades.', 'Automação e inspeção complementam-se.', 'Nem toda qualidade visual é verificada em unit tests.'],
  ], angularRefs),
  lesson('build-producao', 'Build, ambiente e publicação', 'Entrega e manutenção', [
    'O servidor `ng serve` é para desenvolvimento. Antes de publicar, gere a build de produção com a CLI e revise o resultado, os avisos, os arquivos estáticos e a configuração do ambiente.',
    'O frontend não deve guardar segredos. Código e variáveis incluídos na build podem ser lidos por qualquer visitante; chaves privadas, regras de permissão e validações confiáveis pertencem ao servidor.',
    'Ao publicar uma SPA, configure a hospedagem para resolver rotas diretas, use HTTPS e ajuste base href/domínio. Revise falhas de carregamento, acessibilidade, tamanho inicial e caminhos das APIs em uma cópia de produção.',
  ], [
    { title: 'Criar build', code: 'ng build --configuration production', output: 'CLI compila a aplicação para publicação e informa alertas/artefatos.', comment: 'A localização dos arquivos depende da configuração do projeto Angular CLI.' },
    { title: 'Ambiente público e segredo', code: 'export const environment = {\n  apiUrl: "https://api.exemplo.edu.br",\n};\n// Não coloque tokens privados nem senha neste arquivo.', output: 'A URL do serviço pode ser pública; o conteúdo do bundle também é público.', comment: 'A estrutura de configurações muda por projeto. Segredos ficam no servidor e são acessados por endpoints protegidos.' },
  ], 'Gere uma build de produção e monte uma lista de implantação: HTTPS, fallback de rotas, URL da API, sem segredos no bundle, revisão responsiva/acessível e teste dos caminhos diretos.', [
    ['Desenvolvimento ou produção', 'ng serve produz o pacote final?', 'Não. Gere build de produção, publique os artefatos e configure a hospedagem.', 'Servidor local não é destino público.', 'O comando de build pode aceitar configuração própria.'],
    ['Build', 'Qual comando atual gera build Angular otimizada?', 'ng build --configuration production', 'CLI gera artefatos compilados.', 'Confirme opção e destino no workspace.'],
    ['URLs em produção', 'Uma chamada ainda usa localhost após publicar. O que rever?', 'URL de API e configuração do ambiente de produção.', 'Frontend usa endpoint alcançável pelo visitante.', 'localhost se refere ao computador de quem navega.'],
    ['Segredo', 'É seguro colocar token privado num arquivo environment compilado?', 'Não. O bundle pode ser inspecionado; mantenha segredo no backend.', 'Credenciais não são distribuídas ao navegador.', 'Variáveis de frontend são públicas.'],
    ['HTTPS', 'Por que a hospedagem deve usar HTTPS?', 'Protege o trânsito e permite APIs e recursos que exigem origem segura.', 'Conexão cifrada.', 'Configure certificado válido.'],
    ['Rotas diretas', 'O que testar numa URL /cursos/7 depois de publicar?', 'Abrir e recarregar diretamente; hospedagem deve encaminhar para a SPA.', 'Router consegue interpretar o destino.', 'A regra varia entre hosts.'],
    ['Erros de API', 'Endpoint não responde. O que a pessoa deve ver?', 'Estado de erro com orientação e tentativa de recuperação, não uma tela vazia.', 'Falha tem saída compreensível.', 'Monitore erros no ambiente real sem expor dados pessoais.'],
    ['Desempenho', 'Build mostra alerta de bundle grande. O que investigar primeiro?', 'Dependências pesadas, rotas lazy e ativos grandes que podem ser otimizados.', 'Baixar menos no primeiro acesso.', 'Meça antes e depois da mudança.'],
    ['Acessibilidade', 'Build sem erros significa acessibilidade confirmada?', 'Não. Faça auditoria de teclado, foco, contraste e zoom na aplicação publicada.', 'Revisão continua necessária.', 'Compilação valida sintaxe, não toda a experiência.'],
    ['Checklist', 'Dê quatro itens de aceite de publicação.', 'Build sem erro, HTTPS, rotas profundas, endpoints corretos, sem segredos e fluxo acessível/responsivo.', 'Entrega pode ser repetida por outra pessoa.', 'Registre ambiente e passos de implantação.'],
  ], angularRefs),
  lesson('projeto-final', 'Projeto final: catálogo de cursos', 'Projeto guiado', [
    'Construa um catálogo que permita encontrar cursos, abrir um detalhe e cadastrar um item. Comece com dados locais e concentre as regras de leitura e escrita num serviço; assim, a tela não precisa conhecer a origem dos dados.',
    'Modele o curso com TypeScript, mantenha estado em signals e derive filtro e contagem com computed. Separe lista, cartão e detalhe em componentes standalone. Depois ligue rotas, formulário reativo e estados de requisição.',
    'Mostre carregamento, erro, lista vazia e sucesso com mensagens compreensíveis. Os exemplos são guias visuais; abra o projeto Angular no VS Code, implemente os trechos e confira no navegador. Adapte a sintaxe à versão instalada.',
    'Critérios de conclusão: URLs diretas funcionam, formulário rejeita título inválido, erros permitem tentar novamente, navegação por teclado é clara, testes cobrem a interface e a build de produção é gerada.',
  ], [
    { title: 'Modelo TypeScript e dado validado', code: 'export type StatusCurso = "publicado" | "rascunho";\nexport interface Curso {\n  id: number; titulo: string; resumo: string;\n  categoria: string; status: StatusCurso;\n}\n\nconst curso: Curso = {\n  id: 1, titulo: "HTML", resumo: "Estruture páginas.",\n  categoria: "Web", status: "publicado"\n};', output: 'O contrato descreve campos e restringe status a opções conhecidas.', comment: 'Tipos ajudam durante desenvolvimento; dados JSON recebidos da rede ainda precisam de validação em tempo de execução.' },
    { title: 'Signals e filtro derivado', code: 'readonly cursos = signal<Curso[]>(cursosIniciais);\nreadonly filtro = signal("");\nreadonly visiveis = computed(() => {\n  const termo = this.filtro().trim().toLocaleLowerCase("pt-BR");\n  return this.cursos().filter(curso =>\n    curso.titulo.toLocaleLowerCase("pt-BR").includes(termo)\n  );\n});', output: 'A lista visível acompanha mudanças na coleção e no filtro.', comment: 'Coloque os sinais na classe apropriada. computed é somente leitura e evita duplicar o mesmo dado em dois estados.' },
    { title: 'Rotas e formulário validado', code: 'export const routes: Routes = [\n  { path: "cursos", component: ListaCursos },\n  { path: "cursos/:id", component: DetalheCurso },\n  { path: "**", redirectTo: "cursos" },\n];\n\nreadonly form = new FormGroup({\n  titulo: new FormControl("", {\n    nonNullable: true,\n    validators: [Validators.required, Validators.minLength(3)],\n  }),\n});', output: 'Lista, detalhe e rota inválida têm destinos; o formulário exige um título válido.', comment: 'Registre rotas com provideRouter. Associe ajuda e erro ao label e bloqueie envio inválido.' },
    { title: 'Estados de uma chamada HTTP', code: 'type EstadoLista = "carregando" | "sucesso" | "vazio" | "erro";\nreadonly estado = signal<EstadoLista>("carregando");\nreadonly erro = signal("");\n\n@if (estado() === "carregando") { <p role="status">Carregando…</p> }\n@else if (estado() === "erro") {\n  <p role="alert">{{ erro() }}</p>\n  <button type="button" (click)="carregar()">Tentar novamente</button>\n}', output: 'A pessoa entende o estado e pode recuperar uma falha.', comment: 'No app, injete HttpClient no serviço e trate status, formato de resposta e erros de rede. Confira a forma de injeção compatível com Angular instalado.' },
  ], 'Implemente localmente o catálogo, rotas e formulário, executando e revisando cada parte no projeto Angular.', [
    ['Etapa 1: preparar ambiente', 'Crie o projeto e inicie o servidor local.', 'ng new catalogo\ncd catalogo\nng serve --open', 'O navegador abre a aplicação.', 'Confira requisitos do Node e opções atuais do CLI.'],
    ['Etapa 2: modelar domínio', 'Defina Curso e limite status a publicado ou rascunho.', 'type StatusCurso = "publicado" | "rascunho";\ninterface Curso { id: number; titulo: string; resumo: string; status: StatusCurso; }', 'O tipo registra os campos e limita os valores aceitos.', 'TypeScript não valida automaticamente objetos recebidos como JSON.'],
    ['Etapa 3: criar serviço', 'Centralize a coleção e a operação de adicionar num serviço singleton.', '@Injectable({ providedIn: "root" })\nexport class CursoService {\n  readonly cursos = signal<Curso[]>([]);\n  adicionar(curso: Curso) { this.cursos.update(lista => [...lista, curso]); }\n}', 'Os componentes usam uma fonte de dados compartilhada.', 'Importe as APIs necessárias e mantenha regras de dados fora do template.'],
    ['Etapa 4: construir cartões', 'Renderize cada curso com componente standalone e rastreie por id.', '@for (curso of cursos(); track curso.id) {\n  <app-curso-card [curso]="curso" />\n} @empty { <p role="status">Nenhum curso cadastrado.</p> }', 'Cada curso vira cartão; coleção vazia tem uma mensagem.', 'O cartão recebe o dado por input e cuida da apresentação.'],
    ['Etapa 5: busca derivada', 'Use computed para filtrar sem copiar a lista em outro signal.', 'readonly visiveis = computed(() => {\n const termo = this.filtro().trim().toLocaleLowerCase("pt-BR");\n return this.cursos().filter(c => c.titulo.toLocaleLowerCase("pt-BR").includes(termo));\n});', 'O resultado muda quando busca ou cursos mudam.', 'Associe o campo a um label e confira a mensagem sem resultados.'],
    ['Etapa 6: rotas e detalhe', 'Configure lista, detalhe e rota não encontrada.', 'export const routes: Routes = [\n { path: "cursos", component: ListaCursos },\n { path: "cursos/:id", component: DetalheCurso },\n { path: "**", redirectTo: "cursos" },\n];', 'URLs inválidas voltam para o catálogo.', 'Registre com provideRouter e importe RouterLink e RouterOutlet nos componentes que usam essas diretivas.'],
    ['Etapa 7: formulário', 'Exija texto e pelo menos três caracteres antes de adicionar curso.', 'titulo: new FormControl("", { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] })', 'Campo vazio ou muito curto é rejeitado.', 'Associe erro e instrução ao campo e anuncie sucesso com role="status".'],
    ['Etapa 8: integrar HTTP', 'Mostre carregamento, sucesso, vazio e erro com uma nova tentativa.', '@if (estado() === "carregando") { <p role="status">Carregando…</p> }\n@else if (estado() === "erro") { <p role="alert">{{ erro() }}</p><button (click)="carregar()">Tentar novamente</button> }', 'Falhas não deixam a tela vazia.', 'Configure HttpClient no aplicativo e trate os estados no serviço/componente de forma compatível com a versão.'],
    ['Etapa 9: testar e revisar', 'Teste que a mensagem de lista vazia aparece e percorra formulário e links com teclado.', 'it("informa lista vazia", async () => {\n await render(ListaCursos, { providers: [provideCursosVazios()] });\n expect(screen.getByRole("status")).toHaveTextContent(/nenhum curso/i);\n});', 'O teste verifica a mensagem visível para a pessoa.', 'Use o runner e as ferramentas que o CLI configurou no projeto atual.'],
    ['Etapa 10: build e aceite', 'Gere build de produção e teste rotas diretas, tela estreita e estados de erro.', 'ng build --configuration production', 'A CLI cria artefatos e informa erros/alertas.', 'Configure HTTPS e fallback de rotas na hospedagem. Não publique credenciais no código cliente.'],
  ], angularRefs),
];

const cursosDidaticos = [
  { id: 'html', titulo: 'HTML', resumo: 'Estruture páginas.', categoria: 'Web', status: 'publicado' },
  { id: 'css', titulo: 'CSS', resumo: 'Estilize interfaces.', categoria: 'Web', status: 'publicado' },
];

const arquivosDeDados = {
  'public/dados/cursos.json': JSON.stringify(cursosDidaticos, null, 2),
  'public/dados/vazio.json': '[]',
};

const estilosDePratica = `:root { font: 1rem/1.55 system-ui, sans-serif; color: #172036; background: #f5f7fc; }
* { box-sizing: border-box; }
body { margin: 0; }
main { max-width: 48rem; margin: 2rem auto; padding: 0 1rem; }
form, article { margin-block: 1rem; padding: 1rem; border: 1px solid #aab5c7; background: white; }
label { display: block; margin-block: .5rem; }
button, input, select { max-width: 100%; padding: .5rem; font: inherit; }
nav a { display: inline-block; margin: .25rem 1rem .25rem 0; }
a { color: #20469a; }
:focus-visible { outline: 3px solid #20469a; outline-offset: 3px; }
[aria-invalid="true"], [role="alert"] { color: #8b2020; }
`;

const arraysDeArquivos = (files) => Object.entries(files).map(([path, content]) => ({ path, content }));
const jsonDeProjeto = (data) => `${JSON.stringify(data, null, 2)}\n`;

const paginaDeEntrada = (title, body, base = '') => `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    ${base}
  </head>
  <body>
    ${body}
  </body>
</html>
`;

const gitignoreDePratica = 'node_modules/\ndist/\n.angular/\n.env.local\n.env.*.local\n';

const arquivosReact = ({ id, title }, { app, pratica, files = {}, router = false, tests = false }) => {
  const packageJson = {
    name: `aula-react-${id}`,
    private: true,
    type: 'module',
    engines: { node: '^22.12.0 || ^24.0.0' },
    scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview', ...(tests && { test: 'vitest run' }) },
    dependencies: { react: '^19.0.0', 'react-dom': '^19.0.0', ...(router && { 'react-router': '^7.0.0' }) },
    devDependencies: {
      '@vitejs/plugin-react': '^5.0.0',
      vite: '^7.0.0',
      ...(tests && {
        '@testing-library/dom': '^10.0.0',
        '@testing-library/react': '^16.0.0',
        '@testing-library/user-event': '^14.0.0',
        jsdom: '^26.0.0',
        vitest: '^4.0.0',
      }),
    },
  };
  return arraysDeArquivos({
    'README.md': `# ${title}\n\nAbra esta pasta no VS Code. Com Node.js 22 (22.12 ou posterior) ou 24, execute no terminal integrado:\n\n    npm install\n    npm run dev\n\nAbra o endereço exibido no terminal. Comece por src/App.jsx.\n\n${pratica}\n\nPara compilar e conferir a versão de produção localmente:\n\n    npm run build\n    npm run preview\n${tests ? '\nPara executar a suíte desta aula:\n\n    npm test\n' : ''}`,
    '.gitignore': gitignoreDePratica,
    'package.json': jsonDeProjeto(packageJson),
    'index.html': paginaDeEntrada(title, '<div id="root"></div>\n    <script type="module" src="/src/main.jsx"></script>'),
    'vite.config.js': `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n\nexport default defineConfig({\n  plugins: [react()],\n${tests ? "  test: { environment: 'jsdom' },\n" : ''}});\n`,
    'src/main.jsx': `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
`,
    'src/styles.css': estilosDePratica,
    'src/App.jsx': app,
    ...files,
  });
};

const cardReact = `export default function CursoCard({ curso }) {
  return (
    <article>
      <h2>{curso.titulo}</h2>
      <p>{curso.resumo}</p>
    </article>
  );
}
`;

const catalogoReact = `import { useState } from 'react';

export default function Catalogo() {
  const [cursos, setCursos] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [erro, setErro] = useState('');

  function adicionar(evento) {
    evento.preventDefault();
    if (titulo.trim().length < 3) {
      setErro('Informe um título com pelo menos três caracteres.');
      return;
    }
    setCursos(atuais => [...atuais, { id: atuais.length + 1, titulo: titulo.trim() }]);
    setTitulo('');
    setErro('');
  }

  return <main>
    <h1>Catálogo</h1>
    <form onSubmit={adicionar}>
      <label htmlFor="titulo">Título do curso</label>
      <input id="titulo" value={titulo} onChange={evento => setTitulo(evento.target.value)} />
      <button type="submit">Adicionar curso</button>
    </form>
    {erro && <p role="alert">{erro}</p>}
    {cursos.map(curso => <h2 key={curso.id}>{curso.titulo}</h2>)}
  </main>;
}
`;

const testesReact = `import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import Catalogo from './App.jsx';

afterEach(cleanup);

test('adiciona curso pelo formulário', async () => {
  const usuario = userEvent.setup();
  render(<Catalogo />);
  await usuario.type(screen.getByRole('textbox', { name: 'Título do curso' }), 'Acessibilidade');
  await usuario.click(screen.getByRole('button', { name: 'Adicionar curso' }));
  expect(screen.getByRole('heading', { name: 'Acessibilidade' })).toBeTruthy();
});

test('orienta a pessoa quando o título está vazio', async () => {
  const usuario = userEvent.setup();
  render(<Catalogo />);
  await usuario.click(screen.getByRole('button', { name: 'Adicionar curso' }));
  expect(screen.getByRole('alert').textContent).toMatch(/informe/i);
});
`;

const leituraReact = `export async function carregarCursos(arquivo, signal) {
  const resposta = await fetch('/dados/' + arquivo, { signal });
  if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
  const cursos = await resposta.json();
  if (!Array.isArray(cursos) || !cursos.every(curso =>
    curso && typeof curso.id === 'string' && typeof curso.titulo === 'string' &&
    typeof curso.categoria === 'string' && typeof curso.resumo === 'string'
  )) throw new Error('Formato de dados inválido.');
  return cursos;
}
`;

const reactProjects = {
  ambiente: {
    pratica: 'Edite o título do componente em App.jsx e salve. Observe a atualização no navegador. Em main.jsx, localize o elemento que recebe a aplicação.',
    app: `export default function App() {
  return <main><h1>Minha primeira aplicação React</h1><p>Este conteúdo vem de App.jsx.</p></main>;
}
`,
  },
  'componentes-jsx': {
    pratica: 'Mude o nome dentro de Aviso. Depois monte uma segunda seção reutilizando o componente e ajuste a classe CSS.',
    app: `function Saudacao() {
  return <h1>Olá!</h1>;
}

function Aviso() {
  const nome = 'Lia';
  return <p className="aviso">Bem-vinda, {nome}!</p>;
}

export default function App() {
  return <main><Saudacao /><Aviso /></main>;
}
`,
    files: { 'src/styles.css': estilosDePratica + '\n.aviso { border-inline-start: .3rem solid #20469a; padding-inline-start: .75rem; }\n' },
  },
  'props-listas': {
    pratica: 'Inclua um curso em src/cursos.js com id distinto. Mude sua posição na lista e localize a key no item criado pelo map.',
    app: `import CursoCard from './CursoCard.jsx';
import cursos from './cursos.js';

export default function App() {
  return <main><h1>Cursos</h1>{cursos.map(curso => <CursoCard key={curso.id} curso={curso} />)}</main>;
}
`,
    files: { 'src/CursoCard.jsx': cardReact, 'src/cursos.js': `export default ${jsonDeProjeto(cursosDidaticos)}` },
  },
  'estado-eventos': {
    pratica: 'Clique várias vezes em Somar e digite no campo de nome. Adicione um botão para reiniciar o contador.',
    app: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [nome, setNome] = useState('');

  return <main>
    <h1>Interação com estado</h1>
    <p>Contagem: {count}</p>
    <button type="button" onClick={() => setCount(atual => atual + 1)}>Somar</button>
    <label htmlFor="nome">Nome</label>
    <input id="nome" value={nome} onChange={evento => setNome(evento.target.value)} />
    <p>Olá, {nome || 'visitante'}.</p>
  </main>;
}
`,
  },
  efeitos: {
    pratica: 'Some itens e examine o título da aba. Ligue e desligue o temporizador e experimente mudar o intervalo em Relogio.',
    app: `import { useEffect, useState } from 'react';

function Relogio() {
  const [segundos, setSegundos] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSegundos(atual => atual + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>Segundos: {segundos}</p>;
}

export default function App() {
  const [count, setCount] = useState(0);
  const [ligado, setLigado] = useState(false);
  useEffect(() => {
    document.title = 'Itens: ' + count;
  }, [count]);

  return <main>
    <h1>Efeitos e sincronização</h1>
    <button type="button" onClick={() => setCount(atual => atual + 1)}>Somar item</button>
    <button type="button" onClick={() => setLigado(atual => !atual)}>{ligado ? 'Desligar' : 'Ligar'} temporizador</button>
    {ligado && <Relogio />}
  </main>;
}
`,
  },
  'estado-derivado': {
    pratica: 'Filtre pelo título e marque uma tarefa. Adicione um filtro de tarefas concluídas calculado junto com o filtro de texto.',
    app: `import { useState } from 'react';

export default function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, titulo: 'Ler JSX', concluida: false },
    { id: 2, titulo: 'Praticar props', concluida: false },
  ]);
  const [filtro, setFiltro] = useState('');
  const visiveis = tarefas.filter(tarefa => tarefa.titulo.toLowerCase().includes(filtro.trim().toLowerCase()));

  function alternar(id) {
    setTarefas(atuais => atuais.map(tarefa => tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa));
  }

  return <main>
    <h1>Tarefas de estudo</h1>
    <label htmlFor="filtro">Filtrar tarefas</label>
    <input id="filtro" value={filtro} onChange={evento => setFiltro(evento.target.value)} />
    <ul>{visiveis.map(tarefa => <li key={tarefa.id}>
      <label><input type="checkbox" checked={tarefa.concluida} onChange={() => alternar(tarefa.id)} /> {tarefa.titulo}</label>
    </li>)}</ul>
    {!visiveis.length && <p>Nenhuma tarefa corresponde ao filtro.</p>}
  </main>;
}
`,
  },
  'formularios-validacao': {
    pratica: 'Envie o formulário vazio, experimente um endereço sem @ e depois use um e-mail válido. Confira o foco e o texto de retorno.',
    app: `import { useState } from 'react';

export default function App() {
  const [email, setEmail] = useState('');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');

  function enviar(evento) {
    evento.preventDefault();
    const campo = evento.currentTarget.elements.email;
    if (!campo.validity.valid) {
      setErro('Informe um endereço de e-mail válido.');
      setMensagem('');
      campo.focus();
      return;
    }
    setErro('');
    setMensagem('Inscrição pronta para ' + email + '.');
  }

  return <main>
    <h1>Inscrição</h1>
    <form noValidate onSubmit={enviar}>
      <label htmlFor="email">E-mail</label>
      <input id="email" name="email" type="email" required value={email}
        aria-invalid={Boolean(erro)} aria-describedby="email-ajuda email-erro"
        onChange={evento => { setEmail(evento.target.value); setErro(''); setMensagem(''); }} />
      <p id="email-ajuda">Use um endereço que você acompanha.</p>
      <p id="email-erro" role="alert">{erro}</p>
      <button type="submit">Validar inscrição</button>
    </form>
    <p role="status">{mensagem}</p>
  </main>;
}
`,
  },
  'dados-remotos': {
    pratica: 'Selecione as três respostas e observe a aba Rede das ferramentas do navegador. Para perceber melhor o estado de carregamento, limite a velocidade da rede. Os arquivos consultados são servidos localmente.',
    files: { ...arquivosDeDados, 'src/cursos-api.js': leituraReact },
    app: `import { useEffect, useState } from 'react';
import { carregarCursos } from './cursos-api.js';

export default function App() {
  const [arquivo, setArquivo] = useState('cursos.json');
  const [tentativa, setTentativa] = useState(0);
  const [estado, setEstado] = useState({ tipo: 'carregando', cursos: [] });

  useEffect(() => {
    const controller = new AbortController();
    setEstado({ tipo: 'carregando', cursos: [] });
    carregarCursos(arquivo, controller.signal)
      .then(cursos => {
        if (!controller.signal.aborted) setEstado({ tipo: cursos.length ? 'sucesso' : 'vazio', cursos });
      })
      .catch(() => {
        if (!controller.signal.aborted) setEstado({ tipo: 'erro', cursos: [] });
      });
    return () => controller.abort();
  }, [arquivo, tentativa]);

  return <main>
    <h1>Dados do catálogo</h1>
    <label htmlFor="cenario">Resposta de exemplo</label>
    <select id="cenario" value={arquivo} onChange={evento => setArquivo(evento.target.value)}>
      <option value="cursos.json">Cursos disponíveis</option>
      <option value="vazio.json">Lista vazia</option>
      <option value="ausente.json">Falha na leitura</option>
    </select>
    {estado.tipo === 'carregando' && <p role="status">Carregando cursos…</p>}
    {estado.tipo === 'erro' && <><p role="alert">Não foi possível carregar.</p><button type="button" onClick={() => setTentativa(atual => atual + 1)}>Tentar novamente</button></>}
    {estado.tipo === 'vazio' && <p role="status">Nenhum curso publicado.</p>}
    {estado.tipo === 'sucesso' && <ul>{estado.cursos.map(curso => <li key={curso.id}>{curso.titulo}</li>)}</ul>}
  </main>;
}
`,
  },
  'rotas-react': {
    router: true,
    pratica: 'Abra a lista e visite /cursos/html diretamente no navegador. Experimente /cursos/ausente e /rota-ausente.',
    files: { 'src/cursos.js': `export default ${jsonDeProjeto(cursosDidaticos)}` },
    app: `import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router';
import cursos from './cursos.js';

function ListaCursos() {
  return <><h1>Cursos</h1><ul>{cursos.map(curso =>
    <li key={curso.id}><Link to={'/cursos/' + curso.id}>{curso.titulo}</Link></li>
  )}</ul></>;
}

function DetalheCurso() {
  const { id } = useParams();
  const curso = cursos.find(item => item.id === id);
  if (!curso) return <h1>Curso não encontrado</h1>;
  return <><h1>{curso.titulo}</h1><p>{curso.resumo}</p></>;
}

export default function App() {
  return <BrowserRouter><main>
    <nav aria-label="Catálogo"><Link to="/cursos">Cursos</Link></nav>
    <Routes>
      <Route path="/" element={<Navigate to="/cursos" replace />} />
      <Route path="/cursos" element={<ListaCursos />} />
      <Route path="/cursos/:id" element={<DetalheCurso />} />
      <Route path="*" element={<h1>Página não encontrada</h1>} />
    </Routes>
  </main></BrowserRouter>;
}
`,
  },
  'acessibilidade-react': {
    pratica: 'Use Tab, Shift+Tab, Enter e Espaço para navegar, adicionar e limpar. Inspecione os nomes dos controles e a região de status na árvore de acessibilidade.',
    app: `import { useRef, useState } from 'react';

export default function App() {
  const [titulo, setTitulo] = useState('');
  const [cursos, setCursos] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const campo = useRef(null);

  function salvar(evento) {
    evento.preventDefault();
    const valor = titulo.trim();
    if (!valor) {
      setMensagem('Informe o título do curso.');
      campo.current.focus();
      return;
    }
    setCursos(atuais => [...atuais, { id: atuais.length + 1, titulo: valor }]);
    setTitulo('');
    setMensagem(valor + ' adicionado.');
  }

  function limpar() {
    setTitulo('');
    campo.current.focus();
  }

  return <main>
    <nav aria-label="Catálogo"><a href="#cursos">Ver cursos</a></nav>
    <h1>Cadastro de cursos</h1>
    <form onSubmit={salvar}>
      <label htmlFor="titulo">Título do curso</label>
      <input ref={campo} id="titulo" value={titulo} onChange={evento => setTitulo(evento.target.value)} />
      <button type="submit">Adicionar curso</button>
      <button type="button" onClick={limpar}>Limpar campo</button>
    </form>
    <p role="status">{mensagem}</p>
    <h2 id="cursos" tabIndex={-1}>Cursos</h2>
    <ul>{cursos.map(curso => <li key={curso.id}>{curso.titulo}</li>)}</ul>
  </main>;
}
`,
  },
  'testes-react': {
    tests: true,
    pratica: 'Execute npm test. Abra src/App.test.jsx e acrescente um caso que rejeite um título com dois caracteres.',
    app: catalogoReact,
    files: { 'src/App.test.jsx': testesReact },
  },
  'build-publicacao': {
    pratica: 'Copie .env.example para .env.local e mude VITE_API_URL. Reinicie o servidor de desenvolvimento, depois compile e abra a prévia de produção. Para hospedar, publique a pasta dist. Use apenas valores públicos nas variáveis VITE_.',
    app: `const apiBase = import.meta.env.VITE_API_URL ?? 'https://api.exemplo.edu.br';

export default function App() {
  return <main>
    <h1>Build e configuração</h1>
    <p>Modo de execução: {import.meta.env.MODE}</p>
    <p>URL pública configurada: <code>{apiBase}</code></p>
  </main>;
}
`,
    files: { '.env.example': 'VITE_API_URL=https://api.exemplo.edu.br\n' },
  },
  'projeto-final': {
    router: true,
    tests: true,
    pratica: 'Busque títulos, abra /cursos/html em uma nova aba e cadastre um curso. O cadastro é mantido em memória durante a sessão. Para simular uma falha recuperável, renomeie public/dados/cursos.json, recarregue a página e depois restaure o arquivo antes de tentar novamente. Configure sua hospedagem para servir index.html em URLs de detalhe.',
    files: {
      ...arquivosDeDados,
      'src/cursos-api.js': leituraReact,
      'src/CursoCard.jsx': cardReact,
      'src/App.test.jsx': `import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

test('rejeita título curto e adiciona curso válido', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));
  const usuario = userEvent.setup();
  render(<App />);
  await screen.findByText('Nenhum curso encontrado.');
  await usuario.click(screen.getByRole('button', { name: 'Adicionar curso' }));
  expect(screen.getByRole('alert').textContent).toMatch(/três caracteres/);
  await usuario.type(screen.getByLabelText('Título do curso'), 'JavaScript');
  await usuario.click(screen.getByRole('button', { name: 'Adicionar curso' }));
  expect(screen.getByRole('heading', { name: 'JavaScript' })).toBeTruthy();
});

test('permite tentar novamente após falha', async () => {
  const buscar = vi.fn().mockRejectedValueOnce(new Error('Falha de rede'))
    .mockResolvedValue({ ok: true, json: async () => [] });
  vi.stubGlobal('fetch', buscar);
  const usuario = userEvent.setup();
  render(<App />);
  await screen.findByRole('alert');
  await usuario.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(await screen.findByText('Nenhum curso encontrado.')).toBeTruthy();
});
`,
    },
    app: `import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router';
import CursoCard from './CursoCard.jsx';
import { carregarCursos } from './cursos-api.js';

const normalizar = texto => texto.trim().toLocaleLowerCase('pt-BR');

function ListaCursos({ cursos, adicionar }) {
  const [filtro, setFiltro] = useState('');
  const [titulo, setTitulo] = useState('');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const visiveis = cursos.filter(curso => normalizar(curso.titulo).includes(normalizar(filtro)));

  function enviar(evento) {
    evento.preventDefault();
    const nome = titulo.trim();
    if (nome.length < 3) {
      setErro('Use pelo menos três caracteres.');
      setMensagem('');
      evento.currentTarget.elements.titulo.focus();
      return;
    }
    adicionar({ id: crypto.randomUUID(), titulo: nome, categoria: 'Web', resumo: 'Curso cadastrado nesta sessão.' });
    setTitulo('');
    setErro('');
    setMensagem('Curso ' + nome + ' adicionado.');
  }

  return <>
    <h1>Catálogo de cursos</h1>
    <label htmlFor="filtro">Buscar curso</label>
    <input id="filtro" value={filtro} onChange={evento => setFiltro(evento.target.value)} />
    {visiveis.length ? <ul>{visiveis.map(curso => <li key={curso.id}>
      <CursoCard curso={curso} />
      <Link to={'/cursos/' + curso.id}>Detalhes de {curso.titulo}</Link>
    </li>)}</ul> : <p role="status">Nenhum curso encontrado.</p>}
    <form onSubmit={enviar}>
      <label htmlFor="titulo">Título do curso</label>
      <input id="titulo" name="titulo" value={titulo} aria-invalid={Boolean(erro)}
        aria-describedby="titulo-ajuda titulo-erro" onChange={evento => {
          setTitulo(evento.target.value);
          setErro('');
          setMensagem('');
        }} />
      <p id="titulo-ajuda">Use pelo menos três caracteres.</p>
      <p id="titulo-erro" role="alert">{erro}</p>
      <button type="submit">Adicionar curso</button>
    </form>
    <p role="status">{mensagem}</p>
  </>;
}

function DetalheCurso({ cursos }) {
  const { id } = useParams();
  const curso = cursos.find(item => item.id === id);
  if (!curso) return <h1>Curso não encontrado</h1>;
  return <article><h1>{curso.titulo}</h1><p>{curso.resumo}</p><p>Categoria: {curso.categoria}</p></article>;
}

export default function App() {
  const [dados, setDados] = useState({ tipo: 'carregando', cursos: [] });
  const [locais, setLocais] = useState([]);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setDados({ tipo: 'carregando', cursos: [] });
    carregarCursos('cursos.json', controller.signal)
      .then(cursos => {
        if (!controller.signal.aborted) setDados({ tipo: 'sucesso', cursos });
      })
      .catch(() => {
        if (!controller.signal.aborted) setDados({ tipo: 'erro', cursos: [] });
      });
    return () => controller.abort();
  }, [tentativa]);

  const cursos = [...dados.cursos, ...locais];
  return <BrowserRouter><main>
    <nav aria-label="Catálogo"><Link to="/cursos">Cursos</Link></nav>
    {dados.tipo === 'carregando' && <p role="status">Carregando cursos…</p>}
    {dados.tipo === 'erro' && <><p role="alert">Não foi possível carregar o catálogo.</p><button type="button" onClick={() => setTentativa(atual => atual + 1)}>Tentar novamente</button></>}
    {dados.tipo === 'sucesso' && <Routes>
      <Route path="/" element={<Navigate to="/cursos" replace />} />
      <Route path="/cursos" element={<ListaCursos cursos={cursos} adicionar={curso => setLocais(atuais => [...atuais, curso])} />} />
      <Route path="/cursos/:id" element={<DetalheCurso cursos={cursos} />} />
      <Route path="*" element={<h1>Página não encontrada</h1>} />
    </Routes>}
  </main></BrowserRouter>;
}
`,
  },
};

export const reactBook = {
  id: 'react',
  title: 'React: interfaces por componentes',
  subtitle: 'Um caminho progressivo de JSX a um catálogo de cursos. Comandos e versões mudam; confira a documentação oficial.',
  lessons: reactLessons.map(aula => ({ ...aula, sourceFiles: arquivosReact(aula, reactProjects[aula.id]) })),
};

const versaoAngular = '~21.2.0';

const arquivosAngular = ({ id, title }, {
  app, template, pratica, files = {}, providers = '', tests = false, filesForProduction,
}) => {
  const name = `aula-angular-${id}`;
  const angularPackages = ['common', 'compiler', 'core', 'forms', 'platform-browser', 'router'];
  const packageJson = {
    name,
    private: true,
    engines: { node: '^22.12.0 || ^24.0.0' },
    scripts: {
      start: 'ng serve',
      build: 'ng build --configuration production',
      ...(tests && { test: 'ng test --no-watch' }),
    },
    dependencies: {
      ...Object.fromEntries(angularPackages.map(pacote => [`@angular/${pacote}`, versaoAngular])),
      rxjs: '~7.8.0',
      tslib: '^2.3.0',
    },
    devDependencies: {
      '@angular/build': versaoAngular,
      '@angular/cli': versaoAngular,
      '@angular/compiler-cli': versaoAngular,
      typescript: '~5.9.2',
      ...(tests && { jsdom: '^26.0.0', vitest: '^4.0.8' }),
    },
  };
  const angularJson = {
    $schema: './node_modules/@angular/cli/lib/config/schema.json',
    version: 1,
    cli: { analytics: false },
    projects: {
      [name]: {
        projectType: 'application', root: '', sourceRoot: 'src',
        architect: {
          build: {
            builder: '@angular/build:application',
            options: {
              outputPath: `dist/${name}`,
              browser: 'src/main.ts',
              index: 'src/index.html',
              tsConfig: 'tsconfig.app.json',
              styles: ['src/styles.css'],
              ...(Object.keys(files).some(path => path.startsWith('public/')) && {
                assets: [{ glob: '**/*', input: 'public' }],
              }),
            },
            configurations: {
              production: { outputHashing: 'all', ...(filesForProduction && { fileReplacements: filesForProduction }) },
              development: { optimization: false, extractLicenses: false, sourceMap: true },
            },
            defaultConfiguration: 'production',
          },
          serve: {
            builder: '@angular/build:dev-server',
            configurations: {
              development: { buildTarget: `${name}:build:development` },
              production: { buildTarget: `${name}:build:production` },
            },
            defaultConfiguration: 'development',
          },
          ...(tests && { test: { builder: '@angular/build:unit-test', options: { tsConfig: 'tsconfig.spec.json' } } }),
        },
      },
    },
  };
  return arraysDeArquivos({
    'README.md': `# ${title}\n\nAbra esta pasta no VS Code. Com Node.js 22 (22.12 ou posterior) ou 24, execute no terminal integrado:\n\n    npm install\n    npm start -- --open\n\nO projeto usa o Angular CLI instalado na pasta. Comece por src/app.ts e src/app.html.\n\n${pratica}\n\nGere o pacote de produção com npm run build. Os arquivos do navegador ficam em dist/${name}/browser.\n${tests ? '\nExecute a suíte com npm test.\n' : ''}`,
    '.gitignore': gitignoreDePratica,
    'package.json': jsonDeProjeto(packageJson),
    'angular.json': jsonDeProjeto(angularJson),
    'tsconfig.json': jsonDeProjeto({
      compilerOptions: {
        strict: true,
        experimentalDecorators: true,
        target: 'ES2022',
        module: 'preserve',
        moduleResolution: 'bundler',
        skipLibCheck: true,
      },
      angularCompilerOptions: { strictTemplates: true },
    }),
    'tsconfig.app.json': jsonDeProjeto({ extends: './tsconfig.json', files: ['src/main.ts'] }),
    ...(tests && {
      'tsconfig.spec.json': jsonDeProjeto({ extends: './tsconfig.json', include: ['src/**/*.spec.ts'] }),
    }),
    'src/index.html': paginaDeEntrada(title, '<app-root></app-root>', '<base href="/">'),
    'src/main.ts': `import { bootstrapApplication } from '@angular/platform-browser';\nimport { App } from './app';\n${providers || '\nbootstrapApplication(App).catch(erro => console.error(erro));'}\n`,
    'src/styles.css': estilosDePratica,
    'src/app.ts': app,
    'src/app.html': template,
    ...files,
  });
};

const appAngular = ({ imports = '', componentImports = '', body = '' } = {}) => `${imports}${imports ? '\n' : ''}import { Component } from '@angular/core';

@Component({ selector: 'app-root', standalone: true, ${componentImports ? `imports: [${componentImports}], ` : ''}templateUrl: './app.html' })
export class App {${body ? `\n${body}\n` : ''}}
`;

const roteadorAngular = `import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

bootstrapApplication(App, { providers: [provideRouter(routes)] }).catch(erro => console.error(erro));`;

const httpAngular = `import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(App, { providers: [provideHttpClient()] }).catch(erro => console.error(erro));`;

const appComRoteadorAngular = appAngular({
  imports: "import { RouterLink, RouterOutlet } from '@angular/router';",
  componentImports: 'RouterLink, RouterOutlet',
});

const formularioAngular = `readonly form = new FormGroup({
    titulo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(60)],
    }),
  });`;

const campoTituloAngular = `<label for="titulo">Título do curso</label>
  <input id="titulo" formControlName="titulo" [attr.aria-invalid]="!!erro()"
    aria-describedby="titulo-ajuda titulo-erro">
  <p id="titulo-ajuda">Use de 3 a 60 caracteres.</p>
  <p id="titulo-erro" role="alert">{{ erro() }}</p>`;

const modeloAngular = `export type StatusCurso = 'publicado' | 'rascunho';

export interface Curso {
  id: string;
  titulo: string;
  resumo: string;
  categoria: string;
  status: StatusCurso;
}

function isCurso(dado: unknown): dado is Curso {
  if (typeof dado !== 'object' || dado === null) return false;
  return 'id' in dado && typeof dado.id === 'string' &&
    'titulo' in dado && typeof dado.titulo === 'string' &&
    'resumo' in dado && typeof dado.resumo === 'string' &&
    'categoria' in dado && typeof dado.categoria === 'string' &&
    'status' in dado && (dado.status === 'publicado' || dado.status === 'rascunho');
}

export function validarCursos(dados: unknown): Curso[] {
  if (!Array.isArray(dados) || !dados.every(isCurso)) throw new Error('Formato de cursos inválido.');
  return dados;
}
`;

const apiAngular = `import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { validarCursos } from './curso';

@Injectable({ providedIn: 'root' })
export class CursosApi {
  private readonly http = inject(HttpClient);

  listar(arquivo = 'cursos.json') {
    return this.http.get<unknown>('/dados/' + arquivo).pipe(map(validarCursos));
  }
}
`;

const angularProjects = {
  ambiente: {
    pratica: 'Altere titulo em src/app.ts e observe a atualização. Troque temporariamente quantidade para um texto e confira o erro de tipo antes de restaurar o número.',
    app: appAngular({ body: `  readonly titulo: string = 'Meu catálogo';\n  readonly quantidade: number = 3;` }),
    template: '<main><h1>{{ titulo }}</h1><p>Quantidade de cursos: {{ quantidade }}</p></main>\n',
  },
  'typescript-modelos': {
    pratica: 'Adicione um curso em src/cursos.ts com e sem resumo. Experimente um status diferente das opções da união e observe a verificação de TypeScript.',
    app: appAngular({
      imports: "import { cursos, rotulo } from './cursos';",
      body: '  readonly cursos = cursos;\n  readonly rotulo = rotulo;',
    }),
    template: `<main><h1>Catálogo de cursos</h1>
  @for (curso of cursos; track curso.id) {
    <article><h2>{{ curso.titulo }}</h2><p>{{ rotulo(curso.status) }}</p>
      <p>{{ curso.resumo ?? 'Resumo em preparação.' }}</p>
    </article>
  }
</main>
`,
    files: { 'src/cursos.ts': `export type StatusCurso = 'publicado' | 'rascunho';

export interface Curso {
  id: number;
  titulo: string;
  resumo?: string;
  status: StatusCurso;
}

export const cursos: readonly Curso[] = [
  { id: 1, titulo: 'HTML', resumo: 'Estruture páginas.', status: 'publicado' },
  { id: 2, titulo: 'Angular', status: 'rascunho' },
];

export function rotulo(status: StatusCurso): string {
  if (status === 'publicado') return 'Disponível';
  return 'Em preparação';
}
` },
  },
  componentes: {
    pratica: 'Abra o resumo pelo botão e altere o título passado pelo componente pai. Identifique interpolação, property binding e event binding.',
    app: appAngular({
      imports: "import { CursoCard } from './curso-card';",
      componentImports: 'CursoCard',
      body: "  readonly titulo = 'Componentes Angular';",
    }),
    template: '<main><h1>Componentes e binding</h1><app-curso-card [titulo]="titulo" /></main>\n',
    files: { 'src/curso-card.ts': `import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-curso-card',
  standalone: true,
  template: \`
    <article>
      <h2>{{ titulo() }}</h2>
      <button type="button" [attr.aria-expanded]="aberto()" aria-controls="resumo" (click)="alternar()">
        {{ aberto() ? 'Ocultar' : 'Mostrar' }} resumo
      </button>
      <p id="resumo" [hidden]="!aberto()">Um componente reúne dados, template e comportamento.</p>
    </article>
  \`,
})
export class CursoCard {
  readonly titulo = input.required<string>();
  readonly aberto = signal(false);

  alternar() { this.aberto.update(valor => !valor); }
}
` },
  },
  controle: {
    pratica: 'Marque a lista como carregando e depois esvazie a coleção. Identifique @if, @else, @for, o identificador usado em track e @empty.',
    app: appAngular({
      imports: "import { signal } from '@angular/core';",
      body: `  readonly carregando = signal(false);
  readonly cursos = signal([{ id: 1, titulo: 'TypeScript' }, { id: 2, titulo: 'Angular' }]);`,
    }),
    template: `<main><h1>Controle de fluxo</h1>
  <button type="button" (click)="carregando.set(!carregando())">Alternar carregamento</button>
  <button type="button" (click)="cursos.set([])">Esvaziar lista</button>
  @if (carregando()) {
    <p role="status">Carregando…</p>
  } @else {
    <ul>
      @for (curso of cursos(); track curso.id) {
        <li>{{ curso.titulo }}</li>
      } @empty {
        <li>Nenhum curso cadastrado.</li>
      }
    </ul>
  }
</main>
`,
  },
  'sinais-estado': {
    pratica: 'Publique o curso Angular e confira a lista e a contagem derivadas. Acrescente uma ação para voltar um item ao estado de rascunho.',
    app: appAngular({
      imports: "import { computed, signal } from '@angular/core';",
      body: `  readonly cursos = signal([
    { id: 1, titulo: 'HTML', publicado: true },
    { id: 2, titulo: 'Angular', publicado: false },
  ]);
  readonly publicados = computed(() => this.cursos().filter(curso => curso.publicado));

  publicar(id: number) {
    this.cursos.update(lista => lista.map(curso => curso.id === id ? { ...curso, publicado: true } : curso));
  }`,
    }),
    template: `<main><h1>Publicação de cursos</h1>
  @for (curso of cursos(); track curso.id) {
    <article><h2>{{ curso.titulo }}</h2>
      <button type="button" [disabled]="curso.publicado" (click)="publicar(curso.id)">
        {{ curso.publicado ? 'Publicado' : 'Publicar' }}
      </button>
    </article>
  }
  <h2>Publicados ({{ publicados().length }})</h2>
  <ul>@for (curso of publicados(); track curso.id) { <li>{{ curso.titulo }}</li> }</ul>
</main>
`,
  },
  'servicos-forms': {
    pratica: 'Adicione um curso pelo formulário. Abra src/cursos.service.ts e localize onde ficam o estado, a escrita e a leitura de dados.',
    app: appAngular({
      imports: "import { inject } from '@angular/core';\nimport { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';\nimport { CursosService } from './cursos.service';",
      componentImports: 'ReactiveFormsModule',
      body: `  private readonly servico = inject(CursosService);
  readonly cursos = this.servico.cursos;
  readonly form = new FormGroup({ nome: new FormControl('', { nonNullable: true, validators: [Validators.required] }) });

  salvar() {
    const nome = this.form.controls.nome.value.trim();
    if (this.form.invalid || !nome) return;
    this.servico.adicionar(nome);
    this.form.reset();
  }`,
    }),
    template: `<main><h1>Cursos do serviço</h1>
  <ul>@for (curso of cursos(); track curso.id) { <li>{{ curso.nome }}</li> }</ul>
  <form [formGroup]="form" (ngSubmit)="salvar()">
    <label for="nome">Nome do curso</label>
    <input id="nome" formControlName="nome" required>
    <button type="submit" [disabled]="form.invalid">Adicionar</button>
  </form>
</main>
`,
    files: { 'src/cursos.service.ts': `import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CursosService {
  private readonly lista = signal([{ id: 1, nome: 'Angular' }, { id: 2, nome: 'TypeScript' }]);
  readonly cursos = this.lista.asReadonly();

  adicionar(nome: string) {
    this.lista.update(atuais => [...atuais, { id: atuais.length + 1, nome }]);
  }
}
` },
  },
  'formularios-validacao': {
    pratica: 'Envie vazio, depois com dois caracteres, com espaços e finalmente com um título válido. Confira o estado touched e a ligação do campo com a mensagem.',
    app: appAngular({
      imports: "import { signal } from '@angular/core';\nimport { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';",
      componentImports: 'ReactiveFormsModule',
      body: `  ${formularioAngular}
  readonly erro = signal('');
  readonly mensagem = signal('');

  salvar() {
    const titulo = this.form.controls.titulo.value.trim();
    this.form.controls.titulo.setValue(titulo);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.erro.set(titulo ? 'Use de 3 a 60 caracteres.' : 'Informe o título do curso.');
      this.mensagem.set('');
      return;
    }
    this.form.reset();
    this.erro.set('');
    this.mensagem.set('Curso ' + titulo + ' validado.');
  }`,
    }),
    template: `<main><h1>Validação de cursos</h1>
  <form [formGroup]="form" (ngSubmit)="salvar()" (input)="erro.set(''); mensagem.set('')">
    ${campoTituloAngular}
    <button type="submit">Validar curso</button>
  </form>
  <p role="status">{{ mensagem() }}</p>
</main>
`,
  },
  'http-estados': {
    pratica: 'Troque a resposta selecionada e observe a aba Rede. Limite a velocidade para visualizar o carregamento. Os dados vêm dos arquivos locais em public/dados.',
    providers: httpAngular,
    app: appAngular({
      imports: `import { AsyncPipe } from '@angular/common';
import { inject } from '@angular/core';
import { BehaviorSubject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { Curso } from './curso';
import { CursosApi } from './cursos-api';

type Estado = { tipo: 'carregando' | 'erro' | 'vazio' } | { tipo: 'sucesso'; cursos: Curso[] };`,
      componentImports: 'AsyncPipe',
      body: `  private readonly api = inject(CursosApi);
  private readonly arquivo = new BehaviorSubject('cursos.json');
  readonly estado$ = this.arquivo.pipe(switchMap(arquivo => this.api.listar(arquivo).pipe(
    map((cursos): Estado => cursos.length ? { tipo: 'sucesso', cursos } : { tipo: 'vazio' }),
    startWith({ tipo: 'carregando' } as const),
    catchError(() => of({ tipo: 'erro' } as const)),
  )));

  escolher(arquivo: string) { this.arquivo.next(arquivo); }
  tentarNovamente() { this.escolher(this.arquivo.value); }`,
    }),
    template: `<main><h1>Dados com HttpClient</h1>
  <label for="cenario">Resposta de exemplo</label>
  <select id="cenario" #cenario (change)="escolher(cenario.value)">
    <option value="cursos.json">Cursos disponíveis</option>
    <option value="vazio.json">Lista vazia</option>
    <option value="ausente.json">Falha na leitura</option>
  </select>
  @if (estado$ | async; as estado) {
    @if (estado.tipo === 'carregando') { <p role="status">Carregando cursos…</p> }
    @else if (estado.tipo === 'erro') {
      <p role="alert">Não foi possível carregar.</p>
      <button type="button" (click)="tentarNovamente()">Tentar novamente</button>
    } @else if (estado.tipo === 'vazio') { <p role="status">Nenhum curso publicado.</p> }
    @else if (estado.tipo === 'sucesso') {
      <ul>@for (curso of estado.cursos; track curso.id) { <li>{{ curso.titulo }}</li> }</ul>
    }
  }
</main>
`,
    files: { ...arquivosDeDados, 'src/curso.ts': modeloAngular, 'src/cursos-api.ts': apiAngular },
  },
  rotas: {
    pratica: 'Navegue pelo menu e abra /cursos diretamente. Em app.routes.ts, altere o título e acrescente uma rota com outro componente.',
    providers: roteadorAngular,
    app: appComRoteadorAngular,
    template: `<main>
  <nav aria-label="Principal"><a routerLink="/">Início</a><a routerLink="/cursos">Cursos</a></nav>
  <router-outlet />
</main>
`,
    files: { 'src/app.routes.ts': `import { Component } from '@angular/core';
import { Routes } from '@angular/router';

@Component({ standalone: true, template: '<h1>Início</h1><p>Escolha uma página no menu.</p>' })
class Inicio {}

@Component({ standalone: true, template: '<h1>Cursos</h1><ul><li>HTML</li><li>Angular</li></ul>' })
class Cursos {}

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Início' },
  { path: 'cursos', component: Cursos, title: 'Cursos' },
  { path: '**', redirectTo: '' },
];
` },
  },
  'rotas-avancadas': {
    pratica: 'Abra /cursos/html, /cursos/ausente e /pagina-ausente. Com o cache do navegador desabilitado, observe a aba Rede ao abrir Relatórios pela primeira vez.',
    providers: roteadorAngular,
    app: appComRoteadorAngular,
    template: `<main>
  <nav aria-label="Principal"><a routerLink="/cursos">Cursos</a><a routerLink="/relatorios">Relatórios</a></nav>
  <router-outlet />
</main>
`,
    files: {
      'src/app.routes.ts': `import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink, RouterOutlet, Routes } from '@angular/router';

const cursos = [
  { id: 'html', titulo: 'HTML', resumo: 'Estruture páginas.' },
  { id: 'angular', titulo: 'Angular', resumo: 'Organize aplicações.' },
];

@Component({ standalone: true, imports: [RouterOutlet], template: '<router-outlet />' })
class LayoutCursos {}

@Component({
  standalone: true,
  imports: [RouterLink],
  template: '<h1>Cursos</h1><ul>@for (curso of cursos; track curso.id) { <li><a [routerLink]="[curso.id]">{{ curso.titulo }}</a></li> }</ul>',
})
class ListaCursos { readonly cursos = cursos; }

@Component({
  standalone: true,
  template: '@if (curso(); as item) { <article><h1>{{ item.titulo }}</h1><p>{{ item.resumo }}</p></article> } @else { <h1>Curso não encontrado</h1> }',
})
class DetalheCurso {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly curso = computed(() => cursos.find(item => item.id === this.params()?.get('id')));
}

@Component({ standalone: true, template: '<h1>Página não encontrada</h1>' })
class NaoEncontrado {}

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cursos' },
  { path: 'cursos', component: LayoutCursos, children: [
    { path: '', component: ListaCursos, title: 'Cursos' },
    { path: ':id', component: DetalheCurso, title: 'Detalhe do curso' },
  ] },
  { path: 'relatorios', title: 'Relatórios', loadComponent: () => import('./relatorios').then(modulo => modulo.Relatorios) },
  { path: '**', title: 'Página não encontrada', component: NaoEncontrado },
];
`,
      'src/relatorios.ts': `import { Component } from '@angular/core';

@Component({ standalone: true, template: '<h1>Relatórios</h1><p>Esta página fica em um módulo carregado sob demanda.</p>' })
export class Relatorios {}
`,
    },
  },
  'acessibilidade-angular': {
    pratica: 'Percorra com o teclado, envie um título inválido e depois um título válido. Verifique o foco, o botão em processamento e a região de status na árvore de acessibilidade.',
    app: appAngular({
      imports: "import { signal } from '@angular/core';\nimport { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';",
      componentImports: 'ReactiveFormsModule',
      body: `  ${formularioAngular}
  readonly salvando = signal(false);
  readonly erro = signal('');
  readonly mensagem = signal('');

  async salvar(campo: HTMLInputElement) {
    if (this.salvando()) return;
    const titulo = this.form.controls.titulo.value.trim();
    this.form.controls.titulo.setValue(titulo);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.erro.set('Informe um título de 3 a 60 caracteres.');
      this.mensagem.set('');
      campo.focus();
      return;
    }
    this.erro.set('');
    this.salvando.set(true);
    this.mensagem.set('Validando…');
    await new Promise(resolve => setTimeout(resolve, 600));
    this.mensagem.set('Curso ' + titulo + ' validado.');
    this.salvando.set(false);
  }`,
    }),
    template: `<main><h1>Cadastro acessível</h1>
  <form [formGroup]="form" (ngSubmit)="salvar(campo)" (input)="erro.set(''); mensagem.set('')">
    ${campoTituloAngular.replace('<input ', '<input #campo [readOnly]="salvando()" ')}
    <button type="submit" [attr.aria-disabled]="salvando()">{{ salvando() ? 'Validando…' : 'Validar curso' }}</button>
  </form>
  <p role="status" aria-live="polite">{{ mensagem() }}</p>
</main>
`,
  },
  'testes-angular': {
    tests: true,
    pratica: 'Execute npm test e abra os casos em src/curso-card.spec.ts. Acrescente um teste com outro título para observar o comportamento do componente.',
    app: appAngular({
      imports: "import { CursoCard } from './curso-card';",
      componentImports: 'CursoCard',
      body: "  readonly curso = { id: 1, titulo: 'HTML' };",
    }),
    template: '<main><h1>Catálogo</h1><app-curso-card [curso]="curso" /></main>\n',
    files: {
      'src/curso-card.ts': `import { Component, input } from '@angular/core';

@Component({ standalone: true, selector: 'app-curso-card', template: '<article><h2>{{ curso().titulo }}</h2></article>' })
export class CursoCard {
  readonly curso = input.required<{ id: number; titulo: string }>();
}
`,
      'src/categorias.ts': `export function formatarCategoria(codigo: string): string {
  return codigo === 'desenvolvimento-web' ? 'Desenvolvimento web' : 'Outros';
}
`,
      'src/curso-card.spec.ts': `import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { CursoCard } from './curso-card';
import { formatarCategoria } from './categorias';

it('mostra o título recebido', async () => {
  await TestBed.configureTestingModule({ imports: [CursoCard] }).compileComponents();
  const fixture = TestBed.createComponent(CursoCard);
  fixture.componentRef.setInput('curso', { id: 1, titulo: 'HTML' });
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('h2')?.textContent).toBe('HTML');
});

it('apresenta um rótulo legível para a categoria', () => {
  expect(formatarCategoria('desenvolvimento-web')).toBe('Desenvolvimento web');
});
`,
    },
  },
  'build-producao': {
    pratica: 'Compare npm start com npm start -- --configuration production. Depois execute npm run build e localize index.html e os arquivos compilados na pasta browser. As URLs em environments são públicas.',
    app: appAngular({
      imports: "import { environment } from './environments/environment';",
      body: '  readonly environment = environment;',
    }),
    template: `<main><h1>Build e ambiente</h1>
  <p>Modo: {{ environment.modo }}</p>
  <p>URL pública do serviço: <code>{{ environment.apiUrl }}</code></p>
</main>
`,
    filesForProduction: [{ replace: 'src/environments/environment.ts', with: 'src/environments/environment.production.ts' }],
    files: {
      'src/environments/environment.ts': "export const environment = { modo: 'Desenvolvimento', apiUrl: 'https://dev-api.exemplo.edu.br' };\n",
      'src/environments/environment.production.ts': "export const environment = { modo: 'Produção', apiUrl: 'https://api.exemplo.edu.br' };\n",
    },
  },
  'projeto-final': {
    tests: true,
    pratica: 'Abra /cursos/html por URL, filtre a lista e cadastre um curso. Os cadastros ficam em memória durante a sessão. Para testar erro e recuperação, renomeie public/dados/cursos.json, recarregue e restaure o arquivo antes de tentar novamente. Configure sua hospedagem para servir index.html em URLs de detalhe.',
    providers: `import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

bootstrapApplication(App, { providers: [provideHttpClient(), provideRouter(routes)] }).catch(erro => console.error(erro));`,
    app: appComRoteadorAngular,
    template: `<main>
  <nav aria-label="Catálogo"><a routerLink="/cursos">Cursos</a></nav>
  <router-outlet />
</main>
`,
    files: {
      ...arquivosDeDados,
      'src/curso.ts': modeloAngular,
      'src/cursos-api.ts': apiAngular,
      'src/app.routes.ts': `import { Routes } from '@angular/router';
import { DetalheCurso } from './detalhe-curso';
import { ListaCursos } from './lista-cursos';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cursos' },
  { path: 'cursos', title: 'Catálogo de cursos', component: ListaCursos },
  { path: 'cursos/:id', title: 'Detalhe do curso', component: DetalheCurso },
  { path: '**', redirectTo: 'cursos' },
];
`,
      'src/catalogo.service.ts': `import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { Curso } from './curso';
import { CursosApi } from './cursos-api';

type Estado = 'carregando' | 'erro' | 'sucesso';

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly api = inject(CursosApi);
  private readonly destroyRef = inject(DestroyRef);
  private readonly remotos = signal<Curso[]>([]);
  private readonly locais = signal<Curso[]>([]);
  private readonly situacao = signal<Estado>('carregando');
  private requisicao?: Subscription;
  readonly cursos = computed(() => [...this.remotos(), ...this.locais()]);
  readonly estado = this.situacao.asReadonly();

  constructor() { this.carregar(); }

  carregar() {
    this.requisicao?.unsubscribe();
    this.situacao.set('carregando');
    this.requisicao = this.api.listar().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: cursos => {
        this.remotos.set(cursos);
        this.situacao.set('sucesso');
      },
      error: () => this.situacao.set('erro'),
    });
  }

  adicionar(titulo: string) {
    const curso: Curso = {
      id: crypto.randomUUID(), titulo, categoria: 'Web', resumo: 'Curso cadastrado nesta sessão.', status: 'rascunho',
    };
    this.locais.update(atuais => [...atuais, curso]);
  }
}
`,
      'src/curso-card.ts': `import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Curso } from './curso';

@Component({
  selector: 'app-curso-card',
  standalone: true,
  imports: [RouterLink],
  template: \`
    <article>
      <h2>{{ curso().titulo }}</h2>
      <p>{{ curso().resumo }}</p>
      <p>Categoria: {{ curso().categoria }}</p>
      <a [routerLink]="['/cursos', curso().id]">Detalhes de {{ curso().titulo }}</a>
    </article>
  \`,
})
export class CursoCard { readonly curso = input.required<Curso>(); }
`,
      'src/lista-cursos.ts': `import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CatalogoService } from './catalogo.service';
import { CursoCard } from './curso-card';

const normalizar = (texto: string) => texto.trim().toLocaleLowerCase('pt-BR');

@Component({ standalone: true, imports: [CursoCard, ReactiveFormsModule], templateUrl: './lista-cursos.html' })
export class ListaCursos {
  readonly catalogo = inject(CatalogoService);
  readonly filtro = signal('');
  readonly erro = signal('');
  readonly mensagem = signal('');
  readonly visiveis = computed(() => {
    const filtro = normalizar(this.filtro());
    return this.catalogo.cursos().filter(curso => normalizar(curso.titulo).includes(filtro));
  });
  ${formularioAngular}

  salvar(campo: HTMLInputElement) {
    const titulo = this.form.controls.titulo.value.trim();
    this.form.controls.titulo.setValue(titulo);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.erro.set('Informe um título de 3 a 60 caracteres.');
      this.mensagem.set('');
      campo.focus();
      return;
    }
    this.catalogo.adicionar(titulo);
    this.form.reset();
    this.erro.set('');
    this.mensagem.set('Curso ' + titulo + ' adicionado.');
  }
}
`,
      'src/lista-cursos.html': `<h1>Catálogo de cursos</h1>
@if (catalogo.estado() === 'carregando') {
  <p role="status">Carregando cursos…</p>
} @else if (catalogo.estado() === 'erro') {
  <p role="alert">Não foi possível carregar o catálogo.</p>
  <button type="button" (click)="catalogo.carregar()">Tentar novamente</button>
} @else {
  <label for="busca">Buscar curso</label>
  <input id="busca" #busca [value]="filtro()" (input)="filtro.set(busca.value)">
  @for (curso of visiveis(); track curso.id) {
    <app-curso-card [curso]="curso" />
  } @empty {
    <p role="status">Nenhum curso encontrado.</p>
  }
  <form [formGroup]="form" (ngSubmit)="salvar(campo)" (input)="erro.set(''); mensagem.set('')">
    ${campoTituloAngular.replace('<input ', '<input #campo ')}
    <button type="submit">Adicionar curso</button>
  </form>
  <p role="status">{{ mensagem() }}</p>
}
`,
      'src/detalhe-curso.ts': `import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CatalogoService } from './catalogo.service';

@Component({
  standalone: true,
  template: \`
    @if (catalogo.estado() === 'carregando') {
      <p role="status">Carregando curso…</p>
    } @else if (catalogo.estado() === 'erro') {
      <p role="alert">Não foi possível carregar o curso.</p>
      <button type="button" (click)="catalogo.carregar()">Tentar novamente</button>
    } @else {
      @if (curso(); as item) {
        <article><h1>{{ item.titulo }}</h1><p>{{ item.resumo }}</p><p>Categoria: {{ item.categoria }}</p></article>
      } @else {
        <h1>Curso não encontrado</h1>
      }
    }
  \`,
})
export class DetalheCurso {
  readonly catalogo = inject(CatalogoService);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly curso = computed(() => this.catalogo.cursos().find(item => item.id === this.params()?.get('id')));
}
`,
      'src/lista-cursos.spec.ts': `import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { expect, it, vi } from 'vitest';
import { CatalogoService } from './catalogo.service';
import { Curso } from './curso';
import { ListaCursos } from './lista-cursos';

it('informa quando a lista está vazia', async () => {
  await TestBed.configureTestingModule({
    imports: [ListaCursos],
    providers: [{ provide: CatalogoService, useValue: { cursos: signal<Curso[]>([]), estado: signal('sucesso') } }],
  }).compileComponents();
  const fixture = TestBed.createComponent(ListaCursos);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent).toContain('Nenhum curso');
});

it('permite tentar novamente após erro de leitura', async () => {
  const carregar = vi.fn();
  await TestBed.configureTestingModule({
    imports: [ListaCursos],
    providers: [{ provide: CatalogoService, useValue: { carregar, cursos: signal<Curso[]>([]), estado: signal('erro') } }],
  }).compileComponents();
  const fixture = TestBed.createComponent(ListaCursos);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain('Não foi possível');
  fixture.nativeElement.querySelector('button').click();
  expect(carregar).toHaveBeenCalledOnce();
});
`,
    },
  },
};

export const angularBook = {
  id: 'angular',
  title: 'Angular: aplicações web estruturadas',
  subtitle: 'Um caminho progressivo de TypeScript e templates a um catálogo com rotas. Comandos e versões mudam; confira a documentação oficial.',
  lessons: angularLessons.map(aula => ({ ...aula, sourceFiles: arquivosAngular(aula, angularProjects[aula.id]) })),
};
