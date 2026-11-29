export default [
  {
    id: 'pandas_series_dataframe',
    section: 'pandas',
    title: 'Series e DataFrame',
    intro: 'Uma Series guarda valores com índice; um DataFrame reúne colunas alinhadas por linha. Escolha nomes claros e confira como os índices se alinham.',
    code: `import pandas as pd

notas = pd.Series([8, 7], index=['Lia', 'Noah'], name='nota')
turma = pd.DataFrame({
    'aluno': ['Lia', 'Noah'],
    'nota': notas.to_numpy(),
})
print(f"série={notas.to_dict()}; tabela={turma.to_dict(orient='records')}")`,
    output: "série={'Lia': 8, 'Noah': 7}; tabela=[{'aluno': 'Lia', 'nota': 8}, {'aluno': 'Noah', 'nota': 7}]",
    mission: 'Monte uma Series com três temperaturas e transforme os valores em uma coluna de um DataFrame com o nome da cidade.',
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
    intro: 'loc seleciona por rótulo de índice e coluna; iloc usa posições a partir de zero. Para atribuir valores, prefira df.loc[condição, coluna] para evitar cópias ambíguas.',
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
    mission: 'Selecione com loc as notas de quem está no curso Dados; depois pegue a primeira linha com iloc.',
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
    intro: 'isna localiza ausências; drop_duplicates remove linhas repetidas. Decida se deve excluir ou preencher cada nulo conforme o significado dos dados, sem apagar informação válida por conveniência.',
    code: `import pandas as pd

df = pd.DataFrame({
    'aluno': ['Ana', 'Beto', 'Beto', 'Caio'],
    'nota': [8.5, None, None, 7.0],
})
df = df.drop_duplicates().copy()
df['nota'] = df['nota'].fillna(0)
print(df.to_json(orient='records', force_ascii=False))`,
    output: '[{"aluno":"Ana","nota":8.5},{"aluno":"Beto","nota":0.0},{"aluno":"Caio","nota":7.0}]',
    mission: 'Conte os nulos por coluna, remova linhas repetidas e escolha um preenchimento que faça sentido para o contexto dos dados.',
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
    intro: 'Crie colunas derivadas por operações vetorizadas, como quantidade × preço. to_numpy entrega um array NumPy para cálculos ou bibliotecas que não recebem DataFrames.',
    code: `import pandas as pd

df = pd.DataFrame({
    'produto': ['Caderno', 'Lápis'],
    'quantidade': [3, 6],
    'preco': [10.0, 3.0],
})
df['total'] = df['quantidade'] * df['preco']
totais = df['total'].to_numpy()
print(f"totais={totais.tolist()}; media={df['total'].mean():.2f}")`,
    output: 'totais=[30.0, 18.0]; media=24.00',
    mission: 'Crie uma coluna desconto a partir do preço e transforme a coluna final em um array NumPy.',
  },
  {
    id: 'pandas_groupby_agg',
    section: 'pandas',
    title: 'Agrupamentos com groupby e agg',
    intro: 'groupby separa linhas por categoria e agg calcula várias métricas de uma vez. Nomeie cada agregação para manter o resultado legível; confira se a média usa a coluna correta.',
    code: `import pandas as pd

df = pd.DataFrame({'turma': ['A', 'A', 'B'], 'nota': [8, 10, 7]})
resumo = df.groupby('turma', as_index=False).agg(
    qtd=('nota', 'size'),
    media=('nota', 'mean'),
    maior_nota=('nota', 'max'),
)
print(resumo.to_json(orient='records', force_ascii=False))`,
    output: '[{"turma":"A","qtd":2,"media":9.0,"maior_nota":10},{"turma":"B","qtd":1,"media":7.0,"maior_nota":7}]',
    mission: 'Agrupe vendas por categoria e calcule quantidade de pedidos, valor total e preço médio.',
  },
  {
    id: 'pandas_merge_concat',
    section: 'pandas',
    title: 'Juntar tabelas',
    intro: 'concat empilha tabelas com colunas compatíveis; merge combina colunas por chaves. Defina how explicitamente e use validate para detectar chaves repetidas inesperadas.',
    code: `import pandas as pd

vendas_jan = pd.DataFrame({
    'pedido': [101, 102], 'regiao': ['Sul', 'Norte'], 'valor': [80, 120],
})
vendas_fev = pd.DataFrame({
    'pedido': [103], 'regiao': ['Sul'], 'valor': [50],
})
regioes = pd.DataFrame({'regiao': ['Sul', 'Norte'], 'uf': ['RS', 'PA']})
vendas = pd.concat([vendas_jan, vendas_fev], ignore_index=True)
enriquecidas = vendas.merge(
    regioes, on='regiao', how='left', validate='many_to_one',
)
print(enriquecidas.to_json(orient='records', force_ascii=False))`,
    output: '[{"pedido":101,"regiao":"Sul","valor":80,"uf":"RS"},{"pedido":102,"regiao":"Norte","valor":120,"uf":"PA"},{"pedido":103,"regiao":"Sul","valor":50,"uf":"RS"}]',
    mission: 'Empilhe vendas de dois meses e acrescente o nome do estado usando merge com validação da chave.',
  },
  {
    id: 'pandas_pivot_melt',
    section: 'pandas',
    title: 'Tabelas dinâmicas: pivot e melt',
    intro: 'pivot_table resume categorias em colunas e agrega combinações repetidas. melt faz o caminho inverso para um formato longo, útil para gráficos e ferramentas que esperam uma linha por observação.',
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
    mission: 'Monte uma tabela por mês e canal com soma de vendas e depois converta o resumo de volta para formato longo.',
  },
  {
    id: 'pandas_timeseries_export',
    section: 'pandas',
    title: 'Séries temporais e exportação',
    intro: 'Converta a coluna em datetime e defina a data como índice antes de resample. A frequência MS agrupa por início do mês; exporte para um arquivo ou, neste exemplo, para um buffer em memória.',
    code: `from io import StringIO
import pandas as pd

vendas = pd.DataFrame({
    'data': pd.to_datetime(['2026-01-02', '2026-01-20', '2026-02-05']),
    'valor': [10, 15, 7],
})
mensal = vendas.set_index('data').resample('MS')['valor'].sum()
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
    intro: 'A API orientada a objetos separa a figura (Figure) dos eixos (Axes). Crie os dois com subplots e chame métodos do Axes para desenhar, titular e rotular.',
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
    intro: 'Use linhas para evolução ordenada, barras para comparar categorias e dispersão para observar a relação entre duas variáveis. A escala e o tipo do gráfico devem refletir a pergunta.',
    code: `import matplotlib.pyplot as plt

dias = [1, 2, 3]
fig, axs = plt.subplots(1, 3, figsize=(9, 3))
axs[0].plot(dias, [3, 5, 4], marker='o')
axs[0].set_title('Linha')
axs[1].bar(['A', 'B', 'C'], [3, 5, 4])
axs[1].set_title('Barras')
axs[2].scatter([1, 2, 3], [2, 4, 3])
axs[2].set_title('Dispersão')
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
    intro: 'O histograma mostra a distribuição em intervalos; o boxplot resume mediana, quartis e valores atípicos. Compare os dois para entender forma e dispersão sem esconder a escala.',
    code: `import matplotlib.pyplot as plt

notas = [5, 6, 7, 7, 8, 10]
fig, axs = plt.subplots(1, 2, figsize=(7, 3))
axs[0].hist(notas, bins=3, edgecolor='black')
axs[0].set_title('Distribuição das notas')
axs[1].boxplot(notas)
axs[1].set_title('Resumo das notas')
fig.tight_layout()
print(f"Figura: histograma com {len(notas)} notas; boxplot resume a mesma distribuição.")`,
    output: 'Figura: histograma com 6 notas; boxplot resume a mesma distribuição.',
    chart: { panels: [
      { type: 'histogram', title: 'Distribuição das notas', values: [5, 6, 7, 7, 8, 10], bins: 3, xLabel: 'Nota', yLabel: 'Frequência' },
      { type: 'boxplot', title: 'Resumo das notas', values: [5, 6, 7, 7, 8, 10], xLabel: 'Turma', yLabel: 'Nota' },
    ] },
    mission: 'Compare a distribuição de duas turmas usando histogramas e boxplots com a mesma escala.',
  },
  {
    id: 'mpl_subplots',
    section: 'Matplotlib',
    title: 'Vários gráficos com subplots',
    intro: 'subplots organiza vários Axes em uma Figure. A forma do array retornado depende do número de linhas e colunas; axs.flat facilita percorrer uma grade.',
    code: `import matplotlib.pyplot as plt

fig, axs = plt.subplots(2, 2, figsize=(7, 5))
titulos = ['Manhã', 'Tarde', 'Noite', 'Madrugada']
valores = [[2, 3], [4, 3], [5, 6], [1, 2]]
for ax, titulo, serie in zip(axs.flat, titulos, valores):
    ax.plot([1, 2], serie)
    ax.set_title(titulo)
fig.tight_layout()
print(f"subplots={axs.shape[0]}x{axs.shape[1]}; paineis={axs.size}; títulos={titulos}")`,
    output: "subplots=2x2; paineis=4; títulos=['Manhã', 'Tarde', 'Noite', 'Madrugada']",
    chart: { panels: [
      { type: 'line', title: 'Manhã', x: [1, 2], y: [2, 3], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'line', title: 'Tarde', x: [1, 2], y: [4, 3], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'line', title: 'Noite', x: [1, 2], y: [5, 6], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'line', title: 'Madrugada', x: [1, 2], y: [1, 2], xLabel: 'Amostra', yLabel: 'Valor' },
    ] },
    mission: 'Monte uma grade 2×2 com um indicador por período do dia e títulos que ajudem a comparar os painéis.',
  },
  {
    id: 'mpl_formatting',
    section: 'Matplotlib',
    title: 'Rótulos, escalas e anotações',
    intro: 'Rótulos e unidades tornam os eixos interpretáveis; legenda identifica séries e annotate destaca um ponto. Escala logarítmica é útil para ordens de grandeza, mas muda a leitura das distâncias.',
    code: `import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [10, 20, 80], marker='o', label='vendas')
ax.set_yscale('log')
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
ax.xaxis.set_major_formatter(mdates.DateFormatter('%b'))
ax.set_title('Visitas por mês')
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
    title: 'Pipeline de dados',
    intro: 'Um pipeline reproduzível executa etapas na ordem: converter tipos, remover duplicatas, tratar ausências, derivar campos e agregar. Preserve as regras usadas para que a saída possa ser refeita.',
    code: `import pandas as pd

bruto = pd.DataFrame({
    'data': ['2026-01-03', '2026-01-10', '2026-02-02', '2026-02-02'],
    'regiao': ['Sul', 'Sul', 'Norte', 'Norte'],
    'vendas': [100, None, 200, 200],
})
dados = bruto.drop_duplicates().copy()
dados['data'] = pd.to_datetime(dados['data'])
dados['vendas'] = pd.to_numeric(dados['vendas'], errors='coerce').fillna(0)
dados['mes'] = dados['data'].dt.strftime('%Y-%m')
resumo = dados.groupby(['mes', 'regiao'], as_index=False).agg(
    pedidos=('vendas', 'size'), total=('vendas', 'sum'),
)
print(resumo.to_json(orient='records', force_ascii=False))`,
    output: '[{"mes":"2026-01","regiao":"Sul","pedidos":2,"total":100.0},{"mes":"2026-02","regiao":"Norte","pedidos":1,"total":200.0}]',
    mission: 'Inclua uma etapa de limpeza e uma coluna derivada em um pipeline que gere totais mensais por região.',
  },
  {
    id: 'projeto_metricas',
    section: 'Projeto Integrador',
    title: 'Métricas para responder perguntas',
    intro: 'Defina o que cada métrica mede e seu denominador. Uma média simples dá o mesmo peso a cada registro; uma taxa agregada deve, em geral, dividir os totais correspondentes.',
    code: `import pandas as pd

df = pd.DataFrame({
    'vendas': [120, 80, 200],
    'meta': [100, 100, 250],
})
metricas = {
    'vendas_total': int(df['vendas'].sum()),
    'meta_total': int(df['meta'].sum()),
    'atingimento_pct': round(df['vendas'].sum() / df['meta'].sum() * 100, 1),
    'venda_media': round(df['vendas'].mean(), 1),
}
print(metricas)`,
    output: "{'vendas_total': 400, 'meta_total': 450, 'atingimento_pct': 88.9, 'venda_media': 133.3}",
    mission: 'Calcule total, média e percentual de atingimento; explique por que a taxa calculada sobre os totais difere da média das taxas individuais.',
  },
  {
    id: 'projeto_visualizacao',
    section: 'Projeto Integrador',
    title: 'Visualização do resultado',
    intro: 'Escolha o gráfico de acordo com a comparação: barras mostram categorias; linhas destacam evolução temporal. Ordene o eixo e identifique unidades para que o resumo não dependa de adivinhação.',
    code: `import matplotlib.pyplot as plt
import pandas as pd

df = pd.DataFrame({
    'mes': ['Jan', 'Fev', 'Mar'],
    'vendas': [120, 155, 140],
})
fig, ax = plt.subplots(figsize=(5, 3))
ax.bar(df['mes'], df['vendas'], color='steelblue')
ax.set_title('Vendas por mês')
ax.set_xlabel('Mês')
ax.set_ylabel('Vendas (unidades)')
ax.grid(axis='y', alpha=0.25)
fig.tight_layout()
print(f"Gráfico de barras: {len(ax.patches)} meses; maior venda={df['vendas'].max()} unidades.")`,
    output: 'Gráfico de barras: 3 meses; maior venda=155 unidades.',
    chart: { type: 'bar', title: 'Vendas por mês', x: ['Jan', 'Fev', 'Mar'], y: [120, 155, 140], xLabel: 'Mês', yLabel: 'Vendas (unidades)' },
    mission: 'Crie uma visualização para comparar o resultado do seu pipeline e inclua título, eixos com unidades e uma legenda quando houver séries.',
  },
  {
    id: 'projeto_validacao',
    section: 'Projeto Integrador',
    title: 'Validação e consistência',
    intro: 'Valide pressupostos antes de confiar nas métricas: chaves únicas, valores não negativos e ausência de nulos onde são proibidos. Transforme cada regra em uma verificação repetível.',
    code: `import pandas as pd

bruto = pd.DataFrame({
    'pedido': [1, 2, 2],
    'valor': [20, None, None],
})
dados = bruto.drop_duplicates().copy()
dados['valor'] = dados['valor'].fillna(0)
checks = {
    'sem_nulos': not dados.isna().any().any(),
    'pedidos_unicos': dados['pedido'].is_unique,
    'valores_nao_negativos': dados['valor'].ge(0).all(),
}
assert all(checks.values()), checks
print(f"validação aprovada: {len(checks)} verificações, {len(dados)} registros")`,
    output: 'validação aprovada: 3 verificações, 2 registros',
    mission: 'Adicione uma regra de domínio aos checks e confirme que o pipeline falha de forma clara se ela for violada.',
  },
  {
    id: 'pandas_outros_formatos',
    section: 'pandas',
    title: 'JSON, Excel e Parquet',
    intro: "read_json e to_json leem e escrevem JSON; StringIO permite experimentar sem arquivo. Para .xlsx, read_excel e to_excel aceitam engine='openpyxl' quando esse pacote está instalado. read_parquet e to_parquet trabalham com Parquet e precisam de um engine opcional como pyarrow ou fastparquet.",
    code: `from io import StringIO
import pandas as pd

json_origem = '[{"produto":"Caderno","preco":12.5},{"produto":"Lápis","preco":3.0}]'
produtos = pd.read_json(StringIO(json_origem), orient='records')
json_saida = StringIO()
produtos.to_json(json_saida, orient='records', force_ascii=False)
print(json_saida.getvalue())`,
    output: '[{"produto":"Caderno","preco":12.5},{"produto":"Lápis","preco":3.0}]',
    mission: 'Leia JSON com StringIO, acrescente uma coluna e escreva o resultado. Depois, identifique qual engine está disponível antes de escolher Excel ou Parquet.',
  },
  {
    id: 'mpl_incerteza',
    section: 'Matplotlib',
    title: 'Incerteza com errorbar',
    intro: 'Axes.errorbar desenha incertezas informadas: yerr cria barras verticais e xerr, horizontais. Os comprimentos vêm dos valores fornecidos; Matplotlib não os interpreta automaticamente como intervalo de confiança.',
    code: `import matplotlib.pyplot as plt

posicoes = [1, 2]
valores = [4.0, 5.0]
yerr = [0.2, 0.3]
xerr = [0.1, 0.15]
fig, (vertical, horizontal) = plt.subplots(1, 2, figsize=(8, 3))
vertical.errorbar(posicoes, valores, yerr=yerr, fmt='o', capsize=4)
vertical.set(title='Incerteza vertical', xlabel='Amostra', ylabel='Valor')
horizontal.errorbar(valores, posicoes, xerr=xerr, fmt='o', capsize=4)
horizontal.set(title='Incerteza horizontal', xlabel='Valor', ylabel='Amostra')
fig.tight_layout()
print(
    f"y vertical: [{valores[0] - yerr[0]:.1f}, {valores[0] + yerr[0]:.1f}]; "
    f"x horizontal: [{valores[0] - xerr[0]:.1f}, {valores[0] + xerr[0]:.1f}]. "
    'Barras mostram a incerteza informada; não são intervalos de confiança automáticos.'
)`,
    output: 'y vertical: [3.8, 4.2]; x horizontal: [3.9, 4.1]. Barras mostram a incerteza informada; não são intervalos de confiança automáticos.',
    chart: { panels: [
      { type: 'errorbar', title: 'Incerteza vertical', x: [1, 2], y: [4, 5], yError: [0.2, 0.3], xLabel: 'Amostra', yLabel: 'Valor' },
      { type: 'errorbar', title: 'Incerteza horizontal', x: [4, 5], y: [1, 2], xError: [0.1, 0.15], xLabel: 'Valor', yLabel: 'Amostra' },
    ] },
    mission: 'Adicione incertezas explícitas às duas direções e explique como os valores de yerr ou xerr foram definidos para seus dados.',
  },
];
