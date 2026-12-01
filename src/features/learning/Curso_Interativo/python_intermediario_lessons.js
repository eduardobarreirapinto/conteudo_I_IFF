export default [
  {
    id: 'colab_abrir_criar',
    section: 'Colab: primeiros passos',
    title: 'Abrir e criar seu primeiro notebook',
    explanation: '<p>Você já conhece variáveis, listas, dicionários, condições, repetições e funções do Livro Básico. Agora vai usar essas peças para organizar projetos maiores. O Google Colab é um ambiente de notebooks que abre no navegador: cada notebook reúne explicações, código e resultados em um só documento.</p><p>Para começar, abra colab.research.google.com e escolha um notebook novo; também é possível abrir um notebook do Google Drive ou do GitHub. O arquivo usa o formato .ipynb. Dê a ele um nome que indique a atividade e escreva o objetivo antes de começar. Este exemplo usa dados didáticos e não exige conta ou serviço externo para executar.</p><p><strong>Como estudar cada etapa:</strong> leia a pergunta, tente prever a saída, execute a célula, compare e explique o resultado com suas palavras. Errar a previsão faz parte do aprendizado.</p>',
    cells: [
      { code: 'objetivo = "Explorar dados de livros com Python"\nprint("Notebook:", objetivo)', output: 'Notebook: Explorar dados de livros com Python' }
    ],
    mission: 'Abra ou crie um notebook no Colab, renomeie-o com o tema da sua atividade e escreva o objetivo em uma célula de texto.'
  },
  {
    id: 'colab_celulas_texto_codigo',
    section: 'Colab: primeiros passos',
    title: 'Células de texto e de código',
    explanation: '<p>Uma célula de texto usa Markdown para registrar contexto, títulos, listas e fórmulas. Uma célula de código executa Python e mostra a saída logo abaixo dela. Use texto para explicar a pergunta e o método; mantenha cada célula de código pequena o bastante para ser entendida e revisada.</p><p>O botão de adicionar célula permite inserir texto ou código. No menu de tipo da célula, converta uma célula para Markdown quando quiser documentar o trabalho sem executar Python.</p>',
    cells: [
      { code: 'itens = ["caderno", "caneta", "régua"]\nprint("Quantidade de itens:", len(itens))', output: 'Quantidade de itens: 3' }
    ],
    mission: 'Crie uma célula Markdown com uma pergunta, outra com o método e uma célula de código que calcule uma resposta.'
  },
  {
    id: 'colab_shift_enter_ordem',
    section: 'Colab: primeiros passos',
    title: 'Executar células com Shift+Enter',
    explanation: '<p>Shift+Enter executa a célula selecionada e move o foco para a próxima. O indicador ao lado da célula mostra a ordem de execução daquela sessão. As duas células abaixo compartilham a variável itens: execute-as de cima para baixo para que a segunda encontre os dados preparados pela primeira.</p><p><strong>Antes de executar a segunda célula:</strong> some 12, 18 e 15 e divida o total por 3. Anote sua previsão para a média. Depois execute e compare.</p><p>Editar uma célula não recalcula automaticamente saídas antigas. Execute novamente as células afetadas e confira se a ordem exibida combina com o raciocínio documentado.</p>',
    cells: [
      { code: 'itens = [12, 18, 15]\nprint("Valores preparados:", len(itens))', output: 'Valores preparados: 3' },
      { code: 'media = sum(itens) / len(itens)\nprint("Média:", media)', output: 'Média: 15.0' }
    ],
    mission: 'Altere um valor na primeira célula, execute as duas em sequência e compare o novo resultado com a saída anterior.'
  },
  {
    id: 'colab_estado_runtime_reinicio',
    section: 'Colab: primeiros passos',
    title: 'Estado e reinício do runtime',
    explanation: '<p>O <strong>runtime</strong> é o computador temporário que executa seu notebook e guarda as variáveis enquanto a sessão está ligada. Pense nele como uma mesa de trabalho: os objetos ficam sobre a mesa durante a atividade, mas somem quando ela é limpa.</p><p>Se você executar uma célula fora de ordem, ela pode usar um valor antigo ou reclamar que ainda não conhece uma variável. Reiniciar o runtime limpa a memória; depois, execute as células necessárias desde o início. A sessão pode se desconectar, e arquivos guardados somente nesse computador temporário não são um lugar permanente para seus trabalhos.</p>',
    cells: [
      { code: 'contador = 4\ncontador += 1\nprint("Contador nesta execução:", contador)', output: 'Contador nesta execução: 5' }
    ],
    mission: 'Execute a célula, reinicie o runtime pelo menu de ambiente de execução e execute-a novamente. Observe que a sessão começa sem variáveis anteriores.'
  },
  {
    id: 'colab_drive_arquivos_limites',
    section: 'Colab: primeiros passos',
    title: 'Salvar notebooks, arquivos e conhecer limites',
    explanation: '<p>Notebooks do Colab podem ser salvos no Google Drive; use o menu Arquivo para salvar ou criar uma cópia e confira o indicador de salvamento. Também é possível baixar o notebook ou trabalhar a partir de arquivos do GitHub. Arquivos criados no disco local da máquina virtual são temporários; mantenha resultados importantes no Drive ou baixe uma cópia.</p><p>Para usar o Drive no Colab, a célula de montagem normalmente importa google.colab.drive e chama drive.mount com o caminho /content/drive. A montagem concede ao notebook acesso ao Drive autorizado, então leia o código executado e evite expor dados privados. Sessões, memória, armazenamento temporário, disponibilidade de aceleradores e duração têm limites que podem variar; não há garantia de hardware específico ou de uma sessão contínua. Consulte a <a href="https://research.google.com/colaboratory/faq.html" target="_blank" rel="noopener noreferrer">FAQ oficial do Colab</a> para informações atuais: menus e condições do serviço podem mudar. O exemplo abaixo só constrói caminhos, sem acessar uma conta.</p>',
    cells: [
      { code: 'from pathlib import PurePosixPath\n\npasta_drive = PurePosixPath("/content/drive/MyDrive/aulas")\ncaminho = pasta_drive / "catalogo.json"\nprint("Caminho de exemplo:", caminho)\nprint("Nome do arquivo:", caminho.name)', output: 'Caminho de exemplo: /content/drive/MyDrive/aulas/catalogo.json\nNome do arquivo: catalogo.json' }
    ],
    mission: 'Desenhe a estrutura de pastas do seu projeto no Drive e indique quais saídas precisam ser copiadas para lá antes de encerrar a sessão.'
  },
  {
    id: 'estruturas_escolha',
    section: 'Estruturas de dados',
    title: 'Escolher a estrutura adequada',
    explanation: '<p>Escolha uma estrutura de acordo com o uso: listas preservam ordem e aceitam repetição; tuplas representam grupos ordenados que não devem mudar; conjuntos guardam valores únicos; dicionários relacionam chaves a valores. Uma escolha clara reduz verificações e torna o código mais fácil de ler.</p><p>Os registros deste exemplo são apenas dados sintéticos. A lista mantém a sequência, enquanto o dicionário descreve um único livro.</p>',
    cells: [
      { code: 'livro = {"titulo": "Python em prática", "ano": 2024}\ntemas = ["funções", "dados", "arquivos"]\nprint(livro["titulo"], livro["ano"])\nprint("Temas:", ", ".join(temas))', output: 'Python em prática 2024\nTemas: funções, dados, arquivos' }
    ],
    mission: 'Modele um filme com título e ano em um dicionário e guarde vários gêneros em uma lista.'
  },
  {
    id: 'estruturas_tuplas',
    section: 'Estruturas de dados',
    title: 'Tuplas e desempacotamento',
    explanation: '<p>Uma tupla é uma sequência ordenada e imutável, útil para coordenadas, datas ou resultados com quantidade fixa de partes. Para criar uma tupla de um único item, inclua a vírgula depois do valor.</p><p>O desempacotamento atribui cada posição a uma variável. A quantidade de nomes precisa corresponder à quantidade de elementos, o que deixa explícita a forma do dado.</p>',
    cells: [
      { code: 'ponto = (4, 7)\nx, y = ponto\nitem_unico = ("Python",)\nprint("Coordenadas:", x, y)\nprint("Tupla unitária:", len(item_unico))', output: 'Coordenadas: 4 7\nTupla unitária: 1' }
    ],
    mission: 'Crie uma tupla com dia, mês e ano, desempacote os valores e monte uma frase com a data.'
  },
  {
    id: 'estruturas_conjuntos',
    section: 'Estruturas de dados',
    title: 'Conjuntos e operações de grupos',
    explanation: '<p>Um conjunto remove duplicatas e permite testar pertencimento. Ele não representa uma ordem de apresentação. União, interseção e diferença ajudam a comparar grupos de inscrições ou etiquetas.</p><p>Quando a ordem for necessária para exibir um conjunto, ordene os valores explicitamente. O resultado de cada operação abaixo é apresentado como texto ordenado para ser previsível.</p>',
    cells: [
      { code: 'python = {"Ana", "Caio", "Ana"}\nrobotica = {"Caio", "Bia"}\nprint("Todos:", ", ".join(sorted(python | robotica)))\nprint("Nos dois:", ", ".join(sorted(python & robotica)))\nprint("Só em Python:", ", ".join(sorted(python - robotica)))\nprint("Ana está em Python?", "Ana" in python)', output: 'Todos: Ana, Bia, Caio\nNos dois: Caio\nSó em Python: Ana\nAna está em Python? True' }
    ],
    mission: 'Compare dois conjuntos de participantes e mostre quem está nas duas atividades e quem está em apenas uma.'
  },
  {
    id: 'estruturas_aninhadas',
    section: 'Estruturas de dados',
    title: 'Listas de registros e estruturas aninhadas',
    explanation: '<p>Uma lista de dicionários representa uma coleção de registros. Cada elemento tem campos nomeados e pode ser percorrido com um laço. Acesse primeiro o registro e depois o campo desejado.</p><p>Dados vindos de fora podem estar incompletos. Use get quando um campo opcional tiver um valor padrão aceitável e valide campos obrigatórios antes de processá-los.</p>',
    cells: [
      { code: 'livros = [\n    {"titulo": "Dados com Python", "ano": 2022, "temas": ["listas", "csv"]},\n    {"titulo": "Funções claras", "ano": 2023, "temas": ["funções"]},\n]\nfor livro in livros:\n    print(livro["titulo"], "-", ", ".join(livro.get("temas", [])))', output: 'Dados com Python - listas, csv\nFunções claras - funções' }
    ],
    mission: 'Acrescente autor e disponibilidade a cada registro e exiba apenas os livros disponíveis.'
  },
  {
    id: 'estruturas_compreensoes',
    section: 'Estruturas de dados',
    title: 'Compreensões de listas com filtro',
    explanation: '<p>Uma compreensão constrói uma lista a partir de outra sequência e pode transformar ou filtrar os itens. Leia da esquerda para a direita: o valor que será guardado, o laço que visita os itens e, se houver, a condição. Ela é adequada para uma transformação curta; várias etapas podem ficar mais claras em um laço tradicional.</p><p>A lista de origem permanece intacta. Primeiro tente prever quais temperaturas passarão pelo filtro. O exemplo seguinte mostra o mesmo filtro em um <code>for</code> comum para você comparar as duas formas.</p>',
    cells: [
      { code: 'temperaturas = [18, 22, 27, 15]\nfahrenheit = [c * 9 / 5 + 32 for c in temperaturas]\naltas = [c for c in temperaturas if c >= 20]\nprint("Fahrenheit:", ", ".join(str(round(v, 1)) for v in fahrenheit))\nprint("A partir de 20:", ", ".join(map(str, altas)))', output: 'Fahrenheit: 64.4, 71.6, 80.6, 59.0\nA partir de 20: 22, 27' },
      { code: 'temperaturas = [18, 22, 27, 15]\naltas_no_laco = []\nfor c in temperaturas:\n    if c >= 20:\n        altas_no_laco.append(c)\nprint("Mesmo filtro com for:", altas_no_laco)', output: 'Mesmo filtro com for: [22, 27]' }
    ],
    mission: 'A partir de uma lista de preços, crie uma lista com desconto de 10% apenas para itens acima de 50.'
  },
  {
    id: 'estruturas_compreensoes_dict_set',
    section: 'Estruturas de dados',
    title: 'Compreensões de dicionários e conjuntos',
    explanation: '<p>Compreensões também criam dicionários e conjuntos. Use uma compreensão de dicionário para associar uma chave a cada valor transformado; use uma de conjunto para remover duplicatas de um resultado. Como em listas, mantenha a expressão simples o bastante para ser entendida sem comentários extensos.</p><p>O exemplo converte os nomes em minúsculas e mapeia cada nome ao tamanho correspondente.</p>',
    cells: [
      { code: 'nomes = ["Lia", "Caio", "Bia"]\ntamanhos = {nome.lower(): len(nome) for nome in nomes}\niniciais = {nome[0].lower() for nome in nomes}\nprint("Tamanhos:", tamanhos)\nprint("Iniciais:", ", ".join(sorted(iniciais)))', output: "Tamanhos: {'lia': 3, 'caio': 4, 'bia': 3}\nIniciais: b, c, l" }
    ],
    mission: 'Crie um dicionário que associa cada produto ao preço com imposto e um conjunto com as categorias únicas.'
  },
  {
    id: 'estruturas_ordenacao',
    section: 'Estruturas de dados',
    title: 'Ordenar registros com uma chave',
    explanation: '<p>sorted cria uma nova lista ordenada e aceita key para indicar o campo que define a comparação. O método sort altera a lista original. Para ordenar texto sem diferenciar maiúsculas e minúsculas, use str.casefold como chave, por exemplo, key=str.casefold.</p><p>Ordenação estável preserva a ordem relativa de itens empatados. Mostre os campos relevantes em vez de depender da representação completa de cada registro.</p>',
    cells: [
      { code: 'itens = [{"nome": "caderno", "preco": 12}, {"nome": "estojo", "preco": 25}, {"nome": "caneta", "preco": 3}]\npor_preco = sorted(itens, key=lambda item: item["preco"])\nprint("Ordem por preço:", ", ".join(item["nome"] for item in por_preco))', output: 'Ordem por preço: caneta, caderno, estojo' },
      { code: 'nomes = ["estojo", "Caderno", "caneta"]\noriginal = nomes\npor_nome = sorted(nomes, key=str.casefold)\nprint("Original:", ", ".join(original))\nprint("Nova lista:", ", ".join(por_nome))\nnomes.sort(key=str.casefold)\nprint("Após sort:", ", ".join(nomes))', output: 'Original: estojo, Caderno, caneta\nNova lista: Caderno, caneta, estojo\nApós sort: Caderno, caneta, estojo' }
    ],
    mission: 'Ordene seu catálogo por preço e, em outro resultado, por nome sem diferenciar caixa.'
  },
  {
    id: 'funcoes_contrato_parametros',
    section: 'Funções e geradores',
    title: 'Funções como pequenos contratos',
    explanation: '<p>Uma função reúne uma tarefa com nome, entradas e resultado esperado. Receba dados por parâmetros e retorne o resultado com return. Separar cálculo de apresentação permite reutilizar a função em diferentes partes do notebook.</p><p>Uma boa função costuma ter uma responsabilidade principal e nomes que expressem a ação. Neste exemplo, calcular_media espera uma sequência com ao menos uma nota; o chamador decide se imprime, salva ou transforma o valor retornado.</p>',
    cells: [
      { code: 'def calcular_media(notas):\n    return sum(notas) / len(notas)\n\nmedia = calcular_media([8, 9, 10])\nprint("Média:", media)', output: 'Média: 9.0' }
    ],
    mission: 'Escreva uma função que receba preços e retorne o total sem imprimir dentro dela.'
  },
  {
    id: 'funcoes_padrao_argumentos',
    section: 'Funções e geradores',
    title: 'Parâmetros padrão e argumentos nomeados',
    explanation: '<p>Um parâmetro padrão cobre o caso mais comum. Argumentos nomeados documentam a finalidade de cada valor na chamada. Não use listas ou dicionários mutáveis como padrão, pois o mesmo objeto seria reutilizado entre chamadas.</p><p>Quando uma coleção opcional for necessária, use None e crie uma lista nova dentro da função. Assim, cada chamada recebe estado independente.</p>',
    cells: [
      { code: 'def registrar_item(nome, etiquetas=None):\n    if etiquetas is None:\n        etiquetas = []\n    etiquetas.append(nome.lower())\n    return etiquetas\n\nprint(registrar_item(nome="Python"))\nprint(registrar_item(nome="Dados"))', output: "['python']\n['dados']" }
    ],
    mission: 'Crie uma função de preço com uma taxa padrão de zero e permita sobrescrevê-la com argumento nomeado.'
  },
  {
    id: 'funcoes_args_kwargs',
    section: 'Funções e geradores',
    title: 'Argumentos variáveis e desempacotamento',
    explanation: '<p>*args reúne argumentos posicionais adicionais em uma tupla; **kwargs reúne argumentos nomeados adicionais em um dicionário. São úteis em adaptadores e funções genéricas, mas assinaturas explícitas são mais claras quando os parâmetros são conhecidos.</p><p>O operador * desempacota uma sequência em argumentos posicionais; ** desempacota um dicionário em argumentos nomeados. Use-os quando os dados já corresponderem à chamada esperada.</p>',
    cells: [
      { code: 'def somar_todos(*valores):\n    return sum(valores)\n\nnotas = [7, 8, 10]\nprint("Soma:", somar_todos(*notas))', output: 'Soma: 25' },
      { code: 'def descrever_livro(**dados):\n    return dados["titulo"] + " — " + dados["autor"]\n\nparametros = {"titulo": "Python prático", "autor": "Lia"}\nprint(descrever_livro(**parametros))', output: 'Python prático — Lia' }
    ],
    mission: 'Crie uma função que receba qualquer quantidade de tempos de estudo e retorne o maior valor.'
  },
  {
    id: 'funcoes_escopo_composicao',
    section: 'Funções e geradores',
    title: 'Escopo e composição de funções',
    explanation: '<p>Variáveis criadas dentro de uma função são locais a ela. Prefira passar dados por parâmetros e devolver resultados com return a modificar variáveis globais. Isso torna os efeitos da função explícitos.</p><p>Compor funções significa usar o resultado de uma etapa como entrada da próxima. A cadeia abaixo remove espaços externos, reduz espaços repetidos e converte as letras para minúsculas antes de criar um identificador simples.</p>',
    cells: [
      { code: 'def limpar(texto):\n    return " ".join(texto.strip().lower().split())\n\ndef criar_slug(texto):\n    return limpar(texto).replace(" ", "-")\n\nprint(criar_slug("  Python   Intermediário  "))', output: 'python-intermediário' }
    ],
    mission: 'Separe a limpeza do nome completo e a montagem de uma saudação em duas funções pequenas.'
  },
  {
    id: 'funcoes_geradores',
    section: 'Funções e geradores',
    title: 'Geradores com yield',
    explanation: '<p>Uma função geradora usa yield para produzir um valor e pausar sua execução. Na próxima iteração, ela continua do ponto em que parou. Isso evita criar uma lista inteira quando os valores podem ser processados um por vez.</p><p>Use uma lista quando precisar reutilizar os dados ou acessar posições arbitrárias; escolha um gerador para percorrer sequências sob demanda. Como o limite do exemplo é positivo, base também deve ser positiva: zero não avança o contador e um valor negativo o move no sentido oposto ao limite. A quantidade produzida é pequena para deixar a saída visível.</p>',
    cells: [
      { code: 'def multiplos(base, limite):\n    atual = base\n    while atual <= limite:\n        yield atual\n        atual += base\n\nprint(", ".join(map(str, multiplos(3, 12))))', output: '3, 6, 9, 12' }
    ],
    mission: 'Escreva um gerador que produza números pares até um limite, sem armazenar a sequência completa.'
  },
  {
    id: 'funcoes_iteradores_lazy',
    section: 'Funções e geradores',
    title: 'Iteradores e avaliação sob demanda',
    explanation: '<p>Um iterável pode fornecer um iterador, que entrega valores um de cada vez. Expressões geradoras usam parênteses e calculam cada valor quando ele é solicitado. Funções como sum podem consumir o fluxo sem materializar uma lista intermediária.</p><p>Depois que um iterador é consumido, ele não volta automaticamente ao início. Crie outro iterador se precisar percorrer os dados novamente.</p>',
    cells: [
      { code: 'quadrados = (n * n for n in range(1, 5))\ntotal = sum(quadrados)\nprint("Soma dos quadrados:", total)', output: 'Soma dos quadrados: 30' }
    ],
    mission: 'Calcule a soma dos cubos de 1 a 10 com uma expressão geradora.'
  },
  {
    id: 'modulos_imports_biblioteca',
    section: 'Módulos e bibliotecas',
    title: 'Importar módulos da biblioteca padrão',
    explanation: '<p>Módulos organizam funcionalidades reutilizáveis. A biblioteca padrão acompanha o Python e oferece módulos como math, statistics, csv, json e pathlib. Importe o módulo pelo nome ou importe apenas os nomes usados; aliases curtos convencionais podem melhorar a leitura. Evite import * porque ele esconde a origem dos nomes e pode causar colisões.</p><p>Evite nomear arquivos do notebook como json.py, random.py ou statistics.py, pois eles podem sombrear módulos da biblioteca padrão.</p>',
    cells: [
      { code: 'import statistics as stats\nimport math\n\nnotas = [7, 8, 10]\nprint("Média:", stats.mean(notas))\nprint("Arredondamento para cima:", math.ceil(4.2))', output: 'Média: 8.333333333333334\nArredondamento para cima: 5' }
    ],
    mission: 'Use pathlib para montar um caminho e statistics para calcular a mediana de um conjunto de valores.'
  },
  {
    id: 'modulos_arquivo_local',
    section: 'Módulos e bibliotecas',
    title: 'Criar e importar um módulo local no Colab',
    explanation: '<p>No Colab, um arquivo .py criado no runtime pode ser importado como módulo se estiver em um diretório pesquisado por Python. Esse arquivo permanece no disco temporário da sessão, então salve uma cópia no Drive se precisar mantê-lo. Em um notebook comum, também é possível manter funções em células e executá-las antes do uso.</p><p>O exemplo cria um módulo temporário, adiciona o diretório ao caminho de importação e o remove depois. Execute a célula inteira de uma vez; ela não depende de arquivos de uma conta real.</p>',
    cells: [
      { code: 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport sys\nimport importlib\n\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / "calculos_aula.py"\n    arquivo.write_text("def dobro(valor):\\n    return valor * 2\\n", encoding="utf-8")\n    sys.path.insert(0, pasta)\n    modulo = importlib.import_module("calculos_aula")\n    print("Dobro:", modulo.dobro(6))\n    sys.path.remove(pasta)\n    del sys.modules["calculos_aula"]', output: 'Dobro: 12' }
    ],
    mission: 'Crie um módulo temporário com uma função para calcular desconto e importe a função no notebook.'
  },
  {
    id: 'modulos_pacotes_dependencias',
    section: 'Módulos e bibliotecas',
    title: 'Dependências e %pip no Colab',
    explanation: '<p>Ambientes Colab já incluem Python e vários pacotes comuns, mas não presuma que toda biblioteca esteja instalada ou que a mesma versão estará disponível para sempre. Se uma dependência externa estiver ausente, use uma célula de código própria com %pip install nome-do-pacote e execute essa célula antes das células de importação. Não misture o comando mágico %pip com instruções Python na mesma célula.</p><p>Instalações pertencem ao runtime atual e podem desaparecer quando a máquina virtual for encerrada. Para um notebook reprodutível, registre o nome e a versão das dependências e confira a documentação oficial do pacote. A célula abaixo é Python puro e importa apenas a biblioteca padrão.</p>',
    cells: [
      { code: 'from pathlib import Path\n\nprint("pathlib disponível:", Path("amostra.txt").name)', output: 'pathlib disponível: amostra.txt' }
    ],
    mission: 'Escolha uma biblioteca externa necessária para seu trabalho, registre a versão pretendida e descreva em uma célula Markdown que ela deve ser instalada separadamente com %pip.'
  },
  {
    id: 'modulos_reprodutibilidade',
    section: 'Módulos e bibliotecas',
    title: 'Registrar versões e sementes',
    explanation: '<p>Resultados ficam mais fáceis de reproduzir quando o notebook registra entradas, versões e decisões aleatórias. Uma semente fixa torna uma sequência pseudoaleatória repetível no mesmo gerador e ambiente, mas não garante equivalência entre todos os algoritmos e versões.</p><p>Prefira um gerador local a alterar o estado aleatório global. Guarde a semente junto com os parâmetros usados para produzir a amostra e registre a versão do Python quando a comparação entre ambientes for importante.</p>',
    cells: [
      { code: 'import random\n\nrng = random.Random(42)\namostra = [rng.randint(1, 10) for _ in range(4)]\nprint("Semente: 42")\nprint("Amostra:", ", ".join(map(str, amostra)))', output: 'Semente: 42\nAmostra: 2, 1, 5, 4' }
    ],
    mission: 'Execute um gerador duas vezes com a mesma semente, registre os valores e depois altere a semente.'
  },
  {
    id: 'excecoes_tratar',
    section: 'Exceções e arquivos',
    title: 'Tratar exceções específicas',
    explanation: '<p>Uma exceção indica que uma operação não pôde ser concluída normalmente. Capture a exceção que o programa sabe resolver, como ValueError em uma conversão, e apresente orientação útil. Uma captura ampla pode esconder erros de programação e dificultar a depuração.</p><p>Inclua um bloco else para o caso de sucesso quando isso tornar o fluxo mais claro. Use finally apenas para uma ação que precisa ocorrer em ambos os caminhos.</p>',
    cells: [
      { code: 'entrada = "doze"\ntry:\n    quantidade = int(entrada)\nexcept ValueError:\n    print("A quantidade precisa ser um número inteiro.")\nelse:\n    print("Quantidade:", quantidade)', output: 'A quantidade precisa ser um número inteiro.' }
    ],
    mission: 'Trate uma conversão de preço inválida com uma mensagem que informe o formato aceito.'
  },
  {
    id: 'excecoes_validar',
    section: 'Exceções e arquivos',
    title: 'Validar dados e levantar erros',
    explanation: '<p>Validação transforma regras do domínio em condições explícitas. Quando a entrada viola uma regra, raise interrompe a operação com uma exceção apropriada. Mensagens específicas ajudam quem usa a função a corrigir o dado.</p><p>Valide na fronteira do sistema, como dados recebidos de uma pessoa ou arquivo, e mantenha as regras importantes junto da operação que depende delas.</p>',
    cells: [
      { code: 'def validar_estoque(quantidade):\n    if quantidade < 0:\n        raise ValueError("O estoque não pode ser negativo.")\n    return quantidade\n\nfor valor in (3, -1):\n    try:\n        print("Estoque:", validar_estoque(valor))\n    except ValueError as erro:\n        print("Entrada inválida:", erro)', output: 'Estoque: 3\nEntrada inválida: O estoque não pode ser negativo.' }
    ],
    mission: 'Valide uma quantidade de páginas e rejeite valores que sejam zero ou negativos.'
  },
  {
    id: 'excecoes_pathlib_utf8',
    section: 'Exceções e arquivos',
    title: 'Ler e escrever arquivos com pathlib',
    explanation: '<p>pathlib.Path constrói caminhos de forma legível. O bloco with fecha o arquivo mesmo se uma falha ocorrer, e UTF-8 preserva acentos. O modo de escrita substitui o conteúdo anterior, então escolha cuidadosamente quando usar write_text.</p><p>O runtime do Colab armazena seus arquivos locais na máquina virtual temporária. A demonstração usa uma pasta temporária removida automaticamente ao final e não altera arquivos pessoais.</p>',
    cells: [
      { code: 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / "notas.txt"\n    caminho.write_text("Estudando Python\\n", encoding="utf-8")\n    texto = caminho.read_text(encoding="utf-8").strip()\n    print("Arquivo:", caminho.name)\n    print("Conteúdo:", texto)', output: 'Arquivo: notas.txt\nConteúdo: Estudando Python' }
    ],
    mission: 'Grave duas linhas em um arquivo temporário e leia o conteúdo de volta usando UTF-8.'
  },
  {
    id: 'excecoes_csv',
    section: 'Exceções e arquivos',
    title: 'Ler CSV por cabeçalhos',
    explanation: '<p>CSV armazena linhas e colunas em texto. O módulo csv entende separadores e aspas; não divida cada linha manualmente com split, pois valores podem conter vírgulas. DictReader associa valores aos nomes dos cabeçalhos.</p><p>Os valores lidos de CSV são textos. Converta números na entrada e valide o conteúdo antes de usá-lo em cálculos.</p>',
    cells: [
      { code: 'import csv\nfrom io import StringIO\n\ntexto = "titulo,ano\\nPython em prática,2024\\nDados claros,2023\\n"\nlinhas = list(csv.DictReader(StringIO(texto)))\nanos = [int(livro["ano"]) for livro in linhas]\nprint("Livros:", len(linhas))\nprint("Ano mais recente:", max(anos))', output: 'Livros: 2\nAno mais recente: 2024' }
    ],
    mission: 'Monte dados CSV didáticos com título e ano, leia com DictReader e converta os anos para inteiros.'
  },
  {
    id: 'excecoes_json',
    section: 'Exceções e arquivos',
    title: 'Persistir estruturas com JSON',
    explanation: '<p>JSON representa listas, dicionários, textos, números, booleanos e valores nulos. json.dumps e json.loads convertem entre estruturas Python e texto JSON; json.dump e json.load trabalham com arquivos. Garanta que os dados sejam compatíveis e valide campos depois de carregar conteúdo externo.</p><p>O exemplo faz uma conversão em memória. Ao salvar em arquivo no Colab, escolha um caminho persistente no Drive se o resultado precisar sobreviver ao runtime.</p>',
    cells: [
      { code: 'import json\n\nlivros = [{"titulo": "Python em prática", "ano": 2024}]\ntexto = json.dumps(livros, ensure_ascii=False)\ncarregados = json.loads(texto)\nprint("JSON:", texto)\nprint("Título carregado:", carregados[0]["titulo"])', output: 'JSON: [{"titulo": "Python em prática", "ano": 2024}]\nTítulo carregado: Python em prática' }
    ],
    mission: 'Serialize uma lista de três registros para JSON, carregue-a de volta e valide se cada registro contém título.'
  },
  {
    id: 'excecoes_drive_upload',
    section: 'Exceções e arquivos',
    title: 'Arquivos enviados e acesso ao Google Drive',
    explanation: '<p>O painel de arquivos do Colab permite enviar arquivos para a sessão; esses uploads ficam na máquina virtual temporária. Para acessar o Drive, a integração costuma montar a pasta autorizada em /content/drive/MyDrive. A pessoa precisa autorizar a montagem e deve considerar que o notebook executado terá acesso aos arquivos permitidos por essa autorização.</p><p>Não execute código desconhecido com o Drive montado. Use caminhos explícitos, confira a existência do arquivo e evite imprimir dados privados. O exemplo usa somente um caminho didático e não autentica nem lê uma conta.</p>',
    cells: [
      { code: 'from pathlib import PurePosixPath\n\nbase = PurePosixPath("/content/drive/MyDrive/dados_aula")\ncsv_exemplo = base / "itens.csv"\nprint("Pasta:", base)\nprint("Nome esperado:", csv_exemplo.name)', output: 'Pasta: /content/drive/MyDrive/dados_aula\nNome esperado: itens.csv' }
    ],
    mission: 'Escreva uma célula Markdown com o caminho do arquivo que pretende usar e acrescente uma verificação de existência antes da leitura.'
  },
  {
    id: 'objetos_classes',
    section: 'Orientação a objetos',
    title: 'Classes descrevem objetos do domínio',
    explanation: '<p>Pense em uma classe como o molde de um brinquedo e em uma instância como um brinquedo específico feito com esse molde. A classe descreve os dados e as ações possíveis; cada objeto concreto pode ter seus próprios valores. A palavra <code>pass</code> é uma instrução vazia: usamos aqui para deixar o molde sem detalhes por um instante.</p><p>Use classes quando informações e operações relacionadas formarem um conceito claro. Dicionários e funções continuam adequados para tarefas pequenas. Comece pelo problema e modele somente o que ele precisa.</p>',
    cells: [
      { code: 'class Livro:\n    pass\n\nprimeiro = Livro()\nsegundo = Livro()\nprint("Tipo:", type(primeiro).__name__)\nprint("São o mesmo objeto?", primeiro is segundo)', output: 'Tipo: Livro\nSão o mesmo objeto? False' }
    ],
    mission: 'Liste os dados e ações que fariam parte de um objeto Livro em um catálogo.'
  },
  {
    id: 'objetos_init_metodos',
    section: 'Orientação a objetos',
    title: 'Inicialização, atributos e métodos',
    explanation: '<p>__init__ prepara cada nova instância. O parâmetro self representa o próprio objeto e permite acessar seus atributos. Métodos são funções da classe que trabalham com os dados daquela instância.</p><p>Valide os dados importantes ao criar o objeto ou em métodos de alteração para evitar estados inválidos espalhados pelo programa.</p>',
    cells: [
      { code: 'class Livro:\n    def __init__(self, titulo, autor):\n        self.titulo = titulo\n        self.autor = autor\n\n    def descricao(self):\n        return self.titulo + ", de " + self.autor\n\nlivro = Livro("Dados claros", "Lia")\nprint(livro.descricao())', output: 'Dados claros, de Lia' }
    ],
    mission: 'Acrescente ano de publicação e um método que devolva a descrição completa do livro.'
  },
  {
    id: 'objetos_dataclass',
    section: 'Orientação a objetos',
    title: 'Dataclasses para classes de dados',
    explanation: '<p>Quando uma classe representa principalmente dados, dataclass gera métodos comuns como inicialização e representação textual. Anotações de tipo tornam a estrutura explícita, mas não validam automaticamente valores em tempo de execução.</p><p>Para atributos mutáveis, use field(default_factory=...) em vez de compartilhar uma lista criada como valor padrão.</p>',
    cells: [
      { code: 'from dataclasses import dataclass, field\n\n@dataclass\nclass Livro:\n    titulo: str\n    ano: int\n    etiquetas: list[str] = field(default_factory=list)\n\nlivro = Livro("Python prático", 2024)\nprint(livro.titulo, livro.ano, len(livro.etiquetas))', output: 'Python prático 2024 0' }
    ],
    mission: 'Modele uma dataclass Emprestimo com pessoa, livro e data de devolução, escolhendo tipos claros.'
  },
  {
    id: 'objetos_invariantes_property',
    section: 'Orientação a objetos',
    title: 'Propriedades e regras de estado',
    explanation: '<p>Encapsular é manter as regras de mudança junto aos dados relacionados. Python usa convenções como o sublinhado inicial para indicar atributos internos; propriedades podem expor uma leitura controlada. Uma invariante é uma regra que deve continuar verdadeira, como estoque nunca negativo.</p><p>O método retirar valida a quantidade antes de alterar o estado. A exceção comunica a operação inválida sem deixar o objeto inconsistente.</p>',
    cells: [
      { code: 'class Estoque:\n    def __init__(self, quantidade=0):\n        if quantidade < 0:\n            raise ValueError("Estoque inicial inválido.")\n        self._quantidade = quantidade\n\n    @property\n    def quantidade(self):\n        return self._quantidade\n\n    def retirar(self, quantidade):\n        if quantidade < 0 or quantidade > self._quantidade:\n            raise ValueError("Quantidade indisponível.")\n        self._quantidade -= quantidade\n\nestoque = Estoque(5)\nestoque.retirar(2)\nprint("Disponível:", estoque.quantidade)', output: 'Disponível: 3' }
    ],
    mission: 'Implemente uma operação de retirada que rejeite quantidade negativa ou maior que o saldo.'
  },
  {
    id: 'objetos_composicao',
    section: 'Orientação a objetos',
    title: 'Composição para representar relações',
    explanation: '<p>Composição combina objetos que mantêm responsabilidades próprias. Um catálogo contém livros; um empréstimo pode referenciar um livro. Isso representa relações do domínio com menos acoplamento que uma hierarquia de subclasses.</p><p>Prefira composição quando um objeto tem outro objeto. A classe Catalogo abaixo organiza registros e oferece uma operação relacionada à coleção.</p>',
    cells: [
      { code: 'class Livro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\nclass Catalogo:\n    def __init__(self):\n        self.livros = []\n\n    def adicionar(self, livro):\n        self.livros.append(livro)\n\ncatalogo = Catalogo()\ncatalogo.adicionar(Livro("Python prático"))\nprint("Livros no catálogo:", len(catalogo.livros))', output: 'Livros no catálogo: 1' }
    ],
    mission: 'Crie um catálogo que componha uma lista de livros e encontre um registro pelo título.'
  },
  {
    id: 'objetos_polimorfismo',
    section: 'Orientação a objetos',
    title: 'Polimorfismo com comportamento comum',
    explanation: '<p>Polimorfismo permite chamar a mesma operação em objetos de tipos diferentes, desde que ofereçam o comportamento esperado. Uma classe base pode registrar uma operação obrigatória, mas não crie heranças artificiais para compartilhar poucas linhas.</p><p>O laço abaixo usa resumo sem precisar verificar o tipo concreto de cada objeto.</p>',
    cells: [
      { code: 'class Livro:\n    def resumo(self):\n        return "Tipo: livro"\n\nclass Revista:\n    def resumo(self):\n        return "Tipo: revista"\n\nmidias = [Livro(), Revista()]\nfor midia in midias:\n    print(midia.resumo())', output: 'Tipo: livro\nTipo: revista' }
    ],
    mission: 'Crie dois tipos de mídia que implementem resumo e percorra ambos sem testar seus tipos.'
  },
  {
    id: 'qualidade_tipos_docs',
    section: 'Qualidade e testes',
    title: 'Anotações de tipo e documentação',
    explanation: '<p>Anotações de tipo documentam entradas e saídas de funções e ajudam ferramentas de análise a localizar inconsistências. Elas não verificam valores automaticamente durante a execução. Use tipos simples e acrescente coleções como list[float] quando isso esclarecer o contrato.</p><p>Docstrings registram objetivo, parâmetros, retorno e erros esperados de funções públicas. Documente regras que não ficam evidentes pelo nome.</p>',
    cells: [
      { code: 'def calcular_media(notas: list[float]) -> float:\n    """Retorna a média de uma sequência não vazia de notas."""\n    if not notas:\n        raise ValueError("Informe ao menos uma nota.")\n    return sum(notas) / len(notas)\n\nprint("Média:", calcular_media([7.0, 9.0]))', output: 'Média: 8.0' }
    ],
    mission: 'Acrescente tipos e uma docstring a uma função de preço, incluindo a regra de validação.'
  },
  {
    id: 'qualidade_assert',
    section: 'Qualidade e testes',
    title: 'Testes rápidos com assert',
    explanation: '<p>assert verifica uma condição e interrompe a execução quando ela é falsa. É útil para exemplos curtos e verificações de desenvolvimento. Para testes mais organizados, use unittest ou outra ferramenta de teste; não dependa de assert como única validação de dados em produção.</p><p>Teste comportamentos e limites importantes. Um teste claro mostra a entrada, a expectativa e a regra que está sendo protegida.</p>',
    cells: [
      { code: 'def aplicar_desconto(preco, percentual):\n    if preco < 0 or not 0 <= percentual <= 100:\n        raise ValueError("Preço ou percentual inválido.")\n    return preco * (1 - percentual / 100)\n\nassert aplicar_desconto(100, 10) == 90\nassert aplicar_desconto(50, 0) == 50\nprint("Verificações concluídas.")', output: 'Verificações concluídas.' }
    ],
    mission: 'Escreva asserts para o caso comum, para desconto zero e para entrada inválida.'
  },
  {
    id: 'qualidade_unittest',
    section: 'Qualidade e testes',
    title: 'Organizar testes com unittest',
    explanation: '<p>unittest organiza casos de teste em métodos de uma classe baseada em TestCase. O exemplo monta uma suíte e usa TextTestRunner para executar apenas os casos escolhidos; StringIO guarda o relatório do executor, e wasSuccessful() informa se todos passaram.</p><p>Separar a lógica de input e print facilita criar testes repetíveis. A busca é uma função pura: com os mesmos dados e termo, retorna o mesmo resultado sem ler arquivos nem alterar os registros.</p>',
    cells: [
      { code: 'import unittest\nfrom io import StringIO\n\ndef buscar_por_titulo(livros, trecho):\n    termo = trecho.casefold()\n    return [livro for livro in livros if termo in livro["titulo"].casefold()]\n\nclass TestBusca(unittest.TestCase):\n    def test_ignora_maiusculas(self):\n        dados = [{"titulo": "Python prático"}]\n        self.assertEqual(len(buscar_por_titulo(dados, "PYTHON")), 1)\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestBusca)\nresultado = unittest.TextTestRunner(verbosity=0, stream=StringIO()).run(suite)\nprint("Testes aprovados:", resultado.wasSuccessful())', output: 'Testes aprovados: True' }
    ],
    mission: 'Escreva um caso de teste para busca sem diferenciar caixa e outro para uma consulta sem resultados.'
  },
  {
    id: 'qualidade_debug_logging',
    section: 'Qualidade e testes',
    title: 'Depurar com método e registrar eventos',
    explanation: '<p>Para investigar uma falha, reproduza-a, leia a mensagem completa e reduza a entrada até encontrar a menor situação que ainda falha. No Colab, examine a saída da célula e use breakpoints do depurador quando disponíveis; reinicie o runtime se a memória não corresponder à sequência do notebook.</p><p>logging registra eventos com níveis como INFO e ERROR. Em exemplos interativos, configure o logger uma vez e evite deixar prints temporários espalhados por todas as células.</p>',
    cells: [
      { code: 'import logging\nfrom io import StringIO\n\nbuffer = StringIO()\nlogger = logging.Logger("catalogo_aula", level=logging.INFO)\nhandler = logging.StreamHandler(buffer)\nhandler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))\nlogger.addHandler(handler)\nlogger.info("Catálogo carregado")\nlogger.warning("Um registro não tinha ano")\nprint(buffer.getvalue().strip())', output: 'INFO: Catálogo carregado\nWARNING: Um registro não tinha ano' }
    ],
    mission: 'Registre o início de uma operação em INFO e uma falha de leitura tratada em ERROR.'
  },
  {
    id: 'qualidade_legibilidade',
    section: 'Qualidade e testes',
    title: 'Legibilidade, células e refatoração',
    explanation: '<p>Código é lido muitas vezes. Nomes específicos, funções curtas e células com uma etapa conceitual reduzem o esforço para entender o notebook. Use Markdown para registrar pergunta, método e conclusão; evite uma célula gigantesca que mistura carregamento, transformação e apresentação.</p><p>Refatorar melhora a organização sem mudar o comportamento esperado. Faça alterações pequenas, execute novamente as células relacionadas e confira as saídas.</p>',
    cells: [
      { code: 'def calcular_total(precos):\n    """Soma os preços de uma sequência de itens."""\n    return sum(precos)\n\nprint("Total:", calcular_total([12.5, 3.0]))', output: 'Total: 15.5' }
    ],
    mission: 'Divida uma célula longa em etapas nomeadas e troque variáveis genéricas por nomes que expressem a intenção.'
  },
  {
    id: 'qualidade_revisao_notebook',
    section: 'Qualidade e testes',
    title: 'Revisar e compartilhar um notebook',
    explanation: '<p>Antes de compartilhar, reinicie o runtime e execute todas as células de cima para baixo. Essa verificação revela dependências acidentais de estado antigo e saídas que ficaram desatualizadas. Inclua título, objetivo, origem dos dados, decisões, limitações e conclusão em Markdown.</p><p>Revise permissões do Drive e remova credenciais ou dados privados. Compartilhar o notebook dá acesso ao documento conforme as permissões configuradas; arquivos temporários da sessão não acompanham automaticamente o arquivo .ipynb.</p>',
    cells: [
      { code: 'etapas = ["reiniciar runtime", "executar tudo", "revisar saídas", "conferir permissões"]\nfor numero, etapa in enumerate(etapas, start=1):\n    print(numero, etapa)', output: '1 reiniciar runtime\n2 executar tudo\n3 revisar saídas\n4 conferir permissões' }
    ],
    mission: 'Crie uma lista de revisão do seu notebook e execute o documento inteiro com o runtime reiniciado.'
  },
  {
    id: 'projeto_especificacao_modelo',
    section: 'Projeto integrador',
    title: 'Projeto: definir o catálogo de livros',
    explanation: '<p>Vamos montar um catálogo didático em um notebook, evoluindo de registros em memória para busca, validação, persistência e testes. Use dados fictícios. Defina campos obrigatórios, como identificador, título, autor e ano, e mantenha cada etapa em uma célula explicada.</p><p>Em um notebook, células de código podem compartilhar variáveis entre etapas. Execute as células deste projeto de cima para baixo; após reiniciar o runtime, repita a sequência completa para reconstruir o estado.</p>',
    cells: [
      { code: 'livros = [\n    {"id": 1, "titulo": "Python prático", "autor": "Lia", "ano": 2024},\n    {"id": 2, "titulo": "Dados claros", "autor": "Caio", "ano": 2022},\n]\nprint("Registros iniciais:", len(livros))\nprint("Campos:", ", ".join(livros[0].keys()))', output: 'Registros iniciais: 2\nCampos: id, titulo, autor, ano' }
    ],
    mission: 'Defina o formato dos registros e acrescente pelo menos dois livros fictícios ao catálogo.'
  },
  {
    id: 'projeto_catalogo_operacoes',
    section: 'Projeto integrador',
    title: 'Projeto: adicionar e listar registros',
    explanation: '<p>Centralize operações do catálogo em funções para não repetir a mesma regra em células diferentes. A função adicionar valida os campos antes de modificar a lista; listar apresenta cada registro sem alterar os dados.</p><p>Esta célula é autocontida para poder ser executada como exemplo isolado. Na versão do seu notebook, conecte as funções à variável de catálogo construída na etapa anterior.</p>',
    cells: [
      { code: 'def adicionar(livros, identificador, titulo, autor, ano):\n    if not titulo.strip() or not autor.strip():\n        raise ValueError("Título e autor são obrigatórios.")\n    livros.append({"id": identificador, "titulo": titulo.strip(), "autor": autor.strip(), "ano": ano})\n\ndef listar(livros):\n    return [livro["titulo"] for livro in livros]\n\ncatalogo = []\nadicionar(catalogo, 1, "Python prático", "Lia", 2024)\nprint(", ".join(listar(catalogo)))', output: 'Python prático' }
    ],
    mission: 'Implemente adicionar e listar no seu notebook, garantindo que título e autor não sejam vazios.'
  },
  {
    id: 'projeto_catalogo_busca_relatorio',
    section: 'Projeto integrador',
    title: 'Projeto: busca e relatório',
    explanation: '<p>Buscas podem ignorar diferenças entre maiúsculas e minúsculas usando casefold. Um relatório pode filtrar registros, ordenar resultados e calcular resumos. Mantenha a lógica independente da interface para reaproveitá-la em outras células.</p><p>O exemplo cria uma nova lista ordenada e mostra apenas campos úteis para a consulta.</p>',
    cells: [
      { code: 'livros = [\n    {"titulo": "Python prático", "ano": 2024},\n    {"titulo": "Dados claros", "ano": 2022},\n    {"titulo": "Python para todos", "ano": 2021},\n]\ntermo = "PYTHON".casefold()\nresultado = [livro for livro in livros if termo in livro["titulo"].casefold()]\nresultado = sorted(resultado, key=lambda livro: livro["ano"])\nfor livro in resultado:\n    print(livro["ano"], livro["titulo"])', output: '2021 Python para todos\n2024 Python prático' }
    ],
    mission: 'Adicione busca por título e um relatório de livros ordenados por ano.'
  },
  {
    id: 'projeto_persistencia',
    section: 'Projeto integrador',
    title: 'Projeto: salvar e carregar JSON',
    explanation: '<p>Persistência separa os dados da memória do runtime. Converta registros para JSON e leia-os novamente, tratando arquivo ausente como primeiro uso. No Colab, o disco local da sessão é temporário; escolha um caminho no Drive ou baixe uma cópia quando precisar preservar o resultado.</p><p>Esta demonstração usa uma pasta temporária e não monta Drive nem envia dados. Execute a célula inteira para ver a gravação e a leitura em sequência.</p>',
    cells: [
      { code: 'import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nlivros = [{"id": 1, "titulo": "Python prático", "ano": 2024}]\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / "catalogo.json"\n    caminho.write_text(json.dumps(livros, ensure_ascii=False, indent=2), encoding="utf-8")\n    recuperados = json.loads(caminho.read_text(encoding="utf-8"))\n    print("Arquivo:", caminho.name)\n    print("Registros recuperados:", len(recuperados))\n    print("Título:", recuperados[0]["titulo"])', output: 'Arquivo: catalogo.json\nRegistros recuperados: 1\nTítulo: Python prático' }
    ],
    mission: 'Implemente salvar e carregar seu catálogo em JSON e defina como tratar arquivo ausente ou corrompido.'
  },
  {
    id: 'projeto_testes_fechamento',
    section: 'Projeto integrador',
    title: 'Projeto: validar, testar e concluir',
    explanation: '<p>Feche o projeto testando operações comuns, limites e dados inválidos. A célula abaixo reúne validação, cadastro, listagem, busca, gravação em JSON e uma conferência com <code>assert</code>. Execute-a como um pequeno programa completo e observe como as peças estudadas trabalham juntas.</p><p>Para a sua versão, troque os livros fictícios, acrescente uma busca sem resultado e tente cadastrar um registro sem título. Anote em Markdown o que o programa deve fazer em cada caso antes de executar. O arquivo deste exemplo fica em uma pasta temporária e desaparece no fim da célula; no seu projeto, escolha o Drive se precisar guardar o JSON.</p><p>Antes de compartilhar o notebook, reinicie o runtime e rode as células de cima para baixo. Inclua objetivo, decisões, limitações e instruções para outra pessoa reproduzir o resultado; nunca use dados pessoais nos exemplos públicos.</p>',
    cells: [
      { code: 'import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ndef validar_livro(livro):\n    campos = ("id", "titulo", "autor", "ano")\n    if any(campo not in livro for campo in campos):\n        raise ValueError("Registro incompleto.")\n    if not livro["titulo"].strip() or not livro["autor"].strip():\n        raise ValueError("Título e autor são obrigatórios.")\n\ndef adicionar(livros, livro):\n    validar_livro(livro)\n    livros.append(livro)\n\ndef listar_titulos(livros):\n    ordenados = sorted(livros, key=lambda livro: livro["titulo"].casefold())\n    return [livro["titulo"] for livro in ordenados]\n\ndef buscar_por_titulo(livros, trecho):\n    termo = trecho.casefold()\n    return [livro for livro in livros if termo in livro["titulo"].casefold()]\n\ncatalogo = []\nadicionar(catalogo, {"id": 1, "titulo": "Python prático", "autor": "Lia", "ano": 2024})\nadicionar(catalogo, {"id": 2, "titulo": "Dados claros", "autor": "Caio", "ano": 2022})\nassert len(catalogo) == 2\ntry:\n    adicionar(catalogo, {"id": 3, "titulo": "", "autor": "Bia", "ano": 2025})\nexcept ValueError as erro:\n    print("Cadastro recusado:", erro)\n\nresultado = buscar_por_titulo(catalogo, "PYTHON")\nassert len(resultado) == 1\nsem_resultado = buscar_por_titulo(catalogo, "estatística")\nprint("Livros cadastrados:", len(catalogo))\nprint("Catálogo:", ", ".join(listar_titulos(catalogo)))\nprint("Busca por PYTHON:", resultado[0]["titulo"])\nprint("Busca sem resultado:", len(sem_resultado))\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / "catalogo.json"\n    caminho.write_text(json.dumps(catalogo, ensure_ascii=False, indent=2), encoding="utf-8")\n    recuperados = json.loads(caminho.read_text(encoding="utf-8"))\n    print("Registros recuperados:", len(recuperados))', output: 'Cadastro recusado: Título e autor são obrigatórios.\nLivros cadastrados: 2\nCatálogo: Dados claros, Python prático\nBusca por PYTHON: Python prático\nBusca sem resultado: 0\nRegistros recuperados: 2' }
    ],
    mission: 'Complete as operações do catálogo, acrescente testes para regras válidas e inválidas e documente como executar tudo do início ao fim.'
  }
];
