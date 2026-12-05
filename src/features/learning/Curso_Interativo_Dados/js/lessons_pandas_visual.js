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

const visualTable = (caption, headers, rows) => ({ caption, headers, rows });

export default [
  {
    id: 'pandas_series_dataframe',
    section: 'pandas',
    title: 'Series e DataFrame',
    intro: "Uma `Series` é uma sequência de valores com rótulos. Um `DataFrame` é uma tabela com linhas e colunas.\n\nAo juntar duas Series em uma tabela, o pandas combina rótulos iguais, mesmo que eles estejam em outra ordem. Um rótulo sem par deixa um valor ausente. Descubra quem mora em Recife antes de olhar a saída.",
    code: `import pandas as pd

notas = pd.Series([8, 7], index=['Lia', 'Noah'], name='nota')
cidades = pd.Series(['Recife', 'Natal'], index=['Noah', 'Lia'])
turma = pd.DataFrame({'nota': notas, 'cidade': cidades})
print(turma.loc['Lia'].to_dict())
print(turma.loc['Noah'].to_dict())`,
    table: visualTable('DataFrame alinhado pelos nomes', ['Pessoa', 'nota', 'cidade'], [
      ['Lia', 8, 'Natal'],
      ['Noah', 7, 'Recife'],
    ]),
    output: "{'nota': 8, 'cidade': 'Natal'}\n{'nota': 7, 'cidade': 'Recife'}",
    examples: [
      {
        label: "Veja o que acontece quando falta um par",
        code: "import pandas as pd\n\npesos = pd.Series([12, 15], index=['A', 'B'])\nlocais = pd.Series(['Estante 1'], index=['B'])\ncaixas = pd.DataFrame({'peso': pesos, 'local': locais})\nprint(caixas['local'].isna().to_dict())",
        output: "{'A': True, 'B': False}",
        table: visualTable('Series alinhadas no DataFrame caixas', ['Rótulo', 'peso', 'local'], [
          ['A', 12, null],
          ['B', 15, 'Estante 1'],
        ]),
      },
    ],
    mission: "Inverta as linhas de `cidades` com `cidades.iloc[::-1]`. Preveja os pares. Depois troque o rótulo Noah por outro nome e verifique onde aparecem dados ausentes.",
  },
  {
    id: 'pandas_leitura_inspecao',
    section: 'pandas',
    title: 'Leitura e inspeção',
    intro: "`read_csv` abre dados de texto separados por um delimitador. `StringIO` simula um arquivo usando texto na memória.\n\nAntes de calcular, use `head()` para ver as primeiras linhas, `shape` para contar linhas e colunas, `columns` para verificar os nomes e `dtypes` para identificar os tipos. Se um arquivo usar ponto e vírgula e vírgula decimal, informe essas opções na leitura.",
    code: `from io import StringIO
import pandas as pd

csv = StringIO('nome,nota\\nAna,8\\nBia,9\\n')
df = pd.read_csv(csv)
print(f"shape={df.shape}; colunas={list(df.columns)}; nota_media={df['nota'].mean():.1f}")`,
    table: visualTable('Registros lidos do CSV', ['nome', 'nota'], [
      ['Ana', 8],
      ['Bia', 9],
    ]),
    output: "shape=(2, 2); colunas=['nome', 'nota']; nota_media=8.5",
    examples: [
      {
        label: "Leia vírgulas decimais de um CSV",
        code: "from io import StringIO\nimport pandas as pd\n\ntexto = StringIO('item;preco\\ncaderno;3,50\\nlápis;2,50\\n')\ntabela = pd.read_csv(texto, sep=';', decimal=',')\nprint(tabela.head(1)['item'].tolist())\nprint(f\"Preço total: R$ {tabela['preco'].sum():.2f}\")",
        output: "['caderno']\nPreço total: R$ 6.00",
        table: visualTable('Itens lidos e convertidos para preço numérico', ['item', 'preco'], [
          ['caderno', 3.5],
          ['lápis', 2.5],
        ]),
      },
    ],
    mission: 'Leia um CSV com as colunas produto e preço. Inspecione as primeiras linhas e confirme se preço foi inferido como número.',
  },
  {
    id: 'pandas_loc_iloc',
    section: 'pandas',
    title: 'Seleção com loc e iloc',
    intro: "`loc` busca pelo nome ou rótulo. `iloc` busca pela posição, que começa em zero. Para uma única célula, `at` recebe o rótulo da linha e o da coluna.\n\nQuando a tabela é ordenada, uma linha pode trocar de posição. O rótulo continua permitindo que você encontre aquela linha.",
    code: `import pandas as pd

df = pd.DataFrame(
    {'curso': ['Dados', 'Web', 'Dados'], 'nota': [8, 9, 7]},
    index=['Ana', 'Bia', 'Caio'],
)
print({
    'por_rotulo': int(df.loc['Bia', 'nota']),
    'por_posicao': int(df.iloc[0, 1]),
})`,
    table: visualTable('Notas e cursos antes da seleção', ['Pessoa', 'curso', 'nota'], [
      ['Ana', 'Dados', 8],
      ['Bia', 'Web', 9],
      ['Caio', 'Dados', 7],
    ]),
    output: "{'por_rotulo': 9, 'por_posicao': 8}",
    examples: [
      {
        label: "Compare posição e rótulo após ordenar",
        code: "import pandas as pd\n\ntempos = pd.DataFrame({'minutos': [12, 8, 15]}, index=['Ana', 'Bia', 'Caio'])\nordenados = tempos.sort_values('minutos')\nprint('Primeira posição:', ordenados.iloc[0].name)\nprint('Tempo de Ana:', ordenados.at['Ana', 'minutos'])",
        output: "Primeira posição: Bia\nTempo de Ana: 12",
        table: visualTable('DataFrame ordenado por minutos', ['Pessoa', 'minutos'], [
          ['Bia', 8],
          ['Ana', 12],
          ['Caio', 15],
        ]),
      },
    ],
    mission: "Selecione com `loc` as notas da turma Dados. Ordene a tabela por nota decrescente. Preveja o resultado de `df.at['Bia', 'nota']` e da primeira linha com `iloc` após ordenar.",
  },
  {
    id: 'pandas_filtros',
    section: 'pandas',
    title: 'Filtros e ordenação',
    intro: "Cada comparação produz uma coluna de valores verdadeiros e falsos. Coloque cada comparação entre parênteses. Use `&` para exigir as duas condições ou `|` para aceitar pelo menos uma.\n\n`sort_values` devolve uma tabela ordenada. Guarde o resultado em uma nova variável para poder comparar com a tabela original.",
    code: `import pandas as pd

df = pd.DataFrame({
    'nome': ['Ana', 'Bia', 'Caio'],
    'nota': [8, 9, 10],
    'status': ['ativa', 'ativa', 'inativa'],
})
selecionados = df.loc[(df['nota'] >= 8) & df['status'].eq('ativa')]
selecionados = selecionados.sort_values('nota', ascending=False)
print(selecionados.to_json(orient='records', force_ascii=False))`,
    table: visualTable('Linhas que passaram pelo filtro e foram ordenadas', ['nome', 'nota', 'status'], [
      ['Bia', 9, 'ativa'],
      ['Ana', 8, 'ativa'],
    ]),
    output: '[{"nome":"Bia","nota":9,"status":"ativa"},{"nome":"Ana","nota":8,"status":"ativa"}]',
    examples: [
      {
        label: "Use ou para sinalizar produtos",
        code: "import pandas as pd\n\nestoque = pd.DataFrame({'produto': ['A', 'B', 'C'], 'qtd': [2, 8, 5], 'atraso': [False, True, False]})\nalerta = (estoque['qtd'] < 3) | estoque['atraso']\nprint(estoque.loc[alerta, 'produto'].tolist())",
        output: "['A', 'B']",
        table: visualTable('Produtos sinalizados por baixo estoque ou atraso', ['produto', 'qtd', 'atraso'], [
          ['A', 2, false],
          ['B', 8, true],
        ]),
      },
    ],
    mission: 'Filtre os pedidos acima de R$ 50 feitos no estado SP e ordene do maior para o menor valor.',
  },
  {
    id: 'pandas_limpeza_nulos',
    section: 'pandas',
    title: 'Nulos e duplicatas',
    intro: "Cada aluno deveria ter uma linha nesta planilha. Beto aparece duas vezes com a nota pendente. Confira o identificador e o conteúdo das linhas antes de remover uma cópia.\n\nGuarde a tabela original. Depois de remover a repetição confirmada, use `isna()` para localizar notas que faltam. Ao divulgar a média, informe também quantas notas já foram lançadas.",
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
    table: visualTable('Tabela após remover a cópia idêntica', ['aluno', 'nota'], [
      ['Ana', 8.5],
      ['Beto', null],
      ['Caio', 7.0],
    ]),
    examples: [
      {
        label: "Diferencie cópias de dados conflitantes",
        code: "import pandas as pd\n\nbruto = pd.DataFrame({'id': [1, 1, 2, 2], 'nota': [7, 7, 8, 9]})\nsem_copias = bruto.drop_duplicates()\nconflito = sem_copias['id'].duplicated(keep=False)\nprint('Identificadores para revisar:', sem_copias.loc[conflito, 'id'].unique().tolist())",
        output: "Identificadores para revisar: [2]",
        table: visualTable('Linhas sem duplicatas exatas; id 2 ainda exige revisão', ['id', 'nota'], [
          [1, 7],
          [2, 8],
          [2, 9],
        ]),
      },
    ],
    mission: "Calcule a média que resultaria de `turma['nota'].fillna(0)`. Por que 5,17 responde a outra pergunta? O que você comunicaria a quem aguarda a média da turma?",
  },
  {
    id: 'pandas_tipos_datas_texto',
    section: 'pandas',
    title: 'Tipos, datas e texto',
    intro: "`to_datetime` converte datas e `to_numeric` converte números. Escolha como tratar entradas inválidas. Por exemplo, `errors='coerce'` marca falhas como ausentes para você localizar as linhas que precisam de revisão.\n\nO acessor `.str` aplica uma operação de texto a cada valor. `strip()` tira espaços das pontas. Use `lower()` ou `title()` quando a padronização fizer sentido para o campo.",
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
    table: visualTable('Dados depois da padronização', ['nome', 'data', 'email'], [
      ['Ana', '2026-01-02', 'ana@exemplo.com'],
      ['Bia', '2026-01-03', 'bia@exemplo.com'],
    ]),
    output: '[{"nome":"Ana","data":"2026-01-02","email":"ana@exemplo.com"},{"nome":"Bia","data":"2026-01-03","email":"bia@exemplo.com"}]',
    examples: [
      {
        label: "Descubra qual texto não vira número",
        code: "import pandas as pd\n\nbruto = pd.Series(['12.5', 'erro', '0'])\nnumeros = pd.to_numeric(bruto, errors='coerce')\nprint('Entradas para revisar:', bruto[numeros.isna()].tolist())\nprint('Soma conhecida:', numeros.sum())",
        output: "Entradas para revisar: ['erro']\nSoma conhecida: 12.5",
        table: visualTable('Conversão numérica preservando o valor inválido para revisão', ['posição', 'texto', 'número', 'precisa revisar'], [
          [0, '12.5', 12.5, false],
          [1, 'erro', null, true],
          [2, '0', 0, false],
        ]),
      },
    ],
    mission: 'Converta uma coluna de datas, remova espaços de uma coluna de nomes e padronize os e-mails em minúsculas.',
  },
  {
    id: 'pandas_colunas_agregadas',
    section: 'pandas',
    title: 'Colunas derivadas e arrays',
    intro: "Multiplique a quantidade pelo preço unitário para obter o valor do item. As duas colunas são Series, e o pandas alinha os rótulos antes de calcular.\n\nPrefira operações diretas sobre colunas. Quando uma regra personalizada precisar ler vários campos, `apply(..., axis=1)` aplica a função a cada linha. `to_numpy()` devolve os valores sem seus rótulos.",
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
    table: visualTable('Produtos com quantidade, preço e total calculado', ['produto', 'quantidade', 'preco', 'total', 'rotulo'], [
      ['Caderno', 3, 10.0, 30.0, 'Caderno: R$ 30.00'],
      ['Lápis', 6, 3.0, 18.0, 'Lápis: R$ 18.00'],
    ]),
    examples: [
      {
        label: "Acompanhe os rótulos antes de multiplicar",
        code: "import pandas as pd\n\nquantidade = pd.Series([2, 4], index=['A', 'B'])\npreco = pd.Series([3, 5], index=['B', 'A'])\nprint((quantidade * preco).to_dict())",
        output: "{'A': 10, 'B': 12}",
        table: visualTable('Multiplicação alinhada pelo rótulo da linha', ['Rótulo', 'quantidade', 'preço alinhado', 'total'], [
          ['A', 2, 5, 10],
          ['B', 4, 3, 12],
        ]),
      },
    ],
    mission: 'Crie uma coluna desconto a partir do preço e transforme a coluna final em um array NumPy.',
  },
  {
    id: 'pandas_groupby_agg',
    section: 'pandas',
    title: 'Agrupamentos com groupby e agg',
    intro: "`groupby` separa as linhas por turma. `agg` calcula um ou mais resumos em cada grupo.\n\nUse `size` para contar linhas, `count` para contar valores preenchidos e `mean` para calcular a média dos valores conhecidos. Mostre a quantidade de notas junto de cada média.",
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
    table: visualTable('Resumo de notas por turma', ['turma', 'inscritos', 'avaliados', 'media', 'maior_nota'], [
      ['A', 2, 2, 9.0, 10.0],
      ['B', 2, 1, 7.0, 7.0],
    ]),
    examples: [
      {
        label: "Calcule a cobertura de cada turno",
        code: "import pandas as pd\n\nregistros = pd.DataFrame({'turno': ['A', 'A', 'B'], 'valor': [3, None, 8]})\nresumo = registros.groupby('turno')['valor'].agg(['count', 'size'])\nprint((resumo['count'] / resumo['size']).to_dict())",
        output: "{'A': 0.5, 'B': 1.0}",
        table: visualTable('Cobertura por turno', ['turno', 'valores preenchidos', 'linhas', 'cobertura'], [
          ['A', 1, 2, 0.5],
          ['B', 1, 1, 1.0],
        ]),
      },
    ],
    mission: "Calcule a média das três notas conhecidas. Compare 8,33 com a média simples das duas médias de turma (8,0). Explique o efeito de dar o mesmo peso a turmas com diferentes quantidades de notas.",
  },
  {
    id: 'pandas_merge_concat',
    section: 'pandas',
    title: 'Juntar tabelas',
    intro: "`concat` empilha as remessas de janeiro e fevereiro. Use uma chave comum, como a sigla do estado, para buscar informações do cadastro com `merge`.\n\nCom `how='left'`, todos os pedidos permanecem. `validate='many_to_one'` exige que o cadastro tenha no máximo uma linha por chave. `indicator=True` marca pedidos com e sem correspondência.",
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
    table: visualTable('Pedidos depois do merge com o cadastro de estados', ['pedido', 'uf', 'valor', 'estado', 'correspondência'], [
      [101, 'RS', 80, 'Rio Grande do Sul', 'both'],
      [102, 'PA', 120, 'Pará', 'both'],
      [103, 'RS', 50, 'Rio Grande do Sul', 'both'],
    ]),
    examples: [
      {
        label: "Encontre pedidos sem cadastro",
        code: "import pandas as pd\n\npedidos = pd.DataFrame({'id': [1, 2], 'uf': ['BA', 'AL']})\ncadastro = pd.DataFrame({'uf': ['BA'], 'estado': ['Bahia']})\nunidos = pedidos.merge(cadastro, how='left', on='uf', validate='many_to_one', indicator=True)\nprint(unidos.loc[unidos['_merge'].eq('left_only'), 'id'].tolist())",
        output: "[2]",
        table: visualTable('Pedidos com estado ausente mantidos para revisão', ['id', 'uf', 'estado', 'correspondência'], [
          [1, 'BA', 'Bahia', 'both'],
          [2, 'AL', null, 'left_only'],
        ]),
      },
    ],
    mission: "Retire PA do cadastro e localize o pedido sem correspondência. Depois restaure PA e duplique RS no cadastro. Por que apenas a segunda alteração viola `many_to_one`?",
  },
  {
    id: 'pandas_pivot_melt',
    section: 'pandas',
    title: 'Tabelas dinâmicas: pivot e melt',
    intro: "No formato longo, cada venda ocupa uma linha. `pivot_table` distribui os canais em colunas e pode somar várias vendas do mesmo mês e canal.\n\n`melt` coloca as colunas de volta em linhas. Se as vendas já foram somadas, esse passo recupera apenas os totais. `pd.crosstab` conta registros por combinação de categorias.\n\nPreencha uma combinação com zero quando você sabe que nenhuma venda ocorreu. Quando faltou coleta, preserve a ausência.",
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
    table: visualTable('Totais reorganizados para o formato longo', ['mes', 'canal', 'total'], [
      ['2026-01', 'App', 15],
      ['2026-01', 'Loja', 10],
      ['2026-02', 'App', 18],
      ['2026-02', 'Loja', 12],
    ]),
    examples: [
      {
        label: "Compare quantidade de vendas e valor total",
        code: "import pandas as pd\n\nvendas = pd.DataFrame({'mes': ['Jan', 'Jan', 'Jan'], 'canal': ['App', 'App', 'Loja'], 'valor': [10, 5, 7]})\ncontagem = pd.crosstab(vendas['mes'], vendas['canal'])\ntotais = vendas.pivot_table(index='mes', columns='canal', values='valor', aggfunc='sum')\nprint(int(contagem.loc['Jan', 'App']), int(totais.loc['Jan', 'App']))",
        output: "2 15",
        table: [
          visualTable('Contagem de vendas por canal', ['mes', 'App', 'Loja'], [
            ['Jan', 2, 1],
          ]),
          visualTable('Valor total por canal', ['mes', 'App', 'Loja'], [
            ['Jan', 15, 7],
          ]),
        ],
      },
    ],
    mission: "Adicione uma segunda venda de 5 no App em janeiro. Preveja o valor da célula janeiro/App após `sum` (20) e a contagem no `crosstab` (2). Quais valores o `melt` permite recuperar?",
  },
  {
    id: 'pandas_timeseries_export',
    section: 'pandas',
    title: 'Séries temporais e exportação',
    intro: "`resample('MS')` agrupa eventos por mês. O primeiro dia do mês vira o rótulo, mesmo que o primeiro evento tenha ocorrido mais tarde.\n\n`sum(min_count=1)` mantém o total ausente quando o grupo não tem valores conhecidos. Investigue se o mês ficou sem vendas ou se faltou registro. Na exportação, use um formato de data claro, como `AAAA-MM-DD`.",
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
    table: visualTable('Soma mensal exportada em CSV', ['data', 'total'], [
      ['2026-01-01', 25],
      ['2026-02-01', 7],
    ]),
    examples: [
      {
        label: "Identifique um mês sem observação",
        code: "import pandas as pd\n\ndatas = pd.to_datetime(['2026-01-03', '2026-03-05'])\nserie = pd.Series([10, 12], index=datas)\nsoma = serie.resample('MS').sum(min_count=1)\nprint(soma.index[soma.isna()].strftime('%Y-%m').tolist())",
        output: "['2026-02']",
        table: visualTable('Reamostragem mensal preservando o mês sem dados', ['mês', 'total'], [
          ['2026-01', 10],
          ['2026-02', null],
          ['2026-03', 12],
        ]),
      },
    ],
    mission: 'Agrupe uma série de eventos por semana ou mês e exporte o resultado com datas em formato ISO.',
  },
  {
    id: 'mpl_fig_axes',
    section: 'Matplotlib',
    title: 'Figure e Axes',
    intro: "A `Figure` é a figura inteira. Cada `Axes` é uma área de desenho com seus próprios eixos, título e dados.\n\n`fig, ax = plt.subplots()` cria uma figura com uma área. Antes de executar, conte os pontos e preveja o dia com mais acessos.",
    code: `import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(5, 3))
ax.plot([1, 2, 3], [2, 4, 3], marker='o')
ax.set_title('Acessos por dia')
ax.set_xlabel('Dia')
ax.set_ylabel('Acessos')
print(f"axes={len(fig.axes)}; linhas={len(ax.lines)}; pontos={len(ax.lines[0].get_xdata())}")`,
    output: 'axes=1; linhas=1; pontos=3',
    chart: { type: 'line', title: 'Acessos por dia', x: [1, 2, 3], y: [2, 4, 3], xLabel: 'Dia', yLabel: 'Acessos' },
    examples: [
      {
        label: "Desenhe temperaturas em uma área",
        code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [21, 23, 22], marker='o')\nax.set(title='Temperatura em três manhãs', xlabel='Dia', ylabel='Temperatura (°C)')\nprint('Áreas na figura:', len(fig.axes))\nplt.show()",
        output: "Áreas na figura: 1",
        chart: {"type":"line","title":"Temperatura em três manhãs","x":[1,2,3],"y":[21,23,22],"xLabel":"Dia","yLabel":"Temperatura (°C)"},
      },
    ],
    mission: 'Crie uma Figure e um Axes para representar três temperaturas e nomeie os dois eixos.',
  },
  {
    id: 'mpl_line_bar_scatter',
    section: 'Matplotlib',
    title: 'Linhas, barras e dispersão',
    intro: "Use linhas para mostrar uma sequência ordenada, como dias. Para comparar categorias independentes, use barras começando em zero.\n\nUse dispersão para mostrar duas medidas de cada observação. Um padrão visual sugere uma pergunta para investigar. Para discutir causa, examine a coleta e outras variáveis envolvidas.",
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
    examples: [
      {
        label: "Compare modalidades sem sugerir uma sequência",
        code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.bar(['Futsal', 'Vôlei', 'Xadrez'], [8, 5, 3])\nax.set(title='Inscrições por modalidade', xlabel='Modalidade', ylabel='Inscrições', ylim=(0, 10))\nprint('Inscrições:', 8 + 5 + 3)\nplt.show()",
        output: "Inscrições: 16",
        chart: {"type":"bar","title":"Inscrições por modalidade","x":["Futsal","Vôlei","Xadrez"],"y":[8,5,3],"xLabel":"Modalidade","yLabel":"Inscrições"},
      },
    ],
    mission: 'Represente a evolução mensal com linhas, compare três categorias em barras e relacione duas medidas com dispersão.',
  },
  {
    id: 'mpl_hist_boxplot',
    section: 'Matplotlib',
    title: 'Histograma e boxplot',
    intro: "No histograma, a altura indica quantas notas caem em cada faixa. Você pode escolher a quantidade de faixas ou informar seus limites.\n\nNo boxplot, a linha central mostra a mediana. A caixa vai do primeiro ao terceiro quartil. A distância entre eles se chama amplitude interquartil.\n\nNo boxplot padrão de Matplotlib, os bigodes chegam aos valores observados mais distantes que ainda estão dentro de 1,5 vez essa amplitude a partir de cada limite da caixa. Investigue os pontos além dos bigodes antes de decidir se houve erro.",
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
    examples: [
      {
        label: "Conte notas em duas faixas escolhidas",
        code: "import matplotlib.pyplot as plt\n\nnotas = [1, 3, 4, 6, 8, 9]\nfig, ax = plt.subplots()\ncontagens, _, _ = ax.hist(notas, bins=[1, 5, 9], edgecolor='black')\nax.set(title='Notas em duas faixas', xlabel='Nota', ylabel='Frequência')\nprint(contagens.astype(int).tolist())\nplt.show()",
        output: "[3, 3]",
        chart: {"type":"histogram","title":"Notas em duas faixas","values":[1,3,4,6,8,9],"binEdges":[1,5,9],"xLabel":"Nota","yLabel":"Frequência"},
      },
    ],
    mission: "Conte quantas notas ficam abaixo de 7. A mediana é 7. Troque `bins=3` por `bins=6` e explique por que o histograma muda e a mediana permanece igual.",
  },
  {
    id: 'mpl_subplots',
    section: 'Matplotlib',
    title: 'Vários gráficos com subplots',
    intro: "`subplots` organiza várias áreas na mesma figura. Em uma grade de duas linhas e duas colunas, `axs.flat` permite percorrer as quatro áreas.\n\nSe os gráficos comparam o mesmo indicador e usam a mesma unidade, `sharey=True` ajuda a manter a escala vertical em comum.",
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
      { type: 'line', title: 'Manhã', x: [1, 2, 3], y: [1, 4, 6], xLabel: 'Amostra', yLabel: 'Valor', yLimits: [0, 6] },
      { type: 'line', title: 'Tarde', x: [1, 2, 3], y: [2, 6, 3], xLabel: 'Amostra', yLabel: 'Valor', yLimits: [0, 6] },
      { type: 'line', title: 'Noite', x: [1, 2, 3], y: [5, 1, 6], xLabel: 'Amostra', yLabel: 'Valor', yLimits: [0, 6] },
      { type: 'line', title: 'Madrugada', x: [1, 2, 3], y: [6, 2, 4], xLabel: 'Amostra', yLabel: 'Valor', yLimits: [0, 6] },
    ] },
    examples: [
      {
        label: "Desenhe dois turnos lado a lado",
        code: "import matplotlib.pyplot as plt\n\nfig, (manha, tarde) = plt.subplots(1, 2, sharey=True)\nmanha.plot([1, 2], [5, 8], marker='o')\ntarde.plot([1, 2], [4, 6], marker='o')\nmanha.set(title='Manhã', xlabel='Dia', ylabel='Visitas')\ntarde.set(title='Tarde', xlabel='Dia')\nmanha.set_ylim(0, 10)\nprint('Limites iguais:', manha.get_ylim() == tarde.get_ylim())\nplt.show()",
        output: "Limites iguais: True",
        chart: {"panels":[{"type":"line","title":"Manhã","x":[1,2],"y":[5,8],"xLabel":"Dia","yLabel":"Visitas","yLimits":[0,10]},{"type":"line","title":"Tarde","x":[1,2],"y":[4,6],"xLabel":"Dia","yLabel":"Visitas","yLimits":[0,10]}]},
      },
    ],
    mission: 'Retire `sharey=True` e compare as escalas. Depois acrescente um quinto turno; como você mantém os rótulos legíveis e a comparação justa?',
  },
  {
    id: 'mpl_formatting',
    section: 'Matplotlib',
    title: 'Rótulos, escalas e anotações',
    intro: "O título indica a pergunta do gráfico. Os eixos identificam a medida e a unidade. Use legenda para distinguir séries e anotação para apontar algo que merece atenção.\n\nEm escala logarítmica, razões iguais ocupam distâncias iguais. De 10 para 20 há uma duplicação. De 20 para 80 há duas. Use valores positivos nesse eixo e informe a escala.",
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
    examples: [
      {
        label: "Marque o maior valor da série",
        code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [6, 9, 7], marker='o', label='Oficina')\nax.set(title='Visitas à oficina', xlabel='Dia', ylabel='Visitas')\nax.annotate('Pico', xy=(2, 9), xytext=(1.2, 8), arrowprops={'arrowstyle': '->'})\nax.legend()\nprint('Pico: dia 2, com 9 visitas.')\nplt.show()",
        output: "Pico: dia 2, com 9 visitas.",
        chart: {"type":"line","title":"Visitas à oficina","x":[1,2,3],"y":[6,9,7],"xLabel":"Dia","yLabel":"Visitas","annotation":{"x":2,"y":9,"text":"Pico"},"legend":"Oficina"},
      },
    ],
    mission: 'Adicione unidade aos eixos, legenda, grade e anotação a um gráfico; compare a escala linear com a logarítmica.',
  },
  {
    id: 'mpl_dates_savefig',
    section: 'Matplotlib',
    title: 'Datas, layout e exportação',
    intro: "`DateFormatter` escolhe como as datas aparecem nos rótulos. Quando eles ficam apertados, `autofmt_xdate` ajuda a separar a leitura.\n\n`tight_layout` ajusta o espaço dos elementos. `savefig` exporta a figura. Os exemplos usam um arquivo em memória para você praticar sem gravar no disco.",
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
    examples: [
      {
        label: "Exporte uma figura e confira o formato do arquivo",
        code: "from datetime import date\nfrom io import BytesIO\nimport matplotlib.dates as mdates\nimport matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([date(2026, 1, 5), date(2026, 1, 12)], [6, 10], marker='o')\nax.xaxis.set_major_locator(mdates.DayLocator(interval=7))\nax.xaxis.set_major_formatter(mdates.DateFormatter('%d/%m'))\nax.set(title='Empréstimos em janeiro', xlabel='Data', ylabel='Empréstimos')\nfig.autofmt_xdate()\narquivo = BytesIO()\nfig.savefig(arquivo, format='png', dpi=150, bbox_inches='tight')\nprint('Tem assinatura PNG:', arquivo.getvalue().startswith(b'\\x89PNG'))\nplt.show()",
        output: "Tem assinatura PNG: True",
        chart: {"type":"line","title":"Empréstimos em janeiro","x":[5,12],"y":[6,10],"xTicks":["05/01","12/01"],"xLabel":"Data","yLabel":"Empréstimos"},
      },
    ],
    mission: 'Formate as marcas de um eixo temporal e salve a figura em PNG com resolução adequada para apresentação.',
  },
  {
    id: 'projeto_pipeline',
    section: 'Projeto Integrador',
    title: "A livraria cumpriu a meta? Prepare os pedidos",
    intro: "A livraria quer saber em quais meses atingiu a meta de receita. Cada pedido ocupa uma linha. O pedido 103 foi reenviado, o 104 está pendente e o 105 foi gratuito. Antes de somar, diga o que cada caso muda na contagem.\n\nPreserve os dados brutos e remova apenas a cópia confirmada. Confira se cada pedido tem um identificador único. Se houver datas ou valores inválidos, pare e revise a linha.\n\nAs quatro etapas usam a mesma base fictícia. Cada célula pode ser retomada separadamente.",
    code: resumoLivraria + `

print(f"Importados: {len(bruto)} registros; pedidos únicos: {len(dados)}.")
for mes, linha in resumo.iterrows():
    receita = linha['receita_conhecida']
    print(f"{mes}: R$ {receita:.2f} conhecidos em {linha['conhecidos']}/{linha['pedidos']} pedidos.")`,
    output: "Importados: 7 registros; pedidos únicos: 6.\n2026-01: R$ 100.00 conhecidos em 2/2 pedidos.\n2026-02: R$ 90.00 conhecidos em 1/2 pedidos.\n2026-03: R$ 80.00 conhecidos em 2/2 pedidos.",
    table: visualTable('Resumo mensal dos pedidos após remover o reenvio duplicado', ['mês', 'pedidos', 'valores conhecidos', 'receita conhecida (R$)', 'completo'], [
      ['2026-01', 2, 2, 100, true],
      ['2026-02', 2, 1, 90, false],
      ['2026-03', 2, 2, 80, true],
    ]),
    examples: [
      {
        label: "Encontre o pedido pendente depois da limpeza",
        code: pedidosLivraria + "\n\nprint('Linhas arquivadas sem alteração:', len(bruto))\nprint('Pedidos pendentes:', dados.loc[dados['receita_rs'].isna(), 'pedido'].tolist())\nprint('Pedidos gratuitos:', dados.loc[dados['receita_rs'].eq(0), 'pedido'].tolist())",
        output: "Linhas arquivadas sem alteração: 7\nPedidos pendentes: [104]\nPedidos gratuitos: [105]",
        table: visualTable('Pedidos únicos após a limpeza; o bruto continua com sete linhas', ['pedido', 'data', 'receita (R$)', 'mês'], [
          [101, '2026-01-03', 60, '2026-01'],
          [102, '2026-01-10', 40, '2026-01'],
          [103, '2026-02-02', 90, '2026-02'],
          [104, '2026-02-10', null, '2026-02'],
          [105, '2026-03-02', 0, '2026-03'],
          [106, '2026-03-10', 80, '2026-03'],
        ]),
      },
    ],
    mission: "Quanto a receita de fevereiro aumentaria se o reenvio fosse contado duas vezes? E quanto mudaria a quantidade de pedidos com valor conhecido se você tratasse a pendência como zero? Explique as duas decisões de limpeza em uma célula de texto.",
  },
  {
    id: 'projeto_metricas',
    section: 'Projeto Integrador',
    title: "Compare receita e meta com o denominador certo",
    intro: "A meta é R$ 125 em janeiro, R$ 100 em fevereiro e R$ 80 em março. Fevereiro tem R$ 90 conhecidos e um pedido pendente. Calcule o atingimento apenas para os meses em que todos os pedidos registrados têm valor.\n\nDividir a receita total pela meta total responde quanto da meta conjunta foi cumprida. A média das taxas mensais dá o mesmo peso a cada mês. São duas perguntas diferentes.",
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
    table: visualTable('Atingimento mensal com a pendência indicada', ['mês', 'receita conhecida (R$)', 'meta (R$)', 'situação', 'atingimento'], [
      ['2026-01', 100, 125, 'Completo', '80.0%'],
      ['2026-02', 90, 100, 'Pendente; não calcular', '—'],
      ['2026-03', 80, 80, 'Completo', '100.0%'],
    ]),
    examples: [
      {
        label: "Mude o cenário e recalcule as três taxas",
        code: pedidosLivraria + "\n\nsimulacao = dados.copy()\nsimulacao.loc[simulacao['pedido'].eq(104), 'receita_rs'] = 20\nreceitas = simulacao.groupby('mes')['receita_rs'].sum(min_count=1)\nmetas = pd.Series({'2026-01': 125, '2026-02': 100, '2026-03': 80})\nfor mes, taxa in (100 * receitas / metas).items():\n    print(f'{mes}: {taxa:.1f}%')",
        output: "2026-01: 80.0%\n2026-02: 110.0%\n2026-03: 100.0%",
        table: visualTable('Atingimento após confirmar R$ 20 no pedido pendente', ['mês', 'receita (R$)', 'meta (R$)', 'atingimento'], [
          ['2026-01', 100, 125, '80.0%'],
          ['2026-02', 110, 100, '110.0%'],
          ['2026-03', 80, 80, '100.0%'],
        ]),
      },
    ],
    mission: "Mostre como 180 ÷ 205 produz o resultado conjunto. Suponha que a receita do pedido 104 seja confirmada em R$ 20. Recalcule os três meses e explique por que a lista de meses incluídos mudou.",
  },
  {
    id: 'projeto_visualizacao',
    section: 'Projeto Integrador',
    title: "Mostre o que se conhece sobre cada mês",
    intro: "Quem vê barras de R$ 100 e R$ 90 pode pensar que a receita caiu. Em fevereiro, R$ 90 é só o valor conhecido. Um pedido aguarda conferência.\n\nInclua a cobertura no gráfico. Assim quem receber a imagem pode ver quantos pedidos de cada mês entraram na soma.",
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
    table: visualTable('Valores que alimentam o gráfico de receita', ['mês', 'receita conhecida (R$)', 'pedidos com valor', 'pedidos registrados'], [
      ['2026-01', 100, 2, 2],
      ['2026-02', 90, 1, 2],
      ['2026-03', 80, 2, 2],
    ]),
    examples: [
      {
        label: "Mostre a cobertura em um gráfico separado",
        code: resumoLivraria + "\n\nimport matplotlib.pyplot as plt\n\ncobertura = 100 * resumo['conhecidos'] / resumo['pedidos']\nfig, ax = plt.subplots()\nax.bar(cobertura.index, cobertura)\nax.set(title='Pedidos com valor registrado', xlabel='Mês', ylabel='Cobertura (%)', ylim=(0, 110))\nprint('Cobertura abaixo de 100%:', cobertura.index[cobertura < 100].tolist())\nplt.show()",
        output: "Cobertura abaixo de 100%: ['2026-02']",
        chart: {"type":"bar","title":"Pedidos com valor registrado","x":["2026-01","2026-02","2026-03"],"y":[100,50,100],"xLabel":"Mês","yLabel":"Cobertura (%)"},
        table: visualTable('Cobertura dos valores usados no gráfico', ['mês', 'com valores', 'pedidos', 'cobertura'], [
          ['2026-01', 2, 2, '100%'],
          ['2026-02', 1, 2, '50%'],
          ['2026-03', 2, 2, '100%'],
        ]),
      },
    ],
    mission: "Um colega diz que a receita caiu durante três meses seguidos. Responda com os números do gráfico, a pendência de fevereiro e uma informação que você pediria antes de aceitar essa conclusão.",
  },
  {
    id: 'projeto_validacao',
    section: 'Projeto Integrador',
    title: "Entregue uma análise que outra pessoa consiga refazer",
    intro: "Antes de divulgar o trimestre, confira os identificadores únicos, as datas e os valores. Aceite apenas valores finitos e não negativos neste cenário sem devoluções.\n\nCompare a soma conhecida dos pedidos com a soma do relatório mensal. A cobertura é outra conferência. Um relatório pode fechar a soma e ainda ter pedidos pendentes.\n\nEntregue a pergunta, os dados brutos, as decisões de limpeza, o gráfico e uma conclusão com período e limites. Em uma base nova, confira também se todos os pedidos esperados foram exportados.",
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
    table: visualTable('Conferência do resumo mensal contra a origem', ['mês', 'pedidos', 'com valor', 'receita conhecida (R$)', 'completo'], [
      ['2026-01', 2, 2, 100, true],
      ['2026-02', 2, 1, 90, false],
      ['2026-03', 2, 2, 80, true],
    ]),
    examples: [
      {
        label: "Compare os identificadores presentes e esperados",
        code: pedidosLivraria + "\n\nesperados = {101, 102, 103, 104, 105, 106}\nencontrados = set(dados['pedido'])\nprint('Arquivo completo:', sorted(esperados - encontrados))\nsimulados = encontrados - {106}\nprint('Após simular perda:', sorted(esperados - simulados))",
        output: "Arquivo completo: []\nApós simular perda: [106]",
        table: visualTable('Registros presentes após a limpeza para conferir os identificadores', ['pedido', 'data', 'receita (R$)', 'mês'], [
          [101, '2026-01-03', 60, '2026-01'],
          [102, '2026-01-10', 40, '2026-01'],
          [103, '2026-02-02', 90, '2026-02'],
          [104, '2026-02-10', null, '2026-02'],
          [105, '2026-03-02', 0, '2026-03'],
          [106, '2026-03-10', 80, '2026-03'],
        ]),
      },
    ],
    mission: "Remova o pedido 106 da tabela e execute novamente: a validação deve apontar o pedido ausente. Restaure-o. Em três frases, diga em quais meses já podemos avaliar a meta, qual atingiu a meta e quem precisa conferir o pedido 104 antes do fechamento.",
  },
  {
    id: 'pandas_outros_formatos',
    section: 'pandas',
    title: 'JSON, Excel e Parquet',
    intro: "`read_json` e `to_json` leem e escrevem JSON. `StringIO` permite experimentar em memória.\n\nPara arquivos `.xlsx`, use `read_excel` e `to_excel` com um componente de leitura e escrita como `openpyxl`. Para Parquet, use `read_parquet` e `to_parquet` com um componente opcional como `pyarrow`. As linhas de Excel e Parquet no primeiro exemplo são sugestões condicionadas à instalação.",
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
    table: visualTable('Dados relidos e serializados como JSON', ['produto', 'preco'], [
      ['Caderno', 12.5],
      ['Lápis', 3.0],
    ]),
    examples: [
      {
        label: "Confira a quantidade e o valor depois de reler o JSON",
        code: "from io import StringIO\nimport pandas as pd\n\noriginal = pd.DataFrame({'item': ['Borracha', 'Régua'], 'qtd': [4, 2]})\ntexto = original.to_json(orient='records', force_ascii=False)\nrecuperado = pd.read_json(StringIO(texto), orient='records')\nprint('Linhas:', len(recuperado))\nprint('Unidades:', recuperado['qtd'].sum())",
        output: "Linhas: 2\nUnidades: 6",
        table: visualTable('Tabela recuperada após gravar e reler o JSON', ['item', 'qtd'], [
          ['Borracha', 4],
          ['Régua', 2],
        ]),
      },
    ],
    mission: 'Leia JSON com StringIO, acrescente uma coluna e escreva o resultado. Depois instale um engine opcional, grave uma cópia em Excel e outra em Parquet e compare dimensões e tipos após ler os arquivos.',
  },
  {
    id: 'mpl_incerteza',
    section: 'Matplotlib',
    title: 'Incerteza com errorbar',
    intro: "Barras verticais mostram uma extensão no eixo y. Uma leitura de 4,0 cm com `yerr=0.2` vai de 3,8 a 4,2 cm. `xerr` faz a mesma operação na horizontal.\n\nAo apresentar medições, diga como as extensões foram obtidas, por exemplo, pelo desvio-padrão de repetições. Só chame as barras de intervalo de confiança quando o procedimento estatístico justificar esse nome.",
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
    examples: [
      {
        label: "Mostre as extensões fornecidas com as medidas",
        code: "import matplotlib.pyplot as plt\n\nleituras = [10, 12, 11]\nmeias_larguras = [0.5, 1.0, 0.5]\nfig, ax = plt.subplots()\nax.errorbar([1, 2, 3], leituras, yerr=meias_larguras, fmt='o', capsize=4)\nax.set(title='Comprimentos e extensões fornecidas', xlabel='Amostra', ylabel='Comprimento (cm)')\nprint(f'Segunda leitura: {leituras[1] - meias_larguras[1]:.1f} a {leituras[1] + meias_larguras[1]:.1f} cm')\nplt.show()",
        output: "Segunda leitura: 11.0 a 13.0 cm",
        chart: {"type":"errorbar","title":"Comprimentos e extensões fornecidas","x":[1,2,3],"y":[10,12,11],"yError":[0.5,1,0.5],"xLabel":"Amostra","yLabel":"Comprimento (cm)"},
      },
    ],
    mission: 'Adicione incertezas explícitas às duas direções e explique como os valores de yerr ou xerr foram definidos para seus dados.',
  },
];
