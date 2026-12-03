export default [
  {
    id: 'colab_abrir_criar',
    section: 'Colab: primeiros passos',
    title: 'Abrir e criar seu primeiro notebook',
    explanation: '<p>O Colab reúne texto, código e resultados em um notebook que abre no navegador. Você vai usar o que aprendeu no Livro 1 para organizar projetos maiores.</p><p>Abra <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">o Colab</a> e crie um notebook. Você também pode abrir um notebook do Drive ou do GitHub. O formato do arquivo é <code>.ipynb</code>.</p><p>Dê um nome ao notebook e registre seu objetivo. Os exemplos usam dados fictícios e o código pode ser executado em Python local.</p><p>Para estudar, preveja a saída, execute e explique o resultado. Se a previsão falhar, procure a linha que mudou sua expectativa.</p>',
    cells: [
      { code: 'objetivo = "Explorar dados de livros com Python"\nprint("Notebook:", objetivo)', output: 'Notebook: Explorar dados de livros com Python' },
      { code: "titulo = \"Meu catálogo\"\npergunta = \"Qual livro é mais recente?\"\nprint(titulo)\nprint(pergunta)", output: "Meu catálogo\nQual livro é mais recente?", comment: "# Dê um nome à atividade e escreva a pergunta antes de coletar dados." }
    ],
    mission: 'Abra ou crie um notebook no Colab, renomeie-o com o tema da sua atividade e escreva o objetivo em uma célula de texto.'
  },
  {
    id: 'colab_celulas_texto_codigo',
    section: 'Colab: primeiros passos',
    title: 'Células de texto e de código',
    explanation: '<p>Uma célula de texto usa Markdown para organizar títulos, listas, fórmulas e anotações. Use-a para explicar a pergunta e o método.</p><p>Uma célula de código executa Python e mostra o resultado logo abaixo. Prefira uma operação curta por célula para facilitar a revisão.</p><p>Ao adicionar uma célula, escolha texto ou código conforme a tarefa. Você também pode mudar o tipo de uma célula existente.</p>',
    cells: [
      { code: 'itens = ["caderno", "caneta", "régua"]\nprint("Quantidade de itens:", len(itens))', output: 'Quantidade de itens: 3' },
      { code: "paginas = [80, 120]\nprint(\"Total de páginas:\", sum(paginas))", output: "Total de páginas: 200", comment: "# Uma célula de texto pode explicar de onde vieram as duas contagens." }
    ],
    mission: 'Crie uma célula Markdown com uma pergunta, outra com o método e uma célula de código que calcule uma resposta.'
  },
  {
    id: 'colab_shift_enter_ordem',
    section: 'Colab: primeiros passos',
    title: 'Executar células com Shift+Enter',
    explanation: '<p><code>Shift+Enter</code> roda a célula selecionada e avança o foco. O número ao lado da célula indica a ordem em que ela foi executada nessa sessão.</p><p>Rode os dois exemplos de cima para baixo. A primeira célula cria <code>itens</code>. A segunda usa esse valor. Calcule a média de 12, 18 e 15 antes de comparar.</p><p>Editar uma célula mantém a saída antiga até você executá-la outra vez. Execute também as células que dependem dela.</p>',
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
    explanation: '<p>O <strong>runtime</strong> é o computador temporário que executa as células e guarda as variáveis. Pense nele como uma mesa de trabalho durante a sessão.</p><p>Fora de ordem, uma célula pode usar um valor antigo ou encontrar uma variável ausente. Reiniciar limpa essa memória. Rode as células necessárias desde o início.</p><p>Guarde cópias dos arquivos importantes. O disco local da máquina virtual é temporário e pode desaparecer quando a sessão termina.</p>',
    cells: [
      { code: 'contador = 4\ncontador += 1\nprint("Contador nesta execução:", contador)', output: 'Contador nesta execução: 5' },
      { code: "if \"contador\" in globals():\n    print(\"Contador disponível:\", contador)\nelse:\n    print(\"Execute primeiro a célula que cria contador.\")", output: "Contador disponível: 5", comment: "# Este resultado pressupõe que a primeira célula já rodou. Após reiniciar, rode só esta e compare.", outputLabel: "Saída após rodar a primeira célula" }
    ],
    mission: 'Execute a célula, reinicie o runtime pelo menu de ambiente de execução e execute-a novamente. Observe que a sessão começa sem variáveis anteriores.'
  },
  {
    id: 'colab_drive_arquivos_limites',
    section: 'Colab: primeiros passos',
    title: 'Salvar notebooks, arquivos e conhecer limites',
    explanation: '<p>Use o menu Arquivo para salvar ou criar uma cópia no Drive. Você também pode baixar o notebook ou abrir um arquivo do GitHub.</p><p>O disco da máquina virtual é temporário. Baixe os resultados importantes ou copie-os para um local persistente.</p><p><code>drive.mount</code> conecta o Drive autorizado a uma pasta do Colab, normalmente <code>/content/drive</code>. Revise o código antes de conceder acesso aos arquivos. Os exemplos apenas montam caminhos de texto.</p><p>Memória, tempo de sessão e aceleradores dependem do serviço. Confira os detalhes na <a href="https://research.google.com/colaboratory/faq.html" target="_blank" rel="noopener noreferrer">FAQ oficial do Colab</a>.</p>',
    cells: [
      { code: 'from pathlib import PurePosixPath\n\npasta_drive = PurePosixPath("/content/drive/MyDrive/aulas")\ncaminho = pasta_drive / "catalogo.json"\nprint("Caminho de exemplo:", caminho)\nprint("Nome do arquivo:", caminho.name)', output: 'Caminho de exemplo: /content/drive/MyDrive/aulas/catalogo.json\nNome do arquivo: catalogo.json' },
      { code: "from pathlib import PurePosixPath\n\nlocal = PurePosixPath(\"/content/catalogo.json\")\ndestino = PurePosixPath(\"/content/drive/MyDrive/aulas\") / local.name\nprint(local.parent)\nprint(destino.parent)", output: "/content\n/content/drive/MyDrive/aulas", comment: "# Montar um caminho não grava nem copia o arquivo." }
    ],
    mission: 'Desenhe a estrutura de pastas do seu projeto no Drive e indique quais saídas precisam ser copiadas para lá antes de encerrar a sessão.'
  },
  {
    id: 'estruturas_escolha',
    section: 'Estruturas de dados',
    title: 'Escolher a estrutura adequada',
    explanation: '<p>O formato dos dados depende do que você quer fazer. Use lista para guardar uma sequência, inclusive com itens repetidos. Use tupla para reunir posições que devem ficar fixas, como x e y.</p><p>Use conjunto quando só importarem os valores distintos. Use dicionário para chegar a um valor pelo nome de sua chave, como o ano de um livro.</p><p>Compare os exemplos. A lista mantém todos os registros, o conjunto conta títulos diferentes e o dicionário descreve um livro.</p>',
    cells: [
      { code: 'livro = {"titulo": "Python em prática", "ano": 2024}\ntemas = ["funções", "dados", "arquivos"]\nprint(livro["titulo"], livro["ano"])\nprint("Temas:", ", ".join(temas))', output: 'Python em prática 2024\nTemas: funções, dados, arquivos' },
      { code: "titulos = [\"Lua\", \"Sol\", \"Lua\"]\nprint(\"Registros:\", len(titulos))\nprint(\"Títulos distintos:\", len(set(titulos)))", output: "Registros: 3\nTítulos distintos: 2", comment: "# A lista mantém todos os registros. O conjunto conta nomes diferentes." }
    ],
    mission: 'Modele um filme com título e ano em um dicionário e guarde vários gêneros em uma lista.'
  },
  {
    id: 'estruturas_tuplas',
    section: 'Estruturas de dados',
    title: 'Tuplas e desempacotamento',
    explanation: '<p>Uma tupla tem ordem e posições fixas. Você pode ler suas posições, mas não pode substituir um item da tupla. Para criar uma tupla de um item, escreva a vírgula após o valor.</p><p>Desempacotar é atribuir as posições a nomes, como <code>x, y = ponto</code>. No desempacotamento simples, conte os nomes e os itens: as duas quantidades precisam coincidir.</p>',
    cells: [
      { code: 'ponto = (4, 7)\nx, y = ponto\nitem_unico = ("Python",)\nprint("Coordenadas:", x, y)\nprint("Tupla unitária:", len(item_unico))', output: 'Coordenadas: 4 7\nTupla unitária: 1' },
      { code: "data = (8, 4, 2025)\ndia, mes, ano = data\nprint(f\"{dia:02d}/{mes:02d}/{ano}\")", output: "08/04/2025", comment: "# A ordem dos nomes deve acompanhar a ordem dos campos." }
    ],
    mission: 'Crie uma tupla com dia, mês e ano, desempacote os valores e monte uma frase com a data.'
  },
  {
    id: 'estruturas_conjuntos',
    section: 'Estruturas de dados',
    title: 'Conjuntos e operações de grupos',
    explanation: '<p>Um conjunto guarda cada valor uma vez. Use <code>in</code> para perguntar se um item pertence ao grupo.</p><p>A união <code>|</code> reúne os dois grupos. A interseção <code>&amp;</code> pega apenas o que está nos dois. A diferença <code>-</code> pega o que está no primeiro e falta no segundo.</p><p>Conjuntos não definem ordem de apresentação. Use <code>sorted()</code> quando quiser exibir os resultados em uma ordem previsível.</p>',
    cells: [
      { code: 'python = {"Ana", "Caio", "Ana"}\nrobotica = {"Caio", "Bia"}\nprint("Todos:", ", ".join(sorted(python | robotica)))\nprint("Nos dois:", ", ".join(sorted(python & robotica)))\nprint("Só em Python:", ", ".join(sorted(python - robotica)))\nprint("Ana está em Python?", "Ana" in python)', output: 'Todos: Ana, Bia, Caio\nNos dois: Caio\nSó em Python: Ana\nAna está em Python? True' },
      { code: "a = {\"Lia\", \"Bia\"}\nb = {\"Bia\", \"Ravi\"}\nprint(sorted((a - b) | (b - a)))", output: "['Lia', 'Ravi']", comment: "# As diferenças descartam quem aparece nos dois conjuntos." }
    ],
    mission: 'Compare dois conjuntos de participantes e mostre quem está nas duas atividades e quem está em apenas uma.'
  },
  {
    id: 'estruturas_aninhadas',
    section: 'Estruturas de dados',
    title: 'Listas de registros e estruturas aninhadas',
    explanation: '<p>Uma lista de dicionários guarda várias fichas. O laço escolhe a ficha. As chaves permitem ler os campos de cada uma.</p><p>Valide os campos obrigatórios antes de ler dados que chegaram de fora. Para um campo opcional, <code>get()</code> permite declarar o que usar quando a chave não existe.</p>',
    cells: [
      { code: 'livros = [\n    {"titulo": "Dados com Python", "ano": 2022, "temas": ["listas", "csv"]},\n    {"titulo": "Funções claras", "ano": 2023, "temas": ["funções"]},\n]\nfor livro in livros:\n    print(livro["titulo"], "-", ", ".join(livro.get("temas", [])))', output: 'Dados com Python - listas, csv\nFunções claras - funções' },
      { code: "livros = [{\"titulo\": \"Lua\"}, {\"titulo\": \"Sol\", \"tags\": [\"céu\"]}]\nfor livro in livros:\n    print(livro[\"titulo\"], len(livro.get(\"tags\", [])))", output: "Lua 0\nSol 1", comment: "# get usa a lista vazia só quando o campo está ausente." }
    ],
    mission: 'Acrescente autor e disponibilidade a cada registro e exiba apenas os livros disponíveis.'
  },
  {
    id: 'estruturas_compreensoes',
    section: 'Estruturas de dados',
    title: 'Compreensões de listas com filtro',
    explanation: '<p>Uma compreensão cria uma lista nova. Leia <code>[valor for item in dados if condicao]</code> como: visite cada item, confira a condição e guarde o valor calculado.</p><p>Use essa forma para filtros e transformações curtas. Quando cada item exigir várias decisões, um laço comum costuma ficar mais legível.</p><p>Preveja quais temperaturas são pelo menos 20 °C. Compare o resultado da compreensão com o laço comum. A lista de origem segue intacta neste exemplo.</p>',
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
    explanation: '<p>Na compreensão de dicionário, escreva <code>chave: valor</code> antes do <code>for</code>. No conjunto, basta um valor. As chaves do dicionário e os itens do conjunto são únicos.</p><p>O exemplo usa o nome em letras minúsculas como chave e a quantidade de letras como valor. Depois, usa um conjunto para guardar apenas iniciais diferentes.</p>',
    cells: [
      { code: 'nomes = ["Lia", "Caio", "Bia"]\ntamanhos = {nome.lower(): len(nome) for nome in nomes}\niniciais = {nome[0].lower() for nome in nomes}\nprint("Tamanhos:", tamanhos)\nprint("Iniciais:", ", ".join(sorted(iniciais)))', output: "Tamanhos: {'lia': 3, 'caio': 4, 'bia': 3}\nIniciais: b, c, l" },
      { code: "nomes = [\"Ana\", \"ANA\", \"Ravi\"]\nprint(sorted({nome.casefold() for nome in nomes}))", output: "['ana', 'ravi']", comment: "# A normalização torna Ana e ANA iguais antes de criar o conjunto." }
    ],
    mission: 'Crie um dicionário que associa cada produto ao preço com imposto e um conjunto com as categorias únicas.'
  },
  {
    id: 'estruturas_ordenacao',
    section: 'Estruturas de dados',
    title: 'Ordenar registros com uma chave',
    explanation: '<p><code>sorted()</code> devolve uma lista nova. <code>lista.sort()</code> muda a própria lista. Escolha considerando se o restante do programa ainda precisa da ordem original.</p><p>A chave <code>key</code> diz o que comparar. Para ordenar registros pelo preço, use o campo de preço. Em texto, <code>key=str.casefold</code> ajuda a comparar sem diferenciar caixa.</p><p>Itens empatados mantêm a ordem relativa original. Para conferir o resultado, mostre só os campos que interessam à comparação.</p>',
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
    explanation: '<p>O contrato de uma função diz o que ela recebe, o que devolve e quais entradas aceita. Neste exemplo, <code>calcular_media()</code> precisa de ao menos uma nota.</p><p>Prefira uma tarefa principal e um nome que indique a ação. Use <code>return</code> para devolver o cálculo. Quem chama a função pode imprimir, salvar ou combinar esse valor em outra conta.</p>',
    cells: [
      { code: 'def calcular_media(notas):\n    return sum(notas) / len(notas)\n\nmedia = calcular_media([8, 9, 10])\nprint("Média:", media)', output: 'Média: 9.0' },
      { code: "def dobro(valor):\n    return valor * 2\n\nprint(dobro(4) + dobro(3))", output: "14", comment: "# O retorno permite combinar os resultados em outra conta." }
    ],
    mission: 'Escreva uma função que receba preços e retorne o total sem imprimir dentro dela.'
  },
  {
    id: 'funcoes_padrao_argumentos',
    section: 'Funções e geradores',
    title: 'Parâmetros padrão e argumentos nomeados',
    explanation: '<p>O parâmetro padrão cobre a chamada mais comum. Um argumento nomeado mostra a finalidade do valor e permite escolher outro padrão naquela chamada.</p><p>Evite usar lista ou dicionário diretamente como padrão. O mesmo objeto seria reutilizado. Com <code>None</code> e uma lista nova no corpo, cada chamada sem coleção mantém seu próprio estado.</p>',
    cells: [
      { code: 'def registrar_item(nome, etiquetas=None):\n    if etiquetas is None:\n        etiquetas = []\n    etiquetas.append(nome.lower())\n    return etiquetas\n\nprint(registrar_item(nome="Python"))\nprint(registrar_item(nome="Dados"))', output: "['python']\n['dados']" },
      { code: "def cobrar(preco, taxa=0):\n    return preco + taxa\n\nprint(cobrar(10))\nprint(cobrar(10, taxa=3))", output: "10\n13", comment: "# O argumento explícito substitui o padrão apenas naquela chamada." }
    ],
    mission: 'Crie uma função de preço com uma taxa padrão de zero e permita sobrescrevê-la com argumento nomeado.'
  },
  {
    id: 'funcoes_args_kwargs',
    section: 'Funções e geradores',
    title: 'Argumentos variáveis e desempacotamento',
    explanation: '<p>Na definição, <code>*args</code> reúne argumentos posicionais extras em uma tupla. Já <code>**kwargs</code> reúne argumentos nomeados extras em um dicionário.</p><p>Na chamada, <code>*</code> abre uma sequência em argumentos separados. <code>**</code> faz o mesmo para os nomes e valores de um dicionário.</p><p>Use assinaturas explícitas quando os parâmetros já forem conhecidos. Use os asteriscos quando o programa precisar aceitar quantidades variáveis ou encaminhar dados prontos.</p>',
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
    explanation: '<p>Uma variável criada dentro de uma função é local àquela execução. Prefira receber valores por parâmetros e devolver resultados com <code>return</code>. Assim, o uso dos dados fica visível na chamada.</p><p>Compor funções é ligar as etapas: a saída de uma vira entrada da próxima. Aqui, uma função limpa o texto e outra transforma os espaços em hífens.</p>',
    cells: [
      { code: 'def limpar(texto):\n    return " ".join(texto.strip().lower().split())\n\ndef criar_slug(texto):\n    return limpar(texto).replace(" ", "-")\n\nprint(criar_slug("  Python   Intermediário  "))', output: 'python-intermediário' },
      { code: "def somar_taxa(preco):\n    total = preco + 4\n    return total\n\ntotal = 20\nprint(somar_taxa(8))\nprint(total)", output: "12\n20", comment: "# O total local da função é independente da variável definida fora." }
    ],
    mission: 'Separe a limpeza do nome completo e a montagem de uma saudação em duas funções pequenas.'
  },
  {
    id: 'funcoes_geradores',
    section: 'Funções e geradores',
    title: 'Geradores com yield',
    explanation: '<p><code>yield</code> produz um valor e pausa o gerador. Na próxima solicitação, ele continua de onde parou. Isso permite processar um valor por vez.</p><p>Use um gerador para percorrer os valores sob demanda. Se precisar acessá-los por índice ou reutilizá-los várias vezes, considere uma lista.</p><p>Na função de múltiplos abaixo, use uma base positiva. Com zero o contador não avança. Com uma base negativa, ele se afasta do limite positivo.</p>',
    cells: [
      { code: 'def multiplos(base, limite):\n    atual = base\n    while atual <= limite:\n        yield atual\n        atual += base\n\nprint(", ".join(map(str, multiplos(3, 12))))', output: '3, 6, 9, 12' },
      { code: "def etapas():\n    yield \"preparar\"\n    yield \"executar\"\n\nfluxo = etapas()\nprint(next(fluxo))\nprint(next(fluxo))", output: "preparar\nexecutar", comment: "# Cada next retoma o gerador até o próximo yield." }
    ],
    mission: 'Escreva um gerador que produza números pares até um limite, sem armazenar a sequência completa.'
  },
  {
    id: 'funcoes_iteradores_lazy',
    section: 'Funções e geradores',
    title: 'Iteradores e avaliação sob demanda',
    explanation: '<p>Uma sequência é iterável quando pode fornecer um iterador. O iterador entrega um valor de cada vez. Você também pode criar um fluxo com uma expressão geradora entre parênteses.</p><p><code>sum()</code> consome o fluxo sem criar uma lista intermediária. Depois que o iterador termina, crie outro se precisar percorrer os dados novamente.</p>',
    cells: [
      { code: 'quadrados = (n * n for n in range(1, 5))\ntotal = sum(quadrados)\nprint("Soma dos quadrados:", total)', output: 'Soma dos quadrados: 30' },
      { code: "it = iter([3, 6, 9])\nprint(next(it))\nprint(list(it))\nprint(list(it))", output: "3\n[6, 9]\n[]", comment: "# O primeiro next consome um item. Converter em lista consome o restante." }
    ],
    mission: 'Calcule a soma dos cubos de 1 a 10 com uma expressão geradora.'
  },
  {
    id: 'modulos_imports_biblioteca',
    section: 'Módulos e bibliotecas',
    title: 'Importar módulos da biblioteca padrão',
    explanation: '<p>Módulos reúnem ferramentas que você pode reaproveitar. A biblioteca padrão acompanha Python e já inclui módulos como <code>math</code>, <code>statistics</code>, <code>csv</code>, <code>json</code> e <code>pathlib</code>.</p><p>Você pode importar o módulo inteiro ou só os nomes de que precisa. Um apelido curto, como <code>stats</code>, ajuda quando combinado com um nome reconhecível.</p><p>Evite <code>import *</code>, que torna menos clara a origem dos nomes. Evite também dar a um arquivo local o nome de um módulo padrão, como <code>json.py</code>.</p>',
    cells: [
      { code: 'import statistics as stats\nimport math\n\nnotas = [7, 8, 10]\nprint("Média:", stats.mean(notas))\nprint("Arredondamento para cima:", math.ceil(4.2))', output: 'Média: 8.333333333333334\nArredondamento para cima: 5' },
      { code: "from statistics import median\n\nprint(median([2, 20, 3]))", output: "3", comment: "# Importar uma função específica permite chamá-la diretamente pelo nome." }
    ],
    mission: 'Use pathlib para montar um caminho e statistics para calcular a mediana de um conjunto de valores.'
  },
  {
    id: 'modulos_arquivo_local',
    section: 'Módulos e bibliotecas',
    title: 'Criar e importar um módulo local no Colab',
    explanation: '<p>Python pode importar um arquivo <code>.py</code> quando a pasta está no seu caminho de busca. No notebook, também é possível manter as funções em uma célula executada antes das que as utilizam.</p><p>Na demonstração, criamos o módulo em uma pasta temporária. A célula acrescenta a pasta ao caminho de importação, usa a função e depois restaura o caminho. Execute a célula inteira.</p><p>Arquivos do disco local do Colab são temporários. Guarde uma cópia em local persistente se precisar reutilizar o módulo em outra sessão.</p>',
    cells: [
      { code: 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport sys\nimport importlib\n\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / "calculos_aula.py"\n    arquivo.write_text("def dobro(valor):\\n    return valor * 2\\n", encoding="utf-8")\n    sys.path.insert(0, pasta)\n    modulo = importlib.import_module("calculos_aula")\n    print("Dobro:", modulo.dobro(6))\n    sys.path.remove(pasta)\n    del sys.modules["calculos_aula"]', output: 'Dobro: 12' },
      { code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / \"conversoes.py\"\n    arquivo.write_text(\"fator = 100\\n\", encoding=\"utf-8\")\n    print(arquivo.name, arquivo.read_text(encoding=\"utf-8\").strip())", output: "conversoes.py fator = 100", comment: "# O arquivo .py é texto. Python só executa suas instruções quando ele é carregado." }
    ],
    mission: 'Crie um módulo temporário com uma função para calcular desconto e importe a função no notebook.'
  },
  {
    id: 'modulos_pacotes_dependencias',
    section: 'Módulos e bibliotecas',
    title: 'Dependências e %pip no Colab',
    explanation: '<p>O ambiente do Colab inclui Python e alguns pacotes. A lista e as versões podem mudar. Confira se a dependência está disponível antes de usar.</p><p>No Colab, reserve uma célula de preparação para <code>%pip install nome-do-pacote</code> quando uma dependência estiver faltando. Depois importe o pacote em outra célula.</p><p>Se o runtime for descartado, as instalações locais podem desaparecer. Registre nome e versão do pacote e consulte sua documentação. Os exemplos abaixo usam somente a biblioteca padrão.</p>',
    cells: [
      { code: 'from pathlib import Path\n\nprint("pathlib disponível:", Path("amostra.txt").name)', output: 'pathlib disponível: amostra.txt' },
      { code: "from importlib.metadata import PackageNotFoundError, version\n\ntry:\n    versao = version(\"pip\")\nexcept PackageNotFoundError:\n    print(\"pip não encontrado\")\nelse:\n    print(\"Versão encontrada:\", bool(versao))", output: "Versão encontrada: True", comment: "# No Colab, uma instalação disponível pode ser identificada pelo seu metadado. A versão exata depende do ambiente.", outputLabel: "Uma saída possível" }
    ],
    mission: 'Escolha uma biblioteca externa necessária para seu trabalho, registre a versão pretendida e descreva em uma célula Markdown que ela deve ser instalada separadamente com %pip.'
  },
  {
    id: 'modulos_reprodutibilidade',
    section: 'Módulos e bibliotecas',
    title: 'Registrar versões e sementes',
    explanation: '<p>Para outra pessoa reproduzir seu resultado, registre os dados de entrada, os parâmetros e as versões. Se você fez um sorteio, registre também a semente.</p><p>Uma semente fixa repete a sequência quando o gerador, as chamadas e o ambiente são equivalentes. Mudanças de algoritmo ou de versão podem mudar o resultado.</p><p>Um gerador local, como <code>random.Random(42)</code>, mantém estado próprio. Use-o para evitar que sorteios de outras células alterem sua sequência.</p>',
    cells: [
      { code: 'import random\n\nrng = random.Random(42)\namostra = [rng.randint(1, 10) for _ in range(4)]\nprint("Semente: 42")\nprint("Amostra:", ", ".join(map(str, amostra)))', output: 'Semente: 42\nAmostra: 2, 1, 5, 4', outputLabel: 'Uma saída possível' },
      { code: "from random import Random\n\nprimeiro = Random(19)\nsegundo = Random(19)\na = [primeiro.randint(1, 6) for _ in range(3)]\nb = [segundo.randint(1, 6) for _ in range(3)]\nprint(a == b)", output: "True", comment: "# Mesma semente e mesmas chamadas no mesmo ambiente geram a mesma sequência.", outputLabel: "Saída da comparação" }
    ],
    mission: 'Execute um gerador duas vezes com a mesma semente, registre os valores e depois altere a semente.'
  },
  {
    id: 'excecoes_tratar',
    section: 'Exceções e arquivos',
    title: 'Tratar exceções específicas',
    explanation: '<p>Uma exceção informa que Python não concluiu uma operação. Capture o erro que você sabe tratar. Para uma conversão inválida com <code>int()</code>, trate <code>ValueError</code> e explique como corrigir a entrada.</p><p>O bloco <code>else</code> roda quando o <code>try</code> termina sem exceção. Use <code>finally</code> para ações que precisam ocorrer em qualquer caminho, como a limpeza de um recurso.</p>',
    cells: [
      { code: 'entrada = "doze"\ntry:\n    quantidade = int(entrada)\nexcept ValueError:\n    print("A quantidade precisa ser um número inteiro.")\nelse:\n    print("Quantidade:", quantidade)', output: 'A quantidade precisa ser um número inteiro.' },
      { code: "for entrada in (\"12\", \"doze\"):\n    try:\n        valor = int(entrada)\n    except ValueError:\n        print(\"Entrada inválida\")\n    else:\n        print(\"Dobro:\", valor * 2)", output: "Dobro: 24\nEntrada inválida", comment: "# else roda só quando a conversão termina sem erro." }
    ],
    mission: 'Trate uma conversão de preço inválida com uma mensagem que informe o formato aceito.'
  },
  {
    id: 'excecoes_validar',
    section: 'Exceções e arquivos',
    title: 'Validar dados e levantar erros',
    explanation: '<p>Valide uma entrada antes de usá-la em uma operação. Por exemplo, recuse um estoque negativo. Use <code>raise</code> para interromper a função e explicar a regra violada.</p><p>Aplique as verificações quando os dados chegam de uma pessoa ou de um arquivo. Mantenha as regras essenciais também perto da operação que depende delas.</p>',
    cells: [
      { code: 'def validar_estoque(quantidade):\n    if quantidade < 0:\n        raise ValueError("O estoque não pode ser negativo.")\n    return quantidade\n\nfor valor in (3, -1):\n    try:\n        print("Estoque:", validar_estoque(valor))\n    except ValueError as erro:\n        print("Entrada inválida:", erro)', output: 'Estoque: 3\nEntrada inválida: O estoque não pode ser negativo.' },
      { code: "def validar_titulo(titulo):\n    titulo = titulo.strip()\n    if not titulo:\n        raise ValueError(\"Título obrigatório\")\n    return titulo\n\nprint(validar_titulo(\"  Lua  \"))", output: "Lua", comment: "# Remover os espaços antes da verificação evita aceitar um título só de espaços." }
    ],
    mission: 'Valide uma quantidade de páginas e rejeite valores que sejam zero ou negativos.'
  },
  {
    id: 'excecoes_pathlib_utf8',
    section: 'Exceções e arquivos',
    title: 'Ler e escrever arquivos com pathlib',
    explanation: '<p>Use <code>Path</code> para montar caminhos. Na leitura e escrita de texto, declare UTF-8 para manter acentos. Abrir o arquivo dentro de <code>with</code> garante seu fechamento.</p><p><code>write_text()</code> substitui o conteúdo anterior. Para acrescentar linhas, abra no modo <code>a</code>. Nesta demonstração, a pasta temporária é removida ao final.</p>',
    cells: [
      { code: 'from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / "notas.txt"\n    caminho.write_text("Estudando Python\\n", encoding="utf-8")\n    texto = caminho.read_text(encoding="utf-8").strip()\n    print("Arquivo:", caminho.name)\n    print("Conteúdo:", texto)', output: 'Arquivo: notas.txt\nConteúdo: Estudando Python' },
      { code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / \"registro.txt\"\n    arquivo.write_text(\"Início\\n\", encoding=\"utf-8\")\n    with arquivo.open(\"a\", encoding=\"utf-8\") as notas:\n        notas.write(\"Revisão\\n\")\n    print(arquivo.read_text(encoding=\"utf-8\").splitlines())", output: "['Início', 'Revisão']", comment: "# O modo a acrescenta no fim. O bloco with fecha o arquivo." }
    ],
    mission: 'Grave duas linhas em um arquivo temporário e leia o conteúdo de volta usando UTF-8.'
  },
  {
    id: 'excecoes_csv',
    section: 'Exceções e arquivos',
    title: 'Ler CSV por cabeçalhos',
    explanation: '<p>CSV guarda uma tabela em texto. Use o módulo <code>csv</code> para entender separadores e aspas. Dividir uma linha a cada vírgula quebraria títulos como “Sol, Lua”.</p><p><code>DictReader</code> liga cada valor ao cabeçalho de sua coluna. Os campos chegam como texto. Converta e valide números antes de calcular.</p>',
    cells: [
      { code: 'import csv\nfrom io import StringIO\n\ntexto = "titulo,ano\\nPython em prática,2024\\nDados claros,2023\\n"\nlinhas = list(csv.DictReader(StringIO(texto)))\nanos = [int(livro["ano"]) for livro in linhas]\nprint("Livros:", len(linhas))\nprint("Ano mais recente:", max(anos))', output: 'Livros: 2\nAno mais recente: 2024' },
      { code: "import csv\nfrom io import StringIO\n\ntexto = 'titulo,ano\\n\"Sol, Lua\",2024\\n'\nregistro = next(csv.DictReader(StringIO(texto)))\nprint(registro[\"titulo\"])\nprint(int(registro[\"ano\"]) + 1)", output: "Sol, Lua\n2025", comment: "# As aspas preservam a vírgula dentro de um único campo." }
    ],
    mission: 'Monte dados CSV didáticos com título e ano, leia com DictReader e converta os anos para inteiros.'
  },
  {
    id: 'excecoes_json',
    section: 'Exceções e arquivos',
    title: 'Persistir estruturas com JSON',
    explanation: '<p>JSON representa listas, registros, textos, números, booleanos e valores nulos. Use <code>json.dumps()</code> e <code>json.loads()</code> para converter entre texto e objetos Python.</p><p>Em arquivos abertos, use <code>json.dump()</code> para gravar e <code>json.load()</code> para ler. Valide os campos que vierem de fora.</p><p>Os exemplos não gravam arquivos. Ao salvar no Colab, baixe uma cópia ou use um caminho persistente se precisar do resultado após encerrar a sessão.</p>',
    cells: [
      { code: 'import json\n\nlivros = [{"titulo": "Python em prática", "ano": 2024}]\ntexto = json.dumps(livros, ensure_ascii=False)\ncarregados = json.loads(texto)\nprint("JSON:", texto)\nprint("Título carregado:", carregados[0]["titulo"])', output: 'JSON: [{"titulo": "Python em prática", "ano": 2024}]\nTítulo carregado: Python em prática' },
      { code: "import json\n\nregistro = json.loads('{\"ativo\": true, \"ano\": null}')\nprint(registro[\"ativo\"] is True)\nprint(registro[\"ano\"] is None)", output: "True\nTrue", comment: "# Ao carregar JSON, true vira True e null vira None." }
    ],
    mission: 'Serialize uma lista de três registros para JSON, carregue-a de volta e valide se cada registro contém título.'
  },
  {
    id: 'excecoes_drive_upload',
    section: 'Exceções e arquivos',
    title: 'Arquivos enviados e acesso ao Google Drive',
    explanation: '<p>Um arquivo enviado ao Colab fica no disco temporário do runtime. Já a montagem conecta o Drive autorizado a uma pasta, normalmente <code>/content/drive</code>. O caminho para Meus arquivos costuma incluir <code>MyDrive</code>.</p><p>Ao autorizar a montagem, o código do notebook pode acessar os arquivos permitidos. Revise o código e evite mostrar dados privados na saída.</p><p>Antes de ler, confira o caminho e se o arquivo está lá. Os exemplos ilustram essas duas etapas sem abrir uma conta.</p>',
    cells: [
      { code: 'from pathlib import PurePosixPath\n\nbase = PurePosixPath("/content/drive/MyDrive/dados_aula")\ncsv_exemplo = base / "itens.csv"\nprint("Pasta:", base)\nprint("Nome esperado:", csv_exemplo.name)', output: 'Pasta: /content/drive/MyDrive/dados_aula\nNome esperado: itens.csv' },
      { code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"itens.csv\"\n    print(\"Arquivo disponível?\", caminho.is_file())", output: "Arquivo disponível? False", comment: "# A checagem antes da leitura permite explicar que falta enviar o arquivo." }
    ],
    mission: 'Escreva uma célula Markdown com o caminho do arquivo que pretende usar e acrescente uma verificação de existência antes da leitura.'
  },
  {
    id: 'objetos_classes',
    section: 'Orientação a objetos',
    title: 'Classes descrevem objetos do domínio',
    explanation: '<p>Uma classe é o molde. A instância é um objeto feito com esse molde. Ela pode guardar valores diferentes dos de outra instância da mesma classe.</p><p>No primeiro exemplo, <code>pass</code> indica que o molde ainda não tem detalhes. Compare duas instâncias novas e depois dois nomes apontando para uma mesma instância.</p><p>Use uma classe quando dados e ações pertencerem a um conceito. Para tarefas pequenas, funções e dicionários também servem.</p>',
    cells: [
      { code: 'class Livro:\n    pass\n\nprimeiro = Livro()\nsegundo = Livro()\nprint("Tipo:", type(primeiro).__name__)\nprint("São o mesmo objeto?", primeiro is segundo)', output: 'Tipo: Livro\nSão o mesmo objeto? False' },
      { code: "class Caderno:\n    pass\n\nprimeiro = Caderno()\nalias = primeiro\nprint(primeiro is alias)\nprint(isinstance(alias, Caderno))", output: "True\nTrue", comment: "# Dois nomes podem apontar para a mesma instância." }
    ],
    mission: 'Liste os dados e ações que fariam parte de um objeto Livro em um catálogo.'
  },
  {
    id: 'objetos_init_metodos',
    section: 'Orientação a objetos',
    title: 'Inicialização, atributos e métodos',
    explanation: '<p><code>__init__()</code> prepara cada instância. <code>self</code> aponta para aquele objeto, então <code>self.titulo = titulo</code> guarda um título nele.</p><p>Um método é uma função da classe. Ele pode ler ou alterar os atributos daquele objeto. Valide os dados na criação ou antes de alterar o estado.</p>',
    cells: [
      { code: 'class Livro:\n    def __init__(self, titulo, autor):\n        self.titulo = titulo\n        self.autor = autor\n\n    def descricao(self):\n        return self.titulo + ", de " + self.autor\n\nlivro = Livro("Dados claros", "Lia")\nprint(livro.descricao())', output: 'Dados claros, de Lia' },
      { code: "class Placar:\n    def __init__(self, pontos):\n        self.pontos = pontos\n\n    def somar(self, valor):\n        self.pontos += valor\n\na = Placar(2)\nb = Placar(8)\na.somar(3)\nprint(a.pontos, b.pontos)", output: "5 8", comment: "# Alterar a primeira instância não muda o atributo da segunda." }
    ],
    mission: 'Acrescente ano de publicação e um método que devolva a descrição completa do livro.'
  },
  {
    id: 'objetos_dataclass',
    section: 'Orientação a objetos',
    title: 'Dataclasses para classes de dados',
    explanation: '<p>Uma <code>dataclass</code> gera métodos comuns, como a inicialização, a partir dos campos declarados. As anotações descrevem o formato dos campos. Elas não validam os valores durante a execução.</p><p>Se um campo é uma lista, use <code>field(default_factory=list)</code>. A fábrica cria uma lista nova por instância.</p>',
    cells: [
      { code: 'from dataclasses import dataclass, field\n\n@dataclass\nclass Livro:\n    titulo: str\n    ano: int\n    etiquetas: list[str] = field(default_factory=list)\n\nlivro = Livro("Python prático", 2024)\nprint(livro.titulo, livro.ano, len(livro.etiquetas))', output: 'Python prático 2024 0' },
      { code: "from dataclasses import dataclass, field\n\n@dataclass\nclass Ficha:\n    temas: list[str] = field(default_factory=list)\n\na, b = Ficha(), Ficha()\na.temas.append(\"dados\")\nprint(a.temas, b.temas)", output: "['dados'] []", comment: "# A fábrica cria uma lista independente para cada instância." }
    ],
    mission: 'Modele uma dataclass Emprestimo com pessoa, livro e data de devolução, escolhendo tipos claros.'
  },
  {
    id: 'objetos_invariantes_property',
    section: 'Orientação a objetos',
    title: 'Propriedades e regras de estado',
    explanation: '<p>Uma invariante é uma regra que precisa valer sempre. Por exemplo, o estoque precisa ficar em zero ou acima. Valide a retirada antes de subtrair.</p><p>O sublinhado em <code>_quantidade</code> indica que o atributo é interno por convenção. <code>@property</code> permite oferecer uma forma controlada de ler o saldo.</p>',
    cells: [
      { code: 'class Estoque:\n    def __init__(self, quantidade=0):\n        if quantidade < 0:\n            raise ValueError("Estoque inicial inválido.")\n        self._quantidade = quantidade\n\n    @property\n    def quantidade(self):\n        return self._quantidade\n\n    def retirar(self, quantidade):\n        if quantidade < 0 or quantidade > self._quantidade:\n            raise ValueError("Quantidade indisponível.")\n        self._quantidade -= quantidade\n\nestoque = Estoque(5)\nestoque.retirar(2)\nprint("Disponível:", estoque.quantidade)', output: 'Disponível: 3' },
      { code: "class Estoque:\n    def __init__(self):\n        self._quantidade = 3\n\n    @property\n    def quantidade(self):\n        return self._quantidade\n\n    def retirar(self, unidades):\n        if unidades < 0 or unidades > self._quantidade:\n            raise ValueError(\"Retirada inválida\")\n        self._quantidade -= unidades\n\nestoque = Estoque()\ntry:\n    estoque.retirar(4)\nexcept ValueError as erro:\n    print(erro)\nprint(estoque.quantidade)", output: "Retirada inválida\n3", comment: "# A validação ocorre antes da mudança e mantém a quantidade original." }
    ],
    mission: 'Implemente uma operação de retirada que rejeite quantidade negativa ou maior que o saldo.'
  },
  {
    id: 'objetos_composicao',
    section: 'Orientação a objetos',
    title: 'Composição para representar relações',
    explanation: '<p>Use composição quando um objeto contém ou referencia outro. Um catálogo guarda livros. Um empréstimo tem um livro e acrescenta dados da retirada.</p><p>Cada objeto mantém sua função. O livro sabe seu título. O catálogo decide como reunir os livros. Essa separação evita criar uma hierarquia só para expressar a relação.</p>',
    cells: [
      { code: 'class Livro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\nclass Catalogo:\n    def __init__(self):\n        self.livros = []\n\n    def adicionar(self, livro):\n        self.livros.append(livro)\n\ncatalogo = Catalogo()\ncatalogo.adicionar(Livro("Python prático"))\nprint("Livros no catálogo:", len(catalogo.livros))', output: 'Livros no catálogo: 1' },
      { code: "from dataclasses import dataclass\n\n@dataclass\nclass Livro:\n    titulo: str\n\n@dataclass\nclass Emprestimo:\n    livro: Livro\n    dias: int\n\nregistro = Emprestimo(Livro(\"Lua\"), 7)\nprint(registro.livro.titulo, registro.dias)", output: "Lua 7", comment: "# O empréstimo tem um livro e acrescenta os dados da relação." }
    ],
    mission: 'Crie um catálogo que componha uma lista de livros e encontre um registro pelo título.'
  },
  {
    id: 'objetos_polimorfismo',
    section: 'Orientação a objetos',
    title: 'Polimorfismo com comportamento comum',
    explanation: '<p>Polimorfismo é usar a mesma operação em tipos diferentes. Um livro e uma revista podem ter o método <code>resumo()</code>, cada um com sua própria resposta.</p><p>O laço chama <code>resumo()</code> sem comparar classes. Uma classe base pode explicitar uma operação comum quando a relação entre os tipos fizer sentido.</p>',
    cells: [
      { code: 'class Livro:\n    def resumo(self):\n        return "Tipo: livro"\n\nclass Revista:\n    def resumo(self):\n        return "Tipo: revista"\n\nmidias = [Livro(), Revista()]\nfor midia in midias:\n    print(midia.resumo())', output: 'Tipo: livro\nTipo: revista' },
      { code: "class Texto:\n    def tamanho(self):\n        return 4\n\nclass Audio:\n    def tamanho(self):\n        return 6\n\ndef total_mb(arquivos):\n    return sum(arquivo.tamanho() for arquivo in arquivos)\n\nprint(total_mb([Texto(), Audio()]))", output: "10", comment: "# A função usa tamanho() em ambos os tipos sem testar suas classes." }
    ],
    mission: 'Crie dois tipos de mídia que implementem resumo e percorra ambos sem testar seus tipos.'
  },
  {
    id: 'qualidade_tipos_docs',
    section: 'Qualidade e testes',
    title: 'Anotações de tipo e documentação',
    explanation: '<p>Anotações como <code>notas: list[float]</code> descrevem o que uma função espera. Ferramentas conseguem usar essas informações para apontar inconsistências. O interpretador não aplica a regra sozinho.</p><p>Uma docstring registra o propósito e detalhes que o nome não conta. Informe unidades, formato do resultado e exceções esperadas quando ajudarem quem chama a função.</p>',
    cells: [
      { code: 'def calcular_media(notas: list[float]) -> float:\n    """Retorna a média de uma sequência não vazia de notas."""\n    if not notas:\n        raise ValueError("Informe ao menos uma nota.")\n    return sum(notas) / len(notas)\n\nprint("Média:", calcular_media([7.0, 9.0]))', output: 'Média: 8.0' },
      { code: "def duplicar(quantidade: int) -> int:\n    \"\"\"Duplica uma quantidade inteira.\"\"\"\n    return quantidade * 2\n\nprint(duplicar.__doc__)\nprint(duplicar(3))", output: "Duplica uma quantidade inteira.\n6", comment: "# A docstring guarda a descrição consultável da função." }
    ],
    mission: 'Acrescente tipos e uma docstring a uma função de preço, incluindo a regra de validação.'
  },
  {
    id: 'qualidade_assert',
    section: 'Qualidade e testes',
    title: 'Testes rápidos com assert',
    explanation: '<p><code>assert</code> confere uma condição e interrompe a execução se ela for falsa. Use em verificações de desenvolvimento, incluindo valores nos limites.</p><p>Um bom caso informa entrada, expectativa e regra. Para reunir muitos casos, use <code>unittest</code>. Para validar entradas reais, faça a checagem no código da operação.</p>',
    cells: [
      { code: 'def aplicar_desconto(preco, percentual):\n    if preco < 0 or not 0 <= percentual <= 100:\n        raise ValueError("Preço ou percentual inválido.")\n    return preco * (1 - percentual / 100)\n\nassert aplicar_desconto(100, 10) == 90\nassert aplicar_desconto(50, 0) == 50\nprint("Verificações concluídas.")', output: 'Verificações concluídas.' },
      { code: "def cabe(altura):\n    return 20 <= altura <= 35\n\nassert cabe(20)\nassert cabe(35)\nassert not cabe(36)\nprint(\"Limites conferidos\")", output: "Limites conferidos", comment: "# Conferir a fronteira ajuda a detectar a troca acidental de <= por <." }
    ],
    mission: 'Escreva asserts para o caso comum, para desconto zero e para entrada inválida.'
  },
  {
    id: 'qualidade_unittest',
    section: 'Qualidade e testes',
    title: 'Organizar testes com unittest',
    explanation: '<p>Uma classe <code>TestCase</code> reúne métodos de teste. Cada método verifica um comportamento, como uma busca bem-sucedida ou uma exceção esperada.</p><p>Nos exemplos, <code>TextTestRunner</code> executa a suíte e <code>StringIO</code> recebe o relatório. <code>wasSuccessful()</code> diz se os casos passaram.</p><p>Separe a busca de <code>input()</code> e <code>print()</code>. Assim, o teste fornece dados e termo diretamente e compara o retorno.</p>',
    cells: [
      { code: 'import unittest\nfrom io import StringIO\n\ndef buscar_por_titulo(livros, trecho):\n    termo = trecho.casefold()\n    return [livro for livro in livros if termo in livro["titulo"].casefold()]\n\nclass TestBusca(unittest.TestCase):\n    def test_ignora_maiusculas(self):\n        dados = [{"titulo": "Python prático"}]\n        self.assertEqual(len(buscar_por_titulo(dados, "PYTHON")), 1)\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TestBusca)\nresultado = unittest.TextTestRunner(verbosity=0, stream=StringIO()).run(suite)\nprint("Testes aprovados:", resultado.wasSuccessful())', output: 'Testes aprovados: True' },
      { code: "import unittest\nfrom io import StringIO\n\nclass TesteConversao(unittest.TestCase):\n    def test_texto_invalido(self):\n        with self.assertRaises(ValueError):\n            int(\"dez\")\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TesteConversao)\nresultado = unittest.TextTestRunner(stream=StringIO()).run(suite)\nprint(resultado.wasSuccessful())", output: "True", comment: "# assertRaises declara que a exceção prevista faz parte do comportamento." }
    ],
    mission: 'Escreva um caso de teste para busca sem diferenciar caixa e outro para uma consulta sem resultados.'
  },
  {
    id: 'qualidade_debug_logging',
    section: 'Qualidade e testes',
    title: 'Depurar com método e registrar eventos',
    explanation: '<p>Reproduza a falha e leia a mensagem completa. Depois reduza a entrada até achar o menor caso que ainda falha. No Colab, confira a sequência das células e use o depurador quando disponível.</p><p><code>logging</code> registra eventos em níveis como INFO, WARNING e ERROR. Configure a saída e registre o evento necessário para entender o que aconteceu.</p>',
    cells: [
      { code: 'import logging\nfrom io import StringIO\n\nbuffer = StringIO()\nlogger = logging.Logger("catalogo_aula", level=logging.INFO)\nhandler = logging.StreamHandler(buffer)\nhandler.setFormatter(logging.Formatter("%(levelname)s: %(message)s"))\nlogger.addHandler(handler)\nlogger.info("Catálogo carregado")\nlogger.warning("Um registro não tinha ano")\nprint(buffer.getvalue().strip())', output: 'INFO: Catálogo carregado\nWARNING: Um registro não tinha ano' },
      { code: "import logging\nfrom io import StringIO\n\nsaida = StringIO()\nlogger = logging.Logger(\"aula\", level=logging.WARNING)\nlogger.addHandler(logging.StreamHandler(saida))\nlogger.info(\"Busca iniciada\")\nlogger.warning(\"Campo ausente\")\nprint(saida.getvalue().strip())", output: "Campo ausente", comment: "# O nível WARNING filtra mensagens mais leves como INFO." }
    ],
    mission: 'Registre o início de uma operação em INFO e uma falha de leitura tratada em ERROR.'
  },
  {
    id: 'qualidade_legibilidade',
    section: 'Qualidade e testes',
    title: 'Legibilidade, células e refatoração',
    explanation: '<p>Use nomes específicos e mantenha uma tarefa principal em cada função ou célula. Explique pergunta, método e conclusão em Markdown.</p><p>Refatorar é reorganizar o código mantendo o comportamento. Separe etapas, execute o trecho que mudou e confira se as entradas relevantes ainda produzem a mesma saída.</p>',
    cells: [
      { code: 'def calcular_total(precos):\n    """Soma os preços de uma sequência de itens."""\n    return sum(precos)\n\nprint("Total:", calcular_total([12.5, 3.0]))', output: 'Total: 15.5' },
      { code: "def total_com_taxa(precos, taxa):\n    subtotal = sum(precos)\n    return subtotal + taxa\n\nantes = sum([10, 5]) + 2\ndepois = total_com_taxa([10, 5], 2)\nprint(antes == depois)", output: "True", comment: "# Comparar versões ajuda a manter a regra durante a reorganização." }
    ],
    mission: 'Divida uma célula longa em etapas nomeadas e troque variáveis genéricas por nomes que expressem a intenção.'
  },
  {
    id: 'qualidade_revisao_notebook',
    section: 'Qualidade e testes',
    title: 'Revisar e compartilhar um notebook',
    explanation: '<p>Reinicie o runtime e execute todas as células em ordem. Isso revela trechos que dependiam de variáveis antigas ou que ainda mostram uma saída desatualizada.</p><p>Registre título, objetivo, origem dos dados, decisões, limitações e conclusão. Confira permissões e remova credenciais ou dados privados antes de compartilhar.</p><p>A pessoa recebe acesso ao documento conforme as permissões. Arquivos temporários precisam ser disponibilizados à parte para que ela refaça o trabalho.</p>',
    cells: [
      { code: 'etapas = ["reiniciar runtime", "executar tudo", "revisar saídas", "conferir permissões"]\nfor numero, etapa in enumerate(etapas, start=1):\n    print(numero, etapa)', output: '1 reiniciar runtime\n2 executar tudo\n3 revisar saídas\n4 conferir permissões' },
      { code: "secoes = {\"objetivo\", \"método\", \"conclusão\"}\nnecessarias = {\"objetivo\", \"método\", \"conclusão\", \"limitações\"}\nprint(sorted(necessarias - secoes))", output: "['limitações']", comment: "# Uma checklist explicita o que precisa ser revisado antes da entrega." }
    ],
    mission: 'Crie uma lista de revisão do seu notebook e execute o documento inteiro com o runtime reiniciado.'
  },
  {
    id: 'projeto_especificacao_modelo',
    section: 'Projeto integrador',
    title: 'Projeto: definir o catálogo de livros',
    explanation: '<p>Vamos montar um catálogo fictício. Comece com registros em memória. Depois acrescente cadastro, busca, gravação e testes.</p><p>Defina identificador, título, autor e ano como campos obrigatórios. Mostre exemplos de registros e anote o significado dos campos.</p><p>No seu notebook, rode as etapas em ordem para reconstruir as variáveis depois de reiniciar. Os exemplos usam conjuntos pequenos de dados para facilitar a conferência.</p>',
    cells: [
      { code: 'livros = [\n    {"id": 1, "titulo": "Python prático", "autor": "Lia", "ano": 2024},\n    {"id": 2, "titulo": "Dados claros", "autor": "Caio", "ano": 2022},\n]\nprint("Registros iniciais:", len(livros))\nprint("Campos:", ", ".join(livros[0].keys()))', output: 'Registros iniciais: 2\nCampos: id, titulo, autor, ano' },
      { code: "obrigatorios = {\"id\", \"titulo\", \"autor\", \"ano\"}\nlivro = {\"id\": 3, \"titulo\": \"Lua\", \"ano\": 2025}\nprint(sorted(obrigatorios - livro.keys()))", output: "['autor']", comment: "# A diferença mostra quais campos precisam ser preenchidos." }
    ],
    mission: 'Defina o formato dos registros e acrescente pelo menos dois livros fictícios ao catálogo.'
  },
  {
    id: 'projeto_catalogo_operacoes',
    section: 'Projeto integrador',
    title: 'Projeto: adicionar e listar registros',
    explanation: '<p>Coloque o cadastro e a apresentação em funções separadas. A função de cadastro valida os campos antes de inserir. A listagem retorna os títulos e deixa os registros intactos.</p><p>Os exemplos podem ser executados isoladamente. No seu notebook, use as funções com o catálogo criado na etapa anterior. Um identificador repetido também precisa de uma regra clara.</p>',
    cells: [
      { code: 'def adicionar(livros, identificador, titulo, autor, ano):\n    if not titulo.strip() or not autor.strip():\n        raise ValueError("Título e autor são obrigatórios.")\n    livros.append({"id": identificador, "titulo": titulo.strip(), "autor": autor.strip(), "ano": ano})\n\ndef listar(livros):\n    return [livro["titulo"] for livro in livros]\n\ncatalogo = []\nadicionar(catalogo, 1, "Python prático", "Lia", 2024)\nprint(", ".join(listar(catalogo)))', output: 'Python prático' },
      { code: "catalogo = [{\"id\": 1, \"titulo\": \"Lua\"}]\nnovo = {\"id\": 1, \"titulo\": \"Sol\"}\nif any(livro[\"id\"] == novo[\"id\"] for livro in catalogo):\n    print(\"ID já existe\")\nelse:\n    catalogo.append(novo)\nprint(len(catalogo))", output: "ID já existe\n1", comment: "# Verificar o identificador antes de inserir mantém os registros distintos." }
    ],
    mission: 'Implemente adicionar e listar no seu notebook, garantindo que título e autor não sejam vazios.'
  },
  {
    id: 'projeto_catalogo_busca_relatorio',
    section: 'Projeto integrador',
    title: 'Projeto: busca e relatório',
    explanation: '<p>Use <code>casefold()</code> no termo e no título para buscar sem diferenciar caixa. Preserve o texto original na hora de mostrar os resultados.</p><p>Num relatório, filtre primeiro o que responde à pergunta. Depois escolha os campos e a ordem de apresentação. Manter a lógica separada facilita reutilizá-la em outras células.</p>',
    cells: [
      { code: 'livros = [\n    {"titulo": "Python prático", "ano": 2024},\n    {"titulo": "Dados claros", "ano": 2022},\n    {"titulo": "Python para todos", "ano": 2021},\n]\ntermo = "PYTHON".casefold()\nresultado = [livro for livro in livros if termo in livro["titulo"].casefold()]\nresultado = sorted(resultado, key=lambda livro: livro["ano"])\nfor livro in resultado:\n    print(livro["ano"], livro["titulo"])', output: '2021 Python para todos\n2024 Python prático' },
      { code: "livros = [{\"titulo\": \"Lua\", \"ano\": 2021}, {\"titulo\": \"Sol\", \"ano\": 2025}]\nrecentes = [livro[\"titulo\"] for livro in livros if livro[\"ano\"] >= 2024]\nprint(recentes)", output: "['Sol']", comment: "# Aplique o filtro antes de escolher os campos que aparecem no relatório." }
    ],
    mission: 'Adicione busca por título e um relatório de livros ordenados por ano.'
  },
  {
    id: 'projeto_persistencia',
    section: 'Projeto integrador',
    title: 'Projeto: salvar e carregar JSON',
    explanation: '<p>Persistir é gravar dados para usar depois. Converta a lista em JSON, grave e confira se a leitura recupera os mesmos valores.</p><p>Na primeira execução, um arquivo ausente pode representar um catálogo vazio. Um arquivo existente com JSON inválido pede investigação antes de gravar por cima.</p><p>Os exemplos usam uma pasta temporária. Baixe uma cópia ou grave em um local persistente se quiser manter seu próprio catálogo.</p>',
    cells: [
      { code: 'import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nlivros = [{"id": 1, "titulo": "Python prático", "ano": 2024}]\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / "catalogo.json"\n    caminho.write_text(json.dumps(livros, ensure_ascii=False, indent=2), encoding="utf-8")\n    recuperados = json.loads(caminho.read_text(encoding="utf-8"))\n    print("Arquivo:", caminho.name)\n    print("Registros recuperados:", len(recuperados))\n    print("Título:", recuperados[0]["titulo"])', output: 'Arquivo: catalogo.json\nRegistros recuperados: 1\nTítulo: Python prático' },
      { code: "import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"catalogo.json\"\n    try:\n        livros = json.loads(caminho.read_text(encoding=\"utf-8\"))\n    except FileNotFoundError:\n        livros = []\n    print(\"Catálogo inicial:\", livros)", output: "Catálogo inicial: []", comment: "# Arquivo ausente permite iniciar do zero. Um JSON inválido exige outro tratamento." }
    ],
    mission: 'Implemente salvar e carregar seu catálogo em JSON e defina como tratar arquivo ausente ou corrompido.'
  },
  {
    id: 'projeto_testes_fechamento',
    section: 'Projeto integrador',
    title: 'Projeto: validar, testar e concluir',
    explanation: '<p>Confira operações comuns, limites e dados inválidos. O exemplo completo valida, cadastra, lista, busca e salva o catálogo. Use <code>assert</code> para registrar o que espera de cada regra.</p><p>Troque os livros fictícios e anote o resultado esperado. Tente buscar um título ausente ou cadastrar um livro sem título. A gravação do exemplo fica em uma pasta temporária.</p><p>Antes de compartilhar, reinicie o runtime e rode as células em ordem. Registre objetivo, decisões, limitações e modo de execução. Use dados fictícios em exemplos públicos.</p>',
    cells: [
      { code: 'import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ndef validar_livro(livro):\n    campos = ("id", "titulo", "autor", "ano")\n    if any(campo not in livro for campo in campos):\n        raise ValueError("Registro incompleto.")\n    if not livro["titulo"].strip() or not livro["autor"].strip():\n        raise ValueError("Título e autor são obrigatórios.")\n\ndef adicionar(livros, livro):\n    validar_livro(livro)\n    livros.append(livro)\n\ndef listar_titulos(livros):\n    ordenados = sorted(livros, key=lambda livro: livro["titulo"].casefold())\n    return [livro["titulo"] for livro in ordenados]\n\ndef buscar_por_titulo(livros, trecho):\n    termo = trecho.casefold()\n    return [livro for livro in livros if termo in livro["titulo"].casefold()]\n\ncatalogo = []\nadicionar(catalogo, {"id": 1, "titulo": "Python prático", "autor": "Lia", "ano": 2024})\nadicionar(catalogo, {"id": 2, "titulo": "Dados claros", "autor": "Caio", "ano": 2022})\nassert len(catalogo) == 2\ntry:\n    adicionar(catalogo, {"id": 3, "titulo": "", "autor": "Bia", "ano": 2025})\nexcept ValueError as erro:\n    print("Cadastro recusado:", erro)\n\nresultado = buscar_por_titulo(catalogo, "PYTHON")\nassert len(resultado) == 1\nsem_resultado = buscar_por_titulo(catalogo, "estatística")\nprint("Livros cadastrados:", len(catalogo))\nprint("Catálogo:", ", ".join(listar_titulos(catalogo)))\nprint("Busca por PYTHON:", resultado[0]["titulo"])\nprint("Busca sem resultado:", len(sem_resultado))\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / "catalogo.json"\n    caminho.write_text(json.dumps(catalogo, ensure_ascii=False, indent=2), encoding="utf-8")\n    recuperados = json.loads(caminho.read_text(encoding="utf-8"))\n    print("Registros recuperados:", len(recuperados))', output: 'Cadastro recusado: Título e autor são obrigatórios.\nLivros cadastrados: 2\nCatálogo: Dados claros, Python prático\nBusca por PYTHON: Python prático\nBusca sem resultado: 0\nRegistros recuperados: 2' },
      { code: "def buscar(titulos, termo):\n    return [titulo for titulo in titulos if termo.casefold() in titulo.casefold()]\n\ntitulos = [\"Lua\", \"Dados com Python\"]\nassert buscar(titulos, \"PYTHON\") == [\"Dados com Python\"]\nassert buscar(titulos, \"estatística\") == []\nprint(\"Busca conferida\")", output: "Busca conferida", comment: "# Teste um resultado encontrado e outro vazio." }
    ],
    mission: 'Complete as operações do catálogo, acrescente testes para regras válidas e inválidas e documente como executar tudo do início ao fim.'
  },
  {
    id: 'estruturas_exercicios',
    section: 'Estruturas de dados',
    title: 'Exercícios resolvidos: estruturas de dados',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Desempacote um ponto",
        prompt: "Separe (12, 4) em x e y e calcule x − y.",
        code: "x, y = (12, 4)\nprint(x - y)",
        output: "8",
        comment: "Cada nome recebe o elemento da mesma posição na tupla."
      },
      {
        title: "Conte nomes únicos",
        prompt: "Para Lia, Bia, Lia e Rui, mostre quantos nomes distintos há.",
        code: "nomes = [\"Lia\", \"Bia\", \"Lia\", \"Rui\"]\nprint(len(set(nomes)))",
        output: "3",
        comment: "O conjunto guarda Lia uma vez. A lista original ainda tem quatro entradas."
      },
      {
        title: "Ache o interesse em comum",
        prompt: "Um grupo gosta de arte e música. Outro gosta de música e xadrez. Mostre as escolhas em comum.",
        code: "a = {\"arte\", \"música\"}\nb = {\"música\", \"xadrez\"}\nprint(sorted(a & b))",
        output: "['música']",
        comment: "A interseção reúne o que está nos dois grupos. Ordenar mantém a exibição previsível."
      },
      {
        title: "Leia um campo opcional",
        prompt: "O livro Lua não tem edição cadastrada. Mostre “edição não informada” usando get.",
        code: "livro = {\"titulo\": \"Lua\"}\nprint(livro.get(\"edicao\", \"edição não informada\"))",
        output: "edição não informada",
        comment: "get usa o valor padrão quando a chave está ausente."
      },
      {
        title: "Filtre livros por tamanho",
        prompt: "Das leituras de 80, 120, 90 e 130 páginas, guarde apenas as que têm 100 ou mais.",
        code: "paginas = [80, 120, 90, 130]\nprint([n for n in paginas if n >= 100])",
        output: "[120, 130]",
        comment: "O if da compreensão decide quais valores entram na nova lista."
      },
      {
        title: "Monte um índice de páginas",
        prompt: "A partir dos pares (Lua, 80) e (Sol, 120), crie um dicionário e consulte Sol.",
        code: "pares = [(\"Lua\", 80), (\"Sol\", 120)]\npaginas = {titulo: total for titulo, total in pares}\nprint(paginas[\"Sol\"])",
        output: "120",
        comment: "Cada par fornece uma chave e seu valor. O dicionário permite buscar pelo título."
      },
      {
        title: "Percorra registros aninhados",
        prompt: "Leia as etiquetas de Lua e Sol. Lua tem “céu” e “noite”. Sol não tem campo de etiquetas. Conte as etiquetas por livro.",
        code: "livros = [{\"titulo\": \"Lua\", \"tags\": [\"céu\", \"noite\"]}, {\"titulo\": \"Sol\"}]\nfor livro in livros:\n    print(livro[\"titulo\"], len(livro.get(\"tags\", [])))",
        output: "Lua 2\nSol 0",
        comment: "A lista guarda registros. Em cada registro, get usa uma lista vazia se faltarem etiquetas."
      },
      {
        title: "Ordene pela nota",
        prompt: "Ordene Lia (8), Bia (10) e Ravi (8) da maior nota para a menor. Preserve a ordem original no empate.",
        code: "notas = [(\"Lia\", 8), (\"Bia\", 10), (\"Ravi\", 8)]\nordem = sorted(notas, key=lambda par: par[1], reverse=True)\nprint([nome for nome, _ in ordem])",
        output: "['Bia', 'Lia', 'Ravi']",
        comment: "key usa a nota. A ordenação é estável, inclusive com reverse=True."
      },
      {
        title: "Limpe etiquetas duplicadas",
        prompt: "Normalize “ Dados ”, “dados” e “Python” e mostre as etiquetas únicas em ordem.",
        code: "tags = [\" Dados \", \"dados\", \"Python\"]\nlimpas = {tag.strip().casefold() for tag in tags}\nprint(sorted(limpas))",
        output: "['dados', 'python']",
        comment: "A limpeza vem antes da deduplicação. Assim, duas grafias da mesma etiqueta viram um item só."
      },
      {
        title: "Monte um resumo de turmas",
        prompt: "Com três fichas (Lia e Bia na A, Rui na B), mostre a quantidade por turma em ordem alfabética.",
        code: "fichas = [(\"Lia\", \"A\"), (\"Rui\", \"B\"), (\"Bia\", \"A\")]\ntotais = {}\nfor _, turma in fichas:\n    totais[turma] = totais.get(turma, 0) + 1\nfor turma in sorted(totais):\n    print(turma, totais[turma])",
        output: "A 2\nB 1",
        comment: "A turma vira a chave. Quando ela aparece pela primeira vez, a contagem começa em zero."
      }
    ]
  },
  {
    id: 'funcoes_exercicios',
    section: 'Funções e geradores',
    title: 'Exercícios resolvidos: funções e geradores',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Devolva um valor",
        prompt: "Crie uma função que recebe minutos e devolve segundos. Mostre a conversão de 3 minutos.",
        code: "def segundos(minutos):\n    return minutos * 60\n\nprint(segundos(3))",
        output: "180",
        comment: "A função devolve um número pronto para ser exibido ou usado em outra conta."
      },
      {
        title: "Dê um valor padrão",
        prompt: "Crie saudar(nome, prefixo='Olá'). Mostre uma chamada padrão e outra com “Bem-vinda”.",
        code: "def saudar(nome, prefixo=\"Olá\"):\n    return f\"{prefixo}, {nome}!\"\n\nprint(saudar(\"Lua\"))\nprint(saudar(\"Bia\", prefixo=\"Bem-vinda\"))",
        output: "Olá, Lua!\nBem-vinda, Bia!",
        comment: "Quem chama pode enviar outro prefixo sem mudar a definição."
      },
      {
        title: "Abra uma lista de argumentos",
        prompt: "Use uma lista [2, 5, 8] para chamar uma função que soma três argumentos.",
        code: "def somar(a, b, c):\n    return a + b + c\n\ndados = [2, 5, 8]\nprint(somar(*dados))",
        output: "15",
        comment: "O asterisco na chamada envia um item da lista para cada parâmetro."
      },
      {
        title: "Aceite vários tempos",
        prompt: "Receba uma quantidade variável de tempos e some 10, 15 e 5.",
        code: "def total(*tempos):\n    return sum(tempos)\n\nprint(total(10, 15, 5))",
        output: "30",
        comment: "O asterisco na definição reúne os argumentos extras em uma tupla."
      },
      {
        title: "Use campos nomeados",
        prompt: "Use os campos titulo e autor de um dicionário para chamar uma função de descrição.",
        code: "def descrever(titulo, autor):\n    return f\"{titulo}, de {autor}\"\n\ndados = {\"autor\": \"Lia\", \"titulo\": \"Lua\"}\nprint(descrever(**dados))",
        output: "Lua, de Lia",
        comment: "Os dois asteriscos na chamada associam cada chave ao parâmetro de mesmo nome."
      },
      {
        title: "Componha duas tarefas",
        prompt: "Escreva uma função para limpar um nome e outra para criar um endereço simples a partir dele. Use “  Lia   Silva  ”.",
        code: "def limpar(nome):\n    return \" \".join(nome.casefold().split())\n\ndef endereco(nome):\n    return limpar(nome).replace(\" \", \".\")\n\nprint(endereco(\"  Lia   Silva  \"))",
        output: "lia.silva",
        comment: "Cada função resolve uma etapa. O resultado da limpeza entra na segunda."
      },
      {
        title: "Peça dois valores a um gerador",
        prompt: "Crie um gerador com três tarefas e mostre apenas as duas primeiras, usando next.",
        code: "def tarefas():\n    yield \"ler\"\n    yield \"anotar\"\n    yield \"revisar\"\n\nfluxo = tarefas()\nprint(next(fluxo))\nprint(next(fluxo))",
        output: "ler\nanotar",
        comment: "O gerador pausa em cada yield. A terceira tarefa segue disponível."
      },
      {
        title: "Observe o esgotamento",
        prompt: "Consuma um gerador dos quadrados de 2 e 3 com sum. Em seguida, tente convertê-lo em lista.",
        code: "valores = (n ** 2 for n in (2, 3))\nprint(sum(valores))\nprint(list(valores))",
        output: "13\n[]",
        comment: "Depois que sum percorre os dois itens, não sobra nada para list."
      },
      {
        title: "Entregue apenas valores válidos",
        prompt: "Crie um gerador que devolve apenas valores positivos de [-1, 4, 0, 9]. Peça um item e depois consuma o restante.",
        code: "def positivos(valores):\n    for valor in valores:\n        if valor > 0:\n            yield valor\n\nfluxo = positivos([-1, 4, 0, 9])\nprint(next(fluxo))\nprint(list(fluxo))",
        output: "4\n[9]",
        comment: "A condição evita que zero e negativos sejam produzidos. next consome o primeiro positivo."
      },
      {
        title: "Resuma leituras por demanda",
        prompt: "Receba leituras de temperatura, gere somente as de pelo menos 25 °C e some os excessos acima desse limite para 22, 25, 27 e 30.",
        code: "def excessos(leituras, limite=25):\n    for temperatura in leituras:\n        if temperatura >= limite:\n            yield temperatura - limite\n\nprint(sum(excessos([22, 25, 27, 30])))",
        output: "7",
        comment: "A função produz 0, 2 e 5. sum acumula esses valores sem criar uma lista intermediária."
      }
    ]
  },
  {
    id: 'modulos_exercicios',
    section: 'Módulos e bibliotecas',
    title: 'Exercícios resolvidos: módulos e bibliotecas',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Importe um módulo",
        prompt: "Use math para calcular a raiz de 49.",
        code: "import math\n\nprint(math.sqrt(49))",
        output: "7.0",
        comment: "O prefixo indica de qual módulo vem a função."
      },
      {
        title: "Importe pelo nome",
        prompt: "Importe median e calcule a mediana de 4, 10 e 5.",
        code: "from statistics import median\n\nprint(median([4, 10, 5]))",
        output: "5",
        comment: "Ordenados os dados, 5 está no meio. A importação traz só o nome solicitado."
      },
      {
        title: "Use um apelido curto",
        prompt: "Use statistics como stats e calcule a média de 5 e 9.",
        code: "import statistics as stats\n\nprint(stats.mean([5, 9]))",
        output: "7",
        comment: "O alias é local ao código. A função continua vindo do mesmo módulo."
      },
      {
        title: "Escolha um nome de arquivo",
        prompt: "Um projeto contém json.py e também precisa do módulo json da biblioteca padrão. Mostre um novo nome para o arquivo local.",
        code: "from pathlib import PurePath\n\nlocal = PurePath(\"json.py\")\nprint(local.with_stem(\"relatorio_json\"))",
        output: "relatorio_json.py",
        comment: "Renomear evita que o arquivo local seja encontrado no lugar do módulo padrão."
      },
      {
        title: "Identifique o nome de importação",
        prompt: "Dado utilidades.py, mostre o nome que seria usado no import.",
        code: "from pathlib import PurePath\n\narquivo = PurePath(\"utilidades.py\")\nprint(arquivo.stem)",
        output: "utilidades",
        comment: "O nome do módulo vem do arquivo sem .py. A pasta ainda precisa estar visível para Python."
      },
      {
        title: "Separe a dependência do código",
        prompt: "Mostre de forma estruturada a especificação fictícia de estudo dados-aula versão 1.2.3, sem instalar nada.",
        code: "nome = \"dados-aula\"\nversao = \"1.2.3\"\nprint(f\"{nome}=={versao}\")",
        output: "dados-aula==1.2.3",
        comment: "O operador == na especificação registra a versão exata pedida ao instalador."
      },
      {
        title: "Compare sorteios reproduzíveis",
        prompt: "Crie dois geradores com a mesma semente e compare suas duas primeiras tiragens.",
        code: "from random import Random\n\ndef sortear(semente):\n    rng = Random(semente)\n    return [rng.randint(1, 6) for _ in range(2)]\n\nprint(sortear(13) == sortear(13))",
        output: "True",
        comment: "O gerador local tem estado próprio. Recomeçar com a mesma semente repete as chamadas no mesmo ambiente."
      },
      {
        title: "Registre os parâmetros",
        prompt: "Monte o registro de um ensaio fictício com semente 21 e tamanho 4. Mostre a contagem e se os valores estão entre 1 e 6.",
        code: "from random import Random\n\nregistro = {\"semente\": 21, \"tamanho\": 4}\nrng = Random(registro[\"semente\"])\nfaces = [rng.randint(1, 6) for _ in range(registro[\"tamanho\"])]\nprint(len(faces), all(1 <= face <= 6 for face in faces))",
        output: "4 True",
        comment: "Caso outra pessoa execute o notebook, o registro informa como a amostra foi planejada."
      },
      {
        title: "Grave e localize um módulo temporário",
        prompt: "Crie conversoes.py em uma pasta temporária, com uma constante fator igual a 100. Confira nome e conteúdo.",
        code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / \"conversoes.py\"\n    arquivo.write_text(\"fator = 100\\n\", encoding=\"utf-8\")\n    print(arquivo.stem)\n    print(arquivo.read_text(encoding=\"utf-8\").strip())",
        output: "conversoes\nfator = 100",
        comment: "Preparar o arquivo é diferente de importá-lo. A pasta de demonstração é removida ao final."
      },
      {
        title: "Separe o cálculo em um módulo",
        prompt: "Use um módulo padrão para sortear 5 lançamentos de dado e outro para resumir com mediana. Use semente 39 e exiba se a mediana está no intervalo.",
        code: "from random import Random\nfrom statistics import median\n\ndef amostra(semente, tamanho):\n    rng = Random(semente)\n    return [rng.randint(1, 6) for _ in range(tamanho)]\n\nvalor = median(amostra(39, 5))\nprint(1 <= valor <= 6)",
        output: "True",
        comment: "Cada módulo resolve uma responsabilidade. A verificação independe da sequência específica sorteada."
      }
    ]
  },
  {
    id: 'excecoes_exercicios',
    section: 'Exceções e arquivos',
    title: 'Exercícios resolvidos: exceções e arquivos',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Converta o dado válido",
        prompt: "Converta o texto “12” para inteiro. Use try e mostre o resultado em else.",
        code: "try:\n    valor = int(\"12\")\nexcept ValueError:\n    print(\"Número inválido\")\nelse:\n    print(valor)",
        output: "12",
        comment: "else isola o que roda só depois de uma conversão bem-sucedida."
      },
      {
        title: "Explique um erro de entrada",
        prompt: "Tente converter “doze” e mostre uma mensagem útil ao receber ValueError.",
        code: "try:\n    print(int(\"doze\"))\nexcept ValueError:\n    print(\"Digite algarismos, por exemplo: 12.\")",
        output: "Digite algarismos, por exemplo: 12.",
        comment: "Capture a exceção que a conversão realmente pode lançar."
      },
      {
        title: "Levante uma exceção explícita",
        prompt: "Recuse quantidades negativas com ValueError e mostre a razão da recusa de −2.",
        code: "def validar(quantidade):\n    if quantidade < 0:\n        raise ValueError(\"Quantidade negativa\")\n    return quantidade\n\ntry:\n    validar(-2)\nexcept ValueError as erro:\n    print(erro)",
        output: "Quantidade negativa",
        comment: "raise interrompe a operação e permite comunicar a regra violada."
      },
      {
        title: "Grave texto com acento",
        prompt: "Em uma pasta temporária, use pathlib para gravar e ler “Música” com UTF-8.",
        code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / \"tema.txt\"\n    arquivo.write_text(\"Música\", encoding=\"utf-8\")\n    print(arquivo.read_text(encoding=\"utf-8\"))",
        output: "Música",
        comment: "Usar a mesma codificação na escrita e leitura preserva os caracteres."
      },
      {
        title: "Encontre um arquivo ausente",
        prompt: "Procure itens.csv em uma pasta temporária vazia. Mostre a mensagem “Envie itens.csv”.",
        code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"itens.csv\"\n    try:\n        print(caminho.read_text(encoding=\"utf-8\"))\n    except FileNotFoundError:\n        print(\"Envie itens.csv\")",
        output: "Envie itens.csv",
        comment: "O tratamento cobre a ausência do arquivo sem esconder outros problemas de leitura."
      },
      {
        title: "Leia uma coluna CSV",
        prompt: "Leia o CSV em memória com o cabeçalho nome,pontos e as entradas Lia,4 e Ravi,7. Some os pontos.",
        code: "import csv\nfrom io import StringIO\n\ntexto = \"nome,pontos\\nLia,4\\nRavi,7\\n\"\nregistros = csv.DictReader(StringIO(texto))\nprint(sum(int(linha[\"pontos\"]) for linha in registros))",
        output: "11",
        comment: "DictReader devolve os campos como texto. int converte antes da soma."
      },
      {
        title: "Preserve vírgulas entre aspas",
        prompt: "Leia o título “Lua, Sol e Mar” em CSV, ao lado do ano 2024. Mostre apenas o título.",
        code: "import csv\nfrom io import StringIO\n\ntexto = 'titulo,ano\\n\"Lua, Sol e Mar\",2024\\n'\nlivro = next(csv.DictReader(StringIO(texto)))\nprint(livro[\"titulo\"])",
        output: "Lua, Sol e Mar",
        comment: "O leitor CSV respeita as aspas. Uma divisão manual na vírgula quebraria o título."
      },
      {
        title: "Volte de JSON a Python",
        prompt: "Converta um registro com ativo=True para JSON e recupere-o. Mostre o valor e seu tipo.",
        code: "import json\n\ntexto = json.dumps({\"ativo\": True})\nregistro = json.loads(texto)\nprint(registro[\"ativo\"], type(registro[\"ativo\"]).__name__)",
        output: "True bool",
        comment: "JSON escreve true. O carregamento restaura o booleano Python True."
      },
      {
        title: "Distinga um JSON quebrado",
        prompt: "Tente ler um documento que contém apenas [. Indique que o texto não é JSON válido.",
        code: "import json\n\ntry:\n    json.loads(\"[\")\nexcept json.JSONDecodeError:\n    print(\"JSON inválido\")",
        output: "JSON inválido",
        comment: "JSONDecodeError distingue um conteúdo malformado de um arquivo que nem chegou a ser lido."
      },
      {
        title: "Separe registros válidos e inválidos",
        prompt: "O CSV tem pontos 8, vazio e 4 em três linhas. Some os pontos válidos e conte as linhas recusadas.",
        code: "import csv\nfrom io import StringIO\n\ntexto = \"nome,pontos\\nLia,8\\nRui,\\nBia,4\\n\"\ntotal, recusadas = 0, 0\nfor linha in csv.DictReader(StringIO(texto)):\n    try:\n        pontos = int(linha[\"pontos\"])\n    except ValueError:\n        recusadas += 1\n    else:\n        total += pontos\nprint(\"Total:\", total, \"Recusadas:\", recusadas)",
        output: "Total: 12 Recusadas: 1",
        comment: "O try cobre só a conversão. Um campo vazio não interrompe a leitura das outras linhas."
      }
    ]
  },
  {
    id: 'objetos_exercicios',
    section: 'Orientação a objetos',
    title: 'Exercícios resolvidos: orientação a objetos',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Crie uma instância",
        prompt: "Defina a classe Caderno e mostre o nome da classe de um caderno criado.",
        code: "class Caderno:\n    pass\n\ncaderno = Caderno()\nprint(type(caderno).__name__)",
        output: "Caderno",
        comment: "A classe define um novo tipo. Chamá-la cria uma instância."
      },
      {
        title: "Distinga duas instâncias",
        prompt: "Crie dois objetos da mesma classe e confirme com is se são o mesmo objeto.",
        code: "class Cartao:\n    pass\n\na = Cartao()\nb = Cartao()\nprint(a is b)",
        output: "False",
        comment: "Cada chamada cria um objeto separado, mesmo quando a classe está vazia."
      },
      {
        title: "Guarde o nome na instância",
        prompt: "Crie uma classe Livro que guarda titulo no __init__. Mostre o título de Lua.",
        code: "class Livro:\n    def __init__(self, titulo):\n        self.titulo = titulo\n\nprint(Livro(\"Lua\").titulo)",
        output: "Lua",
        comment: "self guarda o título no objeto criado."
      },
      {
        title: "Crie um método de descrição",
        prompt: "Modele uma oficina de música com 5 vagas. Use um método para retornar a descrição.",
        code: "class Oficina:\n    def __init__(self, nome, vagas):\n        self.nome = nome\n        self.vagas = vagas\n\n    def resumo(self):\n        return f\"{self.nome}: {self.vagas} vagas\"\n\nprint(Oficina(\"Música\", 5).resumo())",
        output: "Música: 5 vagas",
        comment: "O método usa os atributos da instância e devolve um texto pronto para exibir."
      },
      {
        title: "Modele coordenadas com dataclass",
        prompt: "Crie uma dataclass Ponto para x e y. Mostre a soma das coordenadas do ponto (2, 3).",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Ponto:\n    x: int\n    y: int\n\nponto = Ponto(2, 3)\nprint(ponto.x + ponto.y)",
        output: "5",
        comment: "A dataclass gera a inicialização a partir dos campos."
      },
      {
        title: "Tenha uma lista por objeto",
        prompt: "Modele fichas com uma lista de etiquetas inicialmente vazia. Acrescente “noite” só à primeira ficha e mostre os tamanhos.",
        code: "from dataclasses import dataclass, field\n\n@dataclass\nclass Ficha:\n    tags: list[str] = field(default_factory=list)\n\na, b = Ficha(), Ficha()\na.tags.append(\"noite\")\nprint(len(a.tags), len(b.tags))",
        output: "1 0",
        comment: "A fábrica chama list para cada ficha e evita estado compartilhado."
      },
      {
        title: "Proteja o saldo",
        prompt: "Modele um cartão com 5 créditos. Impeça retirar 6 e mostre o saldo após a tentativa.",
        code: "class Cartao:\n    def __init__(self):\n        self._saldo = 5\n\n    @property\n    def saldo(self):\n        return self._saldo\n\n    def retirar(self, quantidade):\n        if quantidade < 0 or quantidade > self._saldo:\n            raise ValueError(\"Retirada inválida\")\n        self._saldo -= quantidade\n\ncartao = Cartao()\ntry:\n    cartao.retirar(6)\nexcept ValueError as erro:\n    print(erro)\nprint(cartao.saldo)",
        output: "Retirada inválida\n5",
        comment: "O método valida antes de mudar o saldo. A propriedade permite consultar o valor."
      },
      {
        title: "Combine dados de empréstimo",
        prompt: "Represente um empréstimo de sete dias que contém o livro Lua. Mostre título e prazo acessando os atributos.",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Livro:\n    titulo: str\n\n@dataclass\nclass Emprestimo:\n    livro: Livro\n    dias: int\n\nregistro = Emprestimo(Livro(\"Lua\"), 7)\nprint(registro.livro.titulo, registro.dias)",
        output: "Lua 7",
        comment: "O empréstimo tem um livro. Guardar uma referência expressa essa relação."
      },
      {
        title: "Chame o mesmo método",
        prompt: "Mostre o resumo de um Livro e de uma Revista no mesmo laço, sem comparar seus tipos.",
        code: "class Livro:\n    def resumo(self):\n        return \"Livro: Lua\"\n\nclass Revista:\n    def resumo(self):\n        return \"Revista: Céu\"\n\nfor item in (Livro(), Revista()):\n    print(item.resumo())",
        output: "Livro: Lua\nRevista: Céu",
        comment: "As classes implementam a mesma operação. Cada objeto sabe montar seu próprio resumo."
      },
      {
        title: "Monte o total de um pedido",
        prompt: "Combine produtos e serviços que expõem custo(). Um produto tem 3 unidades a 4 reais e o serviço custa 7. Some tudo.",
        code: "from dataclasses import dataclass\n\n@dataclass\nclass Produto:\n    quantidade: int\n    preco: int\n\n    def custo(self):\n        return self.quantidade * self.preco\n\n@dataclass\nclass Servico:\n    tarifa: int\n\n    def custo(self):\n        return self.tarifa\n\nitens = [Produto(3, 4), Servico(7)]\nprint(sum(item.custo() for item in itens))",
        output: "19",
        comment: "A lista combina dois tipos. O cálculo depende apenas da operação custo() que ambos implementam."
      }
    ]
  },
  {
    id: 'qualidade_exercicios',
    section: 'Qualidade e testes',
    title: 'Exercícios resolvidos: qualidade e testes',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Declare o contrato",
        prompt: "Anote a entrada e saída inteiras de uma função que devolve o quadrado. Chame-a com 4.",
        code: "def quadrado(valor: int) -> int:\n    return valor * valor\n\nprint(quadrado(4))",
        output: "16",
        comment: "As anotações comunicam o contrato. O corpo da função calcula o quadrado."
      },
      {
        title: "Documente a unidade",
        prompt: "Escreva uma função com docstring que converte minutos em segundos. Mostre a docstring.",
        code: "def segundos(minutos: int) -> int:\n    \"\"\"Converte minutos inteiros em segundos.\"\"\"\n    return minutos * 60\n\nprint(segundos.__doc__)",
        output: "Converte minutos inteiros em segundos.",
        comment: "A unidade é parte do contrato. A docstring fica disponível para quem usa a função."
      },
      {
        title: "Confira um resultado com assert",
        prompt: "Proteja a regra de que somar 4 e 6 devolve 10. Mostre “Conferido” quando passar.",
        code: "def somar(a, b):\n    return a + b\n\nassert somar(4, 6) == 10\nprint(\"Conferido\")",
        output: "Conferido",
        comment: "Se a expressão for falsa, a execução para antes da última linha."
      },
      {
        title: "Teste a fronteira",
        prompt: "Confira com assert que quem tem 15 anos entra e quem tem 14 fica abaixo do mínimo de 15.",
        code: "def pode_entrar(idade):\n    return idade >= 15\n\nassert pode_entrar(15)\nassert not pode_entrar(14)\nprint(\"Fronteira conferida\")",
        output: "Fronteira conferida",
        comment: "Testar os lados da fronteira ajuda a detectar um operador de comparação incorreto."
      },
      {
        title: "Faça uma entrada mínima falhar",
        prompt: "Uma função tenta encontrar o máximo de uma lista. Mostre o erro de uma lista vazia pelo nome de sua classe.",
        code: "def maior(valores):\n    return max(valores)\n\ntry:\n    maior([])\nexcept ValueError as erro:\n    print(type(erro).__name__)",
        output: "ValueError",
        comment: "A lista vazia isola a causa. Fica mais fácil decidir qual regra para ausência de dados implementar."
      },
      {
        title: "Teste a exceção especificada",
        prompt: "Use unittest para conferir que int('dez') gera ValueError.",
        code: "import unittest\nfrom io import StringIO\n\nclass TesteEntrada(unittest.TestCase):\n    def test_texto(self):\n        with self.assertRaises(ValueError):\n            int(\"dez\")\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TesteEntrada)\nresultado = unittest.TextTestRunner(stream=StringIO()).run(suite)\nprint(resultado.wasSuccessful())",
        output: "True",
        comment: "A exceção é o resultado esperado no caso de entrada inválida. assertRaises verifica seu tipo."
      },
      {
        title: "Filtre o registro de eventos",
        prompt: "Configure um logger para WARNING, registre uma mensagem INFO e outra WARNING e mostre só a que passou.",
        code: "import logging\nfrom io import StringIO\n\nsaida = StringIO()\nlogger = logging.Logger(\"catalogo\", level=logging.WARNING)\nlogger.addHandler(logging.StreamHandler(saida))\nlogger.info(\"Buscando\")\nlogger.warning(\"Ano ausente\")\nprint(saida.getvalue().strip())",
        output: "Ano ausente",
        comment: "O limiar de nível define quais mensagens entram no registro."
      },
      {
        title: "Separe conta e apresentação",
        prompt: "Refatore uma frase com o total de 3 itens de 4 reais. Use funções separadas para cálculo e formato e compare com a frase original.",
        code: "def calcular(quantidade, preco):\n    return quantidade * preco\n\ndef formatar(total):\n    return f\"Total: R$ {total}\"\n\noriginal = f\"Total: R$ {3 * 4}\"\nprint(original == formatar(calcular(3, 4)))",
        output: "True",
        comment: "Comparar as versões ajuda a preservar a saída ao reorganizar o código."
      },
      {
        title: "Confira campos do notebook",
        prompt: "O notebook informa objetivo e conclusão. Compare com a lista que exige também origem dos dados e limitações.",
        code: "obrigatorios = {\"objetivo\", \"origem dos dados\", \"limitações\", \"conclusão\"}\npresentes = {\"objetivo\", \"conclusão\"}\nfor secao in sorted(obrigatorios - presentes):\n    print(secao)",
        output: "limitações\norigem dos dados",
        comment: "A comparação encontra os itens faltantes. A revisão do texto ainda é feita lendo as seções."
      },
      {
        title: "Teste a busca com e sem resultado",
        prompt: "Teste uma função de busca insensível à caixa para “lua” em ['Lua', 'Sol'] e “mar” na mesma lista. Use dois métodos unittest.",
        code: "import unittest\nfrom io import StringIO\n\ndef buscar(titulos, termo):\n    termo = termo.casefold()\n    return [titulo for titulo in titulos if termo in titulo.casefold()]\n\nclass TesteBusca(unittest.TestCase):\n    def test_caixa(self):\n        self.assertEqual(buscar([\"Lua\", \"Sol\"], \"lua\"), [\"Lua\"])\n\n    def test_ausencia(self):\n        self.assertEqual(buscar([\"Lua\", \"Sol\"], \"mar\"), [])\n\nsuite = unittest.defaultTestLoader.loadTestsFromTestCase(TesteBusca)\nresultado = unittest.TextTestRunner(stream=StringIO()).run(suite)\nprint(resultado.testsRun, resultado.wasSuccessful())",
        output: "2 True",
        comment: "Nomes claros e casos separados mostram qual comportamento regrediu se uma regra passar a falhar."
      }
    ]
  },
  {
    id: 'projeto_exercicios',
    section: 'Projeto integrador',
    title: 'Exercícios resolvidos: projeto integrador',
    explanation: '<p>Tente resolver cada desafio antes de abrir a solução comentada. As dez teclas vão do básico da seção à aplicação em conjunto.</p>',
    exercises: [
      {
        title: "Conte os registros iniciais",
        prompt: "Use dois dicionários com títulos Lua e Sol e mostre o tamanho do catálogo.",
        code: "catalogo = [{\"titulo\": \"Lua\"}, {\"titulo\": \"Sol\"}]\nprint(len(catalogo))",
        output: "2",
        comment: "A lista representa o catálogo e cada dicionário descreve um registro."
      },
      {
        title: "Localize um campo ausente",
        prompt: "Um livro tem id, título e ano. Use as chaves para descobrir qual dos quatro campos obrigatórios falta.",
        code: "livro = {\"id\": 1, \"titulo\": \"Lua\", \"ano\": 2024}\nobrigatorios = {\"id\", \"titulo\", \"ano\", \"autor\"}\nprint(sorted(obrigatorios - livro.keys()))",
        output: "['autor']",
        comment: "A diferença contém o que é obrigatório e está ausente no registro."
      },
      {
        title: "Normalize um título",
        prompt: "Cadastre “  Lua  ” com ID 1. Remova espaços das extremidades e mostre o título guardado.",
        code: "catalogo = []\ntitulo = \"  Lua  \".strip()\nif titulo:\n    catalogo.append({\"id\": 1, \"titulo\": titulo})\nprint(catalogo[0][\"titulo\"])",
        output: "Lua",
        comment: "A limpeza antes da verificação evita inserir valores que pareçam vazios."
      },
      {
        title: "Apresente títulos em ordem",
        prompt: "Mostre os títulos lua, Céu e barco ignorando a diferença entre maiúsculas e minúsculas.",
        code: "catalogo = [{\"titulo\": \"lua\"}, {\"titulo\": \"Céu\"}, {\"titulo\": \"barco\"}]\ntitulos = (livro[\"titulo\"] for livro in catalogo)\nprint(\", \".join(sorted(titulos, key=str.casefold)))",
        output: "barco, Céu, lua",
        comment: "A chave serve para comparar. O relatório mantém o texto armazenado nos registros."
      },
      {
        title: "Busque por trecho",
        prompt: "Procure “PYTHON” entre “Lua”, “Python prático” e “Estatística com Python”. Retorne só os títulos encontrados.",
        code: "def buscar(titulos, trecho):\n    termo = trecho.casefold()\n    return [titulo for titulo in titulos if termo in titulo.casefold()]\n\ntitulos = [\"Lua\", \"Python prático\", \"Estatística com Python\"]\nprint(buscar(titulos, \"PYTHON\"))",
        output: "['Python prático', 'Estatística com Python']",
        comment: "A comparação normaliza o termo e cada título. O retorno contém os títulos originais."
      },
      {
        title: "Resuma quantos livros por ano",
        prompt: "O catálogo tem livros de 2024, 2023 e 2024. Conte registros por ano em ordem crescente.",
        code: "catalogo = [{\"ano\": 2024}, {\"ano\": 2023}, {\"ano\": 2024}]\ncontagem = {}\nfor livro in catalogo:\n    ano = livro[\"ano\"]\n    contagem[ano] = contagem.get(ano, 0) + 1\nfor ano in sorted(contagem):\n    print(ano, contagem[ano])",
        output: "2023 1\n2024 2",
        comment: "O ano é a chave. Somar um a cada visita produz a contagem do grupo."
      },
      {
        title: "Bloqueie IDs repetidos",
        prompt: "O ID 1 já está cadastrado. Tente adicionar outro livro de ID 1. Preserve a quantidade original.",
        code: "def adicionar(catalogo, novo):\n    if any(livro[\"id\"] == novo[\"id\"] for livro in catalogo):\n        raise ValueError(\"ID repetido\")\n    catalogo.append(novo)\n\ncatalogo = [{\"id\": 1, \"titulo\": \"Lua\"}]\ntry:\n    adicionar(catalogo, {\"id\": 1, \"titulo\": \"Sol\"})\nexcept ValueError as erro:\n    print(erro)\nprint(len(catalogo))",
        output: "ID repetido\n1",
        comment: "A função valida antes de modificar a lista. O cadastro recusado deixa o estado intacto."
      },
      {
        title: "Confirme que o arquivo preserva os dados",
        prompt: "Grave um livro chamado “Música” em JSON, numa pasta temporária. Leia de volta e compare os registros.",
        code: "import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ncatalogo = [{\"id\": 2, \"titulo\": \"Música\"}]\nwith TemporaryDirectory() as pasta:\n    arquivo = Path(pasta) / \"catalogo.json\"\n    arquivo.write_text(json.dumps(catalogo, ensure_ascii=False), encoding=\"utf-8\")\n    recuperado = json.loads(arquivo.read_text(encoding=\"utf-8\"))\n    print(recuperado == catalogo)",
        output: "True",
        comment: "A comparação verifica a ida e volta dos dados, inclusive o título acentuado."
      },
      {
        title: "Trate dois problemas de leitura",
        prompt: "Carregue um caminho ausente e outro cujo arquivo contém apenas [. Use uma mensagem diferente para cada caso.",
        code: "import json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\ndef carregar(arquivo):\n    try:\n        return json.loads(arquivo.read_text(encoding=\"utf-8\"))\n    except FileNotFoundError:\n        return []\n    except json.JSONDecodeError:\n        return \"Arquivo inválido\"\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"catalogo.json\"\n    print(\"Ausente:\", carregar(caminho))\n    caminho.write_text(\"[\", encoding=\"utf-8\")\n    print(\"Corrompido:\", carregar(caminho))",
        output: "Ausente: []\nCorrompido: Arquivo inválido",
        comment: "Uma ausência permite iniciar um catálogo. Um arquivo que existe com conteúdo inválido merece revisão antes de sobrescrever."
      },
      {
        title: "Junte cadastro, busca e conferência",
        prompt: "Implemente cadastro sem título vazio ou ID repetido e busca por trecho. Cadastre Lua, recuse um ID repetido e confira com assert buscas com e sem resultado.",
        code: "def cadastrar(catalogo, identificador, titulo):\n    titulo = titulo.strip()\n    if not titulo:\n        raise ValueError(\"Título obrigatório\")\n    if any(livro[\"id\"] == identificador for livro in catalogo):\n        raise ValueError(\"ID repetido\")\n    catalogo.append({\"id\": identificador, \"titulo\": titulo})\n\ndef buscar(catalogo, termo):\n    return [livro[\"titulo\"] for livro in catalogo\n            if termo.casefold() in livro[\"titulo\"].casefold()]\n\ncatalogo = []\ncadastrar(catalogo, 1, \" Lua \")\ntry:\n    cadastrar(catalogo, 1, \"Sol\")\nexcept ValueError as erro:\n    print(erro)\n\nassert len(catalogo) == 1\nassert buscar(catalogo, \"LUA\") == [\"Lua\"]\nassert buscar(catalogo, \"Mar\") == []\nprint(\"Cadastro e busca conferidos\")",
        output: "ID repetido\nCadastro e busca conferidos",
        comment: "Cada função tem uma tarefa. As verificações cobrem estado depois da recusa, normalização e ausência de resultados."
      }
    ]
  }
];
