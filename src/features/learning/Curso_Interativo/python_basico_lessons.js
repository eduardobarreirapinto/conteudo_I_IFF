import coreExerciseLessons from './python_basico_exercises_core.js';
import appliedExerciseLessons from './python_basico_exercises_advanced.js';

const lessons = [
  {
    id: 'colab_bem_vindo',
    section: 'Colab e ferramentas',
    title: 'Bem-vindo ao Python Básico',
    explanation: '<p>Este livro começa do básico. Leia o código e tente prever o resultado antes de olhar a saída.</p><p>As caixas <strong>In</strong> e <strong>Out</strong> imitam uma célula do Colab. Aqui, a saída já está preparada: esta página não executa Python.</p><p>Para executar de verdade, copie o código para uma célula no Colab.</p>',
    cells: [
      { code: 'mensagem = "Estou começando Python!"\nprint(mensagem)', output: 'Estou começando Python!', comment: '# Uma variável guarda uma informação; print mostra seu conteúdo na saída.' },
      { code: 'print("2 + 3 =", 2 + 3)', output: '2 + 3 = 5', comment: '# Altere uma parcela e preveja o novo resultado.' }
    ],
    mission: 'Copie o código para um notebook do Colab, troque a mensagem por uma frase sua e compare o resultado.'
  },
  {
    id: 'colab_python',
    section: 'Colab e ferramentas',
    title: 'O que é Python?',
    explanation: '<p><strong>Python</strong> é uma linguagem para escrever instruções para o computador.</p><p>O <strong>interpretador</strong> lê essas instruções e executa o programa.</p><p>Programar é dividir uma tarefa em passos claros. Depois, observamos o resultado e ajustamos o código.</p>',
    cells: [
      { code: 'print("Uma ideia pode virar uma sequência de instruções.")', output: 'Uma ideia pode virar uma sequência de instruções.' },
      { code: 'print("Passo 1: abrir o caderno")\nprint("Passo 2: escrever a tarefa")', output: 'Passo 1: abrir o caderno\nPasso 2: escrever a tarefa', comment: '# Duas instruções são executadas na ordem em que aparecem.' }
    ],
    mission: 'Escolha uma tarefa repetitiva do seu dia. Escreva três passos que um computador poderia seguir para ajudar.'
  },
  {
    id: 'colab_ide',
    section: 'Colab e ferramentas',
    title: 'O que são editor e IDE?',
    explanation: '<p>Um <strong>editor</strong> ajuda a escrever código. Uma <strong>IDE</strong> também reúne recursos para executar e organizar um projeto.</p><p>Colab, PyCharm e VS Code são ambientes diferentes. Todos podem ajudar a praticar Python.</p><div class="ide-grid"><figure class="ide-card"><h3>Google Colab</h3><img src="./img/ide-colab.svg" alt="Ilustração de um notebook Colab com uma célula de código e saída"><figcaption>Notebook no navegador, com células de texto e código.</figcaption></figure><figure class="ide-card"><h3>PyCharm</h3><img src="./img/ide-pycharm.svg" alt="Ilustração do PyCharm com arquivos e editor de Python"><figcaption>IDE voltada ao desenvolvimento de projetos Python.</figcaption></figure><figure class="ide-card"><h3>VS Code</h3><img src="./img/ide-vscode.svg" alt="Ilustração do VS Code com editor e terminal"><figcaption>Editor extensível; instale a extensão Python e selecione o interpretador.</figcaption></figure></div><p>As telas podem mudar com atualizações. Procure estas ações: criar um espaço, escrever código, executar e ler a saída.</p><p>Começaremos pelo Colab, que abre no navegador. O mesmo código também pode ser usado no PyCharm e no VS Code.</p>',
    cells: [
      { code: 'print("Python é a linguagem; o Colab é um ambiente para praticar.")', output: 'Python é a linguagem; o Colab é um ambiente para praticar.' },
      { code: 'print("O mesmo código pode ser usado em ambientes diferentes.")', output: 'O mesmo código pode ser usado em ambientes diferentes.' }
    ],
    mission: 'Explique com suas palavras quem entende as instruções Python e em qual das três ferramentas você gostaria de começar.'
  },
  {
    id: 'colab_usar',
    section: 'Colab e ferramentas',
    title: 'Abra e use seu primeiro notebook',
    explanation: '<p>O Colab permite escrever e executar Python no navegador. Abra <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">colab.research.google.com</a> e crie um notebook.</p><ol><li>Dê um nome claro ao notebook.</li><li>Escreva código numa célula.</li><li>Execute com o botão ▶ ou com Shift+Enter.</li><li>Leia a saída abaixo da célula.</li><li>Salve no Drive e confira as permissões antes de compartilhar.</li></ol><p>O computador de execução é temporário. Ele pode desconectar e apagar as variáveis da memória.</p>',
    cells: [
      { code: 'print("Olá, Colab!")', output: 'Olá, Colab!', comment: '# Execute a célula; a resposta aparece logo abaixo do código.' },
      { code: 'print("3 + 4 =", 3 + 4)', output: '3 + 4 = 7', comment: '# Experimente trocar os números e rodar a célula outra vez.' }
    ],
    mission: 'Crie um notebook chamado Minha primeira aula de Python. Execute a saudação e edite o texto para mostrar outra mensagem.'
  },
  {
    id: 'colab_celulas',
    section: 'Colab e ferramentas',
    title: 'Separe texto e código em células',
    explanation: '<p>Uma célula de texto serve para explicar a pergunta e registrar suas anotações. Uma célula de código executa Python. Separar as duas deixa o notebook mais fácil de ler e ajuda a encontrar erros.</p><p>As duas células abaixo compartilham a variável itens. Primeiro rode a célula 1; depois, a célula 2. Antes de copiar, tente prever quantos itens serão mostrados.</p>',
    cells: [
      { code: 'itens = ["caderno", "caneta", "régua"]\nprint("Lista pronta.")', output: 'Lista pronta.', comment: '# Esta célula prepara uma lista para a próxima.' },
      { code: 'print("Quantidade:", len(itens))', output: 'Quantidade: 3', comment: '# len conta quantos elementos existem na lista.' }
    ],
    mission: 'Acrescente mais um item à primeira célula. Preveja a nova quantidade e execute ambas na ordem.'
  },
  {
    id: 'colab_estado_runtime_reinicio',
    section: 'Colab e ferramentas',
    title: 'Entenda a memória temporária do Colab',
    explanation: '<p>O runtime é o computador temporário que executa as células. Ele guarda variáveis enquanto a sessão está ligada.</p><p>Pense numa mesa de trabalho: as coisas ficam sobre ela durante a atividade. Quando a mesa é limpa, elas somem.</p><p>Este simulador permite executar A, executar B e reiniciar a sessão. Observe o que acontece quando B usa uma variável que ainda não foi criada.</p><p>Os botões mudam somente esta simulação. Eles não executam Python nem alteram sua conta.</p>',
    cells: [
      { code: 'contador = 4', output: 'A célula A guarda 4 na memória.', comment: '# A célula A cria a variável contador.' },
      { code: 'contador += 1\nprint(contador)', output: 'A célula B soma 1 e mostra o resultado.', comment: '# += atualiza contador; print mostra o valor.' }
    ],
    mission: 'No simulador abaixo, execute B antes de A. Depois execute A e B duas vezes. Reinicie a sessão e explique o que desapareceu.'
  },
  {
    id: 'colab_pycharm',
    section: 'Colab e ferramentas',
    title: 'Instale e prepare o PyCharm',
    explanation: '<p>O PyCharm é uma IDE para projetos Python. Baixe a versão oferecida atualmente no <a href="https://www.jetbrains.com/pycharm/download/" target="_blank" rel="noopener noreferrer">site oficial do PyCharm</a>. Os nomes e as opções podem mudar; consulte o guia de instalação se a tela for diferente.</p><ol><li>Execute o instalador e abra o PyCharm.</li><li>Escolha New Project e crie uma pasta simples, como Python/primeiro_projeto.</li><li>Selecione ou crie um interpretador Python para o projeto. A opção sugerida costuma preparar um ambiente virtual separado.</li><li>Crie um arquivo main.py e escreva o exemplo ao lado.</li><li>Use o botão de executar e confira o painel de saída.</li></ol><p>Em computador compartilhado, siga as regras de instalação ou peça ajuda ao responsável.</p>',
    cells: [
      { code: 'print("Meu primeiro arquivo no PyCharm")', output: 'Meu primeiro arquivo no PyCharm' },
      { code: 'print("2 + 3 =", 2 + 3)', output: '2 + 3 = 5', comment: '# Você pode editar o código e executar de novo.' }
    ],
    mission: 'Se tiver PyCharm disponível, crie o projeto e execute o exemplo. Se não puder instalar programas, registre que o Colab no navegador é uma alternativa para praticar.'
  },
  {
    id: 'colab_vscode',
    section: 'Colab e ferramentas',
    title: 'Prepare o VS Code para Python',
    explanation: '<p>O VS Code é um editor extensível. Para usá-lo com Python, você precisa do interpretador e da extensão Python da Microsoft.</p><p><a href="https://code.visualstudio.com/docs/python/python-tutorial" target="_blank" rel="noopener noreferrer">Consulte o tutorial oficial do VS Code</a>. O interpretador executa o código; a extensão conecta o editor a ele.</p><ol><li>Instale Python pelo <a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer">site oficial</a>, se ainda não estiver instalado.</li><li>Instale o VS Code e a extensão Python.</li><li>Abra uma pasta de projeto e crie main.py.</li><li>Escolha Python: Select Interpreter e selecione o interpretador do projeto.</li><li>Use Run Python File para executar e leia o terminal integrado.</li></ol><p>Os menus podem mudar. Procure estas ações: instalar extensão, escolher interpretador e executar arquivo.</p>',
    cells: [
      { code: 'nome = "Lia"\nprint("Olá,", nome)', output: 'Olá, Lia' },
      { code: 'print("5 x 2 =", 5 * 2)', output: '5 x 2 = 10', comment: '# O VS Code envia o arquivo ao interpretador Python.' }
    ],
    mission: 'Descreva a diferença entre instalar a extensão Python e instalar o interpretador. Se estiver praticando no Colab, explique onde a saída aparece.'
  },
  {
    id: 'colab_comparar',
    section: 'Colab e ferramentas',
    title: 'Compare os três ambientes',
    explanation: '<p>O mesmo código Python pode funcionar nos três ambientes.</p><p>O Colab organiza o trabalho em notebooks. PyCharm e VS Code costumam usar arquivos dentro de pastas de projeto.</p><p>O lugar onde você escreve e vê a saída também muda.</p><p>Você não precisa instalar as três ferramentas. Escolha uma disponível e repita: escrever, executar e observar.</p><p>Salve seu trabalho num lugar apropriado.</p>',
    cells: [
      { code: 'animal = "capivara"\nprint("Estou aprendendo Python com uma", animal + "!")', output: 'Estou aprendendo Python com uma capivara!' },
      { code: 'print("4 x 5 =", 4 * 5)', output: '4 x 5 = 20', comment: '# O cálculo não muda quando você troca de ambiente.' }
    ],
    mission: 'Troque capivara por outro animal e execute no seu ambiente. Explique onde escreveu o código, quem o executou e onde apareceu a saída.'
  },
  {
    id: 'inicio_print',
    section: 'Primeiro programa',
    title: 'Mostre uma mensagem com print',
    explanation: '<p>Uma instrução é uma ordem escrita para o computador. A função print mostra informações na saída. O texto fica entre aspas; os parênteses mostram quais informações a função recebe.</p><p>Antes de executar, leia o código em voz alta. Ele pede ao Python que mostre a frase Olá, mundo!.</p>',
    cells: [
      { code: 'print("Olá, mundo!")', output: 'Olá, mundo!' },
      { code: 'print("Primeira linha")\nprint("Segunda linha")', output: 'Primeira linha\nSegunda linha', comment: '# Cada chamada a print começa uma nova linha na saída.' }
    ],
    mission: 'Troque a frase por uma saudação sua. Preveja a saída antes de executar.'
  },
  {
    id: 'inicio_comentarios',
    section: 'Primeiro programa',
    title: 'Deixe uma pista com comentários',
    explanation: '<p>O símbolo # inicia um comentário em Python. O computador ignora o comentário; ele serve para uma pessoa entender a intenção do código. Escreva comentários que expliquem por que uma decisão foi tomada, não apenas repitam cada linha.</p>',
    cells: [
      { code: '# Esta mensagem aparece na saída.\nprint("Comecei a programar!")\n# Esta linha é uma anotação para quem lê o código.', output: 'Comecei a programar!' },
      { code: 'preco = 8  # valor em reais\nquantidade = 3\nprint(preco * quantidade)', output: '24', comment: '# O comentário registra a unidade; a conta calcula o total.' }
    ],
    mission: 'Acrescente um comentário que explique sua saudação. Depois apague apenas o comentário e observe que a saída não muda.'
  },
  {
    id: 'inicio_erros',
    section: 'Primeiro programa',
    title: 'Leia um erro como uma pista',
    explanation: '<p>Uma mensagem de erro aponta algo que o Python não conseguiu entender ou fazer. Leia o tipo do erro e a linha indicada. Uma aspa esquecida costuma causar SyntaxError; usar um nome ainda não criado pode causar NameError.</p><p>Os exemplos abaixo mostram saídas esperadas de dois pequenos enganos; eles não são executados nesta simulação. Copie um de cada vez para o Colab e corrija uma coisa por tentativa.</p>',
    cells: [
      { code: 'print("Olá)', output: 'SyntaxError: a string começou com aspas, mas não foi fechada.' },
      { code: 'print(nome)', output: 'NameError: o nome nome ainda não foi definido.' },
      { code: 'nome = "Lia"\nprint(nome)', output: 'Lia', comment: '# Defina o nome antes de pedir que Python o use.' }
    ],
    mission: 'Corrija primeiro a aspa do exemplo 1. Depois crie nome = "Lia" antes da segunda chamada a print.'
  },
  {
    id: 'variaveis_nomes',
    section: 'Variáveis e tipos',
    title: 'Guarde valores em variáveis',
    explanation: '<p>Uma variável dá nome a um valor. Em <code>pontos = 12</code>, o sinal <code>=</code> guarda o valor 12 em <code>pontos</code>; ele não pergunta se os dois lados são iguais.</p><p>Use nomes que expliquem a informação. Letras maiúsculas e minúsculas são diferentes. Um nome pode começar com letra ou sublinhado, mas não com número.</p>',
    cells: [
      { code: 'jogador = "Lia"\npontos = 12\nprint("Jogador:", jogador)\nprint("Pontos:", pontos)', output: 'Jogador: Lia\nPontos: 12' },
      { code: 'pontos = 12\npontos = pontos + 3\nprint(pontos)', output: '15', comment: '# O novo valor substitui o antigo; a variável agora guarda 15.' }
    ],
    mission: 'Mude o nome e a pontuação. Antes de executar, escreva qual saída você espera.'
  },
  {
    id: 'variaveis_tipos',
    section: 'Variáveis e tipos',
    title: 'Reconheça os tipos básicos',
    explanation: '<p>O tipo diz que espécie de valor está guardada.</p><ul><li><code>int</code>: número inteiro, como <code>15</code>.</li><li><code>float</code>: número com parte decimal, como <code>1.62</code>.</li><li><code>str</code>: texto entre aspas.</li><li><code>bool</code>: verdadeiro ou falso: <code>True</code> ou <code>False</code>.</li></ul>',
    cells: [
      { code: 'idade = 15\naltura = 1.62\nnome = "Lia"\nestuda_python = True\nprint(idade, altura, nome, estuda_python)', output: '15 1.62 Lia True' },
      { code: 'print(type(15).__name__)\nprint(type(1.62).__name__)\nprint(type("Lia").__name__)\nprint(type(True).__name__)', output: 'int\nfloat\nstr\nbool', comment: '# type() ajuda a conferir o tipo; __name__ mostra seu nome curto.' }
    ],
    mission: 'Crie uma variável para temperatura, uma para cidade e uma para indicar se está chovendo. Escolha um valor adequado para cada tipo.'
  },
  {
    id: 'variaveis_conversao',
    section: 'Variáveis e tipos',
    title: 'Converta entre números e textos',
    explanation: '<p>int() transforma um texto numérico em inteiro; float() transforma em número decimal; str() transforma um valor em texto. A conversão só funciona se o conteúdo puder ser entendido como o tipo desejado.</p><p>A vírgula é usada em frases em português, mas em código Python a parte decimal usa ponto.</p>',
    cells: [
      { code: 'texto = "18"\nnumero = int(texto)\ntemperatura = float("23.5")\nprint(numero + 2)\nprint(temperatura)', output: '20\n23.5' },
      { code: 'pontos = 7\ntexto_pontos = str(pontos)\nprint(texto_pontos + " pontos")', output: '7 pontos', comment: '# str() transforma o número em texto para juntá-lo a outras palavras.' }
    ],
    mission: 'Converta o texto "7.5" em float e some 0.5. Depois tente converter "sete" e explique por que não representa um número para Python.'
  },
  {
    id: 'operacoes_contas',
    section: 'Operações matemáticas',
    title: 'Faça contas com operadores',
    explanation: '<p>Python usa <code>+</code> para somar, <code>-</code> para subtrair, <code>*</code> para multiplicar e <code>/</code> para dividir.</p><p>Uma conta pode ser guardada numa variável. Depois, use essa variável em outra expressão.</p>',
    cells: [
      { code: 'a = 12\nb = 5\nprint("Soma:", a + b)\nprint("Diferença:", a - b)\nprint("Produto:", a * b)\nprint("Divisão:", a / b)', output: 'Soma: 17\nDiferença: 7\nProduto: 60\nDivisão: 2.4' },
      { code: 'preco = 8\nquantidade = 3\ntotal = preco * quantidade\nprint("Total em reais:", total)', output: 'Total em reais: 24', comment: '# Multiplique o preço pela quantidade para achar o total.' }
    ],
    mission: 'Use duas variáveis para calcular o preço de três cadernos que custam 8 reais cada.'
  },
  {
    id: 'operacoes_divisao',
    section: 'Operações matemáticas',
    title: 'Divisão, resto e zero',
    explanation: '<p><code>/</code> divide e pode produzir um decimal. <code>//</code> divide e arredonda o quociente para baixo. <code>%</code> encontra o resto.</p><p>Com números positivos, <code>//</code> ajuda a contar grupos completos. O operador <code>%</code> pode mostrar quantos itens sobram ou se um número é par.</p><p>Divisão por zero não é permitida. Confira o divisor antes da conta.</p>',
    cells: [
      { code: 'print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(18 % 2)', output: '3.4\n3\n2\n0' },
      { code: 'print(-7 // 2)\nprint(-7 % 2)', output: '-4\n1', comment: '# // arredonda em direção a menos infinito; não apenas corta casas decimais.' }
    ],
    mission: 'Calcule quantas caixas completas de 6 lápis cabem em 20 lápis e quantos lápis sobram.'
  },
  {
    id: 'operacoes_precedencia',
    section: 'Operações matemáticas',
    title: 'Use a ordem das operações',
    explanation: '<p>Python calcula primeiro o que está entre parênteses. Depois calcula potências com <code>**</code>.</p><p>Em seguida vêm multiplicação, divisão, <code>//</code> e <code>%</code>. Por último, soma e subtração. Operações de mesma prioridade seguem da esquerda para a direita.</p><p>Use parênteses para mostrar qual parte deve acontecer primeiro.</p>',
    cells: [
      { code: 'resultado = 2 + 3 * 4\ncom_parenteses = (2 + 3) * 4\nprint(resultado)\nprint(com_parenteses)', output: '14\n20', comment: '# A multiplicação acontece antes da soma; parênteses mudam a ordem.' },
      { code: 'print(2 ** 3 + 1)\nprint(10 - 3 + 2)', output: '9\n9', comment: '# ** significa potência; subtração e soma seguem da esquerda para a direita.' }
    ],
    mission: 'Escreva uma expressão para o preço de dois ingressos de 15 reais mais uma taxa de 4 reais. Use parênteses para deixar a intenção clara.'
  },
  {
    id: 'operacoes_arredondamento',
    section: 'Operações matemáticas',
    title: 'Arredonde e cuide de valores monetários',
    explanation: '<p><code>round(valor, casas)</code> arredonda o número para a quantidade de casas indicada.</p><p>Números decimais são aproximações no computador. Para contas simples com dinheiro, guarde centavos inteiros e só converta para reais ao mostrar o resultado.</p>',
    cells: [
      { code: 'divisao = 10 / 3\nprint(divisao)\nprint(round(divisao, 2))', output: '3.3333333333333335\n3.33', comment: '# round muda a apresentação numérica para duas casas nesta conta.' },
      { code: 'ingresso_centavos = 1500\ntaxa_centavos = 400\ntotal_centavos = 2 * ingresso_centavos + taxa_centavos\nprint(total_centavos)', output: '3400', comment: '# 3400 centavos correspondem a 34 reais.' }
    ],
    mission: 'Calcule em centavos o preço de três ingressos de 12 reais e uma taxa de 250 centavos. Escreva a conta antes de executar.'
  },
  {
    id: 'textos_strings',
    section: 'Textos e strings',
    title: 'Junte textos sem perder espaços',
    explanation: '<p>Texto em Python é chamado <strong>string</strong> e fica entre aspas.</p><p>O operador <code>+</code> junta o conteúdo exatamente como foi escrito. Se precisar de um espaço, coloque esse espaço no texto.</p>',
    cells: [
      { code: 'nome = "Lia"\nmensagem = "Olá, " + nome + "!"\nprint(mensagem)', output: 'Olá, Lia!' },
      { code: 'nome = "Lia"\nprint("Olá," + nome)\nprint("Olá, " + nome)', output: 'Olá,Lia\nOlá, Lia', comment: '# Compare o resultado sem espaço e com espaço após a vírgula.' }
    ],
    mission: 'Monte uma frase juntando uma cidade e uma saudação. Conte quantos espaços você precisa escrever no código.'
  },
  {
    id: 'textos_fstrings',
    section: 'Textos e strings',
    title: 'Monte frases com f-strings',
    explanation: '<p>Uma <strong>f-string</strong> começa com a letra <code>f</code> antes das aspas.</p><p>Coloque variáveis ou contas entre chaves. Python encaixa o resultado no texto.</p>',
    cells: [
      { code: 'produto = "caderno"\npreco = 8.5\nprint(f"O {produto} custa R$ {preco:.2f}.")', output: 'O caderno custa R$ 8.50.' },
      { code: 'nome = "Lia"\npontos = 12\nprint(f"{nome} marcou {pontos + 3} pontos.")', output: 'Lia marcou 15 pontos.', comment: '# A expressão dentro das chaves também é calculada.' }
    ],
    mission: 'Crie uma f-string com seu nome e uma quantidade de pontos. Formate um preço com duas casas decimais.'
  },
  {
    id: 'textos_indices',
    section: 'Textos e strings',
    title: 'Leia letras e pedaços de um texto',
    explanation: '<p>Uma string é uma sequência de caracteres. A primeira posição é <code>0</code>: <code>texto[0]</code> acessa a primeira letra.</p><p>Uma fatia como <code>texto[0:3]</code> começa em 0 e para antes da posição 3. O último índice válido é <code>len(texto) - 1</code>.</p>',
    cells: [
      { code: 'palavra = "Python"\nprint(palavra[0])\nprint(palavra[-1])\nprint(palavra[0:3])\nprint(len(palavra))', output: 'P\nn\nPyt\n6' },
      { code: 'palavra = "Python"\nprint(palavra[2:])\nprint(palavra[:2])', output: 'thon\nPy', comment: '# Deixar um lado vazio significa usar o começo ou o fim do texto.' }
    ],
    mission: 'Use uma palavra sua para mostrar a primeira letra, as três primeiras letras e o tamanho do texto.'
  },
  {
    id: 'entrada_input',
    section: 'Entrada e saída',
    title: 'Leia uma resposta com input',
    explanation: '<p><code>input()</code> pausa o programa e espera uma resposta.</p><p>O que a pessoa digita chega como texto, mesmo quando parece um número. Escreva uma pergunta clara dentro dos parênteses.</p><p>O Colab mostra o campo de resposta ao executar a célula.</p>',
    cells: [
      { code: 'nome = input("Como você se chama? ")\nprint("Olá,", nome)', output: 'Como você se chama? Lia\nOlá, Lia' },
      { code: 'cor = input("Qual é sua cor favorita? ")\nprint("Você escolheu", cor)', output: 'Qual é sua cor favorita? azul\nVocê escolheu azul', comment: '# A resposta digitada passa a ficar guardada na variável cor.' }
    ],
    mission: 'Execute o código e digite um nome. Troque a pergunta por uma que peça a cidade e mostre uma frase de boas-vindas.'
  },
  {
    id: 'entrada_convertendo',
    section: 'Entrada e saída',
    title: 'Transforme entradas em números',
    explanation: '<p><code>input()</code> sempre entrega texto. Use <code>int()</code> para converter uma resposta inteira ou <code>float()</code> para uma resposta decimal antes de fazer contas.</p><p>Estes exemplos assumem que a resposta tem o formato pedido. Depois, aprenderemos a tratar entradas inválidas.</p>',
    cells: [
      { code: 'idade_texto = input("Quantos anos você tem? ")\nidade = int(idade_texto)\nprint("No próximo ano:", idade + 1)', output: 'Quantos anos você tem? 15\nNo próximo ano: 16' },
      { code: 'temperatura_texto = input("Temperatura em °C: ")\ntemperatura = float(temperatura_texto)\nprint(temperatura + 1)', output: 'Temperatura em °C: 23.5\n24.5', comment: '# float() aceita um número com parte decimal.' }
    ],
    mission: 'Peça dois números inteiros e mostre a soma. Teste com 2 e 10 e depois explique o que aconteceria sem int().'
  },
  {
    id: 'entrada_exercicios',
    section: 'Variáveis e dados',
    title: 'Exercícios resolvidos: variáveis e dados',
    explanation: '<p>Pratique os conteúdos de variáveis, contas, textos e entrada de dados.</p><p>O enunciado aparece em cada tecla azul. Clique no sinal de mais para abrir a resolução comentada. Os desafios avançam do mais simples ao mais elaborado.</p>',
    exercises: [
      { title: 'Mostre uma saudação', prompt: 'Guarde o nome Lia numa variável e mostre “Olá, Lia”.', code: 'nome = "Lia"\nprint("Olá,", nome)', output: 'Olá, Lia', comment: 'A variável nome guarda um texto. print() mostra esse texto junto com a saudação.' },
      { title: 'Atualize uma pontuação', prompt: 'Uma pessoa tem 12 pontos e ganha mais 3. Mostre o total atualizado.', code: 'pontos = 12\npontos = pontos + 3\nprint(pontos)', output: '15', comment: 'A segunda linha calcula o valor antigo mais 3 e guarda o novo total na variável pontos.' },
      { title: 'Escolha o tipo certo', prompt: 'Crie uma idade, uma temperatura, uma cidade e uma resposta sobre chuva. Mostre o tipo de cada valor.', code: 'idade = 15\ntemperatura = 23.5\ncidade = "Macaé"\nesta_chovendo = False\nprint(type(idade).__name__)\nprint(type(temperatura).__name__)\nprint(type(cidade).__name__)\nprint(type(esta_chovendo).__name__)', output: 'int\nfloat\nstr\nbool', comment: 'Idade é inteira, temperatura tem casas decimais, cidade é texto e esta_chovendo guarda uma resposta verdadeira ou falsa.' },
      { title: 'Calcule o preço total', prompt: 'Um caderno custa 8 reais. Calcule o preço de 3 cadernos.', code: 'preco = 8\nquantidade = 3\ntotal = preco * quantidade\nprint("Total: R$", total)', output: 'Total: R$ 24', comment: 'Multiplicamos o preço de uma unidade pela quantidade. A variável total guarda o resultado.' },
      { title: 'Divida e conte o que sobra', prompt: 'Reparta 17 figurinhas igualmente entre 5 pessoas. Mostre quantas cada uma recebe e quantas sobram.', code: 'figurinhas = 17\npessoas = 5\nprint(figurinhas // pessoas)\nprint(figurinhas % pessoas)', output: '3\n2', comment: '// conta grupos completos. % encontra o resto: cada pessoa recebe 3 e sobram 2 figurinhas.' },
      { title: 'Monte uma frase com valores', prompt: 'Guarde o nome Lia e 12 pontos. Use uma f-string para mostrar “Lia fez 12 pontos.”', code: 'nome = "Lia"\npontos = 12\nprint(f"{nome} fez {pontos} pontos.")', output: 'Lia fez 12 pontos.', comment: 'O f antes das aspas permite colocar os valores das variáveis dentro do texto usando chaves.' },
      { title: 'Separe partes de um texto', prompt: 'Use fatias de texto para mostrar “Python” e “básico” em linhas separadas.', code: 'curso = "Python básico"\nprint(curso[:6])\nprint(curso[-6:])', output: 'Python\nbásico', comment: 'A primeira fatia pega os seis primeiros caracteres. A segunda começa seis caracteres antes do fim.' },
      { title: 'Leia um nome digitado', prompt: 'Peça o nome da pessoa e depois mostre uma saudação. Neste exemplo, a pessoa digita Lia.', code: 'nome = input("Seu nome: ")\nprint("Olá,", nome)', output: 'Seu nome: Lia\nOlá, Lia', comment: 'input() sempre entrega o que foi digitado como texto. Ao executar, digite Lia quando o programa perguntar.' },
      { title: 'Converta uma nota', prompt: 'Leia a nota 7.5 como texto, transforme-a em número decimal e some 1.', code: 'nota_texto = input("Digite a nota: ")\nnota = float(nota_texto)\nprint(nota + 1)', output: 'Digite a nota: 7.5\n8.5', comment: 'float() transforma o texto "7.5" em número decimal. Sem a conversão, Python trataria o valor digitado como texto.' },
      { title: 'Converta quilômetros em metros', prompt: 'Peça uma distância em quilômetros. Para a entrada 2.5, converta para metros e mostre os dois valores numa frase.', code: 'distancia_texto = input("Distância em km: ")\ndistancia_km = float(distancia_texto)\ndistancia_m = distancia_km * 1000\nprint(f"{distancia_km} km = {distancia_m} m")', output: 'Distância em km: 2.5\n2.5 km = 2500.0 m', comment: 'Este exercício combina entrada de texto, conversão para float, multiplicação e f-string. Um quilômetro equivale a 1000 metros.' }
    ]
  },
  {
    id: 'decisoes_boolean',
    section: 'Decisões com if',
    title: 'Compare valores e produza True ou False',
    explanation: '<p>Uma comparação responde <strong>True</strong> (verdadeiro) ou <strong>False</strong> (falso).</p><p><code>==</code> compara igualdade; <code>!=</code> compara diferença. <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code> e <code>&lt;=</code> comparam tamanhos.</p><p><code>=</code> guarda um valor. <code>==</code> compara dois valores.</p>',
    cells: [
      { code: 'pontos = 12\nprint(pontos >= 10)\nprint(pontos == 15)\nprint(pontos != 0)', output: 'True\nFalse\nTrue' },
      { code: 'temperatura = 18\nprint(temperatura < 20)\nprint(temperatura > 20)\nprint(temperatura <= 18)', output: 'True\nFalse\nTrue', comment: '# Compare cada resultado com os valores guardados.' }
    ],
    mission: 'Escolha uma pontuação e escreva três comparações. Preveja o resultado de cada uma antes de executar.'
  },
  {
    id: 'decisoes_if',
    section: 'Decisões com if',
    title: 'Escolha um caminho com if e else',
    explanation: '<p><code>if</code> executa um bloco quando a condição é verdadeira. <code>else</code> executa outro caminho quando ela é falsa.</p><p>Os dois-pontos iniciam cada bloco. A indentação mostra quais linhas pertencem a ele.</p>',
    cells: [
      { code: 'pontos = 12\nif pontos >= 10:\n    print("Fase desbloqueada")\nelse:\n    print("Continue tentando")', output: 'Fase desbloqueada' },
      { code: 'nota = 7\nif nota >= 9:\n    print("Excelente")\nelif nota >= 6:\n    print("Aprovado")\nelse:\n    print("Pratique mais")', output: 'Aprovado', comment: '# elif testa outra condição quando a condição anterior falha.' }
    ],
    mission: 'Troque a pontuação para 5 e preveja a saída. Depois acrescente uma regra com elif para uma terceira faixa.'
  },
  {
    id: 'decisoes_operadores',
    section: 'Decisões com if',
    title: 'Combine condições com and, or e not',
    explanation: '<p><code>and</code> exige que as duas condições sejam verdadeiras. <code>or</code> precisa que pelo menos uma seja verdadeira. <code>not</code> inverte o resultado.</p><p>Use parênteses para deixar regras combinadas fáceis de ler.</p>',
    cells: [
      { code: 'print(True and True)\nprint(True and False)\nprint(False or True)\nprint(not True)', output: 'True\nFalse\nTrue\nFalse', comment: '# Veja o resultado de cada operador lógico isolado.' },
      { code: 'tem_convite = True\nacompanhado = False\nidade = 15\npode_entrar = (tem_convite and acompanhado) or idade >= 16\nprint(pode_entrar)', output: 'False', comment: '# Primeiro avalie convite E acompanhante; depois compare com a idade mínima.' }
    ],
    mission: 'Escreva uma regra para entrar num clube: ter convite e estar acompanhado, ou ter idade mínima. Confira cada caminho separadamente.'
  },
  {
    id: 'repeticao_while',
    section: 'Repetições',
    title: 'Repita uma ação com while',
    explanation: '<p><code>while</code> repete um bloco enquanto a condição for verdadeira.</p><p>Atualize uma variável dentro do laço para que a condição possa ficar falsa. Sem essa mudança, a repetição pode continuar sem parar.</p>',
    cells: [
      { code: 'contador = 1\nwhile contador <= 3:\n    print("Tentativa", contador)\n    contador += 1', output: 'Tentativa 1\nTentativa 2\nTentativa 3' },
      { code: 'contador = 3\nwhile contador > 0:\n    print(contador)\n    contador -= 1\nprint("Já!")', output: '3\n2\n1\nJá!', comment: '# A cada volta, contador diminui até a condição ficar falsa.' }
    ],
    mission: 'Altere o início para 2 e o limite para 5. Conte quantas vezes a mensagem será mostrada antes de executar.'
  },
  {
    id: 'repeticao_for',
    section: 'Repetições',
    title: 'Percorra uma sequência com for',
    explanation: '<p><code>for</code> visita os itens de uma sequência, um por vez.</p><p><code>range(1, 4)</code> gera 1, 2 e 3. O limite final, 4, não entra na sequência.</p>',
    cells: [
      { code: 'for numero in range(1, 4):\n    print(numero)', output: '1\n2\n3' },
      { code: 'for numero in range(2, 8, 2):\n    print(numero)', output: '2\n4\n6', comment: '# range(início, limite, passo) pode avançar de dois em dois.' }
    ],
    mission: 'Faça um laço que mostre os números de 1 até 5. Antes, escreva por que range deve terminar em 6.'
  },
  {
    id: 'repeticao_for_lista',
    section: 'Repetições',
    title: 'Use o for para resumir valores',
    explanation: '<p>Um laço pode somar os itens de uma lista, um por vez. Comece com total igual a zero.</p><p>Em cada repetição, acrescente o valor atual. Assim, a variável guarda a soma parcial.</p>',
    cells: [
      { code: 'pontos = [4, 7, 3]\ntotal = 0\nfor valor in pontos:\n    total += valor\nprint("Total:", total)', output: 'Total: 14' },
      { code: 'pontos = [4, 7, 3]\ntotal = 0\nfor valor in pontos:\n    total += valor\n    print("Soma parcial:", total)', output: 'Soma parcial: 4\nSoma parcial: 11\nSoma parcial: 14', comment: '# A saída mostra o total depois de cada item.' }
    ],
    mission: 'Acrescente um valor à lista e calcule novamente. Preveja quanto o total vai aumentar.'
  },
  {
    id: 'colecoes_listas',
    section: 'Coleções de dados',
    title: 'Guarde vários valores numa lista',
    explanation: '<p>Uma lista guarda vários elementos em uma sequência que pode ser alterada.</p><p>Use colchetes e separe os elementos por vírgula. <code>append()</code> acrescenta um item ao final.</p><p>Você também pode substituir um item pela posição: <code>lista[0] = "novo valor"</code>.</p>',
    cells: [
      { code: 'tarefas = ["ler", "estudar"]\ntarefas.append("descansar")\nprint(tarefas)\nprint(len(tarefas))', output: "['ler', 'estudar', 'descansar']\n3" },
      { code: 'frutas = ["maçã", "banana"]\nfrutas.append("uva")\nfrutas[0] = "pera"\nprint(frutas)', output: "['pera', 'banana', 'uva']", comment: '# A lista pode crescer e também ter um item substituído.' }
    ],
    mission: 'Crie uma lista com três atividades para hoje. Acrescente outra e confira o novo tamanho com len().'
  },
  {
    id: 'colecoes_indices',
    section: 'Coleções de dados',
    title: 'Acesse uma posição da lista',
    explanation: '<p>Os índices de uma lista começam em zero. lista[0] é o primeiro elemento e lista[-1] é o último. Uma fatia lista[1:3] pega a posição 1, mas para antes da posição 3.</p><p>Use len() para verificar o tamanho antes de acessar uma posição escolhida por outra pessoa.</p>',
    cells: [
      { code: 'frutas = ["maçã", "banana", "uva", "pera"]\nprint(frutas[0])\nprint(frutas[-1])\nprint(frutas[1:3])', output: "maçã\npera\n['banana', 'uva']" },
      { code: 'frutas = ["maçã", "banana", "uva", "pera"]\nprint(frutas[:2])\nprint(frutas[2:])', output: "['maçã', 'banana']\n['uva', 'pera']", comment: '# A posição final da fatia continua de fora.' }
    ],
    mission: 'Troque a lista e mostre o segundo item e os dois primeiros. O que acontece quando tenta usar frutas[10]?'
  },
  {
    id: 'colecoes_dicionarios',
    section: 'Coleções de dados',
    title: 'Organize um registro com dicionário',
    explanation: '<p>Um dicionário liga uma <strong>chave</strong> a um <strong>valor</strong>, como o campo e a resposta numa ficha.</p><p>Acesse uma chave obrigatória com <code>registro["chave"]</code>. Use <code>get()</code> quando quiser um valor padrão para uma chave que talvez falte.</p><p>Para atualizar um dado, atribua outro valor à mesma chave.</p>',
    cells: [
      { code: 'livro = {"titulo": "Python claro", "ano": 2025}\nprint(livro["titulo"])\nprint(livro.get("autor", "Autor não informado"))', output: 'Python claro\nAutor não informado' },
      { code: 'medicao = {"valor": 21.5, "unidade": "°C"}\nmedicao["valor"] = 22\nprint(medicao["valor"], medicao["unidade"])', output: '22 °C', comment: '# Use a chave para atualizar o valor correspondente.' }
    ],
    mission: 'Crie um dicionário para uma medição com valor, unidade e data. Mostre cada campo com uma frase explicativa.'
  },
  {
    id: 'colecoes_tuplas',
    section: 'Coleções de dados',
    title: 'Use uma tupla para valores que não mudam',
    explanation: '<p>Uma tupla guarda uma sequência que não pode ser alterada depois de criada. Ela costuma ser escrita entre parênteses.</p><p>Uma tupla de um item precisa da vírgula: <code>("azul",)</code>.</p><p>Você pode separar suas posições em variáveis: <code>x, y = ponto</code>.</p>',
    cells: [
      { code: 'coordenada = (3, 7)\ncor = ("azul",)\nprint(coordenada[0])\nprint(cor)', output: "3\n('azul',)" },
      { code: 'ponto = (3, 7)\nx, y = ponto\nprint("x:", x)\nprint("y:", y)', output: 'x: 3\ny: 7', comment: '# Desempacotar guarda cada posição numa variável.' }
    ],
    mission: 'Guarde latitude e longitude fictícias numa tupla. Explique por que a posição dos dois valores importa.'
  },
  {
    id: 'colecoes_conjuntos',
    section: 'Coleções de dados',
    title: 'Remova repetidos com um conjunto',
    explanation: '<p>Um conjunto guarda elementos únicos e não promete uma ordem fixa.</p><p>Use-o para remover valores repetidos ou verificar se um item está presente. Ele é adequado quando a ordem não importa.</p><p>O operador <code>&amp;</code> encontra os elementos que aparecem nos dois conjuntos.</p>',
    cells: [
      { code: 'cores = {"azul", "verde", "azul"}\nprint(len(cores))\nprint("azul" in cores)', output: '2\nTrue' },
      { code: 'grupo_a = {"azul", "verde"}\ngrupo_b = {"verde", "amarelo"}\nprint(grupo_a & grupo_b)', output: "{'verde'}", comment: '# & encontra os itens que aparecem nos dois conjuntos.' }
    ],
    mission: 'Transforme uma lista de três cidades com uma repetida num conjunto. Explique por que a quantidade de itens muda.'
  },
  {
    id: 'funcoes_prontas',
    section: 'Funções',
    title: 'Aproveite funções que Python já oferece',
    explanation: '<p>Python já inclui funções úteis: <code>len()</code> conta, <code>sum()</code> soma, <code>min()</code> procura o menor e <code>max()</code> procura o maior.</p><p>Essas funções recebem valores entre parênteses. Você pode imprimir ou guardar o resultado.</p>',
    cells: [
      { code: 'notas = [8, 6, 10]\nprint("Quantidade:", len(notas))\nprint("Soma:", sum(notas))\nprint("Maior nota:", max(notas))\nprint("Menor nota:", min(notas))', output: 'Quantidade: 3\nSoma: 24\nMaior nota: 10\nMenor nota: 6' },
      { code: 'medidas = [12, 18, 15]\nmedia = sum(medidas) / len(medidas)\nprint(media)', output: '15.0', comment: '# Junte soma e quantidade para encontrar uma média simples.' }
    ],
    mission: 'Calcule a média de uma lista usando sum() e len(). O que deve acontecer se a lista estiver vazia?'
  },
  {
    id: 'funcoes_criando',
    section: 'Funções',
    title: 'Crie uma função para repetir uma tarefa',
    explanation: '<p><code>def</code> cria uma função com um nome.</p><p>O bloco indentado só roda quando chamamos essa função. Um nome claro mostra qual tarefa ela realiza.</p>',
    cells: [
      { code: 'def mostrar_dobro(numero):\n    print(numero * 2)\n\nmostrar_dobro(6)', output: '12' },
      { code: 'def mostrar_dobro(numero):\n    print(numero * 2)\n\nmostrar_dobro(6)\nmostrar_dobro(10)', output: '12\n20', comment: '# A mesma função pode ser chamada mais de uma vez.' }
    ],
    mission: 'Crie uma função que recebe um nome e mostra uma saudação personalizada.'
  },
  {
    id: 'funcoes_parametros',
    section: 'Funções',
    title: 'Receba informações por parâmetros',
    explanation: '<p>Os nomes na definição são <strong>parâmetros</strong>. Os valores enviados na chamada são <strong>argumentos</strong>.</p><p>A função pode receber vários dados e usá-los na tarefa.</p>',
    cells: [
      { code: 'def apresentar(nome, pontos):\n    print(nome, "fez", pontos, "pontos")\n\napresentar("Lia", 12)', output: 'Lia fez 12 pontos' },
      { code: 'def somar(a, b):\n    print(a + b)\n\nsomar(2, 10)\nsomar(5, 3)', output: '12\n8', comment: '# Cada chamada envia novos argumentos aos mesmos parâmetros.' }
    ],
    mission: 'Crie uma função calcular_area que recebe largura e altura e mostra o produto dos dois.'
  },
  {
    id: 'funcoes_return',
    section: 'Funções',
    title: 'Entenda print e return',
    explanation: '<p><code>print()</code> mostra uma informação na saída. <code>return</code> entrega um valor de volta para o programa.</p><p>O programa pode guardar esse valor ou usá-lo em outra conta.</p>',
    cells: [
      { code: 'def dobro(numero):\n    return numero * 2\n\nresultado = dobro(6)\nprint(resultado + 1)', output: '13' },
      { code: 'def somar(a, b):\n    return a + b\n\nsubtotal = somar(8, 4)\nprint(somar(subtotal, 3))', output: '15', comment: '# O resultado de return pode ser argumento de outra chamada.' }
    ],
    mission: 'Mude a função para retornar o triplo. Guarde a resposta e some 2 depois da chamada.'
  },
  {
    id: 'modulos_importar',
    section: 'Módulos',
    title: 'Use ferramentas de outros módulos',
    explanation: '<p>Um módulo reúne ferramentas Python que podemos reaproveitar.</p><p><code>import</code> carrega o módulo. Também é possível importar uma ferramenta específica e usá-la sem escrever o nome do módulo antes.</p><p>A biblioteca padrão já vem com Python e não precisa de instalação extra.</p>',
    cells: [
      { code: 'import math\nprint(math.sqrt(81))\nprint(math.ceil(3.2))', output: '9.0\n4' },
      { code: 'import math\nraio = 5\narea = math.pi * raio ** 2\nprint(round(area, 2))', output: '78.54', comment: '# math.pi fornece π; use o raio ao quadrado para calcular a área.' },
      { code: 'from math import sqrt\nprint(sqrt(49))', output: '7.0', comment: '# Importando só sqrt, podemos chamá-la sem escrever math.' }
    ],
    mission: 'Consulte math.pi e use round() para mostrar o valor com duas casas decimais.'
  },
  {
    id: 'modulos_random',
    section: 'Módulos',
    title: 'Faça uma escolha aleatória',
    explanation: '<p>O módulo random oferece escolhas pseudoaleatórias úteis para jogos e simulações. O resultado pode mudar entre execuções. Quando você estudar experimentos com dados, aprenderá a registrar uma semente para repetir certos resultados.</p>',
    cells: [
      { code: 'import random\nopcoes = ["sol", "lua", "estrela"]\nprint(random.choice(opcoes))', output: 'sol', outputLabel: 'Uma saída possível' },
      { code: 'import random\ndado = random.randint(1, 6)\nprint(dado)', output: '4', outputLabel: 'Uma saída possível', comment: '# O resultado pode mudar a cada execução.' }
    ],
    mission: 'Crie uma lista com quatro atividades e escolha uma com random.choice(). Execute mais de uma vez e observe que pode sair outra opção.'
  },
  {
    id: 'projeto_planejar',
    section: 'Projeto integrador: calculadora',
    title: 'Planeje uma calculadora de terminal',
    explanation: '<p>Vamos juntar entrada, números, decisões, repetição e funções numa calculadora simples. Primeiro escreva o que ela precisa fazer: receber dois números, escolher uma operação, mostrar o resultado e permitir outra conta.</p><p>Planejar os passos antes do código ajuda a testar cada parte separadamente. O projeto usa valores fictícios e roda no Colab ou num arquivo Python local.</p>',
    cells: [
      { code: 'etapas = ["ler dois números", "escolher operação", "calcular", "mostrar resultado"]\nfor numero, etapa in enumerate(etapas, start=1):\n    print(numero, etapa)', output: '1 ler dois números\n2 escolher operação\n3 calcular\n4 mostrar resultado' },
      { code: 'a = 12\nb = 4\nprint("Soma:", a + b)\nprint("Diferença:", a - b)\nprint("Produto:", a * b)\nprint("Quociente:", a / b)', output: 'Soma: 16\nDiferença: 8\nProduto: 48\nQuociente: 3.0' }
    ],
    mission: 'Acrescente ao plano a verificação de divisor zero e o convite para fazer outra conta.'
  },
  {
    id: 'projeto_calculadora',
    section: 'Projeto integrador: calculadora',
    title: 'Implemente as operações',
    explanation: '<p>Comece com valores prontos para conferir a lógica, antes de pedir dados com input(). if e elif escolhem uma operação; cada ramo calcula e mostra uma resposta.</p>',
    cells: [
      { code: 'a = 12\nb = 4\noperacao = "dividir"\nif operacao == "somar":\n    print(a + b)\nelif operacao == "subtrair":\n    print(a - b)\nelif operacao == "multiplicar":\n    print(a * b)\nelif operacao == "dividir":\n    print(a / b)', output: '3.0' },
      { code: 'a = 12\nb = 4\nfor operacao in ["somar", "subtrair", "multiplicar"]:\n    if operacao == "somar":\n        resultado = a + b\n    elif operacao == "subtrair":\n        resultado = a - b\n    else:\n        resultado = a * b\n    print(operacao, resultado)', output: 'somar 16\nsubtrair 8\nmultiplicar 48', comment: '# Repetimos três testes para comparar as operações.' }
    ],
    mission: 'Troque a operação para multiplicar e depois para somar. Preveja cada saída antes de executar.'
  },
  {
    id: 'projeto_divisao_zero',
    section: 'Projeto integrador: calculadora',
    title: 'Proteja a divisão por zero',
    explanation: '<p>Uma regra importante do projeto é não tentar dividir por zero. Teste o divisor antes da conta e apresente uma mensagem que ajude a pessoa a escolher outro número.</p>',
    cells: [
      { code: 'dividendo = 12\ndivisor = 0\nif divisor == 0:\n    print("Não dá para dividir por zero.")\nelse:\n    print(dividendo / divisor)', output: 'Não dá para dividir por zero.' },
      { code: 'for divisor in [4, 0]:\n    if divisor == 0:\n        print("Divisor zero: escolha outro número.")\n    else:\n        print("12 dividido por", divisor, "é", 12 / divisor)', output: '12 dividido por 4 é 3.0\nDivisor zero: escolha outro número.' }
    ],
    mission: 'Troque divisor para 4 e confirme que a conta acontece. Depois volte a zero e confira a mensagem.'
  },
  {
    id: 'projeto_calculadora_final',
    section: 'Projeto integrador: calculadora',
    title: 'Junte funções e repita contas',
    explanation: '<p>A função recebe dois números e uma operação. Depois, devolve o resultado.</p><p>Uma lista guarda duas contas. O laço <code>for</code> chama a função para cada conta.</p><p>Um programa interativo pode usar <code>while</code> e <code>input()</code> para aceitar várias contas.</p><p>Por enquanto, pratique com respostas válidas. O tratamento completo de entradas inválidas virá em outro volume.</p>',
    cells: [
      { code: 'def calcular(a, b, operacao):\n    if operacao == "+":\n        return a + b\n    if operacao == "-":\n        return a - b\n    if operacao == "*":\n        return a * b\n    if operacao == "/" and b != 0:\n        return a / b\n    return "Operação inválida ou divisão por zero"\n\ncontas = [(12, 4, "/"), (3, 5, "+")]\nfor a, b, operacao in contas:\n    print(calcular(a, b, operacao))', output: '3.0\n8' },
      { code: 'print(calcular(7, 0, "/"))\nprint(calcular(7, 2, "?"))', output: 'Operação inválida ou divisão por zero\nOperação inválida ou divisão por zero', comment: '# A função também devolve uma resposta segura nesses dois casos.' }
    ],
    mission: 'Adicione uma operação de potência com **. Explique qual saída sua função deve devolver para um operador desconhecido.'
  }
];

// Coloque uma execução curta antes do tour completo das ferramentas.
const firstProgramIndex = lessons.findIndex(({ id }) => id === 'inicio_print');
if (firstProgramIndex >= 0) {
  const [firstProgram] = lessons.splice(firstProgramIndex, 1);
  lessons.splice(2, 0, firstProgram);
}

export default [...lessons, ...coreExerciseLessons, ...appliedExerciseLessons];
