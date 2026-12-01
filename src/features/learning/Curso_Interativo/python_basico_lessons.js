export default [
  {
    id: 'colab_bem_vindo',
    section: 'Colab e ferramentas',
    title: 'Bem-vindo ao Python Básico',
    explanation: '<p>Este livro começa do zero e usa exemplos pequenos. Em cada etapa, olhe o código, tente prever o resultado, copie para o Colab se quiser executar de verdade e compare com a saída esperada nesta página.</p><p>O Colab organiza código em células como um caderno digital. As caixas <strong>In</strong> e <strong>Out</strong> abaixo imitam esse formato para você reconhecer entrada e resultado. A página mostra uma simulação; ela não executa Python dentro do navegador.</p>',
    cells: [
      { code: 'mensagem = "Estou começando Python!"\nprint(mensagem)', output: 'Estou começando Python!', comment: '# Uma variável guarda uma informação; print mostra seu conteúdo na saída.' }
    ],
    mission: 'Copie o código para um notebook do Colab, troque a mensagem por uma frase sua e compare o resultado.'
  },
  {
    id: 'colab_python',
    section: 'Colab e ferramentas',
    title: 'O que é Python?',
    explanation: '<p>Python é uma linguagem de programação: um conjunto de palavras e regras que usamos para escrever instruções. O interpretador lê essas instruções e executa o que elas pedem. Com Python, você pode automatizar tarefas, organizar dados, criar jogos e construir aplicações.</p><p>Aprender a programar é praticar como dividir uma tarefa em passos claros. Neste curso, vamos escrever um passo, observar o resultado e melhorar o programa aos poucos.</p>',
    cells: [
      { code: 'print("Uma ideia pode virar uma sequência de instruções.")', output: 'Uma ideia pode virar uma sequência de instruções.' }
    ],
    mission: 'Escolha uma tarefa repetitiva do seu dia. Escreva três passos que um computador poderia seguir para ajudar.'
  },
  {
    id: 'colab_ide',
    section: 'Colab e ferramentas',
    title: 'O que são editor e IDE?',
    explanation: '<p><strong>Python</strong> é a linguagem das instruções. O interpretador Python lê essas instruções e as executa. Um editor ajuda a escrever arquivos; uma IDE reúne recursos para editar, executar e organizar projetos. Colab, PyCharm e VS Code têm funções diferentes, mas todos podem ajudar você a praticar Python.</p><p>Veja as imagens demonstrativas. A aparência dos aplicativos pode mudar com atualizações; procure as mesmas ações: criar, escrever, executar e ler a saída.</p><div class="ide-grid"><figure class="ide-card"><h3>Google Colab</h3><img src="./img/ide-colab.svg" alt="Ilustração de um notebook Colab com uma célula de código e saída"><figcaption>Notebook no navegador, com células de texto e código.</figcaption></figure><figure class="ide-card"><h3>PyCharm</h3><img src="./img/ide-pycharm.svg" alt="Ilustração do PyCharm com arquivos e editor de Python"><figcaption>IDE voltada ao desenvolvimento de projetos Python.</figcaption></figure><figure class="ide-card"><h3>VS Code</h3><img src="./img/ide-vscode.svg" alt="Ilustração do VS Code com editor e terminal"><figcaption>Editor extensível; instale a extensão Python e selecione o interpretador.</figcaption></figure></div><p>Para este começo, vamos usar o Colab porque abre no navegador. Mais adiante você poderá repetir os mesmos códigos no PyCharm e no VS Code.</p>',
    cells: [
      { code: 'print("Python é a linguagem; o Colab é um ambiente para praticar.")', output: 'Python é a linguagem; o Colab é um ambiente para praticar.' }
    ],
    mission: 'Explique com suas palavras quem entende as instruções Python e em qual das três ferramentas você gostaria de começar.'
  },
  {
    id: 'colab_usar',
    section: 'Colab e ferramentas',
    title: 'Abra e use seu primeiro notebook',
    explanation: '<p>O Colab funciona no navegador e prepara um ambiente Python temporário. Acesse <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">colab.research.google.com</a>, entre na conta se for solicitado e escolha um notebook novo. Dê um nome que ajude a encontrar o trabalho depois.</p><ol><li>Escreva código numa célula de código.</li><li>Use o botão de reproduzir ou Shift+Enter para executar.</li><li>Leia a saída que aparece abaixo.</li><li>Salve o notebook no Drive e confira as permissões antes de compartilhar.</li></ol><p>O runtime é temporário: a sessão pode desconectar e limpar variáveis. O notebook salvo continua sendo seu caderno, mas arquivos locais da sessão não são armazenamento permanente.</p>',
    cells: [
      { code: 'print("Olá, Colab!")', output: 'Olá, Colab!', comment: '# Execute a célula; a resposta aparece logo abaixo do código.' }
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
    explanation: '<p>O runtime é o computador temporário que executa as células e guarda variáveis enquanto a sessão está ligada. Pense numa mesa de trabalho: as coisas ficam sobre ela durante a atividade, mas somem quando a mesa é limpa.</p><p>Este simulador permite executar A, executar B e reiniciar a sessão. Observe o que acontece quando B usa uma variável que ainda não foi criada. Os botões alteram somente a simulação nesta página; não executam Python nem alteram sua conta.</p>',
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
      { code: 'print("Meu primeiro arquivo no PyCharm")', output: 'Meu primeiro arquivo no PyCharm' }
    ],
    mission: 'Se tiver PyCharm disponível, crie o projeto e execute o exemplo. Se não puder instalar programas, registre que o Colab no navegador é uma alternativa para praticar.'
  },
  {
    id: 'colab_vscode',
    section: 'Colab e ferramentas',
    title: 'Prepare o VS Code para Python',
    explanation: '<p>O VS Code é um editor extensível. Para programar em Python, instale o Python no computador e a extensão Python da Microsoft; consulte o <a href="https://code.visualstudio.com/docs/python/python-tutorial" target="_blank" rel="noopener noreferrer">tutorial oficial do VS Code</a>. O editor e a linguagem são coisas diferentes: a extensão conecta o VS Code ao interpretador.</p><ol><li>Instale Python pelo <a href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer">site oficial</a>, se ainda não estiver instalado.</li><li>Instale o VS Code e a extensão Python.</li><li>Abra uma pasta de projeto e crie main.py.</li><li>Escolha Python: Select Interpreter e selecione o interpretador do projeto.</li><li>Use Run Python File para executar e leia o terminal integrado.</li></ol><p>Os menus podem mudar. Procure as ações de instalar extensão, escolher interpretador e executar arquivo.</p>',
    cells: [
      { code: 'nome = "Lia"\nprint("Olá,", nome)', output: 'Olá, Lia' }
    ],
    mission: 'Descreva a diferença entre instalar a extensão Python e instalar o interpretador. Se estiver praticando no Colab, explique onde a saída aparece.'
  },
  {
    id: 'colab_comparar',
    section: 'Colab e ferramentas',
    title: 'Compare os três ambientes',
    explanation: '<p>O código Python pode ser igual nos três ambientes. O que muda é onde você escreve, como organiza arquivos e onde a saída aparece. No Colab, a unidade de trabalho é o notebook; PyCharm e VS Code costumam trabalhar com arquivos e pastas de projeto.</p><p>Não é necessário instalar as três ferramentas para aprender este livro. Escolha uma disponível, repita o ciclo escrever → executar → observar e salve o trabalho num lugar apropriado.</p>',
    cells: [
      { code: 'animal = "capivara"\nprint("Estou aprendendo Python com uma", animal + "!")', output: 'Estou aprendendo Python com uma capivara!' }
    ],
    mission: 'Troque capivara por outro animal e execute no seu ambiente. Explique onde escreveu o código, quem o executou e onde apareceu a saída.'
  },
  {
    id: 'inicio_print',
    section: 'Primeiro programa',
    title: 'Mostre uma mensagem com print',
    explanation: '<p>Uma instrução é uma ordem escrita para o computador. A função print mostra informações na saída. O texto fica entre aspas; os parênteses mostram quais informações a função recebe.</p><p>Antes de executar, leia o código em voz alta. Ele pede ao Python que mostre a frase Olá, mundo!.</p>',
    cells: [
      { code: 'print("Olá, mundo!")', output: 'Olá, mundo!' }
    ],
    mission: 'Troque a frase por uma saudação sua. Preveja a saída antes de executar.'
  },
  {
    id: 'inicio_comentarios',
    section: 'Primeiro programa',
    title: 'Deixe uma pista com comentários',
    explanation: '<p>O símbolo # inicia um comentário em Python. O computador ignora o comentário; ele serve para uma pessoa entender a intenção do código. Escreva comentários que expliquem por que uma decisão foi tomada, não apenas repitam cada linha.</p>',
    cells: [
      { code: '# Esta mensagem aparece na saída.\nprint("Comecei a programar!")\n# Esta linha é uma anotação para quem lê o código.', output: 'Comecei a programar!' }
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
      { code: 'print(nome)', output: 'NameError: o nome nome ainda não foi definido.' }
    ],
    mission: 'Corrija primeiro a aspa do exemplo 1. Depois crie nome = "Lia" antes da segunda chamada a print.'
  },
  {
    id: 'variaveis_nomes',
    section: 'Variáveis e tipos',
    title: 'Guarde valores em variáveis',
    explanation: '<p>Uma variável dá um nome a um valor para que o programa possa usá-lo depois. O sinal = guarda o valor à direita no nome à esquerda; não é uma pergunta de igualdade.</p><p>Prefira nomes que expliquem a informação. Em Python, nomes de variáveis diferenciam maiúsculas de minúsculas e não podem começar por um número.</p>',
    cells: [
      { code: 'jogador = "Lia"\npontos = 12\nprint("Jogador:", jogador)\nprint("Pontos:", pontos)', output: 'Jogador: Lia\nPontos: 12' }
    ],
    mission: 'Mude o nome e a pontuação. Antes de executar, escreva qual saída você espera.'
  },
  {
    id: 'variaveis_tipos',
    section: 'Variáveis e tipos',
    title: 'Reconheça os tipos básicos',
    explanation: '<p>Python guarda informações de tipos diferentes. int representa números inteiros, float números com parte decimal, str textos e bool valores True ou False. O tipo ajuda Python a decidir quais operações fazem sentido.</p>',
    cells: [
      { code: 'idade = 15\naltura = 1.62\nnome = "Lia"\nestuda_python = True\nprint(type(idade))\nprint(type(altura))\nprint(type(nome))\nprint(type(estuda_python))', output: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>" }
    ],
    mission: 'Crie uma variável para temperatura, uma para cidade e uma para indicar se está chovendo. Escolha um valor adequado para cada tipo.'
  },
  {
    id: 'variaveis_conversao',
    section: 'Variáveis e tipos',
    title: 'Converta entre números e textos',
    explanation: '<p>int() transforma um texto numérico em inteiro; float() transforma em número decimal; str() transforma um valor em texto. A conversão só funciona se o conteúdo puder ser entendido como o tipo desejado.</p><p>A vírgula é usada em frases em português, mas em código Python a parte decimal usa ponto.</p>',
    cells: [
      { code: 'texto = "18"\nnumero = int(texto)\ntemperatura = float("23.5")\nprint(numero + 2)\nprint(temperatura)', output: '20\n23.5' }
    ],
    mission: 'Converta o texto "7.5" em float e some 0.5. Depois tente converter "sete" e explique por que não representa um número para Python.'
  },
  {
    id: 'operacoes_contas',
    section: 'Operações matemáticas',
    title: 'Faça contas com operadores',
    explanation: '<p>Python usa + para somar, - para subtrair, * para multiplicar e / para dividir. Parênteses deixam explícita a parte da conta que deve ser calculada primeiro.</p>',
    cells: [
      { code: 'a = 12\nb = 5\nprint("Soma:", a + b)\nprint("Diferença:", a - b)\nprint("Produto:", a * b)\nprint("Divisão:", a / b)', output: 'Soma: 17\nDiferença: 7\nProduto: 60\nDivisão: 2.4' }
    ],
    mission: 'Use duas variáveis para calcular o preço de três cadernos que custam 8 reais cada.'
  },
  {
    id: 'operacoes_divisao',
    section: 'Operações matemáticas',
    title: 'Divisão, resto e zero',
    explanation: '<p>O operador / faz divisão e pode produzir um float. // divide e descarta a parte decimal; % calcula o resto. Esses dois últimos ajudam a responder perguntas como quantos grupos completos cabem e se um número é par.</p><p>Não é possível dividir por zero: antes de dividir, confira se o divisor tem um valor permitido.</p>',
    cells: [
      { code: 'print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(18 % 2)', output: '3.4\n3\n2\n0' }
    ],
    mission: 'Calcule quantas caixas completas de 6 lápis cabem em 20 lápis e quantos lápis sobram.'
  },
  {
    id: 'operacoes_precedencia',
    section: 'Operações matemáticas',
    title: 'Use a ordem das operações',
    explanation: '<p>Python segue a ordem matemática: parênteses, potências, multiplicação e divisão, depois soma e subtração. Quando uma expressão fica difícil de ler, acrescente parênteses para mostrar a intenção.</p><p>round(valor, casas) arredonda para a quantidade de casas indicada, mas números decimais do computador são aproximações. Para dinheiro, prefira trabalhar em centavos inteiros neste nível.</p>',
    cells: [
      { code: 'resultado = 2 + 3 * 4\ncom_parenteses = (2 + 3) * 4\nprint(resultado)\nprint(com_parenteses)\nprint(round(10 / 3, 2))', output: '14\n20\n3.33' }
    ],
    mission: 'Escreva uma expressão para o preço de dois ingressos de 15 reais mais uma taxa de 4 reais. Use parênteses para deixar a intenção clara.'
  },
  {
    id: 'textos_strings',
    section: 'Textos e strings',
    title: 'Junte textos sem perder espaços',
    explanation: '<p>Texto em Python é chamado string e fica entre aspas. O operador + junta strings exatamente como estão; inclua espaços quando precisar separar palavras. Separar texto de número ajuda a evitar misturar tipos sem querer.</p>',
    cells: [
      { code: 'nome = "Lia"\nmensagem = "Olá, " + nome + "!"\nprint(mensagem)', output: 'Olá, Lia!' }
    ],
    mission: 'Monte uma frase juntando uma cidade e uma saudação. Conte quantos espaços você precisa escrever no código.'
  },
  {
    id: 'textos_fstrings',
    section: 'Textos e strings',
    title: 'Monte frases com f-strings',
    explanation: '<p>Uma f-string começa com a letra f antes das aspas. Dentro de chaves, escrevemos o nome de uma variável ou uma expressão. Ela facilita combinar texto e valores sem chamar str() manualmente.</p>',
    cells: [
      { code: 'produto = "caderno"\npreco = 8.5\nprint(f"O {produto} custa R$ {preco:.2f}.")', output: 'O caderno custa R$ 8.50.' }
    ],
    mission: 'Crie uma f-string com seu nome e uma quantidade de pontos. Formate um preço com duas casas decimais.'
  },
  {
    id: 'textos_indices',
    section: 'Textos e strings',
    title: 'Leia letras e pedaços de um texto',
    explanation: '<p>Uma string é uma sequência de caracteres. A posição começa em zero: texto[0] é o primeiro caractere. Uma fatia como texto[0:3] inclui o início e para antes da posição final.</p><p>Índices fora do tamanho da string provocam erro. Confira len(texto) antes de usar uma posição que pode não existir.</p>',
    cells: [
      { code: 'palavra = "Python"\nprint(palavra[0])\nprint(palavra[-1])\nprint(palavra[0:3])\nprint(len(palavra))', output: 'P\nn\nPyt\n6' }
    ],
    mission: 'Use uma palavra sua para mostrar a primeira letra, as três primeiras letras e o tamanho do texto.'
  },
  {
    id: 'entrada_input',
    section: 'Entrada e saída',
    title: 'Leia uma resposta com input',
    explanation: '<p>input() pausa o programa e espera a pessoa digitar uma resposta. O valor recebido é sempre texto, mesmo que pareça um número. A mensagem dentro dos parênteses orienta a pessoa sobre o que escrever.</p><p>O exemplo abaixo representa uma resposta digitada. Quando você executar no Colab, a forma de enviar a resposta pode aparecer abaixo da célula.</p>',
    cells: [
      { code: 'nome = input("Como você se chama? ")\nprint("Olá,", nome)', output: 'Como você se chama? Lia\nOlá, Lia' }
    ],
    mission: 'Execute o código e digite um nome. Troque a pergunta por uma que peça a cidade e mostre uma frase de boas-vindas.'
  },
  {
    id: 'entrada_convertendo',
    section: 'Entrada e saída',
    title: 'Transforme entradas em números',
    explanation: '<p>Como input() devolve texto, some números somente depois de converter a resposta com int() ou float(). Se esquecer a conversão, Python pode juntar dois textos em vez de somar valores.</p><p>Este primeiro exemplo assume que a pessoa digita um número válido. Aprender a lidar com uma resposta errada com try/except virá depois.</p>',
    cells: [
      { code: 'idade_texto = input("Quantos anos você tem? ")\nidade = int(idade_texto)\nprint("No próximo ano:", idade + 1)', output: 'Quantos anos você tem? 15\nNo próximo ano: 16' }
    ],
    mission: 'Peça dois números inteiros e mostre a soma. Teste com 2 e 10 e depois explique o que aconteceria sem int().'
  },
  {
    id: 'decisoes_boolean',
    section: 'Decisões com if',
    title: 'Compare valores e produza True ou False',
    explanation: '<p>Uma comparação responde sim ou não. == pergunta se os valores são iguais; != pergunta se são diferentes; >, <, >= e <= comparam tamanhos. O resultado é um booleano: True ou False.</p><p>Não confunda =, que guarda um valor, com ==, que compara dois valores.</p>',
    cells: [
      { code: 'pontos = 12\nprint(pontos >= 10)\nprint(pontos == 15)\nprint(pontos != 0)', output: 'True\nFalse\nTrue' }
    ],
    mission: 'Escolha uma pontuação e escreva três comparações. Preveja o resultado de cada uma antes de executar.'
  },
  {
    id: 'decisoes_if',
    section: 'Decisões com if',
    title: 'Escolha um caminho com if e else',
    explanation: '<p>if executa um bloco quando a condição é verdadeira. else oferece outro caminho quando ela é falsa. Os dois-pontos iniciam o bloco, e a indentação mostra quais linhas pertencem a cada caminho.</p>',
    cells: [
      { code: 'pontos = 12\nif pontos >= 10:\n    print("Fase desbloqueada")\nelse:\n    print("Continue tentando")', output: 'Fase desbloqueada' }
    ],
    mission: 'Troque a pontuação para 5 e preveja a saída. Depois acrescente uma regra com elif para uma terceira faixa.'
  },
  {
    id: 'decisoes_operadores',
    section: 'Decisões com if',
    title: 'Combine condições com and, or e not',
    explanation: '<p>and exige que as duas condições sejam verdadeiras; or aceita que pelo menos uma seja verdadeira; not inverte verdadeiro e falso. Parênteses ajudam a ler regras com mais de uma condição.</p>',
    cells: [
      { code: 'idade = 15\nacompanhado = True\npode_entrar = idade >= 16 or acompanhado\nprint(pode_entrar)\nprint(not acompanhado)', output: 'True\nFalse' }
    ],
    mission: 'Escreva uma regra para entrar num clube: ter convite e estar acompanhado, ou ter idade mínima. Confira cada caminho separadamente.'
  },
  {
    id: 'repeticao_while',
    section: 'Repetições',
    title: 'Repita uma ação com while',
    explanation: '<p>while repete um bloco enquanto a condição for verdadeira. O programa precisa mudar algo dentro do laço para que a condição possa ficar falsa; caso contrário, ele pode repetir para sempre.</p>',
    cells: [
      { code: 'contador = 1\nwhile contador <= 3:\n    print("Tentativa", contador)\n    contador += 1', output: 'Tentativa 1\nTentativa 2\nTentativa 3' }
    ],
    mission: 'Altere o início para 2 e o limite para 5. Conte quantas vezes a mensagem será mostrada antes de executar.'
  },
  {
    id: 'repeticao_for',
    section: 'Repetições',
    title: 'Percorra uma sequência com for',
    explanation: '<p>for visita cada item de uma sequência, um por vez. range(1, 4) gera 1, 2 e 3; o número final não entra na sequência. Use nomes claros para indicar o item atual.</p>',
    cells: [
      { code: 'for numero in range(1, 4):\n    print(numero)', output: '1\n2\n3' }
    ],
    mission: 'Faça um laço que mostre os números de 1 até 5. Antes, escreva por que range deve terminar em 6.'
  },
  {
    id: 'repeticao_for_lista',
    section: 'Repetições',
    title: 'Use o for para resumir valores',
    explanation: '<p>Um laço pode percorrer cada valor e acumular um resultado. Comece com total igual a zero e some cada item. Isso é útil para somar preços, pontuações ou medições.</p>',
    cells: [
      { code: 'pontos = [4, 7, 3]\ntotal = 0\nfor valor in pontos:\n    total += valor\nprint("Total:", total)', output: 'Total: 14' }
    ],
    mission: 'Acrescente um valor à lista e calcule novamente. Preveja quanto o total vai aumentar.'
  },
  {
    id: 'colecoes_listas',
    section: 'Coleções de dados',
    title: 'Guarde vários valores numa lista',
    explanation: '<p>Uma lista guarda vários elementos em uma sequência que pode ser alterada. Use colchetes e separe elementos por vírgula. append acrescenta um elemento ao final.</p>',
    cells: [
      { code: 'tarefas = ["ler", "estudar"]\ntarefas.append("descansar")\nprint(tarefas)\nprint(len(tarefas))', output: "['ler', 'estudar', 'descansar']\n3" }
    ],
    mission: 'Crie uma lista com três atividades para hoje. Acrescente outra e confira o novo tamanho com len().'
  },
  {
    id: 'colecoes_indices',
    section: 'Coleções de dados',
    title: 'Acesse uma posição da lista',
    explanation: '<p>Os índices de uma lista começam em zero. lista[0] é o primeiro elemento e lista[-1] é o último. Uma fatia lista[1:3] pega a posição 1, mas para antes da posição 3.</p><p>Use len() para verificar o tamanho antes de acessar uma posição escolhida por outra pessoa.</p>',
    cells: [
      { code: 'frutas = ["maçã", "banana", "uva", "pera"]\nprint(frutas[0])\nprint(frutas[-1])\nprint(frutas[1:3])', output: "maçã\npera\n['banana', 'uva']" }
    ],
    mission: 'Troque a lista e mostre o segundo item e os dois primeiros. O que acontece quando tenta usar frutas[10]?'
  },
  {
    id: 'colecoes_dicionarios',
    section: 'Coleções de dados',
    title: 'Organize um registro com dicionário',
    explanation: '<p>Um dicionário associa uma chave a um valor, como o rótulo de um campo numa ficha. Use chaves e dois-pontos para escrever cada par. Acesse com registro["chave"] quando ela for obrigatória; get() permite um valor padrão para uma chave opcional.</p>',
    cells: [
      { code: 'livro = {"titulo": "Python claro", "ano": 2025}\nprint(livro["titulo"])\nprint(livro.get("autor", "Autor não informado"))', output: 'Python claro\nAutor não informado' }
    ],
    mission: 'Crie um dicionário para uma medição com valor, unidade e data. Mostre cada campo com uma frase explicativa.'
  },
  {
    id: 'colecoes_tuplas',
    section: 'Coleções de dados',
    title: 'Use uma tupla para valores que não mudam',
    explanation: '<p>Uma tupla organiza vários valores numa sequência que não pode ser alterada depois de criada. Ela usa parênteses. Para guardar um único elemento, escreva também a vírgula final.</p>',
    cells: [
      { code: 'coordenada = (3, 7)\ncor = ("azul",)\nprint(coordenada[0])\nprint(cor)', output: "3\n('azul',)" }
    ],
    mission: 'Guarde latitude e longitude fictícias numa tupla. Explique por que a posição dos dois valores importa.'
  },
  {
    id: 'colecoes_conjuntos',
    section: 'Coleções de dados',
    title: 'Remova repetidos com um conjunto',
    explanation: '<p>Um conjunto guarda elementos únicos e não promete uma ordem fixa. Ele é útil para descobrir quais categorias aparecem ou remover duplicatas quando a ordem não importa.</p>',
    cells: [
      { code: 'cores = {"azul", "verde", "azul"}\nprint(len(cores))\nprint("azul" in cores)', output: '2\nTrue' }
    ],
    mission: 'Transforme uma lista de três cidades com uma repetida num conjunto. Explique por que a quantidade de itens muda.'
  },
  {
    id: 'funcoes_prontas',
    section: 'Funções',
    title: 'Aproveite funções que Python já oferece',
    explanation: '<p>Python inclui funções úteis. len conta elementos, sum soma números, min procura o menor e max procura o maior. Elas recebem valores entre parênteses e devolvem um resultado que você pode guardar.</p>',
    cells: [
      { code: 'notas = [8, 6, 10]\nprint("Quantidade:", len(notas))\nprint("Soma:", sum(notas))\nprint("Maior nota:", max(notas))', output: 'Quantidade: 3\nSoma: 24\nMaior nota: 10' }
    ],
    mission: 'Calcule a média de uma lista usando sum() e len(). O que deve acontecer se a lista estiver vazia?'
  },
  {
    id: 'funcoes_criando',
    section: 'Funções',
    title: 'Crie uma função para repetir uma tarefa',
    explanation: '<p>def cria uma função com um nome. O bloco indentado só roda quando chamamos a função. Funções ajudam a dar nome a uma tarefa e evitam copiar o mesmo conjunto de instruções muitas vezes.</p>',
    cells: [
      { code: 'def mostrar_dobro(numero):\n    print(numero * 2)\n\nmostrar_dobro(6)', output: '12' }
    ],
    mission: 'Crie uma função que recebe um nome e mostra uma saudação personalizada.'
  },
  {
    id: 'funcoes_parametros',
    section: 'Funções',
    title: 'Receba informações por parâmetros',
    explanation: '<p>Os nomes entre parênteses na definição são parâmetros; os valores que passamos quando chamamos são argumentos. Uma função pode receber mais de um parâmetro e usá-los numa conta.</p>',
    cells: [
      { code: 'def apresentar(nome, pontos):\n    print(nome, "fez", pontos, "pontos")\n\napresentar("Lia", 12)', output: 'Lia fez 12 pontos' }
    ],
    mission: 'Crie uma função calcular_area que recebe largura e altura e mostra o produto dos dois.'
  },
  {
    id: 'funcoes_return',
    section: 'Funções',
    title: 'Entenda print e return',
    explanation: '<p>print mostra uma informação na tela. return entrega um valor para a parte do programa que chamou a função, para que ela possa guardar ou continuar calculando.</p>',
    cells: [
      { code: 'def dobro(numero):\n    return numero * 2\n\nresultado = dobro(6)\nprint(resultado + 1)', output: '13' }
    ],
    mission: 'Mude a função para retornar o triplo. Guarde a resposta e some 2 depois da chamada.'
  },
  {
    id: 'modulos_importar',
    section: 'Módulos',
    title: 'Use ferramentas de outros módulos',
    explanation: '<p>Um módulo é um arquivo com ferramentas Python que podemos reaproveitar. import carrega um módulo; from ... import ... traz uma ferramenta específica. A biblioteca padrão vem com Python e não precisa de instalação extra.</p>',
    cells: [
      { code: 'import math\nprint(math.sqrt(81))\nprint(math.ceil(3.2))', output: '9.0\n4' }
    ],
    mission: 'Consulte math.pi e use round() para mostrar o valor com duas casas decimais.'
  },
  {
    id: 'modulos_random',
    section: 'Módulos',
    title: 'Faça uma escolha aleatória',
    explanation: '<p>O módulo random oferece escolhas pseudoaleatórias úteis para jogos e simulações. O resultado pode mudar entre execuções. Quando você estudar experimentos com dados, aprenderá a registrar uma semente para repetir certos resultados.</p>',
    cells: [
      { code: 'import random\nopcoes = ["sol", "lua", "estrela"]\nprint(random.choice(opcoes))', output: 'sol' }
    ],
    mission: 'Crie uma lista com quatro atividades e escolha uma com random.choice(). Execute mais de uma vez e observe que pode sair outra opção.'
  },
  {
    id: 'projeto_planejar',
    section: 'Projeto integrador: calculadora',
    title: 'Planeje uma calculadora de terminal',
    explanation: '<p>Vamos juntar entrada, números, decisões, repetição e funções numa calculadora simples. Primeiro escreva o que ela precisa fazer: receber dois números, escolher uma operação, mostrar o resultado e permitir outra conta.</p><p>Planejar os passos antes do código ajuda a testar cada parte separadamente. O projeto usa valores fictícios e roda no Colab ou num arquivo Python local.</p>',
    cells: [
      { code: 'etapas = ["ler dois números", "escolher operação", "calcular", "mostrar resultado"]\nfor numero, etapa in enumerate(etapas, start=1):\n    print(numero, etapa)', output: '1 ler dois números\n2 escolher operação\n3 calcular\n4 mostrar resultado' }
    ],
    mission: 'Acrescente ao plano a verificação de divisor zero e o convite para fazer outra conta.'
  },
  {
    id: 'projeto_calculadora',
    section: 'Projeto integrador: calculadora',
    title: 'Implemente as operações',
    explanation: '<p>Comece com valores prontos para conferir a lógica, antes de pedir dados com input(). if e elif escolhem uma operação; cada ramo calcula e mostra uma resposta.</p>',
    cells: [
      { code: 'a = 12\nb = 4\noperacao = "dividir"\nif operacao == "somar":\n    print(a + b)\nelif operacao == "subtrair":\n    print(a - b)\nelif operacao == "multiplicar":\n    print(a * b)\nelif operacao == "dividir":\n    print(a / b)', output: '3.0' }
    ],
    mission: 'Troque a operação para multiplicar e depois para somar. Preveja cada saída antes de executar.'
  },
  {
    id: 'projeto_divisao_zero',
    section: 'Projeto integrador: calculadora',
    title: 'Proteja a divisão por zero',
    explanation: '<p>Uma regra importante do projeto é não tentar dividir por zero. Teste o divisor antes da conta e apresente uma mensagem que ajude a pessoa a escolher outro número.</p>',
    cells: [
      { code: 'dividendo = 12\ndivisor = 0\nif divisor == 0:\n    print("Não dá para dividir por zero.")\nelse:\n    print(dividendo / divisor)', output: 'Não dá para dividir por zero.' }
    ],
    mission: 'Troque divisor para 4 e confirme que a conta acontece. Depois volte a zero e confira a mensagem.'
  },
  {
    id: 'projeto_calculadora_final',
    section: 'Projeto integrador: calculadora',
    title: 'Junte funções e repita contas',
    explanation: '<p>Agora uma função recebe dois números e a operação, e devolve o resultado. A lista guarda duas contas e o laço for chama a função para cada uma. Uma versão que peça operações sem parar pode usar while e input(); pratique primeiro com respostas válidas. O tratamento de qualquer texto inválido virá em outro volume.</p>',
    cells: [
      { code: 'def calcular(a, b, operacao):\n    if operacao == "+":\n        return a + b\n    if operacao == "-":\n        return a - b\n    if operacao == "*":\n        return a * b\n    if operacao == "/" and b != 0:\n        return a / b\n    return "Operação inválida ou divisão por zero"\n\ncontas = [(12, 4, "/"), (3, 5, "+")]\nfor a, b, operacao in contas:\n    print(calcular(a, b, operacao))', output: '3.0\n8' }
    ],
    mission: 'Adicione uma operação de potência com **. Explique qual saída sua função deve devolver para um operador desconhecido.'
  }
];
