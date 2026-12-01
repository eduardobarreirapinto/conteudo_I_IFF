export default [
  {
    id: "colab_primeiro_notebook",
    section: "Google Colab",
    title: "Seu primeiro notebook",
    intro: "Um notebook reúne pergunta, instruções e resultados. Primeiro, crie uma célula de texto e escreva, por exemplo: *Pergunta: quantos livros li hoje?* Depois, crie uma célula de código para registrar uma resposta de exemplo. São dois tipos de célula diferentes: `#` dentro do código Python inicia um comentário, mas não cria uma célula de texto. Use Shift+Enter para executar a célula selecionada e avançar.",
    code: "quantidade = 3\nunidade = \"livros\"\nprint(f\"Resposta de exemplo: {quantidade} {unidade}\")",
    output: "Resposta de exemplo: 3 livros",
    mission: "Escreva uma pergunta sobre algo que você consegue contar em um dia. Em outra célula, use `print` para mostrar a unidade da resposta (livros, minutos, visitas…)."
  },
  {
    id: "colab_celulas_execucao",
    section: "Google Colab",
    title: "Células, ordem e estado",
    intro: "As variáveis permanecem na memória do runtime entre execuções. A ordem importa: executar uma célula antes de criar uma variável usada nela causa erro; editar uma célula não atualiza resultados antigos automaticamente. Reiniciar o runtime limpa a memória.",
    code: "# Célula 1: prepare os dados antes de executar a célula 2.\nvalores = [12, 15, 18]\n\n# Célula 2: execute novamente se os dados mudarem.\nmedia = sum(valores) / len(valores)\nprint(f\"Média: {media:.1f}\")",
    output: "Média: 15.0",
    mission: "Separe os dois trechos em células. Preveja a média se trocar 18 por 30. Edite a primeira célula e execute apenas a segunda: a saída continua 15,0. Agora execute ambas na ordem e explique por que obteve 19,0."
  },
  {
    id: "colab_arquivos_drive",
    section: "Google Colab",
    title: "Uploads, Drive e caminhos",
    intro: "Um upload pelo navegador pode ser feito com `from google.colab import files; files.upload()`. Para acessar arquivos persistentes, monte o Drive com `from google.colab import drive; drive.mount('/content/drive')` e use caminhos como `/content/drive/MyDrive/dados/arquivo.csv`. O exemplo cria e lê um CSV temporário, sem depender de upload ou autenticação.",
    code: "from pathlib import Path\nfrom tempfile import TemporaryDirectory\nimport csv\n\nwith TemporaryDirectory() as pasta:\n    caminho = Path(pasta) / \"amostra.csv\"\n    caminho.write_text(\"item,qtd\\ncaderno,3\\n\", encoding=\"utf-8\")\n    with caminho.open(encoding=\"utf-8\", newline=\"\") as arquivo:\n        linhas = list(csv.DictReader(arquivo))\n    print(caminho.name, linhas[0][\"qtd\"])",
    output: "amostra.csv 3",
    mission: "No Colab, envie um CSV ou monte o Drive e construa o caminho com `Path`. Confira se o arquivo existe antes de lê-lo."
  },
  {
    id: "colab_instalar_importar",
    section: "Google Colab",
    title: "Instalar, importar e conferir versões",
    intro: "Use `%pip install numpy` em uma célula do notebook apenas quando o pacote estiver ausente; depois importe a biblioteca e confira `np.__version__`. Registre a versão junto aos resultados, pois ambientes e dependências podem mudar. A linha de instalação abaixo é um comentário para manter o exemplo executável como Python comum.",
    code: "# Em uma célula do Colab, se necessário: %pip install numpy\nimport numpy as np\n\nversao = np.__version__\nprint(\"Biblioteca importada:\", np.__name__)\nprint(\"Versão disponível:\", bool(versao))\n# Para ver o número exato neste ambiente: print(np.__version__)",
    output: "Biblioteca importada: numpy\nVersão disponível: True",
    mission: "Importe NumPy em uma sessão nova e consulte `np.__version__`. Se instalar um pacote, registre a versão usada no notebook."
  },
  {
    id: "colab_reprodutibilidade",
    section: "Google Colab",
    title: "Reprodutibilidade",
    intro: "Uma semente fixa permite repetir a mesma sequência pseudoaleatória no mesmo gerador e ambiente compatível. `default_rng` cria um gerador local; anote a semente e as chamadas usadas para produzir cada amostra.",
    code: "import numpy as np\nrng = np.random.default_rng(42)\namostra = rng.random(3)\nprint(np.round(amostra, 3).tolist())",
    output: "[0.774, 0.439, 0.859]",
    mission: "Execute duas vezes com a mesma semente e compare os valores. Em seguida, altere a semente e compare a nova sequência."
  },
  {
    id: "numpy_array_shape_dtype",
    section: "NumPy",
    title: "ndarray, forma e tipo",
    intro: "Pense em um `ndarray` como uma tabela de números. Aqui, as linhas são duas pessoas e as colunas são três atividades: `shape` mostra essas medidas como (linhas, colunas), `ndim` conta quantas direções existem e `size` conta todas as notas. `dtype` informa o tipo usado para guardar cada valor; o array inteiro compartilha esse tipo.",
    code: "import numpy as np\nnotas = np.array([[8, 7, 9], [6, 10, 8]], dtype=np.int32)\nprint(\"shape:\", notas.shape)\nprint(\"ndim:\", notas.ndim, \"size:\", notas.size)\nprint(\"dtype:\", notas.dtype)",
    output: "shape: (2, 3)\nndim: 2 size: 6\ndtype: int32",
    mission: "Acrescente uma terceira pessoa com três notas. Antes de executar, preveja `shape`, `ndim` e `size`. Confira quais propriedades mudam e qual continua igual."
  },
  {
    id: "numpy_criacao",
    section: "NumPy",
    title: "Criar arrays e escolher dtype",
    intro: "`array` converte sequências em arrays; `zeros` preenche com zeros, `arange` percorre valores até antes do limite final e `linspace` cria uma quantidade definida de pontos. Escolha o tipo conscientemente, por exemplo `int32` ou `float64`.",
    code: "import numpy as np\ninteiros = np.arange(1, 5, dtype=np.int32)\nreais = np.linspace(0, 1, 3, dtype=np.float64)\nprint(inteiros.tolist(), inteiros.dtype)\nprint(reais.tolist(), reais.dtype)",
    output: "[1, 2, 3, 4] int32\n[0.0, 0.5, 1.0] float64",
    mission: "Gere números inteiros de 5 até 14 e crie cinco pontos igualmente espaçados entre 0 e 1. Confira os tipos."
  },
  {
    id: "numpy_indexacao_fatiamento",
    section: "NumPy",
    title: "Indexação, fatias e cópias",
    intro: "Em um array 2D, use primeiro o índice da linha e depois o da coluna. O limite final de uma fatia é excluído. Uma view é como uma janela para parte do array original: mudar pela janela também muda o original. `copy()` faz uma cópia separada, que pode ser alterada sem mexer nele.",
    code: "import numpy as np\noriginal = np.array([[4, 5, 6], [7, 8, 9]])\nprint(\"elemento:\", original[0, 1])\nprint(\"última coluna:\", original[:, -1].tolist())\nview = original[1, :2]\ncopia = original[1, :2].copy()\nview[0] = 70\nprint(\"original após alterar a view:\", original.tolist())\nprint(\"cópia independente:\", copia.tolist())",
    output: "elemento: 5\núltima coluna: [6, 9]\noriginal após alterar a view: [[4, 5, 6], [70, 8, 9]]\ncópia independente: [7, 8]",
    mission: "Selecione a primeira coluna, crie uma cópia antes de alterá-la e compare com uma fatia que compartilha dados."
  },
  {
    id: "numpy_mascaras",
    section: "NumPy",
    title: "Máscaras booleanas e where",
    intro: "Uma comparação elemento a elemento cria uma máscara booleana que pode filtrar um array. `np.where(condição, valor_se_verdadeiro, valor_se_falso)` escolhe valores posição a posição. Aqui, zero é um marcador de demonstração para notas abaixo do corte; na análise real, não confunda um valor substituído com um zero observado. Ao combinar comparações, use `&` ou `|` com cada condição entre parênteses.",
    code: "import numpy as np\npontos = np.array([4, 7, 2, 9])\naprovado = pontos >= 6\nprint(\"máscara:\", aprovado.tolist())\nprint(\"filtrados:\", pontos[aprovado].tolist())\nprint(\"where:\", np.where(aprovado, pontos, 0).tolist())",
    output: "máscara: [False, True, False, True]\nfiltrados: [7, 9]\nwhere: [0, 7, 0, 9]",
    mission: "Filtre valores entre 20 e 30 inclusive, combinando duas comparações com `&` e parênteses."
  },
  {
    id: "numpy_operacoes_vetorizadas",
    section: "NumPy",
    title: "Ufuncs e operações vetorizadas",
    intro: "Operações aritméticas e funções universais do NumPy (`ufuncs`) atuam elemento a elemento em arrays compatíveis, sem escrever um loop Python para cada posição. O resultado continua sendo um array e pode ser arredondado para exibição.",
    code: "import numpy as np\nprecos = np.array([10.0, 15.0, 20.0])\ncom_desconto = precos * 0.9\nlimite = np.maximum(com_desconto, 12.0)\nprint(\"com desconto:\", np.round(com_desconto, 2).tolist())\nprint(\"mínimo de 12:\", limite.tolist())",
    output: "com desconto: [9.0, 13.5, 18.0]\nmínimo de 12: [12.0, 13.5, 18.0]",
    mission: "Converta um array de temperaturas Celsius para Fahrenheit com `c * 9 / 5 + 32`."
  },
  {
    id: "numpy_broadcasting_eixo",
    section: "NumPy",
    title: "Broadcasting, eixos e reduções",
    intro: "Broadcasting é uma regra que deixa o NumPy repetir uma linha ou coluna compatível sem você copiar os valores à mão. Ele compara os tamanhos da direita para a esquerda: iguais ou `1` podem combinar. Nesta tabela, o array de três bônus cabe em cada linha. Para resumir, pense em `axis` como a direção que será comprimida: `axis=0` junta as linhas e deixa um resultado por coluna; `axis=1` junta as colunas e deixa um resultado por linha.",
    code: "import numpy as np\nmedidas = np.array([[10, 20, 30], [40, 50, 60]])\nbonus_por_coluna = np.array([1, 0, 2])\najustadas = medidas + bonus_por_coluna\nprint(ajustadas.tolist())\nprint(\"média por coluna:\", ajustadas.mean(axis=0).tolist())\nprint(\"média por linha:\", ajustadas.mean(axis=1).tolist())",
    output: "[[11, 20, 32], [41, 50, 62]]\nmédia por coluna: [26.0, 35.0, 47.0]\nmédia por linha: [21.0, 51.0]",
    mission: "Some um bônus por coluna e calcule médias por linha. Antes de operar, compare os `shape` dos arrays."
  },
  {
    id: "numpy_reshape_concat",
    section: "NumPy",
    title: "reshape, stack e concatenate",
    intro: "`reshape` reorganiza os valores em outra forma, sem criar nem perder valores. `stack` coloca arrays em uma nova camada, como empilhar folhas; `concatenate` cola as linhas ou colunas lado a lado em um eixo que já existe. Para concatenar, os outros tamanhos precisam combinar.",
    code: "import numpy as np\nvalores = np.arange(1, 7)\nmatriz = valores.reshape(2, 3)\nextra = np.array([[7, 8, 9]])\nempilhados = np.stack((matriz, matriz), axis=0)\nunidos = np.concatenate((matriz, extra), axis=0)\nprint(\"matriz:\", matriz.tolist())\nprint(\"shape após stack:\", empilhados.shape)\nprint(\"após concatenate:\", unidos.tolist())",
    output: "matriz: [[1, 2, 3], [4, 5, 6]]\nshape após stack: (2, 2, 3)\napós concatenate: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
    mission: "Remodele oito valores em uma matriz 4 por 2; empilhe outra matriz e concatene linhas ou colunas compatíveis."
  },
  {
    id: "numpy_estatistica_nan",
    section: "NumPy",
    title: "Estatística e valores ausentes",
    intro: "Um sensor deveria fornecer quatro leituras de temperatura em °C, mas perdeu a segunda. `np.nan` marca a lacuna neste array numérico. `nanmean` e `nanmedian` calculam as estatísticas usando as três leituras disponíveis. Se o sensor costuma falhar nos dias mais quentes, a média observada pode subestimar a do período.",
    code: "import numpy as np\n\ntemperatura_c = np.array([12.0, np.nan, 18.0, 20.0])\nobservadas = temperatura_c[~np.isnan(temperatura_c)]\nprint(f\"Cobertura: {observadas.size}/{temperatura_c.size}\")\nprint(f\"Média observada: {np.nanmean(temperatura_c):.2f} °C\")\nprint(f\"Mediana observada: {np.nanmedian(temperatura_c):.1f} °C\")",
    output: "Cobertura: 3/4\nMédia observada: 16.67 °C\nMediana observada: 18.0 °C",
    mission: "Imagine descobrir que a leitura perdida foi 30 °C. Antes de calcular, diga se a nova média sobe ou desce. Recalcule a média das quatro leituras e compare com 16,67 °C; depois descreva o que mudou na cobertura."
  },
  {
    id: "numpy_random_generator",
    section: "NumPy",
    title: "Gerador pseudoaleatório e seed",
    intro: "`np.random.default_rng(seed)` cria um gerador local. A mesma semente e as mesmas chamadas repetem a sequência no mesmo ambiente compatível. `rng.integers(1, 7)` inclui 1 e exclui 7, intervalo útil para simular um dado.",
    code: "import numpy as np\nrng = np.random.default_rng(42)\namostra = rng.random(3)\nprint(\"amostra arredondada:\", np.round(amostra, 3).tolist())\nprint(\"repetível:\", np.array_equal(amostra, np.random.default_rng(42).random(3)))",
    output: "amostra arredondada: [0.774, 0.439, 0.859]\nrepetível: True",
    mission: "Simule dez lançamentos com `rng.integers(1, 7, size=10)` e conte os resultados de cada face. Todos os resultados devem estar entre 1 e 6. Uma face pode faltar na amostra. Compare as frequências com as de mil lançamentos."
  },
  {
    id: "numpy_linalg",
    section: "NumPy",
    title: "Álgebra linear: solve e matmul",
    intro: "Uma papelaria vende três cadernos e uma caneta por R$ 9. Outro pedido tem um caderno e duas canetas por R$ 8. Cada linha de `A` descreve um pedido. As colunas correspondem, nessa ordem, a cadernos e canetas. Que preços unitários explicam os dois totais?\n\n`solve` resolve o sistema quando a matriz é quadrada e tem posto completo. Aqui, os dois pedidos trazem informações independentes. Use `@` para reconstruir os totais e `allclose` para compará-los com tolerância numérica.",
    code: "import numpy as np\n\nA = np.array([[3.0, 1.0], [1.0, 2.0]])\nb = np.array([9.0, 8.0])\nprecos = np.linalg.solve(A, b)\nprint(f\"Caderno: R$ {precos[0]:.2f}; caneta: R$ {precos[1]:.2f}\")\nprint(\"Totais reconstruídos:\", (A @ precos).round(2).tolist())\nprint(\"Conferem?\", np.allclose(A @ precos, b))",
    output: "Caderno: R$ 2.00; caneta: R$ 3.00\nTotais reconstruídos: [9.0, 8.0]\nConferem? True",
    mission: "Se o segundo pedido for o dobro exato do primeiro (6 cadernos e 2 canetas por R$ 18), quantos preços você consegue determinar? Monte o sistema. As duas equações agora descrevem a mesma relação e `solve` pode indicar matriz singular."
  }
];
