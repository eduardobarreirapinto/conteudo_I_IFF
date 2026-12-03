export default [
  {
    id: "colab_primeiro_notebook",
    section: "Google Colab",
    title: "Seu primeiro notebook",
    intro: "Um notebook guarda a pergunta que você quer responder, o código e a saída. Escreva «Quantos livros li hoje?» em uma célula de texto.\n\nCrie depois uma célula de código. A função `print` mostra a resposta. Uma linha começada com `#` explica o código dentro da célula, sem executar uma instrução.\n\nUse Shift+Enter para executar a célula e avançar. Compare a saída no Colab com a saída esperada aqui.",
    code: "quantidade = 3\nunidade = \"livros\"\nprint(f\"Resposta de exemplo: {quantidade} {unidade}\")",
    output: "Resposta de exemplo: 3 livros",
    examples: [
      {
        label: "Some dois tempos de leitura",
        code: "manha = 12\ntarde = 18\nprint(f'Tempo de leitura: {manha + tarde} minutos')",
        output: "Tempo de leitura: 30 minutos",
      },
    ],
    mission: "Escreva uma pergunta sobre algo que você consegue contar em um dia. Em outra célula, use `print` para mostrar a unidade da resposta (livros, minutos, visitas…)."
  },
  {
    id: "colab_celulas_execucao",
    section: "Google Colab",
    title: "Células, ordem e estado",
    intro: "O ambiente de execução do Colab, também chamado de runtime, guarda na memória as variáveis que você já criou. Execute primeiro a célula que define os dados e depois a que usa esses dados.\n\nEditar uma célula não atualiza a memória nem a saída anterior. Execute de novo a célula editada e as que dependem dela. Reiniciar o runtime limpa a memória. As duas situações aparecem nos exemplos.",
    code: "# Célula 1: prepare os dados antes de executar a célula 2.\nvalores = [12, 15, 18]\n\n# Célula 2: execute novamente se os dados mudarem.\nmedia = sum(valores) / len(valores)\nprint(f\"Média: {media:.1f}\")",
    output: "Média: 15.0",
    examples: [
      {
        label: "Veja antes e depois de atualizar os dados",
        code: "estoque = [4, 6]\ntotal = sum(estoque)\nestoque = [4, 9]\nprint('Total que já estava salvo:', total)\nprint('Total recalculado:', sum(estoque))",
        output: "Total que já estava salvo: 10\nTotal recalculado: 13",
      },
    ],
    mission: "Separe os dois trechos em células. Preveja a média se trocar 18 por 30. Edite a primeira célula e execute apenas a segunda: a saída continua 15,0. Agora execute ambas na ordem e explique por que obteve 19,0."
  },
  {
    id: "colab_arquivos_drive",
    section: "Google Colab",
    title: "Uploads, Drive e caminhos",
    intro: "Os arquivos enviados ao runtime são temporários. Você pode enviar um arquivo do computador com `files.upload()` após executar `from google.colab import files`.\n\nPara acessar arquivos do Drive, use `from google.colab import drive` e `drive.mount('/content/drive')`. Um arquivo do Meu Drive pode aparecer em `/content/drive/MyDrive/dados/arquivo.csv`. Só conceda acesso ao Drive a notebooks em que você confia.\n\nOs exemplos criam CSVs descartáveis. Assim você pode praticar a leitura e a conferência de caminhos sem autenticar sua conta.",
    code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport csv\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"amostra.csv\"\n    caminho.write_text(\"item,qtd\\ncaderno,3\\n\", encoding=\"utf-8\")\n    with caminho.open(encoding=\"utf-8\", newline=\"\") as arquivo:\n        linhas = list(csv.DictReader(arquivo))\n    print(caminho.name, linhas[0][\"qtd\"])",
    output: "amostra.csv 3",
    examples: [
      {
        label: "Confira o caminho antes da leitura",
        code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nwith TemporaryDirectory() as pasta:\n    alvo = Path(pasta) / 'relatorio.csv'\n    print('Antes:', alvo.is_file())\n    alvo.write_text('item,quantidade\\ncaneta,2\\n', encoding='utf-8')\n    print('Depois:', alvo.is_file())",
        output: "Antes: False\nDepois: True",
      },
    ],
    mission: "No Colab, envie um CSV ou monte o Drive e construa o caminho com `Path`. Confira se o arquivo existe antes de lê-lo."
  },
  {
    id: "colab_instalar_importar",
    section: "Google Colab",
    title: "Instalar, importar e conferir versões",
    intro: "Em uma célula do Colab, execute `%pip install numpy` quando precisar instalar NumPy. A linha começa com `%` porque é um comando do notebook.\n\nNa célula de código Python, use `import numpy as np`. O apelido `np` ajuda a escrever chamadas curtas. Consulte `np.__version__` para registrar a versão que você usou.\n\nA linha de instalação do primeiro exemplo é um comentário. Assim você pode copiá-lo para um ambiente em que NumPy já esteja instalado.",
    code: "# Em uma célula do Colab, se necessário: %pip install numpy\nimport numpy as np\n\nversao = np.__version__\nprint(\"Biblioteca importada:\", np.__name__)\nprint(\"Versão disponível:\", bool(versao))\n# Para ver o número exato neste ambiente: print(np.__version__)",
    output: "Biblioteca importada: numpy\nVersão disponível: True",
    examples: [
      {
        label: "Registre as versões em uma ficha de execução",
        code: "import sys\nimport numpy as np\n\nversoes = {'Python': sys.version.split()[0], 'NumPy': np.__version__}\nfor nome, versao in versoes.items():\n    print(f'{nome}: {versao}')",
        output: "Python: número da versão em uso\nNumPy: número da versão em uso\nOs números dependem do ambiente.",
      },
    ],
    mission: "Importe NumPy em uma sessão nova e consulte `np.__version__`. Se instalar um pacote, registre a versão usada no notebook."
  },
  {
    id: "colab_reprodutibilidade",
    section: "Google Colab",
    title: "Reprodutibilidade",
    intro: "Uma semente é o número que inicia uma sequência pseudoaleatória. No mesmo ambiente compatível, a mesma semente e as mesmas chamadas ao gerador permitem repetir a sequência.\n\n`default_rng` cria um gerador para a atividade. Registre a semente, a versão das bibliotecas e a ordem das células para que outra pessoa consiga refazer a análise.",
    code: "import numpy as np\nrng = np.random.default_rng(42)\namostra = rng.random(3)\nprint(np.round(amostra, 3).tolist())",
    output: "[0.774, 0.439, 0.859]",
    examples: [
      {
        label: "Recrie a sequência em outra sessão",
        code: "import numpy as np\n\nprimeira = np.random.default_rng(8).integers(1, 7, size=5)\nsegunda = np.random.default_rng(8).integers(1, 7, size=5)\nprint('Mesmos lançamentos:', np.array_equal(primeira, segunda))",
        output: "Mesmos lançamentos: True",
      },
    ],
    mission: "Execute duas vezes com a mesma semente e compare os valores. Em seguida, altere a semente e compare a nova sequência."
  },
  {
    id: "numpy_array_shape_dtype",
    section: "NumPy",
    title: "ndarray, forma e tipo",
    intro: "Um `ndarray` guarda valores organizados em uma ou mais dimensões. No primeiro exemplo, cada linha representa uma pessoa e cada coluna representa uma atividade.\n\n`shape` mostra o tamanho de cada dimensão, `ndim` conta as dimensões e `size` conta os elementos. `dtype` indica como os elementos são armazenados. O array tem um tipo compartilhado.",
    code: "import numpy as np\nnotas = np.array([[8, 7, 9], [6, 10, 8]], dtype=np.int32)\nprint(\"shape:\", notas.shape)\nprint(\"ndim:\", notas.ndim, \"size:\", notas.size)\nprint(\"dtype:\", notas.dtype)",
    output: "shape: (2, 3)\nndim: 2 size: 6\ndtype: int32",
    examples: [
      {
        label: "Compare um vetor com uma matriz de uma linha",
        code: "import numpy as np\n\nvetor = np.array([2, 4, 6])\nmatriz = np.array([[2, 4, 6]])\nprint(vetor.shape, vetor.ndim, vetor.size)\nprint(matriz.shape, matriz.ndim, matriz.size)",
        output: "(3,) 1 3\n(1, 3) 2 3",
      },
    ],
    mission: "Acrescente uma terceira pessoa com três notas. Antes de executar, preveja `shape`, `ndim` e `size`. Confira quais propriedades mudam e qual continua igual."
  },
  {
    id: "numpy_criacao",
    section: "NumPy",
    title: "Criar arrays e escolher dtype",
    intro: "`np.array` converte uma sequência em array. `np.zeros` cria um array preenchido com zeros. Você pode indicar o `dtype`, como `int32` para inteiros ou `float64` para números com parte decimal.\n\nUse `arange` quando você souber o passo. O limite final fica de fora. Use `linspace` quando souber quantos pontos precisa. Por padrão, os dois extremos entram.",
    code: "import numpy as np\ninteiros = np.arange(1, 5, dtype=np.int32)\nreais = np.linspace(0, 1, 3, dtype=np.float64)\nprint(inteiros.tolist(), inteiros.dtype)\nprint(reais.tolist(), reais.dtype)",
    output: "[1, 2, 3, 4] int32\n[0.0, 0.5, 1.0] float64",
    examples: [
      {
        label: "Reserve espaço para quatro contagens",
        code: "import numpy as np\n\ncontagens = np.zeros(4, dtype=np.int32)\ncontagens[2] += 1\nprint(contagens.tolist(), contagens.dtype)",
        output: "[0, 0, 1, 0] int32",
      },
    ],
    mission: "Gere números inteiros de 5 até 14 e crie cinco pontos igualmente espaçados entre 0 e 1. Confira os tipos."
  },
  {
    id: "numpy_indexacao_fatiamento",
    section: "NumPy",
    title: "Indexação, fatias e cópias",
    intro: "Em um array 2D, informe primeiro a linha e depois a coluna. Os índices começam em 0. Numa fatia como `:2`, o índice final fica de fora.\n\nUma fatia básica pode compartilhar os dados do array original. Esse recorte é chamado de *view*. Use `copy()` quando quiser mudar o recorte sem afetar a origem.",
    code: "import numpy as np\noriginal = np.array([[4, 5, 6], [7, 8, 9]])\nprint(\"elemento:\", original[0, 1])\nprint(\"última coluna:\", original[:, -1].tolist())\nview = original[1, :2]\ncopia = original[1, :2].copy()\nview[0] = 70\nprint(\"original após alterar a view:\", original.tolist())\nprint(\"cópia independente:\", copia.tolist())",
    output: "elemento: 5\núltima coluna: [6, 9]\noriginal após alterar a view: [[4, 5, 6], [70, 8, 9]]\ncópia independente: [7, 8]",
    examples: [
      {
        label: "Confira o compartilhamento antes de editar",
        code: "import numpy as np\n\nleituras = np.array([10, 12, 14])\nrecorte = leituras[:2]\nseparado = recorte.copy()\nprint(np.shares_memory(leituras, recorte))\nprint(np.shares_memory(leituras, separado))",
        output: "True\nFalse",
      },
    ],
    mission: "Selecione a primeira coluna, crie uma cópia antes de alterá-la e compare com uma fatia que compartilha dados."
  },
  {
    id: "numpy_mascaras",
    section: "NumPy",
    title: "Máscaras booleanas e where",
    intro: "Comparar um array com um valor gera uma máscara com `True` ou `False` para cada elemento. Use a máscara entre colchetes para selecionar as posições verdadeiras.\n\n`np.where` escolhe um valor para cada posição, conforme a máscara. O primeiro exemplo usa zero para marcar notas abaixo do corte. Num relatório real, identifique valores substituídos para distingui-los de zeros medidos.\n\nPara combinar comparações, coloque cada uma entre parênteses e use `&` para «e» ou `|` para «ou».",
    code: "import numpy as np\npontos = np.array([4, 7, 2, 9])\naprovado = pontos >= 6\nprint(\"máscara:\", aprovado.tolist())\nprint(\"filtrados:\", pontos[aprovado].tolist())\nprint(\"where:\", np.where(aprovado, pontos, 0).tolist())",
    output: "máscara: [False, True, False, True]\nfiltrados: [7, 9]\nwhere: [0, 7, 0, 9]",
    examples: [
      {
        label: "Selecione leituras dentro de uma faixa",
        code: "import numpy as np\n\nleituras = np.array([19, 20, 25, 30, 31])\nna_faixa = (leituras >= 20) & (leituras <= 30)\nprint(leituras[na_faixa].tolist())",
        output: "[20, 25, 30]",
      },
    ],
    mission: "Filtre valores entre 20 e 30 inclusive, combinando duas comparações com `&` e parênteses."
  },
  {
    id: "numpy_operacoes_vetorizadas",
    section: "NumPy",
    title: "Ufuncs e operações vetorizadas",
    intro: "Uma operação vetorizada calcula vários elementos de um array de uma só vez, sem você escrever um `for` para percorrer as posições.\n\nUma função universal do NumPy, ou `ufunc`, como `np.maximum`, compara os elementos em posições correspondentes. Arredonde a saída para facilitar a leitura quando for apresentar o resultado.",
    code: "import numpy as np\nprecos = np.array([10.0, 15.0, 20.0])\ncom_desconto = precos * 0.9\nlimite = np.maximum(com_desconto, 12.0)\nprint(\"com desconto:\", np.round(com_desconto, 2).tolist())\nprint(\"mínimo de 12:\", limite.tolist())",
    output: "com desconto: [9.0, 13.5, 18.0]\nmínimo de 12: [12.0, 13.5, 18.0]",
    examples: [
      {
        label: "Converta três temperaturas juntas",
        code: "import numpy as np\n\ncelsius = np.array([0, 20, 100])\nfahrenheit = celsius * 9 / 5 + 32\nprint(fahrenheit.tolist())",
        output: "[32.0, 68.0, 212.0]",
      },
    ],
    mission: "Converta um array de temperaturas Celsius para Fahrenheit com `c * 9 / 5 + 32`."
  },
  {
    id: "numpy_broadcasting_eixo",
    section: "NumPy",
    title: "Broadcasting, eixos e reduções",
    intro: "O broadcasting permite aplicar uma operação entre arrays de tamanhos diferentes quando as dimensões são compatíveis. O NumPy compara os tamanhos da direita para a esquerda. Cada par deve ter tamanhos iguais ou um dos tamanhos deve ser `1`. Uma dimensão ausente à esquerda é tratada como `1`.\n\nNesta tabela, uma linha de três bônus se aplica a cada linha da matriz. Para aplicar um bônus diferente por linha, transforme os bônus em uma coluna.\n\n`axis` marca a direção que será reduzida. `axis=0` reúne as linhas e deixa um resultado por coluna. `axis=1` reúne as colunas e deixa um resultado por linha.",
    code: "import numpy as np\nmedidas = np.array([[10, 20, 30], [40, 50, 60]])\nbonus_por_coluna = np.array([1, 0, 2])\najustadas = medidas + bonus_por_coluna\nprint(ajustadas.tolist())\nprint(\"média por coluna:\", ajustadas.mean(axis=0).tolist())\nprint(\"média por linha:\", ajustadas.mean(axis=1).tolist())",
    output: "[[11, 20, 32], [41, 50, 62]]\nmédia por coluna: [26.0, 35.0, 47.0]\nmédia por linha: [21.0, 51.0]",
    examples: [
      {
        label: "Aplique um ajuste diferente em cada linha",
        code: "import numpy as np\n\nnotas = np.array([[2, 4], [6, 8]])\najustes = np.array([1, -1])[:, None]\nprint('Forma dos ajustes:', ajustes.shape)\nprint((notas + ajustes).tolist())",
        output: "Forma dos ajustes: (2, 1)\n[[3, 5], [5, 7]]",
      },
    ],
    mission: "Some um bônus por coluna e calcule médias por linha. Antes de operar, compare os `shape` dos arrays."
  },
  {
    id: "numpy_reshape_concat",
    section: "NumPy",
    title: "reshape, stack e concatenate",
    intro: "`reshape` troca a forma do array e mantém a quantidade de elementos. Por exemplo, seis valores cabem em duas linhas de três.\n\n`stack` empilha arrays em um eixo novo. `concatenate` une arrays em um eixo existente. Para concatenar, os tamanhos dos demais eixos precisam coincidir.",
    code: "import numpy as np\nvalores = np.arange(1, 7)\nmatriz = valores.reshape(2, 3)\nextra = np.array([[7, 8, 9]])\nempilhados = np.stack((matriz, matriz), axis=0)\nunidos = np.concatenate((matriz, extra), axis=0)\nprint(\"matriz:\", matriz.tolist())\nprint(\"shape após stack:\", empilhados.shape)\nprint(\"após concatenate:\", unidos.tolist())",
    output: "matriz: [[1, 2, 3], [4, 5, 6]]\nshape após stack: (2, 2, 3)\napós concatenate: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
    examples: [
      {
        label: "Acrescente uma coluna à tabela",
        code: "import numpy as np\n\nleituras = np.arange(1, 5).reshape(2, 2)\ndia = np.array([[10], [11]])\nprint(np.concatenate([dia, leituras], axis=1).tolist())",
        output: "[[10, 1, 2], [11, 3, 4]]",
      },
    ],
    mission: "Remodele oito valores em uma matriz 4 por 2; empilhe outra matriz e concatene linhas ou colunas compatíveis."
  },
  {
    id: "numpy_estatistica_nan",
    section: "NumPy",
    title: "Estatística e valores ausentes",
    intro: "Um sensor deveria fornecer quatro temperaturas, mas perdeu a segunda. O valor `np.nan` marca essa lacuna no array. `nanmean` e `nanmedian` calculam usando as leituras disponíveis.\n\nInforme quantos valores foram observados. Se o sensor falha principalmente nos dias quentes, a média das leituras disponíveis pode ficar abaixo da média real do período.",
    code: "import numpy as np\n\ntemperatura_c = np.array([12.0, np.nan, 18.0, 20.0])\nobservadas = temperatura_c[~np.isnan(temperatura_c)]\nprint(f\"Cobertura: {observadas.size}/{temperatura_c.size}\")\nprint(f\"Média observada: {np.nanmean(temperatura_c):.2f} °C\")\nprint(f\"Mediana observada: {np.nanmedian(temperatura_c):.1f} °C\")",
    output: "Cobertura: 3/4\nMédia observada: 16.67 °C\nMediana observada: 18.0 °C",
    examples: [
      {
        label: "Compare ausência com zero medido",
        code: "import numpy as np\n\nchuva = np.array([0.0, np.nan, 6.0])\nprint('Dias observados:', np.count_nonzero(~np.isnan(chuva)))\nprint(f'Média observada: {np.nanmean(chuva):.1f} mm')",
        output: "Dias observados: 2\nMédia observada: 3.0 mm",
      },
    ],
    mission: "Imagine descobrir que a leitura perdida foi 30 °C. Antes de calcular, diga se a nova média sobe ou desce. Recalcule a média das quatro leituras e compare com 16,67 °C; depois descreva o que mudou na cobertura."
  },
  {
    id: "numpy_random_generator",
    section: "NumPy",
    title: "Gerador pseudoaleatório e seed",
    intro: "`np.random.default_rng(seed)` cria um gerador local. Com a mesma semente e as mesmas chamadas, você pode repetir a sequência em um ambiente compatível.\n\n`rng.integers(1, 7)` sorteia valores de 1 a 6. O limite de cima fica de fora. Os resultados servem para simular lançamentos de um dado.",
    code: "import numpy as np\nrng = np.random.default_rng(42)\namostra = rng.random(3)\nprint(\"amostra arredondada:\", np.round(amostra, 3).tolist())\nprint(\"repetível:\", np.array_equal(amostra, np.random.default_rng(42).random(3)))",
    output: "amostra arredondada: [0.774, 0.439, 0.859]\nrepetível: True",
    examples: [
      {
        label: "Confirme o intervalo sem depender das faces sorteadas",
        code: "import numpy as np\n\nrng = np.random.default_rng(17)\ndados = rng.integers(1, 7, size=12)\nprint('Lançamentos:', dados.size)\nprint('Todos entre 1 e 6:', np.all((dados >= 1) & (dados <= 6)))",
        output: "Lançamentos: 12\nTodos entre 1 e 6: True",
      },
    ],
    mission: "Simule dez lançamentos com `rng.integers(1, 7, size=10)` e conte os resultados de cada face. Todos os resultados devem estar entre 1 e 6. Uma face pode faltar na amostra. Compare as frequências com as de mil lançamentos."
  },
  {
    id: "numpy_linalg",
    section: "NumPy",
    title: "Álgebra linear: solve e matmul",
    intro: "Uma papelaria vende três cadernos e uma caneta por R$ 9. Outro pedido tem um caderno e duas canetas por R$ 8. Cada linha de `A` representa um pedido. As colunas correspondem, nessa ordem, a cadernos e canetas.\n\n`solve` encontra os preços quando o sistema é quadrado e as equações são independentes. Use `@` para multiplicar matrizes ou aplicar a matriz ao vetor de preços. Confira os totais com `allclose`, que admite pequenas diferenças numéricas.",
    code: "import numpy as np\n\nA = np.array([[3.0, 1.0], [1.0, 2.0]])\nb = np.array([9.0, 8.0])\nprecos = np.linalg.solve(A, b)\nprint(f\"Caderno: R$ {precos[0]:.2f}; caneta: R$ {precos[1]:.2f}\")\nprint(\"Totais reconstruídos:\", (A @ precos).round(2).tolist())\nprint(\"Conferem?\", np.allclose(A @ precos, b))",
    output: "Caderno: R$ 2.00; caneta: R$ 3.00\nTotais reconstruídos: [9.0, 8.0]\nConferem? True",
    examples: [
      {
        label: "Calcule totais a partir de preços conhecidos",
        code: "import numpy as np\n\nquantidades = np.array([[2, 1], [1, 4]])\nprecos = np.array([7, 2])\nprint('Totais:', (quantidades @ precos).tolist())",
        output: "Totais: [16, 15]",
      },
    ],
    mission: "Se o segundo pedido for o dobro exato do primeiro (6 cadernos e 2 canetas por R$ 18), quantos preços você consegue determinar? Monte o sistema. As duas equações agora descrevem a mesma relação e `solve` pode indicar matriz singular."
  }
];
