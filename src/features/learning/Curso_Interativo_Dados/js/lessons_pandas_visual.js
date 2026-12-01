// As células do projeto compartilham a mesma fonte e podem ser copiadas isoladamente.
const pedidosLivraria = `from io import StringIO
import pandas as pd

csv = """pedido,data,receita_rs
101,2026-01-03,60
102,2026-01-10,40
103,2026-02-02,90
103,2026-02-02,90
104,2026-02-10,
105,2026-03-02,0
106,2026-03-10,80"""
bruto = pd.read_csv(StringIO(csv))
dados = bruto.drop_duplicates().copy()
if dados['pedido'].isna().any() or not dados['pedido'].is_unique:
    raise ValueError('Confira pedidos sem identificador ou com dados conflitantes.')
dados['data'] = pd.to_datetime(dados['data'], format='%Y-%m-%d', errors='raise')
dados['receita_rs'] = pd.to_numeric(dados['receita_rs'], errors='raise')
dados['mes'] = dados['data'].dt.strftime('%Y-%m')`;

const resumoLivraria = pedidosLivraria + `

resumo = dados.groupby('mes').agg(
    pedidos=('pedido', 'size'),
    conhecidos=('receita_rs', 'count'),
    receita_conhecida=('receita_rs', lambda valores: valores.sum(min_count=1)),
)
resumo['completo'] = resumo['conhecidos'].eq(resumo['pedidos'])`;

