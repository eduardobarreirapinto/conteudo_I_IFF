import colabNumpyLessons from './lessons_colab_numpy.js';
import pandasVisualLessons from './lessons_pandas_visual.js';

function exercise(title, prompt, code, output, comment, visuals = {}) {
  return { title, prompt, code, output, comment, ...visuals };
}

const visualTable = (caption, headers, rows) => ({ table: { caption, headers, rows } });
const visualChart = (chart) => ({ chart });

const exercises = [
  {
    id: 'dados_colab_exercicios',
    section: 'Google Colab',
    title: 'Exercícios de Google Colab',
    intro: 'Use uma célula de texto para explicar sua ideia antes de executar. Comece com uma saída simples e termine conferindo se outra pessoa conseguiria repetir a análise.',
    exercises: [
      exercise(
        'Dê nome ao resultado',
        'Some 15 minutos de leitura pela manhã e 12 à tarde. Mostre o total e a unidade.',
        `manha = 15
tarde = 12
print(f'Tempo total: {manha + tarde} minutos')`,
        'Tempo total: 27 minutos',
        'A soma produz um número. O texto diz o que ele representa e em qual unidade.',
      ),
      exercise(
        'Explique uma linha de código',
        'Registre 3 caixas com 4 livros cada e mostre o total. Acrescente um comentário que explique o cálculo.',
        `caixas = 3
livros_por_caixa = 4
# O total multiplica a quantidade de caixas pelo conteúdo de cada uma.
print(caixas * livros_por_caixa)`,
        '12',
        'Um comentário iniciado por # explica uma decisão ao leitor. Use uma célula de texto para registrar o objetivo do notebook.',
      ),
      exercise(
        'Identifique uma dependência',
        'Em duas células, defina as quantidades 6 e 8 e calcule a média. Qual delas precisa rodar primeiro?',
        `# Célula 1
quantidades = [6, 8]

# Célula 2
print(sum(quantidades) / len(quantidades))`,
        '7.0',
        'A média usa a variável criada na primeira célula. Em uma sessão nova, execute a primeira antes da segunda.',
      ),
      exercise(
        'Atualize uma saída antiga',
        'Calcule o total de [4, 5]. Mude 5 para 7 e mostre tanto o total antigo quanto o recalculado.',
        `valores = [4, 5]
total = sum(valores)
valores[1] = 7
print('Antes:', total)
print('Agora:', sum(valores))`,
        'Antes: 9\nAgora: 11',
        'Mudar os dados não recalcula uma variável que já estava pronta. No notebook, execute de novo a célula que produz o total.',
      ),
      exercise(
        'Monte o caminho de um arquivo',
        'Combine as pastas fictícias aula e dados com o nome turma.csv. Confira o nome e a extensão.',
        `from pathlib import Path

caminho = Path('aula') / 'dados' / 'turma.csv'
print(caminho.as_posix())
print(caminho.suffix)`,
        'aula/dados/turma.csv\n.csv',
        'Path junta as partes do endereço. as_posix exibe barras normais em qualquer sistema. Criar um caminho não cria um arquivo.',
      ),
      exercise(
        'Confira o arquivo antes de usar',
        'Crie um arquivo de texto numa pasta temporária. Compare o que is_file() informa antes e depois da gravação.',
        `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as pasta:
    arquivo = Path(pasta) / 'notas.txt'
    print(arquivo.is_file())
    arquivo.write_text('Ana,8', encoding='utf-8')
    print(arquivo.is_file())`,
        'False\nTrue',
        'O primeiro resultado indica que ainda não havia arquivo. A pasta temporária é descartada ao sair do bloco.',
      ),
      exercise(
        'Leia um CSV completo',
        'Leia um CSV em memória com 2 cadernos e 3 lápis. Converta a coluna quantidade para inteiro e some.',
        `from io import StringIO
import csv

arquivo = StringIO('item,quantidade\\ncaderno,2\\nlápis,3\\n')
linhas = csv.DictReader(arquivo)
total = sum(int(linha['quantidade']) for linha in linhas)
print(total)`,
        '5',
        'DictReader permite usar o nome da coluna. Os valores lidos são textos. int os converte antes da soma.',
      ),
      exercise(
        'Registre uma dependência',
        'Importe NumPy e confira se nome e versão podem entrar na ficha de execução.',
        `import numpy as np

ficha = {'biblioteca': np.__name__, 'versao': np.__version__}
print(ficha['biblioteca'])
print('Versão registrada:', bool(ficha['versao']))`,
        'numpy\nVersão registrada: True',
        'A versão exata varia com o ambiente. Guarde o valor de ficha junto com o notebook para documentar a execução.',
      ),
      exercise(
        'Reproduza uma amostra',
        'Faça duas amostras de quatro inteiros com a mesma semente e compare os arrays.',
        `import numpy as np

amostra_a = np.random.default_rng(15).integers(1, 7, size=4)
amostra_b = np.random.default_rng(15).integers(1, 7, size=4)
print(np.array_equal(amostra_a, amostra_b))`,
        'True',
        'Cada gerador começa no mesmo estado e recebe a mesma chamada. Anote o ambiente e a semente para repetir o experimento.',
      ),
      exercise(
        'Reconstrua a análise sem estado anterior',
        'Monte uma célula que lê três minutos de leitura, calcula a média e cria um CSV com a saída. Ela deve funcionar após reiniciar a sessão.',
        `from io import StringIO
import csv

origem = StringIO('minutos\\n12\\n18\\n15\\n')
valores = [int(linha['minutos']) for linha in csv.DictReader(origem)]
relatorio = StringIO()
writer = csv.writer(relatorio, lineterminator='\\n')
writer.writerow(['observacoes', 'media_minutos'])
writer.writerow([len(valores), f'{sum(valores) / len(valores):.1f}'])
print(relatorio.getvalue().strip())`,
        'observacoes,media_minutos\n3,15.0',
        'A célula contém importações, fonte, cálculo e saída. Ao usar um CSV real, documente também onde a pessoa deve colocá-lo.',
      ),
    ],
  },
  {
    id: 'dados_numpy_exercicios',
    section: 'NumPy',
    title: 'Exercícios de NumPy',
    intro: 'Passe da leitura da forma de um array a uma análise com lacunas, ajuste de valores e resolução de um sistema.',
    exercises: [
      exercise(
        'Leia a forma e o tipo',
        'Crie uma tabela de duas pessoas com duas notas inteiras e mostre a forma, o tamanho e o tipo int32.',
        `import numpy as np

notas = np.array([[6, 9], [7, 8]], dtype=np.int32)
print(notas.shape, notas.size, notas.dtype)`,
        '(2, 2) 4 int32',
        'Cada dimensão contribui para a forma. O tamanho conta todos os elementos, e dtype vale para o array inteiro.',
      ),
      exercise(
        'Gere pontos igualmente espaçados',
        'Crie seis pontos entre 0 e 10, com os dois extremos. Confira o passo.',
        `import numpy as np

pontos = np.linspace(0, 10, 6)
print(pontos.tolist())
print('Passo:', pontos[1] - pontos[0])`,
        '[0.0, 2.0, 4.0, 6.0, 8.0, 10.0]\nPasso: 2.0',
        'Seis pontos com os extremos criam cinco espaços de largura 2. linspace recebe a quantidade de pontos.',
      ),
      exercise(
        'Altere a cópia de uma coluna',
        'Copie a segunda coluna de [[3, 4], [5, 6]] e troque o primeiro valor por 40. Mostre que a origem foi preservada.',
        `import numpy as np

origem = np.array([[3, 4], [5, 6]])
coluna = origem[:, 1].copy()
coluna[0] = 40
print(coluna.tolist())
print(origem.tolist())`,
        '[40, 6]\n[[3, 4], [5, 6]]',
        'O primeiro índice escolhe todas as linhas. O segundo fixa a coluna de índice 1. copy separa os dados antes da edição.',
      ),
      exercise(
        'Filtre por dois limites',
        'Selecione os tempos entre 5 e 10 segundos, incluindo 5 e 10.',
        `import numpy as np

tempos = np.array([4, 5, 8, 10, 11])
mascara = (tempos >= 5) & (tempos <= 10)
print(tempos[mascara].tolist())`,
        '[5, 8, 10]',
        'Cada tempo precisa passar pelas duas comparações. A máscara preserva a ordem dos valores selecionados.',
      ),
      exercise(
        'Calcule receitas sem criar um laço',
        'Multiplique preços unitários de 4,50, 2,00 e 3,50 pelas quantidades 2, 0 e 3. Mostre a receita total.',
        `import numpy as np

precos = np.array([4.5, 2, 3.5])
quantidades = np.array([2, 0, 3])
receitas = precos * quantidades
print(receitas.tolist())
print(f'Total: R$ {receitas.sum():.2f}')`,
        '[9.0, 0.0, 10.5]\nTotal: R$ 19.50',
        'A multiplicação combina os valores que ocupam a mesma posição. A soma reduz o array a um total.',
      ),
      exercise(
        'Ajuste colunas e resuma linhas',
        'Na tabela [[10, 20], [30, 40]], acrescente 2 à primeira coluna e retire 2 da segunda. Calcule a média de cada linha.',
        `import numpy as np

leituras = np.array([[10, 20], [30, 40]])
ajustadas = leituras + np.array([2, -2])
print(ajustadas.tolist())
print(ajustadas.mean(axis=1).tolist())`,
        '[[12, 18], [32, 38]]\n[15.0, 35.0]',
        'O vetor de ajustes se aplica a cada linha por broadcasting. Com axis=1, a média reúne as colunas de uma linha.',
      ),
      exercise(
        'Organize duas remessas em uma tabela',
        'Transforme [12, 15, 18, 20] em duas linhas com duas leituras. Acrescente uma terceira com 21 e 24.',
        `import numpy as np

lote = np.array([12, 15, 18, 20]).reshape(2, 2)
unidos = np.concatenate([lote, np.array([[21, 24]])], axis=0)
print(unidos.tolist())
print(unidos.shape)`,
        '[[12, 15], [18, 20], [21, 24]]\n(3, 2)',
        'reshape mantém quatro leituras no primeiro lote. As tabelas podem ser unidas no eixo das linhas porque ambas têm duas colunas.',
      ),
      exercise(
        'Compare média e cobertura',
        'Calcule média observada e cobertura de temperaturas [18, ausente, 24, 21] em °C.',
        `import numpy as np

temperaturas = np.array([18, np.nan, 24, 21])
presentes = (~np.isnan(temperaturas)).sum()
print(f'Cobertura: {presentes}/{temperaturas.size}')
print(f'Média: {np.nanmean(temperaturas):.1f} °C')`,
        'Cobertura: 3/4\nMédia: 21.0 °C',
        'A média usa três valores conhecidos. A cobertura indica a leitura que ficou de fora do cálculo.',
      ),
      exercise(
        'Conte lançamentos sem pressupor o resultado',
        'Simule 100 lançamentos de um dado. Conte cada face, inclusive se a contagem for zero, e confira o total.',
        `import numpy as np

rng = np.random.default_rng(7)
faces = rng.integers(1, 7, size=100)
contagens = np.bincount(faces, minlength=7)[1:]
print('Faces na tabela:', len(contagens))
print('Lançamentos contados:', contagens.sum())`,
        'Faces na tabela: 6\nLançamentos contados: 100',
        'bincount usa cada inteiro como índice. O índice 0 fica de fora, e minlength reserva posições para todas as faces.',
      ),
      exercise(
        'Descubra dois preços a partir de pedidos',
        'Duas canetas e um lápis custam R$ 11. Uma caneta e dois lápis custam R$ 10. Encontre os preços e confira os totais.',
        `import numpy as np

A = np.array([[2.0, 1.0], [1.0, 2.0]])
b = np.array([11.0, 10.0])
precos = np.linalg.solve(A, b)
print(f'Caneta: R$ {precos[0]:.2f}. Lápis: R$ {precos[1]:.2f}.')
print('Totais conferem:', np.allclose(A @ precos, b))`,
        'Caneta: R$ 4.00. Lápis: R$ 3.00.\nTotais conferem: True',
        'Cada linha de A representa um pedido. solve usa as duas relações independentes, e o produto A @ precos verifica a solução.',
      ),
    ],
  },
  {
    id: 'dados_pandas_exercicios',
    section: 'pandas',
    title: 'Exercícios de pandas',
    intro: 'Resolva em ordem: monte uma tabela, selecione, limpe, transforme, resuma e relacione dados fictícios.',
    exercises: [
      exercise('Monte uma tabela', 'Crie uma tabela com dois sensores e mostre linhas e colunas.', "import pandas as pd; df = pd.DataFrame({'sensor': ['A', 'B'], 'C': [20.1, 20.4]}); print(df.shape)", '(2, 2)', 'shape mostra primeiro o número de linhas e depois o de colunas.', visualTable('DataFrame criado', ['sensor', 'C'], [['A', 20.1], ['B', 20.4]])),
      exercise('Busque pelo rótulo', 'Use sensor como índice e selecione a leitura de B com loc.', "import pandas as pd; df = pd.DataFrame({'sensor': ['A', 'B'], 'mm': [10.2, 10.5]}).set_index('sensor'); print(df.loc['B', 'mm'])", '10.5', 'loc consulta rótulos explícitos da linha e da coluna.', visualTable('DataFrame indexado por sensor', ['sensor', 'mm'], [['A', 10.2], ['B', 10.5]])),
      exercise('Selecione pela posição', 'Exiba a primeira linha de uma tabela com três produtos usando iloc.', "import pandas as pd; df = pd.DataFrame({'item': ['lapis', 'caderno', 'regua'], 'preco': [2.0, 8.5, 3.0]}); print(df.iloc[0]['item'])", 'lapis', 'iloc conta posições começando em zero.', visualTable('Produtos disponíveis para seleção', ['posição', 'item', 'preco'], [[0, 'lapis', 2.0], [1, 'caderno', 8.5], [2, 'regua', 3.0]])),
      exercise('Filtre valores', 'Mostre os pontos com umidade maior que 50%.', "import pandas as pd; df = pd.DataFrame({'ponto': ['P1', 'P2', 'P3'], 'umidade': [48, 53, 61]}); print(df.loc[df.umidade > 50, 'ponto'].tolist())", "['P2', 'P3']", 'A condição cria uma máscara; loc retorna as linhas em que ela é verdadeira.', visualTable('Pontos mantidos pelo filtro', ['ponto', 'umidade (%)'], [['P2', 53], ['P3', 61]])),
      exercise('Preencha uma lacuna', 'Substitua a leitura ausente pela média, sem alterar a coluna de origem.', "import pandas as pd; df = pd.DataFrame({'C': [18.0, None, 24.0]}); preenchida = df.C.fillna(df.C.mean()); print(preenchida.tolist(), int(df.C.isna().sum()))", '[18.0, 21.0, 24.0] 1', 'A coluna derivada fica completa, mas a origem ainda registra a ausência.', visualTable('Coluna original e cópia preenchida', ['linha', 'C original', 'C preenchida'], [[0, 18.0, 18.0], [1, null, 21.0], [2, 24.0, 24.0]])),
      exercise('Leia datas', 'Converta datas de texto e extraia os meses.', "import pandas as pd; datas = pd.to_datetime(pd.Series(['2026-03-05', '2026-11-12'])); print(datas.dt.month.tolist())", '[3, 11]', 'A conversão permite usar propriedades temporais, como mês e ano.', visualTable('Datas convertidas e mês extraído', ['data', 'mês'], [['2026-03-05', 3], ['2026-11-12', 11]])),
      exercise('Crie uma coluna', 'Calcule final menos inicial em duas observações e arredonde apenas para exibir.', "import pandas as pd; df = pd.DataFrame({'inicial': [10.0, 15.0], 'final': [10.4, 14.8]}); df['variacao'] = df.final - df.inicial; print(df.variacao.round(1).tolist())", '[0.4, -0.2]', 'A subtração é feita linha a linha; o arredondamento é só para apresentação.', visualTable('Variação calculada por observação', ['inicial', 'final', 'variação'], [[10.0, 10.4, 0.4], [15.0, 14.8, -0.2]])),
      exercise('Resuma por grupo', 'Calcule a média de leituras para cada bancada.', "import pandas as pd; df = pd.DataFrame({'bancada': ['A', 'A', 'B', 'B'], 'mm': [10.0, 10.2, 12.0, 12.4]}); print(df.groupby('bancada').mm.mean().round(1).to_dict())", "{'A': 10.1, 'B': 12.2}", 'groupby separa os grupos antes de calcular a média.', visualTable('Média de leitura por bancada', ['bancada', 'média (mm)'], [['A', 10.1], ['B', 12.2]])),
      exercise('Relacione tabelas', 'Combine o nome do sensor com a leitura por meio da chave id.', "import pandas as pd; a = pd.DataFrame({'id': [1, 2], 'nome': ['A', 'B']}); b = pd.DataFrame({'id': [1, 2], 'C': [20.1, 20.4]}); print(a.merge(b, on='id').shape)", '(2, 3)', 'merge combina linhas pela chave escolhida; confira linhas sem correspondência.', visualTable('Tabelas combinadas pela chave id', ['id', 'nome', 'C'], [[1, 'A', 20.1], [2, 'B', 20.4]])),
      exercise('Compare grupos em tabela larga', 'Crie uma tabela com média de tensão por turno e sensor.', "import pandas as pd; df = pd.DataFrame({'turno': ['M', 'M', 'T', 'T'], 'sensor': ['A', 'B', 'A', 'B'], 'V': [1., 2., 1.5, 2.5]}); p = df.pivot_table(index='turno', columns='sensor', values='V'); print(p.shape)", '(2, 2)', 'A tabela dinâmica reorganiza as categorias para facilitar a comparação.', visualTable('Média de tensão em tabela dinâmica', ['turno', 'sensor A (V)', 'sensor B (V)'], [['M', 1.0, 2.0], ['T', 1.5, 2.5]])),
    ],
  },
  {
    id: 'dados_matplotlib_exercicios',
    section: 'Matplotlib',
    title: 'Exercícios de Matplotlib',
    intro: 'Escolha o gráfico pela pergunta. Identifique eixos, unidade e limites para que a imagem conte uma história fiel.',
    exercises: [
      exercise('Acompanhe o tempo', 'Desenhe três leituras em uma linha e conte os pontos.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); ax.plot([1, 2, 3], [2, 4, 3], marker='o'); print(len(ax.lines[0].get_xdata()))", '3', 'Linhas servem para acompanhar dados ordenados no tempo.', visualChart({ type: 'line', title: 'Leituras ao longo do tempo', x: [1, 2, 3], y: [2, 4, 3], xLabel: 'Leitura', yLabel: 'Valor' })),
      exercise('Compare categorias', 'Faça barras para os valores 5 e 8 nos grupos A e B.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); ax.bar(['A', 'B'], [5, 8]); ax.set_ylabel('Quantidade'); print(len(ax.patches))", '2', 'Barras partindo de zero ajudam a comparar quantidades.', visualChart({ type: 'bar', title: 'Quantidade por grupo', x: ['A', 'B'], y: [5, 8], xLabel: 'Grupo', yLabel: 'Quantidade' })),
      exercise('Observe pares', 'Faça uma dispersão com os pares (1,2), (2,3) e (3,5).', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); pontos = ax.scatter([1, 2, 3], [2, 3, 5]); print('Pares:', len(pontos.get_offsets()))", 'Pares: 3', 'A contagem vem dos pontos realmente desenhados. Dispersão mostra pares; associação visual não prova causa.', visualChart({ type: 'scatter', title: 'Pares observados', x: [1, 2, 3], y: [2, 3, 5], xLabel: 'x', yLabel: 'y' })),
      exercise('Veja a distribuição', 'Crie um histograma de seis valores usando três intervalos.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); contagens, bordas, _ = ax.hist([1, 1, 2, 3, 3, 3], bins=3); print(int(contagens.sum()))", '6', 'O histograma agrupa números em intervalos, e as bordas afetam a forma.', visualChart({ type: 'histogram', title: 'Distribuição dos seis valores', values: [1, 1, 2, 3, 3, 3], bins: 3, xLabel: 'Valor', yLabel: 'Frequência' })),
      exercise('Mostre quartis', 'Crie um boxplot para cinco valores e confira a mediana.', "import matplotlib.pyplot as plt; import numpy as np; valores = [2, 3, 3, 4, 8]; fig, ax = plt.subplots(); ax.boxplot(valores); print(np.median(valores))", '3.0', 'O boxplot resume quartis e extremos, mas não mostra cada observação.', visualChart({ type: 'boxplot', title: 'Resumo dos cinco valores', values: [2, 3, 3, 4, 8], xLabel: 'Série', yLabel: 'Valor' })),
      exercise('Organize painéis', 'Crie dois eixos na mesma figura e conte-os.', "import matplotlib.pyplot as plt; fig, axes = plt.subplots(1, 2); print(len(axes))", '2', 'Subplots permitem comparar gráficos sem sobrepor informações.', visualChart({ panels: [{ type: 'empty', title: 'Eixo 1' }, { type: 'empty', title: 'Eixo 2' }] })),
      exercise('Dê contexto', 'Adicione título e eixo em graus Celsius a uma série.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); ax.plot([1, 2], [20, 21]); ax.set(title='Temperatura simulada', xlabel='Hora', ylabel='Temperatura (°C)'); print(ax.get_ylabel())", 'Temperatura (°C)', 'Título e eixos dizem o que e em qual unidade foi observado.', visualChart({ type: 'line', title: 'Temperatura simulada', x: [1, 2], y: [20, 21], xLabel: 'Hora', yLabel: 'Temperatura (°C)' })),
      exercise('Mostre incerteza', 'Plote uma leitura de 20 °C com barra de 0,2 °C.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); ax.errorbar([1], [20.0], yerr=[0.2], fmt='o', capsize=4); print('Centro e incerteza informados')", 'Centro e incerteza informados', 'Explique se a barra representa desvio padrão, incerteza padrão ou outra quantidade.', visualChart({ type: 'errorbar', title: 'Leitura e incerteza informada', x: [1], y: [20.0], yError: [0.2], xLabel: 'Medição', yLabel: 'Temperatura (°C)' })),
      exercise('Use escala logarítmica', 'Mostre 10, 100 e 1000 em escala logarítmica.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); ax.plot([1, 2, 3], [10, 100, 1000]); ax.set_yscale('log'); print(ax.get_yscale())", 'log', 'Escala log destaca razões e só aceita valores positivos.', visualChart({ type: 'line', title: 'Valores em escala logarítmica', x: [1, 2, 3], y: [10, 100, 1000], xLabel: 'Posição', yLabel: 'Valor', yScale: 'log' })),
      exercise('Exporte uma figura', 'Salve uma figura SVG temporária e verifique se tem conteúdo.', "from pathlib import Path; from tempfile import TemporaryDirectory; import matplotlib.pyplot as plt; d = TemporaryDirectory(); f, ax = plt.subplots(); ax.plot([1, 2], [3, 4]); p = Path(d.name) / 'grafico.svg'; f.savefig(p); print(p.suffix, p.stat().st_size > 0)", '.svg True', 'Guarde também o código e os dados para que a figura possa ser reproduzida.', visualChart({ type: 'line', title: 'Figura salva como SVG', x: [1, 2], y: [3, 4], xLabel: 'x', yLabel: 'y' })),
    ],
  },
  {
    id: 'dados_projeto_exercicios',
    section: 'Projeto Integrador',
    title: 'Exercícios do projeto de análise',
    intro: 'Junte pergunta, tabela, limpeza, resumo, visualização e validação usando dados fictícios. Explique suas escolhas.',
    exercises: [
      exercise('Defina a pergunta', 'Registre a comparação de temperatura entre os turnos manhã e tarde.', "pergunta = {'medida': 'temperatura_C', 'grupos': ['manhã', 'tarde']}; print(pergunta['medida'], 'por turno')", 'temperatura_C por turno', 'Uma pergunta define medida e grupos antes da escolha do gráfico.'),
      exercise('Monte a tabela de dados', 'Registre quatro leituras fictícias em °C e mostre a quantidade de registros.', "import pandas as pd; df = pd.DataFrame({'turno': ['M', 'M', 'T', 'T'], 'C': [20.0, 20.2, 20.4, 20.3], 'unidade': ['°C'] * 4}); print(len(df), df.unidade.unique().tolist())", "4 ['°C']", 'Unidade é metadado importante para não misturar grandezas.', visualTable('Leituras fictícias da amostra', ['turno', 'temperatura (°C)', 'unidade'], [['M', 20.0, '°C'], ['M', 20.2, '°C'], ['T', 20.4, '°C'], ['T', 20.3, '°C']])),
      exercise('Audite as linhas', 'Conte ausências e duplicatas antes de limpar a tabela.', "import pandas as pd; df = pd.DataFrame({'id': [1, 2, 2], 'valor': [10.0, None, 10.0]}); print(int(df.valor.isna().sum()), int(df.duplicated().sum()))", '1 1', 'Conte possíveis problemas antes de alterar ou remover registros.', visualTable('Linhas originais antes da limpeza', ['id', 'valor'], [[1, 10.0], [2, null], [2, 10.0]])),
      exercise('Filtre por status', 'Mantenha os registros marcados como OK e conte-os.', "import pandas as pd; df = pd.DataFrame({'id': [1, 2, 3], 'status': ['OK', 'ERRO', 'OK']}); bons = df.loc[df.status.eq('OK')]; print(len(bons))", '2', 'O critério do filtro fica explícito; registre quantos dados ficaram de fora.', visualTable('Registros mantidos após o filtro', ['id', 'status'], [[1, 'OK'], [3, 'OK']])),
      exercise('Resuma cada turno', 'Calcule contagem e média de temperatura para manhã e tarde.', "import pandas as pd; df = pd.DataFrame({'turno': ['M', 'M', 'T', 'T'], 'C': [20.0, 20.2, 20.4, 20.6]}); r = df.groupby('turno').C.agg(['count', 'mean']); print(r['mean'].round(1).tolist())", '[20.1, 20.5]', 'Mostre a quantidade junto da média para dar contexto ao resumo.', visualTable('Contagem e média por turno', ['turno', 'leituras', 'média (°C)'], [['M', 2, 20.1], ['T', 2, 20.5]])),
      exercise('Escolha barras', 'Desenhe as médias por turno e rotule a unidade.', "import matplotlib.pyplot as plt; fig, ax = plt.subplots(); ax.bar(['M', 'T'], [20.1, 20.5]); ax.set_ylabel('Temperatura média (°C)'); print(len(ax.patches))", '2', 'Barras comparam grupos; inclua número de observações e evite sugerir causalidade.', visualChart({ type: 'bar', title: 'Temperatura média por turno', x: ['M', 'T'], y: [20.1, 20.5], xLabel: 'Turno', yLabel: 'Temperatura média (°C)' })),
      exercise('Converta sem apagar', 'Converta 12 e 25 mm para metros em uma nova coluna.', "import pandas as pd; df = pd.DataFrame({'mm': [12.0, 25.0]}); df['m'] = df.mm / 1000; print(df.m.tolist())", '[0.012, 0.025]', 'A coluna nova preserva o original e marca a unidade de destino.', visualTable('Valores originais e convertidos', ['mm', 'm'], [[12.0, 0.012], [25.0, 0.025]])),
      exercise('Valide uma faixa didática', 'Marque valores entre 0 e 100 °C, inclusive.', "import pandas as pd; df = pd.DataFrame({'C': [-1.0, 20.0, 101.0]}); print(df.C.between(0, 100).tolist())", '[False, True, False]', 'Os limites são do exemplo; num projeto real devem vir de requisito ou procedimento.', visualTable('Valores e resultado da verificação da faixa', ['temperatura (°C)', 'dentro da faixa'], [[-1.0, false], [20.0, true], [101.0, false]])),
      exercise('Reproduza uma simulação', 'Gere cinco inteiros com semente fixa e confira o tamanho.', "import numpy as np; rng = np.random.default_rng(2026); amostra = rng.integers(0, 10, size=5); print(len(amostra))", '5', 'Semente ajuda a reproduzir a simulação; ela não torna os dados simulados observações reais.'),
      exercise('Redija uma conclusão cautelosa', 'Compare médias 20,1 °C e 20,5 °C e não atribua causa ao turno.', "medias = {'manhã': 20.1, 'tarde': 20.5}; print('Na amostra, tarde=', round(medias['tarde'], 1), '°C e manhã=', round(medias['manhã'], 1), '°C; não se conclui causa.')", 'Na amostra, tarde= 20.5 °C e manhã= 20.1 °C; não se conclui causa.', 'Relate a comparação e limite a conclusão ao que os dados permitem afirmar.'),
    ],
  },
];

const sections = ['Google Colab', 'NumPy', 'pandas', 'Matplotlib', 'Projeto Integrador'];
const lessons = [...colabNumpyLessons, ...pandasVisualLessons, ...exercises];
const orderedLessons = sections.flatMap((section) =>
  lessons.filter((lesson) => lesson.section === section)
);

export default orderedLessons;
