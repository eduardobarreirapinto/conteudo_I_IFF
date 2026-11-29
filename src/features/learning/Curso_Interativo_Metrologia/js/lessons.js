export default [
  {
    id: "metrologia_mensurando_unidades",
    section: "Fundamentos metrológicos",
    title: "Defina o mensurando antes de medir",
    intro: `O mensurando é a grandeza que se pretende medir, definida com precisão para o uso. Dizer apenas comprimento pode ser ambíguo: temperatura, apoio e método também podem fazer parte da definição. Este exemplo usa uma barra fictícia e não descreve medição real.`,
    code: `mensurando = {
    "grandeza": "comprimento da barra entre as faces planas",
    "unidade": "m",
    "temperatura_de_referencia": "20 °C",
    "metodo_simulado": "distância entre faces, alinhamento axial",
}
print("Mensurando:", mensurando["grandeza"])
print("Unidade SI:", mensurando["unidade"])
print("Condição:", mensurando["temperatura_de_referencia"])
print("Método:", mensurando["metodo_simulado"])`,
    output: `Mensurando: comprimento da barra entre as faces planas
Unidade SI: m
Condição: 20 °C
Método: distância entre faces, alinhamento axial`,
    mission: `Defina um mensurando para espessura, incluindo região da peça, unidade e condição ambiental relevante.`
  },
  {
    id: "metrologia_formato_dados",
    section: "Fundamentos metrológicos",
    title: "Organize valores e metadados",
    intro: `Um número isolado não permite reconstruir uma medição. Registre unidade, instante, identificação da execução, método e proveniência. Os registros são sintéticos e estão no código; nenhum arquivo externo é lido.`,
    code: `import pandas as pd

registros = [
    {"execucao": "SIM-001", "instante": "2026-01-15T10:00:00", "indicacao": 20.14,
     "unidade": "°C", "metodo": "sensor_simulado_v1", "origem": "fixture didática"},
    {"execucao": "SIM-001", "instante": "2026-01-15T10:00:01", "indicacao": 20.16,
     "unidade": "°C", "metodo": "sensor_simulado_v1", "origem": "fixture didática"},
]
dados = pd.DataFrame(registros)
print("colunas:", ", ".join(dados.columns))
print("linhas:", len(dados))
print("unidades:", sorted(dados["unidade"].unique().tolist()))
print("origem:", dados.loc[0, "origem"])`,
    output: `colunas: execucao, instante, indicacao, unidade, metodo, origem
linhas: 2
unidades: ['°C']
origem: fixture didática`,
    mission: `Acrescente condição ambiental e status de validade. Defina o significado de cada campo.`
  },
  {
    id: "metrologia_validacao_entrada",
    section: "Fundamentos metrológicos",
    title: "Valide entradas antes do cálculo",
    intro: `Validação detecta dados ausentes, não finitos, fora da faixa ou com unidade inesperada antes que contaminem o resultado. Limites devem vir do domínio e do procedimento; os usados aqui são didáticos.`,
    code: `import math

leituras = [20.1, float("nan"), 121.0, 19.9]
limites = (0.0, 100.0)
validas, rejeicoes = [], []
for indice, valor in enumerate(leituras, start=1):
    if not math.isfinite(valor):
        rejeicoes.append((indice, "não finito"))
    elif not limites[0] <= valor <= limites[1]:
        rejeicoes.append((indice, "fora da faixa didática"))
    else:
        validas.append(valor)
print("válidas:", validas)
print("rejeições:", rejeicoes)`,
    output: `válidas: [20.1, 19.9]
rejeições: [(2, 'não finito'), (3, 'fora da faixa didática')]`,
    mission: `Valide também a unidade e registre o motivo de cada rejeição sem apagar a entrada bruta.`
  },
  {
    id: "metrologia_certificado_leitura",
    section: "Fundamentos metrológicos",
    title: "Leia criticamente um resultado de calibração",
    intro: `Leia ponto, unidade, incerteza declarada, fator e probabilidade de abrangência quando informados, além de método, condições e validade. Incerteza expandida não é correção automática. Este registro é fictício; não é certificado, evidência de rastreabilidade nem autorização de uso.`,
    code: `registro = {
    "ponto": 100.0, "unidade": "kPa", "U": 0.4, "k": 2.0,
    "probabilidade": "aproximadamente 95%, sob modelo declarado",
    "status": "exemplo sintético, sem validade metrológica",
}
print(f"Ponto: {registro['ponto']:.1f} {registro['unidade']}")
print(f"U didática: {registro['U']:.1f} {registro['unidade']}")
print("k informado:", registro["k"])
print("Status:", registro["status"])`,
    output: `Ponto: 100.0 kPa
U didática: 0.4 kPa
k informado: 2.0
Status: exemplo sintético, sem validade metrológica`,
    mission: `Monte registro de estudo. Marque como não informado o que não estiver disponível.`
  },
  {
    id: "metrologia_si_conversoes",
    section: "Fundamentos metrológicos",
    title: "Unidades SI e conversões explícitas",
    intro: `O valor numérico depende da unidade. Preserve unidade e fator; não compare grandezas em unidades distintas sem conversão. Metro é a unidade SI de comprimento e mili corresponde a 10⁻³. \`Decimal\` mantém apresentação decimal previsível neste exemplo.`,
    code: `from decimal import Decimal

comprimento_m = Decimal("0.0125")
comprimento_mm = comprimento_m * Decimal("1000")
print("comprimento:", comprimento_m, "m")
print("comprimento:", comprimento_mm, "mm")
print("checagem inversa:", comprimento_mm / Decimal("1000"), "m")`,
    output: `comprimento: 0.0125 m
comprimento: 12.5000 mm
checagem inversa: 0.0125 m`,
    mission: `Converta 2500 µm para m e mm, anotando os fatores com unidade.`
  },

  {
    id: "estat_repetibilidade",
    section: "Estatística de medições",
    title: "Repetibilidade e estatística básica",
    intro: `Repetibilidade descreve dispersão sob condições mantidas constantes, como método, operador, sistema e intervalo curto. \`statistics.stdev\` calcula o desvio padrão amostral com divisor n−1. Leituras fictícias em mm.`,
    code: `import statistics

leituras = [10.00, 10.02, 9.98]
media = statistics.mean(leituras)
s = statistics.stdev(leituras)
print(f"n={len(leituras)}; média={media:.3f} mm")
print(f"desvio padrão amostral s={s:.3f} mm")`,
    output: `n=3; média=10.000 mm
desvio padrão amostral s=0.020 mm`,
    mission: `Adicione repetições sob as mesmas condições e descreva quais condições foram mantidas.`
  },
  {
    id: "estat_reprodutibilidade",
    section: "Estatística de medições",
    title: "Reprodutibilidade entre condições",
    intro: `Reprodutibilidade trata da dispersão quando condições mudam, como operador, dia ou sistema. Comparar grupos curtos é exploratório; estudo adequado planeja fatores, repetições e controle de referência. Séries sintéticas de dois operadores.`,
    code: `import statistics

grupos = {"A": [10.00, 10.01, 9.99], "B": [10.12, 10.13, 10.11]}
for operador, xs in grupos.items():
    print(f"Operador {operador}: média={statistics.mean(xs):.3f} mm; s={statistics.stdev(xs):.3f} mm")
delta = statistics.mean(grupos["B"]) - statistics.mean(grupos["A"])
print(f"diferença B−A={delta:.3f} mm")`,
    output: `Operador A: média=10.000 mm; s=0.010 mm
Operador B: média=10.120 mm; s=0.010 mm
diferença B−A=0.120 mm`,
    mission: `Planeje uma tabela balanceada com dois operadores e dois dias; explique por que a diferença não identifica a causa.`
  },
  {
    id: "estat_distribuicoes",
    section: "Estatística de medições",
    title: "Distribuições e hipóteses",
    intro: `Uma distribuição representa conhecimento sobre uma entrada. Em distribuição normal, sigma é o desvio padrão; em retangular simétrica de semilargura a, u=a/√3. A escolha depende da informação disponível; valores abaixo são hipóteses didáticas.`,
    code: `import math

sigma = 0.020
a = 0.030
u_ret = a / math.sqrt(3)
print(f"normal: u={sigma:.4f} mm (sigma informado)")
print(f"retangular: u={u_ret:.4f} mm (a/√3, a={a:.3f} mm)")`,
    output: `normal: u=0.0200 mm (sigma informado)
retangular: u=0.0173 mm (a/√3, a=0.030 mm)`,
    mission: `Calcule u para arredondamento ±0,5 unidade do último dígito sob hipótese retangular e declare-a.`
  },
  {
    id: "estat_outliers",
    section: "Estatística de medições",
    title: "Investigue valores discrepantes",
    intro: `Ponto distante pode ser erro de registro, evento físico, mudança de condição ou amostra legítima. Regra de triagem não prova erro nem justifica remoção automática. Mediana e MAD sinalizam um ponto sintético para investigação.`,
    code: `import statistics

xs = [1.00, 1.01, 0.99, 1.02, 1.30]
med = statistics.median(xs)
mad = statistics.median([abs(x - med) for x in xs])
z = 0.6745 * abs(xs[-1] - med) / mad
print(f"mediana={med:.2f}; MAD={mad:.2f}")
print(f"z modificado do último ponto={z:.2f}")
print("triagem (>3,5): investigar; manter bruto")`,
    output: `mediana=1.01; MAD=0.01
z modificado do último ponto=19.56
triagem (>3,5): investigar; manter bruto`,
    mission: `Mantenha dados brutos e registre a justificativa de qualquer exclusão analítica. Compare os resultados com e sem o ponto.`
  },
  {
    id: "estat_controle",
    section: "Estatística de medições",
    title: "Acompanhe estabilidade com limites de controle",
    intro: `Limites de controle descrevem variação do processo segundo método e linha de base; não são limites de especificação. Um sinal fictício pede investigação, mas não determina sozinho a causa.`,
    code: `indicacoes = [10.01, 9.99, 10.02, 10.08]
lc, li, ls = 10.00, 9.94, 10.06
sinais = [i for i, x in enumerate(indicacoes, 1) if x < li or x > ls]
print(f"linha central={lc:.2f} mm; limites={li:.2f} a {ls:.2f} mm")
print("pontos fora dos limites de controle:", sinais)
print("interpretação: investigar, sem conclusão causal")`,
    output: `linha central=10.00 mm; limites=9.94 a 10.06 mm
pontos fora dos limites de controle: [4]
interpretação: investigar, sem conclusão causal`,
    mission: `Desenhe a carta e indique que limites de controle não representam especificação do produto.`
  },

  {
    id: "cal_modelo_linear",
    section: "Modelos de calibração",
    title: "Ajuste um modelo de calibração linear",
    intro: `Modelo linear relaciona indicação y à referência x, como y=a·x+b. Ajuste depende dos dados, da faixa e das hipóteses. Pares sintéticos em mm.`,
    code: `import statistics

referencia = [0.0, 5.0, 10.0]
indicacao = [0.10, 5.11, 10.12]
ajuste = statistics.linear_regression(referencia, indicacao)
a, b = ajuste.slope, ajuste.intercept
print(f"indicação = {a:.3f} × referência + {b:.3f}")
print(f"indicação prevista em 7.5 mm: {a * 7.5 + b:.3f} mm")`,
    output: `indicação = 1.002 × referência + 0.100
indicação prevista em 7.5 mm: 7.615 mm`,
    mission: `Ajuste outro conjunto sintético e declare qual variável é referência e qual é indicação.`
  },
  {
    id: "cal_regressao_ponderada",
    section: "Modelos de calibração",
    title: "Pondere pontos com incertezas diferentes",
    intro: `Na regressão ponderada, menor incerteza padrão pode dar maior peso. Para incertezas padrão independentes na resposta, o objetivo usa pesos 1/u². \`numpy.polyfit\` recebe w=1/u, pois eleva os pesos ao quadrado. Ponderação não corrige modelo inadequado.`,
    code: `import numpy as np

x = np.array([0.0, 1.0, 2.0])
y = np.array([0.0, 1.1, 1.9])
u = np.array([0.1, 0.2, 0.1])
a, b = np.polyfit(x, y, deg=1, w=1 / u)
print(f"slope={a:.3f}; intercept={b:.4f}")
print(f"previsão em x=1: {a + b:.4f}")`,
    output: `slope=0.950; intercept=0.0167
previsão em x=1: 0.9667`,
    mission: `Compare com ajuste não ponderado e explique a origem das incertezas usadas nos pesos.`
  },
  {
    id: "cal_residuos",
    section: "Modelos de calibração",
    title: "Diagnostique os resíduos",
    intro: `Resíduo é a diferença entre indicação observada e prevista para a referência. Inspecione magnitude, sequência e padrão; tendência pode indicar falta de ajuste. Os coeficientes abaixo são fornecidos para exercício didático.`,
    code: `import numpy as np

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([1.1, 2.9, 5.2, 6.8])
a, b = 2.0, 1.0
r = y - (a * x + b)
print("resíduos:", np.round(r, 2).tolist())
print(f"soma dos resíduos={r.sum():.2f}")
print("faixa:", f"{r.min():.2f} a {r.max():.2f}")`,
    output: `resíduos: [0.1, -0.1, 0.2, -0.2]
soma dos resíduos=0.00
faixa: -0.20 a 0.20`,
    mission: `Faça gráfico de resíduos contra referência e interprete-o como diagnóstico, não intervalo de incerteza.`
  },
  {
    id: "cal_correcao_interpolacao",
    section: "Modelos de calibração",
    title: "Interpolações sem extrapolação silenciosa",
    intro: `Interpolar estima entre pontos sob uma hipótese, como variação linear local. Extrapolar exige justificativa separada. A função rejeita pontos fora da faixa e soma correção à indicação simulada.`,
    code: `import bisect

xs, cs = [0.0, 5.0, 10.0], [0.10, 0.00, -0.10]
def correcao(x):
    if not xs[0] <= x <= xs[-1]:
        raise ValueError("fora da faixa calibrada; extrapolação não autorizada")
    j = min(bisect.bisect_right(xs, x) - 1, len(xs) - 2)
    t = (x - xs[j]) / (xs[j + 1] - xs[j])
    return cs[j] + t * (cs[j + 1] - cs[j])

indicacao = 7.5
c = correcao(indicacao)
print(f"correção interpolada: {c:.3f} mm")
print(f"resultado corrigido: {indicacao + c:.3f} mm")`,
    output: `correção interpolada: -0.050 mm
resultado corrigido: 7.450 mm`,
    mission: `Chame a função fora da faixa e confirme a mensagem explícita em vez de extrapolação.`
  },
  {
    id: "cal_deriva_histerese",
    section: "Modelos de calibração",
    title: "Observe deriva e histerese",
    intro: `Deriva é mudança ao longo do tempo sob condições especificadas. Histerese é diferença associada ao sentido de aproximação em valores comparáveis. A série sintética separa leitura antes/depois e ciclo de subida/descida.`,
    code: `import numpy as np

subida = np.array([4.98, 10.00, 15.02])
descida = np.array([5.02, 10.04, 15.06])
antes, depois = 10.00, 10.08
h = descida - subida
print("descida−subida (mm):", h.round(2).tolist())
print(f"máxima diferença absoluta: {np.max(np.abs(h)):.2f} mm")
print(f"mudança antes/depois: {depois - antes:.2f} mm")`,
    output: `descida−subida (mm): [0.04, 0.04, 0.04]
máxima diferença absoluta: 0.04 mm
mudança antes/depois: 0.08 mm`,
    mission: `Registre tempo, direção e referência; proponha como distinguir deriva temporal de histerese.`
  },

  {
    id: "inc_modelo_medicao",
    section: "Orçamento de incerteza",
    title: "Escreva o modelo de medição",
    intro: `Modelo matemático expressa como entradas produzem o mensurando. Lei de propagação usa sensibilidades e requer unidades compatíveis e hipóteses declaradas. Calculamos R=(V+cV)/I para valores simulados, supondo estabilidade e comportamento ôhmico.`,
    code: `V, correcao_V, I = 5.00, 0.01, 0.50
R = (V + correcao_V) / I
print("modelo: R=(V+cV)/I")
print(f"R={R:.2f} Ω")
print("hipótese: condição estável no ponto simulado")`,
    output: `modelo: R=(V+cV)/I
R=10.02 Ω
hipótese: condição estável no ponto simulado`,
    mission: `Escreva modelo de massa líquida como massa bruta menos tara; anote unidades e hipótese limitante.`
  },
  {
    id: "inc_tipo_a_b",
    section: "Orçamento de incerteza",
    title: "Separe avaliações Tipo A e Tipo B",
    intro: `Tipo A e Tipo B são formas de avaliar componentes, não categorias de erro. Para n repetições independentes, a avaliação Tipo A da média é s/√n. Resolução com arredondamento em meia divisão pode ser retangular, u=d/(2√3), se essa hipótese for adequada.`,
    code: `import math
import statistics

xs = [1.00, 1.02, 0.98]
u_A = statistics.stdev(xs) / math.sqrt(len(xs))
d = 0.01
u_res = (d / 2) / math.sqrt(3)
print(f"Tipo A da média: {u_A:.5f} mm")
print(f"Tipo B de resolução: {u_res:.5f} mm")
print("hipótese B: arredondamento retangular de ±d/2")`,
    output: `Tipo A da média: 0.01155 mm
Tipo B de resolução: 0.00289 mm
hipótese B: arredondamento retangular de ±d/2`,
    mission: `Inclua componente de referência sintética com distribuição, limite, unidade e origem.`
  },
  {
    id: "inc_combinada",
    section: "Orçamento de incerteza",
    title: "Combine componentes e sensibilidades",
    intro: `Para entradas não correlacionadas, a variância combinada soma quadrados de cᵢu(xᵢ), com cᵢ como sensibilidade. Para y=x1+x2, ambas sensibilidades valem 1. Independência é hipótese, não consequência da lista de componentes.`,
    code: `import math

u1, u2 = 0.03, 0.04
c1 = c2 = 1.0
u_c = math.sqrt((c1 * u1)**2 + (c2 * u2)**2)
print(f"contribuições: {c1*u1:.3f} e {c2*u2:.3f} mm")
print(f"u_combinada={u_c:.3f} mm")
print("hipótese: entradas independentes")`,
    output: `contribuições: 0.030 e 0.040 mm
u_combinada=0.050 mm
hipótese: entradas independentes`,
    mission: `Use y=2x1+x2, recalcule sensibilidades e combine incertezas sob independência.`
  },
  {
    id: "inc_covariancia",
    section: "Orçamento de incerteza",
    title: "Inclua covariância quando houver dependência",
    intro: `Para entradas correlacionadas, variância inclui 2cᵢcⱼcov(xᵢ,xⱼ). O sinal importa. Para soma de entradas com u1=0,2, u2=0,3 e ρ=0,5, covariância positiva aumenta variância frente à independência.`,
    code: `import math

u1, u2, rho = 0.2, 0.3, 0.5
cov = rho * u1 * u2
u_corr = math.sqrt(u1**2 + u2**2 + 2 * cov)
u_ind = math.sqrt(u1**2 + u2**2)
print(f"covariância={cov:.3f}")
print(f"u com correlação={u_corr:.3f}")
print(f"u independente={u_ind:.3f}")`,
    output: `covariância=0.030
u com correlação=0.436
u independente=0.361`,
    mission: `Repita com ρ negativo e justifique correlação por origem compartilhada das entradas.`
  },
  {
    id: "inc_expandida_dof",
    section: "Orçamento de incerteza",
    title: "Graus de liberdade e incerteza expandida",
    intro: `U=k·u_c depende de fator escolhido para objetivo, distribuição e graus de liberdade. k=2 não é universal nem garante probabilidade específica. Estimamos ν_eff por Welch–Satterthwaite e declaramos k=2 como escolha didática.`,
    code: `u1, nu1 = 0.03, 10
u2, nu2 = 0.04, 20
u_c = 0.05
nu_eff = u_c**4 / (u1**4 / nu1 + u2**4 / nu2)
k = 2.0  # escolha didática, não universal
U = k * u_c
print(f"u_c={u_c:.3f} mm; ν_eff={nu_eff:.2f}")
print(f"k escolhido={k:.2f}; U={U:.3f} mm")
print("abrangência probabilística: não inferida")`,
    output: `u_c=0.050 mm; ν_eff=29.90
k escolhido=2.00; U=0.100 mm
abrangência probabilística: não inferida`,
    mission: `Defina critério para k em cenário específico e registre fonte, distribuição e graus de liberdade.`
  },
  {
    id: "inc_monte_carlo",
    section: "Orçamento de incerteza",
    title: "Propague distribuições por Monte Carlo",
    intro: `Monte Carlo propaga distribuições de entrada pelo modelo. Resultado depende de modelo, distribuições, dependências e número de sorteios. Fixture determinístico traz três sorteios ilustrativos de normal hipotética e correção retangular. Três pontos ilustram a operação; não estimam distribuição final adequada.`,
    code: `import numpy as np

# Sorteios fixos: x~N(10, 0.1²), c~U(-0.05, 0.05), em mm.
x = np.array([9.9, 10.0, 10.1])
c = np.array([-0.05, 0.00, 0.05])
y = x + c
print("saídas simuladas:", np.round(y, 2).tolist())
print(f"média didática={y.mean():.2f} mm")
print(f"desvio amostral={y.std(ddof=1):.2f} mm")`,
    output: `saídas simuladas: [9.85, 10.0, 10.15]
média didática=10.00 mm
desvio amostral=0.15 mm`,
    mission: `Use sorteios reprodutíveis de distribuições declaradas e compare quantis com resultado analítico quando possível.`
  },

  {
    id: "dec_tolerancia_guardband",
    section: "Conformidade",
    title: "Especificação, decisão e guard band",
    intro: `Especificação fornece limites; regra de decisão define como usar resultado e incerteza. Esta regra didática aceita se todo intervalo [y−U,y+U] estiver nos limites. A banda de guarda não é política normativa universal.`,
    code: `resultado, U = 10.04, 0.05
li, ls = 9.90, 10.10
intervalo = (resultado - U, resultado + U)
aceito = intervalo[0] >= li and intervalo[1] <= ls
print(f"especificação: {li:.2f} a {ls:.2f} mm")
print(f"intervalo usado: {intervalo[0]:.2f} a {intervalo[1]:.2f} mm")
print("decisão didática:", "aceitar" if aceito else "não aceitar")`,
    output: `especificação: 9.90 a 10.10 mm
intervalo usado: 9.99 a 10.09 mm
decisão didática: aceitar`,
    mission: `Teste valor próximo ao limite e explique como a guarda altera a zona de aceitação.`
  },
  {
    id: "dec_risco",
    section: "Conformidade",
    title: "Risco depende do modelo e da regra",
    intro: `Estimamos risco condicional de aceitar quando valor verdadeiro é 10,12 mm, acima do limite 10,10 mm, sob erro normal centrado de desvio 0,02 mm e aceitação simples por indicação. O percentual depende das hipóteses e não é universal.`,
    code: `from statistics import NormalDist

verdadeiro, limite, sigma = 10.12, 10.10, 0.02
risco = NormalDist(mu=verdadeiro, sigma=sigma).cdf(limite)
print(f"P(aceitar | valor verdadeiro={verdadeiro:.2f} mm)={risco:.4f}")
print(f"percentual condicional={100 * risco:.2f}%")`,
    output: `P(aceitar | valor verdadeiro=10.12 mm)=0.1587
percentual condicional=15.87%`,
    mission: `Recalcule com outro valor verdadeiro e regra; documente distribuição, limite e evento de aceitação.`
  },
  {
    id: "dec_declaracao",
    section: "Conformidade",
    title: "Declare resultado e regra usados",
    intro: `Declaração clara apresenta mensurando, resultado, unidade, incerteza e regra. Conclusão remete à especificação e política fornecida. Decisão didática não substitui procedimento validado nem certifica produto.`,
    code: `resultado, U = 5.02, 0.03
limites = (4.95, 5.10)
intervalo = (resultado - U, resultado + U)
regra = "aceitar se [resultado−U, resultado+U] ficar nos limites"
decisao = "conforme pela regra didática" if intervalo[0] >= limites[0] and intervalo[1] <= limites[1] else "não conforme ou inconclusivo"
print(f"mensurando: tensão simulada; resultado={resultado:.2f} V; U={U:.2f} V")
print(f"especificação: {limites[0]:.2f} a {limites[1]:.2f} V")
print("regra:", regra)
print("declaração:", decisao)`,
    output: `mensurando: tensão simulada; resultado=5.02 V; U=0.03 V
especificação: 4.95 a 5.10 V
regra: aceitar se [resultado−U, resultado+U] ficar nos limites
declaração: conforme pela regra didática`,
    mission: `Inclua identificador do método e explicite quando a conclusão for inconclusiva.`
  },
  {
    id: "auto_scpi_parse",
    section: "Automação de instrumentos",
    title: "Interprete resposta SCPI simulada",
    intro: `SCPI usa comandos textuais, mas formato e significado variam conforme documentação do equipamento. Aqui analisamos resposta inventada sem conexão. Validamos campos e preservamos texto bruto.`,
    code: `import math

bruto = "+1.234E+01,0"  # fixture, não veio de instrumento
campos = bruto.split(",")
if len(campos) != 2:
    raise ValueError("formato didático inválido")
valor, status = float(campos[0]), int(campos[1])
if not math.isfinite(valor) or status != 0:
    raise ValueError("status ou valor inválido")
print("bruto preservado:", bruto)
print(f"indicação={valor:.3f} V; status={'OK' if status == 0 else 'ERRO'} (simulado)")`,
    output: `bruto preservado: +1.234E+01,0
indicação=12.340 V; status=OK (simulado)`,
    mission: `Teste status diferente de zero e campo ausente; mantenha bruto em caso de falha.`
  },
  {
    id: "auto_serial_read",
    section: "Automação de instrumentos",
    title: "Simule leitura serial com enquadramento",
    intro: `Leitura serial real exige configuração e validação de protocolo. Este exemplo usa bytes fixos em classe local, sem porta, hardware, dependência ou comunicação externa. A mensagem bruta é preservada.`,
    code: `import re

class SerialFicticia:
    def __init__(self, linhas):
        self.linhas = iter(linhas)
    def readline(self):
        return next(self.linhas, b"")

porta = SerialFicticia([b"T=23.45;STATUS=0\n"])
bruto = porta.readline().decode("ascii").strip()
m = re.fullmatch(r"T=([-+]?\d+\.\d+);STATUS=(\d+)", bruto)
if m is None:
    raise ValueError("quadro serial inválido")
temperatura, status = float(m.group(1)), int(m.group(2))
if status != 0:
    raise ValueError("status de erro no quadro")
print("quadro bruto:", bruto)
print(f"temperatura simulada={temperatura:.2f} °C; status={status}")`,
    output: `quadro bruto: T=23.45;STATUS=0
temperatura simulada=23.45 °C; status=0`,
    mission: `Teste quadro malformado e status de erro; confirme que a mensagem recebida pode ser auditada.`
  },
  {
    id: "auto_aquisicao_registro",
    section: "Automação de instrumentos",
    title: "Registre aquisição e mantenha o bruto",
    intro: `Registro de aquisição preserva entrada bruta, valor parseado, unidade, tempo, execução e status. Estes fixtures locais têm timestamps inventados e não representam instrumento real.`,
    code: `import json

brutos = ["+2.500,0", "+2.510,0"]
registros = []
for i, bruto in enumerate(brutos, 1):
    valor_texto, status_texto = bruto.split(",")
    registros.append({
        "run_id": "SIM-AQ-01", "sequencia": i,
        "timestamp": f"2026-01-15T10:00:0{i}Z",
        "bruto": bruto, "indicacao": float(valor_texto), "unidade": "V",
        "status": int(status_texto), "origem": "fixture local simulado",
    })
print(json.dumps(registros[0], ensure_ascii=False, sort_keys=True))
print("total de registros:", len(registros))`,
    output: `{"bruto": "+2.500,0", "indicacao": 2.5, "origem": "fixture local simulado", "run_id": "SIM-AQ-01", "sequencia": 1, "status": 0, "timestamp": "2026-01-15T10:00:01Z", "unidade": "V"}
total de registros: 2`,
    mission: `Acrescente versão do parser e valide status antes de usar indicação; preserve bruto quando a validação falhar.`
  },

  {
    id: "sw_validacao",
    section: "Qualidade e software",
    title: "Valide software com vetores de teste",
    intro: `Vetores registram entradas e saídas esperadas para funções críticas. Verificam conversão e rejeição, mas não provam adequação metrológica do procedimento. A função converte volts para milivolts e rejeita entrada não finita.`,
    code: `import math

def volts_para_milivolts(valor):
    if not math.isfinite(valor):
        raise ValueError("valor deve ser finito")
    return valor * 1000

vetores = [(0.0, 0.0), (1.25, 1250.0), (-0.5, -500.0)]
for entrada, esperado in vetores:
    assert volts_para_milivolts(entrada) == esperado
try:
    volts_para_milivolts(float("nan"))
except ValueError:
    rejeicao_ok = True
print(f"vetores aprovados: {len(vetores)}")
print("entrada não finita rejeitada:", rejeicao_ok)`,
    output: `vetores aprovados: 3
entrada não finita rejeitada: True`,
    mission: `Inclua vetor no limite da faixa e outro além dele; confira resultado e rejeição.`
  },
  {
    id: "sw_auditoria_versionamento",
    section: "Qualidade e software",
    title: "Registre versão, parâmetros e proveniência",
    intro: `Trilha de auditoria registra versão do código e método, parâmetros, identidade dos dados e ambiente. Hash ajuda a detectar alteração, mas não prova autoria, imutabilidade ou validade. Fixture e versões são sintéticas.`,
    code: `import hashlib
import json

fixture = {"id": "SIM-07", "valores_mm": [1.0, 1.1, 0.9]}
conteudo = json.dumps(fixture, sort_keys=True, separators=(",", ":")).encode("utf-8")
digest = hashlib.sha256(conteudo).hexdigest()
auditoria = {"execucao": fixture["id"], "codigo": "exemplo-1.0",
             "metodo": "media-aritmetica-v1", "hash_sha256": digest}
print(f"execução={auditoria['execucao']}; código={auditoria['codigo']}")
print("hash SHA-256 calculado:", len(auditoria["hash_sha256"]), "caracteres hex")
print("fixture preservado:", fixture["valores_mm"])`,
    output: `execução=SIM-07; código=exemplo-1.0
hash SHA-256 calculado: 64 caracteres hex
fixture preservado: [1.0, 1.1, 0.9]`,
    mission: `Registre também versões de bibliotecas, semente e método. Explique o que o hash verifica e o que não prova.`
  },
  {
    id: "sw_relatorio",
    section: "Qualidade e software",
    title: "Gere um relatório rastreável",
    intro: `Relatório conecta resultado, unidade, dados, modelo, incerteza, regra e limitações. Automatizar reduz cópia manual, desde que os dados sejam verificados. Este texto sintético é montado em memória; não é relatório válido nem certificado.`,
    code: `resultado, u, unidade = 20.15, 0.08, "°C"
mensurando = "temperatura do fixture sintético"
modelo = "média aritmética de três indicações simuladas"
relatorio = (
    f"Mensurando: {mensurando}\n"
    f"Resultado: {resultado:.2f} {unidade}\n"
    f"Incerteza padrão do exemplo: {u:.2f} {unidade}\n"
    f"Modelo: {modelo}\n"
    "Status: didático; não é certificado nem declaração de conformidade."
)
print(relatorio)`,
    output: `Mensurando: temperatura do fixture sintético
Resultado: 20.15 °C
Incerteza padrão do exemplo: 0.08 °C
Modelo: média aritmética de três indicações simuladas
Status: didático; não é certificado nem declaração de conformidade.`,
    mission: `Inclua faixa de validade, proveniência e regra de decisão; explicite limitações.`
  },

  {
    id: "proj_calibracao_sensor",
    section: "Projeto integrador",
    title: "Calibre um sensor com dados sintéticos",
    intro: `Comece por pares de referência e indicação, identifique variáveis e ajuste apenas na faixa observada. A tensão deste sensor sintético depende da temperatura de referência. Inverter o modelo estima temperatura, mas não valida sensor ou método real.`,
    code: `import statistics

temperatura_ref_C = [0.0, 10.0, 20.0]
tensao_V = [0.500, 0.600, 0.700]
ajuste = statistics.linear_regression(temperatura_ref_C, tensao_V)
medicao_V = 0.650
estimativa_C = (medicao_V - ajuste.intercept) / ajuste.slope
print(f"V = {ajuste.slope:.3f} × T + {ajuste.intercept:.3f}")
print(f"estimativa para {medicao_V:.3f} V: {estimativa_C:.1f} °C")
print("faixa do ajuste: 0.0 a 20.0 °C")`,
    output: `V = 0.010 × T + 0.500
estimativa para 0.650 V: 15.0 °C
faixa do ajuste: 0.0 a 20.0 °C`,
    mission: `Use outro fixture, plote indicação contra referência e inverta apenas dentro da faixa observada.`
  },
  {
    id: "proj_orcamento",
    section: "Projeto integrador",
    title: "Propague a incerteza do sensor",
    intro: `Para T=(V−b)/a, sensibilidades são ∂T/∂V=1/a, ∂T/∂b=−1/a e ∂T/∂a=−(V−b)/a². A combinação supõe entradas independentes e incertezas padrão atribuídas. Parâmetros ajustados podem ser correlacionados em aplicação real.`,
    code: `import math

V, b, a = 0.650, 0.500, 0.010  # V, V, V/°C
u_V, u_b, u_a = 0.002, 0.001, 0.0001
c_V, c_b = 1 / a, -1 / a
c_a = -(V - b) / a**2
u_T = math.sqrt((c_V*u_V)**2 + (c_b*u_b)**2 + (c_a*u_a)**2)
T = (V - b) / a
print(f"T={T:.1f} °C")
print(f"contribuições padrão: {abs(c_V*u_V):.3f}, {abs(c_b*u_b):.3f}, {abs(c_a*u_a):.3f} °C")
print(f"u_c={u_T:.3f} °C (independência assumida)")`,
    output: `T=15.0 °C
contribuições padrão: 0.200, 0.100, 0.150 °C
u_c=0.269 °C (independência assumida)`,
    mission: `Inclua repetibilidade e covariância entre inclinação e intercepto, se houver; declare sensibilidades.`
  },
  {
    id: "proj_laboratorio_virtual",
    section: "Projeto integrador",
    title: "Monte um laboratório virtual auditável",
    intro: `Integre bruto, modelo, estatística, orçamento e regra fornecida. Fixtures, parâmetros, limites e fator k são explícitos. O gráfico fica em memória; nada vai a dispositivo ou arquivo. Resultado é didático e não certifica medição real.`,
    code: `import math
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# Fixture sintético: V=0.010*T+0.500; resolução=0.001 V.
brutos_V = np.array([0.649, 0.650, 0.651])
temperaturas_C = (brutos_V - 0.500) / 0.010
dados = pd.DataFrame({"bruto_V": brutos_V, "estimativa_C": temperaturas_C})
media = dados["estimativa_C"].mean()
s = dados["estimativa_C"].std(ddof=1)
u_A = s / math.sqrt(len(dados))
u_res = (0.001 / 2 / math.sqrt(3)) / 0.010
u_c = math.sqrt(u_A**2 + u_res**2)  # independência assumida
k = 2.0  # escolha didática explícita, não universal
U = k * u_c
limites = (14.5, 15.5)
aceito = media - U >= limites[0] and media + U <= limites[1]
fig, ax = plt.subplots()
ax.plot(dados["bruto_V"], dados["estimativa_C"], marker="o")
ax.set(xlabel="Indicação bruta (V)", ylabel="Temperatura estimada (°C)")
ax.set_title("Fixture sintético; ±U usa k escolhido = 2")
print(f"n={len(dados)}; média={media:.3f} °C; s={s:.3f} °C")
print(f"u_c={u_c:.3f} °C; U={U:.3f} °C (k={k:.1f} escolhido)")
print("regra: aceitar se [média−U, média+U] estiver nos limites")
print("decisão:", "aceitar" if aceito else "não aceitar")
print("gráfico preparado em memória; bruto preservado no DataFrame")`,
    output: `n=3; média=15.000 °C; s=0.100 °C
u_c=0.065 °C; U=0.129 °C (k=2.0 escolhido)
regra: aceitar se [média−U, média+U] estiver nos limites
decisão: aceitar
gráfico preparado em memória; bruto preservado no DataFrame`,
    mission: `Acrescente status de aquisição e versão do modelo. Valide registros, preserve bruto e documente hipóteses antes da decisão.`
  }
];