export default [
  {
    id: 'pandas_series_dataframe',
    section: 'pandas',
    title: 'Series e DataFrame',
    intro: "Uma `Series` é como uma coluna com nomes de linha. Um `DataFrame` é como uma planilha com várias colunas. Quando juntamos Series, o pandas combina os nomes iguais, mesmo se estiverem em ordens diferentes; um nome que não encontrar par vira dado ausente. Descubra quem mora em Recife antes de olhar a saída.",
    code: `import pandas as pd

notas = pd.Series([8, 7], index=['Lia', 'Noah'], name='nota')
cidades = pd.Series(['Recife', 'Natal'], index=['Noah', 'Lia'])
turma = pd.DataFrame({'nota': notas, 'cidade': cidades})
print(turma.loc['Lia'].to_dict())
print(turma.loc['Noah'].to_dict())`,
    output: "{'nota': 8, 'cidade': 'Natal'}\n{'nota': 7, 'cidade': 'Recife'}",
    mission: "Inverta as linhas de `cidades` com `cidades.iloc[::-1]`. Preveja os pares. Depois troque o rótulo Noah por outro nome e verifique onde aparecem dados ausentes.",
  },
  {
    id: 'pandas_leitura_inspecao',
    section: 'pandas',
    title: 'Leitura e inspeção',
    intro: 'read_csv lê CSV; head, shape, columns e dtypes ajudam a conferir a estrutura antes de analisar. Para uma amostra em memória, use StringIO.',
    code: `from io import StringIO
import pandas as pd

csv = StringIO('nome,nota\\nAna,8\\nBia,9\\n')
df = pd.read_csv(csv)
print(f"shape={df.shape}; colunas={list(df.columns)}; nota_media={df['nota'].mean():.1f}")`,
    output: "shape=(2, 2); colunas=['nome', 'nota']; nota_media=8.5",
    mission: 'Leia um CSV com as colunas produto e preço. Inspecione as primeiras linhas e confirme se preço foi inferido como número.',
  },
  {
    id: 'pandas_loc_iloc',
    section: 'pandas',
    title: 'Seleção com loc e iloc',
    intro: "`loc` seleciona pelo rótulo e `iloc` pela posição, a partir de zero. `at` acessa uma célula pelo par de rótulos. A linha de Bia pode mudar de posição quando ordenamos a tabela. Seu nome continua permitindo localizar a mesma nota com `loc` ou `at`.",
    code: `import pandas as pd

df = pd.DataFrame(
    {'curso': ['Dados', 'Web', 'Dados'], 'nota': [8, 9, 7]},
    index=['Ana', 'Bia', 'Caio'],
)
print({
    'por_rotulo': int(df.loc['Bia', 'nota']),
    'por_posicao': int(df.iloc[0, 1]),
})`,
    output: "{'por_rotulo': 9, 'por_posicao': 8}",
    mission: "Selecione com `loc` as notas da turma Dados. Ordene a tabela por nota decrescente. Preveja o resultado de `df.at['Bia', 'nota']` e da primeira linha com `iloc` após ordenar.",
  },
  {
    id: 'pandas_filtros',
    section: 'pandas',
    title: 'Filtros e ordenação',
    intro: 'Combine condições booleanas com & ou | e envolva cada comparação entre parênteses. Depois, use sort_values para ordenar sem alterar o DataFrame original.',
    code: `import pandas as pd

df = pd.DataFrame({
    'nome': ['Ana', 'Bia', 'Caio'],
    'nota': [8, 9, 10],
    'status': ['ativa', 'ativa', 'inativa'],
})
selecionados = df.loc[(df['nota'] >= 8) & df['status'].eq('ativa')]
selecionados = selecionados.sort_values('nota', ascending=False)
print(selecionados.to_json(orient='records', force_ascii=False))`,
    output: '[{"nome":"Bia","nota":9,"status":"ativa"},{"nome":"Ana","nota":8,"status":"ativa"}]',
    mission: 'Filtre os pedidos acima de R$ 50 feitos no estado SP e ordene do maior para o menor valor.',
  },
  {
    id: 'pandas_limpeza_nulos',
    section: 'pandas',
    title: 'Nulos e duplicatas',
    intro: "Nesta planilha, cada aluno tem uma única avaliação. Beto foi importado duas vezes e sua nota aguarda lançamento. Confira a chave e as linhas originais antes de remover uma repetição. Preserve a pendência para mostrar quantos alunos a média representa.",
    code: `import pandas as pd

bruto = pd.DataFrame({
    'aluno': ['Ana', 'Beto', 'Beto', 'Caio'],
    'nota': [8.5, None, None, 7.0],
})
print('Cópias idênticas a linhas anteriores:', bruto.duplicated().sum())
turma = bruto.drop_duplicates().copy()
validas = turma['nota'].count()
print(f"Notas registradas: {validas}/{len(turma)}")
print(f"Média das notas registradas: {turma['nota'].mean():.2f}")
print(turma.loc[turma['nota'].isna(), 'aluno'].tolist())`,
    output: "Cópias idênticas a linhas anteriores: 1\nNotas registradas: 2/3\nMédia das notas registradas: 7.75\n['Beto']",
    mission: "Calcule a média que resultaria de `turma['nota'].fillna(0)`. Por que 5,17 responde a outra pergunta? O que você comunicaria a quem aguarda a média da turma?",
  },
  {
    id: 'pandas_tipos_datas_texto',
    section: 'pandas',
    title: 'Tipos, datas e texto',
    intro: 'Converta datas com to_datetime e números com to_numeric, escolhendo errors conforme a política de limpeza. O acessor .str facilita normalizar texto; strip remove espaços nas pontas.',
    code: `import pandas as pd

df = pd.DataFrame({
    'nome': [' ana ', 'BIA'],
    'data': ['2026-01-02', '2026-01-03'],
    'email': ['ANA@EXEMPLO.COM', 'bia@EXEMPLO.COM'],
})
df['nome'] = df['nome'].astype('string').str.strip().str.title()
df['email'] = df['email'].str.lower()
df['data'] = pd.to_datetime(df['data'])
saida = df.assign(data=df['data'].dt.strftime('%Y-%m-%d'))
print(saida.to_json(orient='records', force_ascii=False))`,
    output: '[{"nome":"Ana","data":"2026-01-02","email":"ana@exemplo.com"},{"nome":"Bia","data":"2026-01-03","email":"bia@exemplo.com"}]',
    mission: 'Converta uma coluna de datas, remova espaços de uma coluna de nomes e padronize os e-mails em minúsculas.',
  },
  {
    id: 'pandas_colunas_agregadas',
    section: 'pandas',
    title: 'Colunas derivadas e arrays',
    intro: "Cada linha contém quantidade e preço em reais por unidade. Multiplicá-los dá o valor daquele item no pedido, em reais. pandas alinha as Series por índice. `to_numpy()` fornece os valores sem os rótulos. Prefira a multiplicação vetorizada para calcular a coluna; use `apply` por linha apenas quando uma função personalizada precisar consultar várias colunas.",
    code: `import pandas as pd

df = pd.DataFrame({
    'produto': ['Caderno', 'Lápis'],
    'quantidade': [3, 6],
    'preco': [10.0, 3.0],
})
df['total'] = df['quantidade'] * df['preco']
df['rotulo'] = df.apply(
    lambda linha: f\"{linha['produto']}: R$ {linha['total']:.2f}\", axis=1,
)
totais = df['total'].to_numpy()
print(f"totais={totais.tolist()}; media={df['total'].mean():.2f}")
print("rótulos:", df['rotulo'].tolist())`,
    output: "totais=[30.0, 18.0]; media=24.00\nrótulos: ['Caderno: R$ 30.00', 'Lápis: R$ 18.00']",
    mission: 'Crie uma coluna desconto a partir do preço e transforme a coluna final em um array NumPy.',
  },
  {
    id: 'pandas_groupby_agg',
    section: 'pandas',
    title: 'Agrupamentos com groupby e agg',
    intro: "`groupby` reúne as linhas de cada turma. Em `agg`, `size` conta as linhas, `count` conta notas preenchidas e `mean` usa as notas preenchidas como denominador. Confira quantos alunos cada média representa.",
    code: `import pandas as pd

df = pd.DataFrame({'turma': ['A', 'A', 'B', 'B'], 'nota': [8, 10, 7, None]})
resumo = df.groupby('turma', as_index=False).agg(
    inscritos=('nota', 'size'),
    avaliados=('nota', 'count'),
    media=('nota', 'mean'),
    maior_nota=('nota', 'max'),
)
print(resumo.to_json(orient='records', force_ascii=False))`,
    output: "[{\"turma\":\"A\",\"inscritos\":2,\"avaliados\":2,\"media\":9.0,\"maior_nota\":10.0},{\"turma\":\"B\",\"inscritos\":2,\"avaliados\":1,\"media\":7.0,\"maior_nota\":7.0}]",
    mission: "Calcule a média das três notas conhecidas. Compare 8,33 com a média simples das duas médias de turma (8,0). Explique o efeito de dar o mesmo peso a turmas com diferentes quantidades de notas.",
  },
  {
    id: 'pandas_merge_concat',
    section: 'pandas',
    title: 'Juntar tabelas',
    intro: "A sigla da unidade federativa (UF) de cada pedido permite buscar o nome do estado. `concat` empilha as remessas de janeiro e fevereiro. `merge(..., how='left')` mantém todos os pedidos, mesmo quando uma UF não encontra estado. `validate='many_to_one'` exige uma única linha por UF no cadastro. `indicator=True` marca quais pedidos ficaram sem correspondência.",
    code: `import pandas as pd

jan = pd.DataFrame({'pedido': [101, 102], 'uf': ['RS', 'PA'], 'valor': [80, 120]})
fev = pd.DataFrame({'pedido': [103], 'uf': ['RS'], 'valor': [50]})
estados = pd.DataFrame({'uf': ['RS', 'PA'], 'estado': ['Rio Grande do Sul', 'Pará']})
vendas = pd.concat([jan, fev], ignore_index=True)
resultado = vendas.merge(estados, on='uf', how='left', validate='many_to_one', indicator=True)
print('Pedidos antes e depois:', len(vendas), len(resultado))
print('Sem correspondência:', resultado['_merge'].eq('left_only').sum())
print(resultado['estado'].tolist())`,
    output: "Pedidos antes e depois: 3 3\nSem correspondência: 0\n['Rio Grande do Sul', 'Pará', 'Rio Grande do Sul']",
    mission: "Retire PA do cadastro e localize o pedido sem correspondência. Depois restaure PA e duplique RS no cadastro. Por que apenas a segunda alteração viola `many_to_one`?",
  },
  {
    id: 'pandas_pivot_melt',
    section: 'pandas',
    title: 'Tabelas dinâmicas: pivot e melt',
    intro: "Uma tabela em formato longo tem uma linha por venda. `pivot_table` espalha os canais em colunas e soma vendas do mesmo mês e canal; esse formato largo facilita comparar totais. `melt` volta os totais para linhas, mas não recupera vendas individuais que foram somadas. `pd.crosstab(df['mes'], df['canal'])` conta quantas linhas há em cada combinação. Use zero para combinação vazia só quando isso significar realmente nenhuma venda; se a coleta faltou, preserve essa ausência.",
    code: `import pandas as pd

df = pd.DataFrame({
    'mes': ['2026-01', '2026-01', '2026-02', '2026-02'],
    'canal': ['Loja', 'App', 'Loja', 'App'],
    'venda': [10, 15, 12, 18],
})
tabela = df.pivot_table(
    index='mes', columns='canal', values='venda', aggfunc='sum', fill_value=0,
)
longo = tabela.reset_index().melt(
    id_vars='mes', var_name='canal', value_name='total',
).sort_values(['mes', 'canal'])
print(longo.to_json(orient='records', force_ascii=False))`,
    output: '[{"mes":"2026-01","canal":"App","total":15},{"mes":"2026-01","canal":"Loja","total":10},{"mes":"2026-02","canal":"App","total":18},{"mes":"2026-02","canal":"Loja","total":12}]',
    mission: "Adicione uma segunda venda de 5 no App em janeiro. Preveja o valor da célula janeiro/App após `sum` (20) e a contagem no `crosstab` (2). Quais valores o `melt` permite recuperar?",
  },
  {
    id: 'pandas_timeseries_export',
    section: 'pandas',
    title: 'Séries temporais e exportação',
    intro: "`resample('MS')` reúne eventos em meses do calendário e usa o primeiro dia como rótulo. Janeiro aparece como dia 1 mesmo que a primeira venda tenha ocorrido no dia 2. Quando há lacunas, `sum(min_count=1)` deixa ausente um mês sem valores observados. Investigue se faltam vendas ou registros.",
    code: `from io import StringIO
import pandas as pd

vendas = pd.DataFrame({
    'data': pd.to_datetime(['2026-01-02', '2026-01-20', '2026-02-05']),
    'valor': [10, 15, 7],
})
mensal = vendas.set_index('data')['valor'].resample('MS').sum(min_count=1)
mensal = mensal.rename('total').reset_index()
buffer = StringIO()
mensal.to_csv(buffer, index=False, date_format='%Y-%m-%d')
print(buffer.getvalue().strip())`,
    output: 'data,total\n2026-01-01,25\n2026-02-01,7',
    mission: 'Agrupe uma série de eventos por semana ou mês e exporte o resultado com datas em formato ISO.',
  },
  {
    id: 'mpl_fig_axes',
    section: 'Matplotlib',
    title: 'Figure e Axes',
    intro: "A `Figure` é a figura inteira, incluindo suas margens. Cada `Axes` é uma área de desenho que contém seus próprios eixos x e y, título e dados. `fig, ax = plt.subplots()` cria uma figura com uma área. Conte os pontos e procure o dia com mais acessos.",
    code: `import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(5, 3))
ax.plot([1, 2, 3], [2, 4, 3], marker='o')
ax.set_title('Acessos por dia')
ax.set_xlabel('Dia')
ax.set_ylabel('Acessos')
print(f"axes={len(fig.axes)}; linhas={len(ax.lines)}; pontos={len(ax.lines[0].get_xdata())}")`,
    output: 'axes=1; linhas=1; pontos=3',
    chart: { type: 'line', title: 'Acessos por dia', x: [1, 2, 3], y: [2, 4, 3], xLabel: 'Dia', yLabel: 'Acessos' },
    mission: 'Crie uma Figure e um Axes para representar três temperaturas e nomeie os dois eixos.',
  },
  {
    id: 'mpl_line_bar_scatter',
    section: 'Matplotlib',
    title: 'Linhas, barras e dispersão',
    intro: "Dias têm uma ordem que pode justificar unir os pontos por linhas. Categorias independentes permitem comparar alturas de barras a partir de zero. Cada ponto de dispersão reúne duas medidas da mesma observação. Para atribuir uma causa a um padrão, é preciso conhecer a coleta e outras variáveis envolvidas.",
    code: `import matplotlib.pyplot as plt

dias = [1, 2, 3]
fig, axs = plt.subplots(1, 3, figsize=(9, 3))
axs[0].plot(dias, [3, 5, 4], marker='o')
axs[0].set_title('Linha')
axs[0].set(xlabel='Dia', ylabel='Valor')
axs[1].bar(['A', 'B', 'C'], [3, 5, 4])
axs[1].set_title('Barras')
axs[1].set(xlabel='Categoria', ylabel='Valor')
axs[2].scatter([1, 2, 3], [2, 4, 3])
axs[2].set_title('Dispersão')
axs[2].set(xlabel='X', ylabel='Y')
fig.tight_layout()
print(f"Figura: {len(axs)} painéis — linha, barras e dispersão.")`,
    output: 'Figura: 3 painéis — linha, barras e dispersão.',
    chart: { panels: [
      { type: 'line', title: 'Linha', x: [1, 2, 3], y: [3, 5, 4], xLabel: 'Dia', yLabel: 'Valor' },
      { type: 'bar', title: 'Barras', x: ['A', 'B', 'C'], y: [3, 5, 4], xLabel: 'Categoria', yLabel: 'Valor' },
      { type: 'scatter', title: 'Dispersão', x: [1, 2, 3], y: [2, 4, 3], xLabel: 'X', yLabel: 'Y' },
    ] },
    mission: 'Represente a evolução mensal com linhas, compare três categorias em barras e relacione duas medidas com dispersão.',
  },
  {
    id: 'mpl_hist_boxplot',
    section: 'Matplotlib',
    title: 'Histograma e boxplot',
    intro: "Seis alunos fizeram uma prova de 0 a 10. No histograma, as alturas contam quantas notas caem em cada faixa. No boxplot, a linha central é a mediana e a caixa vai do primeiro ao terceiro quartil (os pontos que deixam cerca de um quarto das notas de cada lado). A distância entre esses quartis é a amplitude interquartil. Os bigodes costumam alcançar valores até 1,5 vez essa distância; pontos além deles merecem investigação, mas não são automaticamente erros.",
    code: `import matplotlib.pyplot as plt

notas = [5, 6, 7, 7, 8, 10]
fig, axs = plt.subplots(1, 2, figsize=(7, 3))
axs[0].hist(notas, bins=3, edgecolor='black')
axs[0].set_title('Distribuição das notas')
axs[0].set(xlabel='Nota', ylabel='Frequência')
axs[1].boxplot(notas)
axs[1].set_title('Resumo das notas')
axs[1].set(xlabel='Turma', ylabel='Nota')
fig.tight_layout()
print(f"Figura: histograma com {len(notas)} notas; boxplot resume a mesma distribuição.")`,
    output: 'Figura: histograma com 6 notas; boxplot resume a mesma distribuição.',
    chart: { panels: [
      { type: 'histogram', title: 'Distribuição das notas', values: [5, 6, 7, 7, 8, 10], bins: 3, xLabel: 'Nota', yLabel: 'Frequência' },
      { type: 'boxplot', title: 'Resumo das notas', values: [5, 6, 7, 7, 8, 10], xLabel: 'Turma', yLabel: 'Nota' },
    ] },
    mission: "Conte quantas notas ficam abaixo de 7. A mediana é 7. Troque `bins=3` por `bins=6` e explique por que o histograma muda e a mediana permanece igual.",
  },
  {
    id: 'mpl_subplots',
    section: 'Matplotlib',
    title: 'Vários gráficos com subplots',
    intro: 'Quatro turnos registram o mesmo indicador na mesma unidade. `subplots` organiza vários Axes em uma Figure. A forma do array retornado depende da quantidade de linhas e colunas; `axs.flat` facilita percorrer a grade. Como a comparação é entre turnos, mantenha uma escala vertical comum.',
    code: `import matplotlib.pyplot as plt

fig, axs = plt.subplots(2, 2, figsize=(7, 5), sharey=True)
titulos = ['Manhã', 'Tarde', 'Noite', 'Madrugada']
valores = [[1, 4, 6], [2, 6, 3], [5, 1, 6], [6, 2, 4]]
for ax, titulo, serie in zip(axs.flat, titulos, valores):
    ax.plot([1, 2, 3], serie, marker='o')
    ax.set_title(titulo)
    ax.set(xlabel='Amostra', ylabel='Valor')
fig.tight_layout()
print(f"subplots={axs.shape[0]}x{axs.shape[1]}; paineis={axs.size}; títulos={titulos}")`,
    output: "subplots=2x2; paineis=4; títulos=['Manhã', 'Tarde', 'Noite', 'Madrugada']",
    chart: { panels: [
      { type: 'line', title: 'Manhã', x: [1, 2, 3], y: [1, 4, 6], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'line', title: 'Tarde', x: [1, 2, 3], y: [2, 6, 3], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'line', title: 'Noite', x: [1, 2, 3], y: [5, 1, 6], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'line', title: 'Madrugada', x: [1, 2, 3], y: [6, 2, 4], xLabel: 'Amostra', yLabel: 'Valor' },
    ] },
    mission: 'Retire `sharey=True` e compare as escalas. Depois acrescente um quinto turno; como você mantém os rótulos legíveis e a comparação justa?',
  },
  {
    id: 'mpl_formatting',
    section: 'Matplotlib',
    title: 'Rótulos, escalas e anotações',
    intro: "Uma escala logarítmica representa razões iguais com distâncias iguais. O trecho de 20 para 80 unidades contém duas duplicações e ocupa o dobro da altura do trecho de 10 para 20. Use valores positivos no eixo logarítmico e indique a escala ao leitor.",
    code: `import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [10, 20, 80], marker='o', label='vendas')
ax.set_yscale('log')
ax.set_title('Vendas por mês')
ax.set_xticks([1, 2, 3], labels=['Jan', 'Fev', 'Mar'])
ax.set_xlabel('Mês')
ax.set_ylabel('Vendas (unidades)')
ax.grid(True, which='both', alpha=0.3)
ax.legend()
ax.annotate('pico', xy=(3, 80), xytext=(2.4, 45), arrowprops={'arrowstyle': '->'})
print(f"escala={ax.get_yscale()}; linhas={len(ax.lines)}; legenda={ax.get_legend().get_texts()[0].get_text()}")`,
    output: 'escala=log; linhas=1; legenda=vendas',
    chart: { type: 'line', title: 'Vendas por mês', x: [1, 2, 3], y: [10, 20, 80], xLabel: 'Mês', yLabel: 'Vendas (unidades)', xTicks: ['Jan', 'Fev', 'Mar'], yScale: 'log', annotation: { x: 3, y: 80, text: 'pico' }, legend: 'vendas' },
    mission: 'Adicione unidade aos eixos, legenda, grade e anotação a um gráfico; compare a escala linear com a logarítmica.',
  },
  {
    id: 'mpl_dates_savefig',
    section: 'Matplotlib',
    title: 'Datas, layout e exportação',
    intro: 'DateFormatter controla os rótulos de datas; autofmt_xdate ajuda a evitar sobreposição. tight_layout ajusta margens e savefig exporta a figura, aqui para um buffer PNG em memória.',
    code: `from io import BytesIO
import matplotlib.dates as mdates
import matplotlib.pyplot as plt
import pandas as pd

datas = pd.date_range('2026-01-01', periods=3, freq='MS')
fig, ax = plt.subplots(figsize=(6, 3))
ax.plot(datas, [10, 14, 12], marker='o')
ax.xaxis.set_major_locator(mdates.MonthLocator())
ax.xaxis.set_major_formatter(mdates.DateFormatter('%b'))
ax.set_title('Visitas por mês')
ax.set(xlabel='Mês', ylabel='Visitas')
fig.autofmt_xdate()
fig.tight_layout()
buffer = BytesIO()
fig.savefig(buffer, format='png', dpi=120)
print(f"PNG gerado: {len(buffer.getvalue()) > 0}; escala={ax.get_xscale()}")`,
    output: 'PNG gerado: True; escala=linear',
    chart: { type: 'line', title: 'Visitas por mês', x: [1, 2, 3], y: [10, 14, 12], xLabel: 'Mês', yLabel: 'Visitas', xTicks: ['Jan', 'Fev', 'Mar'] },
    mission: 'Formate as marcas de um eixo temporal e salve a figura em PNG com resolução adequada para apresentação.',
  },
  {
    id: 'projeto_pipeline',
    section: 'Projeto Integrador',
    title: "A livraria cumpriu a meta? Prepare os pedidos",
    intro: "A livraria do bairro quer saber em quais meses atingiu a meta de receita. Um pedido ocupa uma linha. A equipe confirmou o reenvio idêntico do pedido 103 e a gratuidade do 105. O valor do pedido 104 ainda está pendente. Antes de calcular, identifique o que cada uma dessas situações muda na contagem.\n\nUse dados fictícios de janeiro a março. Guarde a tabela bruta, remova apenas a cópia confirmada e confira a chave. Datas e valores inválidos devem interromper a conversão para revisão. Os exemplos das quatro etapas trazem a mesma base para você poder retomá-los separadamente.",
    code: resumoLivraria + `

print(f"Importados: {len(bruto)} registros; pedidos únicos: {len(dados)}.")
for mes, linha in resumo.iterrows():
    receita = linha['receita_conhecida']
    print(f"{mes}: R$ {receita:.2f} conhecidos em {linha['conhecidos']}/{linha['pedidos']} pedidos.")`,
    output: "Importados: 7 registros; pedidos únicos: 6.\n2026-01: R$ 100.00 conhecidos em 2/2 pedidos.\n2026-02: R$ 90.00 conhecidos em 1/2 pedidos.\n2026-03: R$ 80.00 conhecidos em 2/2 pedidos.",
    mission: "Quanto a receita de fevereiro aumentaria se o reenvio fosse contado duas vezes? E quanto mudaria a quantidade de pedidos com valor conhecido se você tratasse a pendência como zero? Explique as duas decisões de limpeza em uma célula de texto.",
  },
  {
    id: 'projeto_metricas',
    section: 'Projeto Integrador',
    title: "Compare receita e meta com o denominador certo",
    intro: "As metas são R$ 125 em janeiro, R$ 100 em fevereiro e R$ 80 em março. Fevereiro tem receita conhecida de R$ 90, mas o valor pendente ainda pode mudar o resultado. Calcule o atingimento para os meses em que todos os pedidos registrados têm valor.\n\nA razão entre totais responde que parcela da meta combinada foi cumprida. Uma média simples das taxas mensais responde pelo mês típico com peso igual. Antes de executar, preveja se janeiro ou março terá maior taxa.",
    code: resumoLivraria + `

resumo['meta'] = pd.Series({'2026-01': 125, '2026-02': 100, '2026-03': 80})
validos = resumo.loc[resumo['completo']]
if validos.empty or validos['meta'].isna().any() or (validos['meta'] <= 0).any():
    raise ValueError('Confira os meses completos e suas metas positivas.')
taxas = 100 * validos['receita_conhecida'] / validos['meta']
for mes, taxa in taxas.items():
    print(f"{mes}: {taxa:.1f}%")
taxa_conjunta = 100 * validos['receita_conhecida'].sum() / validos['meta'].sum()
print(f"Meta combinada: {taxa_conjunta:.1f}%")
print(f"Média das taxas mensais: {taxas.mean():.1f}%")`,
    output: "2026-01: 80.0%\n2026-03: 100.0%\nMeta combinada: 87.8%\nMédia das taxas mensais: 90.0%",
    mission: "Mostre como 180 ÷ 205 produz o resultado conjunto. Suponha que a receita do pedido 104 seja confirmada em R$ 20. Recalcule os três meses e explique por que a lista de meses incluídos mudou.",
  },
  {
    id: 'projeto_visualizacao',
    section: 'Projeto Integrador',
    title: "Mostre o que se conhece sobre cada mês",
    intro: "Quem vê apenas a altura das barras pode concluir que fevereiro vendeu menos que janeiro. A tabela permite afirmar que há R$ 90 conhecidos em fevereiro e que um pedido aguarda conferência. Coloque essa informação no próprio eixo para que ela acompanhe a figura quando for compartilhada.",
    code: resumoLivraria + `

import matplotlib.pyplot as plt

rotulos = [f"{mes[5:]}/{mes[:4]} ({linha.conhecidos}/{linha.pedidos})"
           for mes, linha in resumo.iterrows()]
fig, ax = plt.subplots(figsize=(7, 3))
ax.bar(rotulos, resumo['receita_conhecida'], color='steelblue')
ax.set(title='Receita conhecida dos pedidos registrados',
       xlabel='Mês (pedidos com valor / registrados)', ylabel='Receita conhecida (R$)')
ax.set_ylim(bottom=0)
fig.tight_layout()
incompletos = resumo.loc[~resumo['completo']]
print('Meses com receita pendente:', list(incompletos.index))
plt.show()`,
    output: "Meses com receita pendente: ['2026-02']",
    chart: { type: 'bar', title: 'Receita conhecida dos pedidos registrados', x: ['01/2026 (2/2)', '02/2026 (1/2)', '03/2026 (2/2)'], y: [100, 90, 80], xLabel: 'Mês (pedidos com valor / registrados)', yLabel: 'Receita conhecida (R$)' },
    mission: "Um colega diz que a receita caiu durante três meses seguidos. Responda com os números do gráfico, a pendência de fevereiro e uma informação que você pediria antes de aceitar essa conclusão.",
  },
  {
    id: 'projeto_validacao',
    section: 'Projeto Integrador',
    title: "Entregue uma análise que outra pessoa consiga refazer",
    intro: "A equipe precisa decidir se já pode divulgar o trimestre. Confira a unicidade dos pedidos, valores não negativos, datas e a reconciliação das somas por mês. Use NumPy para comparar a soma dos registros conhecidos com a soma do relatório, admitindo uma pequena tolerância numérica. A cobertura informa em separado se o relatório está completo.\n\nNa entrega, inclua a pergunta, os dados brutos fictícios, as decisões de limpeza, o gráfico e uma conclusão com o período e a limitação. Ao aplicar o método a outra base, verifique também se todos os pedidos esperados entraram na exportação.",
    code: resumoLivraria + `

import numpy as np

pedidos_esperados = {101, 102, 103, 104, 105, 106}
pedidos_presentes = set(dados['pedido'].astype(int))
faltantes = pedidos_esperados - pedidos_presentes
extras = pedidos_presentes - pedidos_esperados
if faltantes or extras:
    raise ValueError(f"Pedidos ausentes: {sorted(faltantes)}; inesperados: {sorted(extras)}")

valores = dados['receita_rs'].dropna()
if dados['data'].isna().any() or valores.empty:
    raise ValueError('Confira as datas e a presença de valores conhecidos.')
if not np.isfinite(valores.to_numpy()).all() or (valores < 0).any():
    raise ValueError('Receita inválida para estes pedidos sem devoluções.')
if not np.isclose(valores.sum(), resumo['receita_conhecida'].sum(), rtol=0, atol=0.005):
    raise ValueError('As somas por mês divergem da origem.')
pendentes = dados.loc[dados['receita_rs'].isna(), 'pedido'].tolist()
print(f"Conferido: R$ {valores.sum():.2f} em {len(valores)} de {len(dados)} pedidos; {len(pedidos_presentes)}/{len(pedidos_esperados)} esperados.")
print("Pedidos com valor pendente:", pendentes)
print("Meses com todos os valores registrados:", int(resumo['completo'].sum()))`,
    output: "Conferido: R$ 270.00 em 5 de 6 pedidos; 6/6 esperados.\nPedidos com valor pendente: [104]\nMeses com todos os valores registrados: 2",
    mission: "Remova o pedido 106 da tabela e execute novamente: a validação deve apontar o pedido ausente. Restaure-o. Em três frases, diga em quais meses já podemos avaliar a meta, qual atingiu a meta e quem precisa conferir o pedido 104 antes do fechamento.",
  },
  {
    id: 'pandas_outros_formatos',
    section: 'pandas',
    title: 'JSON, Excel e Parquet',
    intro: "`read_json` e `to_json` leem e escrevem JSON; `StringIO` permite experimentar sem arquivo. Para planilhas .xlsx, use `read_excel` e `to_excel` com um engine como `openpyxl`. `read_parquet` e `to_parquet` trabalham com Parquet e precisam de um engine opcional como `pyarrow` ou `fastparquet`. Os exemplos desses dois formatos ficam comentados porque dependem da instalação de um engine no ambiente.",
    code: `from io import StringIO
import pandas as pd

json_origem = '[{"produto":"Caderno","preco":12.5},{"produto":"Lápis","preco":3.0}]'
produtos = pd.read_json(StringIO(json_origem), orient='records')
json_saida = StringIO()
produtos.to_json(json_saida, orient='records', force_ascii=False)
print(json_saida.getvalue())

# Opcional no Colab, se os engines estiverem instalados:
# produtos.to_excel('produtos.xlsx', index=False)
# lidos_excel = pd.read_excel('produtos.xlsx')
# produtos.to_parquet('produtos.parquet', index=False)
# lidos_parquet = pd.read_parquet('produtos.parquet')`,
    output: '[{"produto":"Caderno","preco":12.5},{"produto":"Lápis","preco":3.0}]',
    mission: 'Leia JSON com StringIO, acrescente uma coluna e escreva o resultado. Depois instale um engine opcional, grave uma cópia em Excel e outra em Parquet e compare dimensões e tipos após ler os arquivos.',
  },
  {
    id: 'mpl_incerteza',
    section: 'Matplotlib',
    title: 'Incerteza com errorbar',
    intro: "Imagine comprimentos em centímetros. As meias-larguras são fornecidas no enunciado. Um valor de 4,0 com `yerr=0.2` ocupa de 3,8 a 4,2 cm. `xerr` faz a mesma operação na horizontal. A legenda de uma medição real deve informar como a meia-largura foi obtida (por exemplo, desvio-padrão de repetições). Um nível de confiança exige um procedimento estatístico definido.",
    code: `import matplotlib.pyplot as plt

posicoes = [1, 2]
valores = [4.0, 5.0]
yerr = [0.2, 0.3]
xerr = [0.1, 0.15]
fig, (vertical, horizontal) = plt.subplots(1, 2, figsize=(8, 3))
vertical.errorbar(posicoes, valores, yerr=yerr, fmt='o', capsize=4)
vertical.set(title='Incerteza vertical', xlabel='Amostra', ylabel='Comprimento (cm)')
horizontal.errorbar(valores, posicoes, xerr=xerr, fmt='o', capsize=4)
horizontal.set(title='Incerteza horizontal', xlabel='Comprimento (cm)', ylabel='Amostra')
fig.tight_layout()
print(
    f"y vertical: [{valores[0] - yerr[0]:.1f}, {valores[0] + yerr[0]:.1f}]; "
    f"x horizontal: [{valores[0] - xerr[0]:.1f}, {valores[0] + xerr[0]:.1f}]. "
    'Barras mostram a incerteza informada; não são intervalos de confiança automáticos.'
)`,
    output: 'y vertical: [3.8, 4.2]; x horizontal: [3.9, 4.1]. Barras mostram a incerteza informada; não são intervalos de confiança automáticos.',
    chart: { panels: [
      { type: 'errorbar', title: 'Incerteza vertical', x: [1, 2], y: [4, 5], yError: [0.2, 0.3], xLabel: 'Amostra', yLabel: 'Comprimento (cm)' },
      { type: 'errorbar', title: 'Incerteza horizontal', x: [4, 5], y: [1, 2], xError: [0.1, 0.15], xLabel: 'Comprimento (cm)', yLabel: 'Amostra' },
    ] },
    mission: 'Adicione incertezas explícitas às duas direções e explique como os valores de yerr ou xerr foram definidos para seus dados.',
  },
];
