// Os três exemplos são copiáveis isoladamente e usam o mesmo modelo de sensor.
const ajusteSensor = String.raw`import numpy as np

# Calibração simulada SIM-T01, referências em °C, tensões em V
ref_C = np.array([0.0, 10.0, 20.0])
cal_V = np.array([0.500, 0.600, 0.700])
u_cal_V = np.full(3, 0.002)  # incerteza padrão atribuída a cada ponto
(a, b), cov_ab = np.polyfit(ref_C, cal_V, deg=1, w=1/u_cal_V, cov="unscaled")`;

const orcamentoSensor = ajusteSensor + String.raw`

import math
import pandas as pd

# Três indicações do mesmo banho estável, sob repetibilidade
dados = pd.DataFrame({"sequencia": [1, 2, 3],
                      "bruto_V": [0.649, 0.650, 0.651],
                      "status": ["OK", "OK", "OK"]})
if not dados["status"].eq("OK").all() or not np.isfinite(dados["bruto_V"]).all():
    raise ValueError("Revisar a aquisição antes de calcular.")
if not dados["bruto_V"].between(cal_V.min(), cal_V.max()).all():
    raise ValueError("Indicação fora da faixa de calibração.")
n = len(dados)
if n < 2:
    raise ValueError("São necessárias duas ou mais repetições para estimar s.")
media_V = dados["bruto_V"].mean()
T = (media_V - b) / a
u_rep_C = dados["bruto_V"].std(ddof=1) / (math.sqrt(n) * abs(a))
u_leitor_C = 0.0025 / abs(a)  # u da correção comum do leitor em uso

# Ordem da matriz de covariância: inclinação a, intercepto b
sens = np.array([-T/a, -1/a])
var_reta_C2 = sens @ cov_ab @ sens
u_c = math.sqrt(u_rep_C**2 + u_leitor_C**2 + var_reta_C2)`;

export default [
  {
    id: "metrologia_mensurando_unidades",
    section: "Fundamentos metrológicos",
    title: "Defina o mensurando antes de medir",
    intro: "Dois grupos medem a mesma barra. Um acabou de segurá-la nas mãos. O outro esperou que ela atingisse 20 °C. Que comprimento deve constar no relatório? O mensurando descreve a grandeza de interesse e as condições às quais o resultado se refere. Neste caso, queremos a distância entre duas faces a 20 °C. Antes de rodar o código, localize a grandeza, sua unidade e a condição de referência.",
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
    mission: "Escreva a pergunta para uma peça cuja espessura varia entre a borda e o centro. Entregue a definição a um colega e peça que indique onde mediria. Revisem a definição até os dois escolherem a mesma região."
  },
  {
    id: "metrologia_formato_dados",
    section: "Fundamentos metrológicos",
    title: "Organize valores e metadados",
    intro: "Uma colega abriu sua planilha e encontrou 20,14. Para interpretar o valor, ela precisa saber o que o sensor indicou, em que unidade, em qual instante e com qual método. Cada linha abaixo representa uma indicação fictícia. Em uma série que atravessa fusos, inclua o deslocamento UTC no horário.",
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
    mission: "Acrescente condição ambiental, fuso e status de aquisição. Dê ao operador um código fictício. Ao compartilhar a planilha, identifique quais campos uma segunda pessoa precisa para refazer a análise e quais exporiam dados pessoais sem necessidade."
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
    intro: "Um manômetro indica 100,30 kPa quando a referência vale 100,00 kPa. Para estimar a pressão nesse ponto, que sinal deve ter a correção? Adotamos erro de indicação = indicação − referência. A correção aplicada tem o sinal oposto. O certificado fictício informa a incerteza expandida dessa correção e o fator usado. Dividir U por k fornece a incerteza padrão correspondente.\n\nA calibração estabelece a relação entre referência e indicação e permite usar essa relação para obter um resultado. Ajustar o instrumento altera sua resposta. Registre em que condição ele foi calibrado, especialmente se houve ajuste.\n\nA rastreabilidade metrológica pertence ao resultado. Para demonstrá-la, documente a cadeia de calibrações que o liga à referência e as incertezas de cada elo (VIM 2.41). O identificador do certificado permite localizar parte dessa evidência.",
    code: String.raw`referencia = 100.00  # kPa no ponto do certificado fictício SIM-P01
indicacao = 100.30  # kPa
U, k = 0.40, 2.0    # U em kPa, k adimensional
erro = indicacao - referencia
correcao = -erro
print(f"Erro de indicação: {erro:+.2f} kPa")
print(f"Correção no ponto: {correcao:+.2f} kPa")
print(f"Estimativa corrigida: {indicacao + correcao:.2f} kPa")
print(f"u da correção: {U/k:.2f} kPa")`,
    output: "Erro de indicação: +0.30 kPa\nCorreção no ponto: -0.30 kPa\nEstimativa corrigida: 100.00 kPa\nu da correção: 0.20 kPa",
    mission: "Preveja a correção se o manômetro indicar 99,80 kPa no mesmo ponto. Identifique no registro quais são o instrumento, o ponto, a unidade e a referência. Que documentos e condições ainda precisaria conhecer para aplicar o resultado a outra medição?"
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
    mission: "Converta 2500 µm para m e mm. Uma incerteza padrão de 10 µm deve acompanhar a conversão. Confira voltando às unidades de origem. Por que a mudança da unidade preserva a incerteza relativa?"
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
    mission: "Imagine quadruplicar o número de leituras independentes, mantendo aproximadamente o mesmo desvio padrão. O que aconteceria com a incerteza padrão da média? Na aula de Tipo A, confira sua previsão com s/√n."
  },
  {
    id: "estat_reprodutibilidade",
    section: "Estatística de medições",
    title: "O que mudou entre os dois grupos?",
    intro: "Duas pessoas medem a mesma peça no mesmo laboratório com o mesmo aparelho em dias diferentes. Cada série pode caracterizar repetibilidade em seu próprio turno. Reunir séries em períodos maiores com mudanças de operador no mesmo local permite estudar precisão intermediária. Para investigar reprodutibilidade, planeje medidas com locais, operadores e sistemas distintos e registre as condições mantidas (VIM 2.20–2.25).",
    code: `import statistics

grupos = {"A": [10.00, 10.01, 9.99], "B": [10.12, 10.13, 10.11]}
for operador, xs in grupos.items():
    print(f"Operador {operador}: média={statistics.mean(xs):.3f} mm; s={statistics.stdev(xs):.3f} mm")
delta = statistics.mean(grupos["B"]) - statistics.mean(grupos["A"])
print(f"diferença B−A={delta:.3f} mm")`,
    output: `Operador A: média=10.000 mm; s=0.010 mm
Operador B: média=10.120 mm; s=0.010 mm
diferença B−A=0.120 mm`,
    mission: "Uma diferença de 0,120 mm entre as médias apareceu junto com a troca de dia e de operador. Desenhe um quadro em que ambos meçam nos dois dias. Depois proponha como adicionar um segundo laboratório e uma peça de referência estável."
  },
  {
    id: "estat_distribuicoes",
    section: "Estatística de medições",
    title: "Distribuições e hipóteses",
    intro: `Pense numa distribuição como um mapa das possibilidades para uma entrada. A curva normal concentra mais possibilidades perto do centro; σ resume sua dispersão. A distribuição retangular dá o mesmo peso a todos os valores de um intervalo; se ele vai de −a a +a, sua incerteza padrão é a/√3. A escolha depende das informações disponíveis: não é uma preferência estética. Os valores abaixo são hipóteses didáticas.`,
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
    code: String.raw`import statistics

xs = [1.00, 1.01, 0.99, 1.02, 1.30]  # espessuras em mm
med = statistics.median(xs)
mad = statistics.median(abs(x - med) for x in xs)
print(f"Mediana={med:.2f} mm; MAD={mad:.2f} mm")
if mad == 0:
    print("MAD zero: investigue a resolução e as repetições.")
else:
    z = 0.6745 * abs(xs[-1] - med) / mad
    print(f"Escore modificado do último ponto={z:.2f}")
    print("Investigar" if z > 3.5 else "Dentro do limiar de triagem")`,
    output: "Mediana=1.01 mm; MAD=0.01 mm\nEscore modificado do último ponto=19.56\nInvestigar",
    mission: "Substitua as quatro primeiras leituras por 1,00 mm e repita a triagem. Por que a divisão falharia? Descreva um vestígio do ensaio que ajudaria a decidir como tratar o quinto valor e conserve o registro original."
  },
  {
    id: "estat_controle",
    section: "Estatística de medições",
    title: "Acompanhe estabilidade com limites de controle",
    intro: "Um laboratório mede a mesma peça de controle em quatro turnos. Uma linha de base estável, obtida antes destes turnos, forneceu média de 10,00 mm e desvio padrão histórico de 0,02 mm. Para este exercício com leituras individuais, adotamos um sinal quando uma indicação ultrapassa média ± 3 desvios padrão. Localize o primeiro sinal e descreva o que gostaria de saber sobre aquele turno.",
    code: `indicacoes = [10.01, 9.99, 10.02, 10.08]
lc, li, ls = 10.00, 9.94, 10.06
sinais = [i for i, x in enumerate(indicacoes, 1) if x < li or x > ls]
print(f"linha central={lc:.2f} mm; limites={li:.2f} a {ls:.2f} mm")
print("pontos fora dos limites de controle:", sinais)
print("interpretação: investigar, sem conclusão causal")`,
    output: `linha central=10.00 mm; limites=9.94 a 10.06 mm
pontos fora dos limites de controle: [4]
interpretação: investigar, sem conclusão causal`,
    mission: "O quarto ponto é 10,08 mm e a tolerância de uma peça produzida, em outro procedimento, seria 9,90 a 10,10 mm. Explique por que o quarto ponto da peça de controle pede investigação mesmo assim. A linha de base deve vir de observações anteriores estáveis."
  },

  {
    id: "cal_modelo_linear",
    section: "Modelos de calibração",
    title: "Ajuste um modelo de calibração linear",
    intro: "Ao colocar uma referência de 0 mm, o indicador mostra 0,10 mm. Em 10 mm mostra 10,12 mm. A reta indicação = a × referência + b permite separar uma parcela constante b de uma mudança de escala a. Ambos os eixos estão em mm, b em mm e a é adimensional. Admitimos incerteza da referência desprezível frente à da resposta neste exercício.",
    code: `import statistics

referencia = [0.0, 5.0, 10.0]
indicacao = [0.10, 5.11, 10.12]
ajuste = statistics.linear_regression(referencia, indicacao)
a, b = ajuste.slope, ajuste.intercept
print(f"indicação = {a:.3f} × referência + {b:.3f}")
print(f"indicação prevista em 7.5 mm: {a * 7.5 + b:.3f} mm")`,
    output: `indicação = 1.002 × referência + 0.100
indicação prevista em 7.5 mm: 7.615 mm`,
    mission: "Antes de calcular, preveja se a indicação a 7,5 mm estará acima ou abaixo da referência. Depois use a equação inversa para recuperar a referência a partir de 7,615 mm. Qual informação ainda falta para afirmar a incerteza dessa estimativa?"
  },
  {
    id: "cal_regressao_ponderada",
    section: "Modelos de calibração",
    title: "Pondere pontos com incertezas diferentes",
    intro: "Os três pares de comprimentos estão em mm. O ponto central tem o dobro da incerteza padrão dos outros dois. Quanto deve pesar seu desvio ao ajustar a reta? Suponha referências com incerteza desprezível e erros independentes na indicação. O ajuste minimiza a soma de (resíduo/u)². Em `np.polyfit`, `w=1/u` multiplica cada resíduo antes de elevá-lo ao quadrado.",
    code: `import numpy as np

x = np.array([0.0, 1.0, 2.0])
y = np.array([0.0, 1.1, 1.9])
u = np.array([0.1, 0.2, 0.1])
a, b = np.polyfit(x, y, deg=1, w=1 / u)
print(f"slope={a:.3f}; intercept={b:.4f}")
print(f"previsão em x=1: {a + b:.4f}")`,
    output: `slope=0.950; intercept=0.0167
previsão em x=1: 0.9667`,
    mission: "A reta ponderada prevê aproximadamente 0,967 mm em x = 1 mm. Retire o argumento w e compare. Qual previsão chega mais perto do ponto central de 1,1 mm? Explique com a razão entre os pesos quadráticos."
  },
  {
    id: "cal_residuos",
    section: "Modelos de calibração",
    title: "Diagnostique os resíduos",
    intro: "O modelo fornecido prevê a indicação y a partir da referência x, ambas em mm. Resíduo é y observado menos y previsto. Uma soma próxima de zero pode esconder desvios com sinais alternados. Leia cada ponto do gráfico e identifique em quais a reta subestima a indicação.",
    code: String.raw`import numpy as np
import matplotlib.pyplot as plt

x = np.array([0.0, 1.0, 2.0, 3.0])
y = np.array([1.1, 2.9, 5.2, 6.8])
a, b = 2.0, 1.0
r = y - (a*x + b)
fig, ax = plt.subplots()
ax.scatter(x, r)
ax.set(title="Resíduos da reta", xlabel="Referência (mm)", ylabel="Resíduo (mm)")
print("Resíduos (mm):", np.round(r, 2).tolist())
print(f"Maior desvio absoluto observado: {np.abs(r).max():.2f} mm")
plt.show()`,
    output: "Resíduos (mm): [0.1, -0.1, 0.2, -0.2]\nMaior desvio absoluto observado: 0.20 mm",
    chart: { type: "scatter", title: "Resíduos da reta", x: [0, 1, 2, 3], y: [0.1, -0.1, 0.2, -0.2], xLabel: "Referência (mm)", yLabel: "Resíduo (mm)" },
    mission: "Troque a última indicação por 7,20 mm. Preveja o novo sinal antes de executar. Compare a maior magnitude com o resultado anterior e explique o que a soma dos resíduos deixou de mostrar."
  },
  {
    id: "cal_correcao_interpolacao",
    section: "Modelos de calibração",
    title: "Interpolações sem extrapolação silenciosa",
    intro: "A tabela foi indexada por indicação em mm. A cada indicação xs corresponde uma correção cs, também em mm, a somar à leitura. Entre dois pontos admitimos que a correção varia linearmente. A função encontra o intervalo e calcula qual fração dele foi percorrida.",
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
    mission: "Sem executar, encontre a correção no meio do intervalo de 5 a 10 mm. Depois tente 10,1 mm. Explique quais novos dados de calibração precisaria obter para estender a aplicação."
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
    intro: "Imagine duas pistas sobre a incerteza: quanto as leituras variam quando repetimos a medição (avaliação Tipo A) e o que outras informações, como o passo do visor, nos contam (avaliação Tipo B). Nenhuma pista é automaticamente melhor: cada uma responde a uma pergunta. Para a média de n leituras independentes e estáveis, a repetibilidade é estimada por s/√n. Para um visor de passo d, se todos os arredondamentos entre −d/2 e +d/2 forem igualmente plausíveis, a incerteza padrão de uma indicação é d/√12. O exemplo mantém esses cálculos separados: antes de juntá-los, precisamos confirmar que representam componentes do mesmo modelo e que a repetibilidade já não inclui o efeito do visor.",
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
    mission: "Se o visor passar de 0,01 mm para 0,10 mm por divisão, qual parcela aumenta dez vezes? Com três indicações idênticas, s pode valer zero. Que informação sobre o visor ainda precisa fazer parte da avaliação?"
  },
  {
    id: "inc_combinada",
    section: "Orçamento de incerteza",
    title: "Combine componentes e sensibilidades",
    intro: `Imagine incertezas independentes como pequenos empurrões em direções diferentes: não somamos seus tamanhos diretamente; somamos os quadrados das contribuições e tiramos a raiz. A sensibilidade cᵢ diz quanto o resultado y muda quando a entrada xᵢ muda. Em y=x1+x2, ambas valem 1; em y=2x1+x2, a primeira vale 2 e sua contribuição dobra. Independência é uma hipótese que precisa de justificativa, não algo garantido por listar os componentes.`,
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
    intro: "Imagine duas pessoas medindo com réguas que compartilham o mesmo pequeno erro de escala. Ao subtrair as medições, parte desse erro comum pode se cancelar; ao somá-las, pode se reforçar. Neste exemplo, as entradas em mm compartilham uma referência e supomos correlação ρ = 0,5. A covariância é cov = ρu₁u₂ (em mm²); na soma entra +2 cov e, na diferença, −2 cov. Essa relação precisa vir de dados ou de uma justificativa sobre o modelo: não escolha ρ só para obter um resultado conveniente.",
    code: String.raw`import math

u1, u2, rho = 0.2, 0.3, 0.5
cov = rho * u1 * u2
variancia_base = u1**2 + u2**2
print(f"Covariância: {cov:.3f} mm²")
print(f"u da soma: {math.sqrt(variancia_base + 2*cov):.3f} mm")
print(f"u da diferença: {math.sqrt(variancia_base - 2*cov):.3f} mm")
print(f"u se ρ = 0: {math.sqrt(variancia_base):.3f} mm")`,
    output: "Covariância: 0.030 mm²\nu da soma: 0.436 mm\nu da diferença: 0.265 mm\nu se ρ = 0: 0.361 mm",
    mission: "Mantenha as incertezas e inverta o sinal de ρ. Explique a troca de resultados. Que dados emparelhados ou informações sobre o padrão buscaria para justificar o valor de ρ?"
  },
  {
    id: "inc_expandida_dof",
    section: "Orçamento de incerteza",
    title: "Graus de liberdade e incerteza expandida",
    intro: "Pense em u_c como o tamanho da incerteza combinada e em k como um fator que alarga essa faixa para formar U = k·u_c. Quando temos poucas informações para estimar uma dispersão, há menos confiança nessa estimativa e o fator pode aumentar; u_c continua igual, mas o intervalo fica mais largo. Aqui queremos uma abrangência bilateral aproximada de 95%. As duas estimativas independentes são aproximadamente normais e foram obtidas com 10 e 20 graus de liberdade. Welch–Satterthwaite estima os graus efetivos; a tabela t usa 0,975 porque ficam 2,5% em cada cauda.",
    code: String.raw`from math import hypot, floor
from scipy.stats import t

u1, nu1 = 0.03, 10  # contribuição em mm, graus de liberdade
u2, nu2 = 0.04, 20
u_c = hypot(u1, u2)
nu_eff = u_c**4 / (u1**4 / nu1 + u2**4 / nu2)
nu_tabela = floor(nu_eff)  # convenção conservadora neste exercício
k = t.ppf(0.975, df=nu_tabela)
print(f"u_c={u_c:.3f} mm; ν_eff={nu_eff:.2f}")
print(f"Student com {nu_tabela} graus de liberdade: k={k:.3f}")
print(f"U={k*u_c:.3f} mm (abrangência aproximada de 95%)")`,
    output: "u_c=0.050 mm; ν_eff=29.90\nStudent com 29 graus de liberdade: k=2.045\nU=0.102 mm (abrangência aproximada de 95%)",
    mission: "Troque os 10 graus de liberdade da primeira contribuição por 3 e mantenha seus valores padrão. Explique por que u_c permanece igual e o intervalo se alarga. Confira o k original na linha 29, coluna 0,975, de uma tabela t."
  },
  {
    id: "inc_monte_carlo",
    section: "Orçamento de incerteza",
    title: "Propague distribuições por Monte Carlo",
    intro: "Imagine um laboratório virtual que repete a medição muitas vezes: em cada ensaio, sorteia um comprimento x de uma normal com média 10 mm e desvio padrão 0,10 mm, e uma correção c uniforme entre −0,05 e +0,05 mm. As entradas são independentes neste modelo. Somar cada par cria um resultado possível de y = x + c. Os quantis 2,5% e 97,5% marcam os extremos de um intervalo central estimado de 95%.\n\nNão há instrumento conectado: a simulação só explora as hipóteses escolhidas. Neste caso também podemos calcular a média e a variância por fórmulas; use-as para conferir os sorteios. A semente ajuda a repetir o experimento. Mais sorteios costumam reduzir a oscilação numérica dos quantis, que também pode ser investigada com sementes diferentes.",
    code: String.raw`import math
import numpy as np

rng = np.random.default_rng(42)
n = 100_000
x = rng.normal(loc=10.0, scale=0.10, size=n)
c = rng.uniform(low=-0.05, high=0.05, size=n)
y = x + c
inferior, superior = np.quantile(y, [0.025, 0.975])
u_modelo = math.hypot(0.10, 0.05 / math.sqrt(3))
print(f"Modelo: média=10.0 mm; u={u_modelo:.3f} mm")
print(f"Simulação: média={y.mean():.1f} mm; u≈{y.std(ddof=1):.2f} mm")
print(f"Intervalo central estimado: [{inferior:.1f}, {superior:.1f}] mm")`,
    output: "Modelo: média=10.0 mm; u=0.104 mm\nSimulação: média=10.0 mm; u≈0.10 mm\nIntervalo central estimado: [9.8, 10.2] mm",
    mission: "Exiba quatro casas decimais para os limites. Compare 1.000 e 100.000 sorteios com duas sementes em cada tamanho. Para reportar centésimos de mm, os dígitos que você pretende publicar se mantêm? Registre os limites observados."
  },

  {
    id: "dec_tolerancia_guardband",
    section: "Conformidade",
    title: "Especificação, decisão e guard band",
    intro: "Uma peça deve medir entre 9,90 e 10,10 mm, inclusive. Antes da medição as partes combinaram aceitar apenas se todo o intervalo y ± U couber entre os limites. Com U fixo em 0,05 mm, isso reduz a zona de aceitação para 9,95 a 10,05 mm. A distância de 0,05 mm entre os limites de especificação e de aceitação é a banda de guarda escolhida neste caso.",
    code: String.raw`from decimal import Decimal as D

y, U = D("10.04"), D("0.05")
li, ls = D("9.90"), D("10.10")
aceito = li + U <= y <= ls - U
print(f"Especificação: {li} a {ls} mm")
print(f"Aceitação: {li + U} a {ls - U} mm")
print(f"Intervalo usado: {y - U} a {y + U} mm")
print("Decisão:", "aceitar" if aceito else "fora da zona de aceitação")`,
    output: "Especificação: 9.90 a 10.10 mm\nAceitação: 9.95 a 10.05 mm\nIntervalo usado: 9.99 a 10.09 mm\nDecisão: aceitar",
    mission: "Preveja os resultados para 10,05 e 10,06 mm antes de trocar a entrada. Ambas as indicações estão dentro da especificação. Qual delas pode ser aceita pela regra acordada? O que ocorreria se U aumentasse?"
  },
  {
    id: "dec_risco",
    section: "Conformidade",
    title: "Risco depende do modelo e da regra",
    intro: "Considere agora apenas um limite superior de 10,10 mm e peças hipotéticas cujo valor é exatamente 10,12 mm. O erro de medição é normal, centrado, com desvio padrão de 0,02 mm. Qual fração dessas peças passaria se aceitássemos toda indicação até o limite? A função de distribuição acumulada fornece P(aceitar | valor da peça). Para obter a fração de peças fora da especificação entre todas as aceitas, seria necessário conhecer também a distribuição das peças produzidas.",
    code: `from statistics import NormalDist

verdadeiro, limite, sigma = 10.12, 10.10, 0.02
risco = NormalDist(mu=verdadeiro, sigma=sigma).cdf(limite)
print(f"P(aceitar | valor verdadeiro={verdadeiro:.2f} mm)={risco:.4f}")
print(f"percentual condicional={100 * risco:.2f}%")`,
    output: `P(aceitar | valor verdadeiro=10.12 mm)=0.1587
percentual condicional=15.87%`,
    mission: "Adote um limite de aceitação de 10,08 mm. Recalcule a probabilidade de aceitar a peça de 10,12 mm. Para uma peça de 10,09 mm, calcule 1 − P(aceitar). Que tipo de decisão incorreta esse segundo número representa?"
  },
  {
    id: "dec_declaracao",
    section: "Conformidade",
    title: "Declare resultado e regra usados",
    intro: "O laboratório e o solicitante adotaram três resultados possíveis. Se o intervalo y ± U cabe inteiramente na especificação, declaramos conforme. Se fica inteiramente fora, declaramos não conforme. Nos demais casos, o resultado é inconclusivo. Os limites da especificação são inclusivos. Registre o critério antes de analisar o resultado e compare usando os valores de cálculo.",
    code: String.raw`from decimal import Decimal as D

li, ls = D("4.95"), D("5.10")
U = D("0.03")  # V, k=2 adotado no exercício
for y in [D("5.02"), D("5.10"), D("5.15")]:
    inferior, superior = y - U, y + U
    if li <= inferior and superior <= ls:
        decisao = "conforme"
    elif superior < li or inferior > ls:
        decisao = "não conforme"
    else:
        decisao = "inconclusivo"
    print(f"Tensão {y} V: [{inferior}, {superior}] V → {decisao}")`,
    output: "Tensão 5.02 V: [4.99, 5.05] V → conforme\nTensão 5.10 V: [5.07, 5.13] V → inconclusivo\nTensão 5.15 V: [5.12, 5.18] V → não conforme",
    mission: "Que decisão sai para 5,13 V, quando o intervalo toca o limite superior em um único ponto? Escreva uma declaração com resultado, U, k, especificação, regra e decisão. Explique que informação adicional poderia resolver o caso inconclusivo."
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
    intro: "Os bytes chegam em um quadro terminado por quebra de linha. A cópia dos bytes originais preserva até o terminador para investigar uma leitura incompleta. Neste protocolo didático, status 0 indica leitura válida. Distinga um tempo de espera esgotado, um quadro parcial e uma leitura completa com status de erro.",
    code: String.raw`import re

class SerialFicticia:
    def __init__(self, linhas):
        self.linhas = iter(linhas)
    def readline(self):
        return next(self.linhas, b"")

porta = SerialFicticia([b"T=23.45;STATUS=0\n"])
bruto = porta.readline()
if not bruto:
    raise TimeoutError("nenhum byte recebido")
if not bruto.endswith(b"\n"):
    raise ValueError(f"quadro incompleto: {bruto!r}")
m = re.fullmatch(rb"T=([-+]?\d+\.\d+);STATUS=(\d+)\r?\n", bruto)
if m is None:
    raise ValueError(f"formato inesperado: {bruto!r}")
temperatura, status = float(m[1]), int(m[2])
if status != 0:
    raise ValueError(f"status {status} no quadro {bruto!r}")
print("Bytes recebidos:", repr(bruto))
print(f"Temperatura simulada={temperatura:.2f} °C; status={status}")`,
    output: "Bytes recebidos: b'T=23.45;STATUS=0\\n'\nTemperatura simulada=23.45 °C; status=0",
    mission: "Apague o terminador da mensagem e observe a rejeição. Depois restaure-o e troque o status por 2. Em qual caso o quadro está completo e mesmo assim a leitura não deve entrar na média?"
  },
  {
    id: "auto_aquisicao_registro",
    section: "Automação de instrumentos",
    title: "Registre aquisição e mantenha o bruto",
    intro: "Suponha que, no meio de uma aquisição, o instrumento envie um quadro incompleto e depois um status de erro. Quem revisar a execução deve recuperar os quatro textos e saber quais valores entraram no cálculo. Registre primeiro a mensagem recebida, o instante e a versão do interpretador. Depois acrescente o resultado da validação à mesma observação.",
    code: String.raw`import math

brutos = ["+2.500,0", "incompleto", "+2.900,3", "+2.510,0"]
registros = []
for i, bruto in enumerate(brutos, 1):
    linha = {"execucao": "SIM-AQ-01", "sequencia": i, "bruto": bruto,
             "instante": f"2026-01-15T10:00:0{i}Z", "parser": "1.0",
             "unidade": "V", "indicacao": None}
    registros.append(linha)
    try:
        texto, status = bruto.split(",")
        valor, codigo = float(texto), int(status)
    except ValueError:
        linha["estado"] = "formato inválido"
        continue
    if codigo != 0:
        linha["estado"] = f"status {codigo}"
    elif not math.isfinite(valor):
        linha["estado"] = "valor não finito"
    else:
        linha.update(estado="OK", indicacao=valor)

for linha in registros:
    print(linha["sequencia"], linha["bruto"], "→", linha["estado"])
validos = [r["indicacao"] for r in registros if r["estado"] == "OK"]
print(f"Média das {len(validos)} leituras válidas: {sum(validos)/len(validos):.3f} V"
      if validos else "Nenhuma leitura válida para a média.")`,
    output: "1 +2.500,0 → OK\n2 incompleto → formato inválido\n3 +2.900,3 → status 3\n4 +2.510,0 → OK\nMédia das 2 leituras válidas: 2.505 V",
    mission: "Substitua o quarto quadro por NaN,0. Antes de executar, quantos registros brutos continuarão disponíveis? Quantos contribuirão para a média? Depois experimente uma execução sem nenhuma leitura válida."
  },

  {
    id: "sw_validacao",
    section: "Qualidade e software",
    title: "Valide software com vetores de teste",
    intro: "Antes de usar uma função de conversão, registre seu domínio e alguns casos com respostas conhecidas. Para este leitor fictício o intervalo aceito é de −2 a +2 V, inclusive. Além da conversão, verifique se o código reage como previsto quando o valor ultrapassa o limite ou é indefinido.",
    code: String.raw`import math

def volts_para_milivolts(valor):
    if not math.isfinite(valor) or not -2.0 <= valor <= 2.0:
        raise ValueError("entrada inválida para a faixa de −2 a +2 V")
    return valor * 1000

for entrada, esperado in [(-2.0, -2000.0), (0.0, 0.0), (1.25, 1250.0), (2.0, 2000.0)]:
    obtido = volts_para_milivolts(entrada)
    if obtido != esperado:
        raise AssertionError(f"{entrada} V: esperado {esperado}, obtido {obtido} mV")
for invalido in [2.001, float("nan")]:
    try:
        volts_para_milivolts(invalido)
    except ValueError:
        continue
    raise AssertionError(f"Deveria rejeitar {invalido}")
print("Conferidos: 4 conversões e 2 rejeições.")`,
    output: "Conferidos: 4 conversões e 2 rejeições.",
    mission: "Altere a função para usar < no limite superior. Qual caso deve acusar a mudança? Depois restaure a condição e adicione um caso abaixo de −2 V para cobrir a outra fronteira."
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
    code: String.raw`resultado, u, unidade = 20.15, 0.08, "°C"
linhas = [
    "Registro SIM-T03 | método didático TEM-01, versão 1",
    "Mensurando: temperatura média da amostra durante as três leituras",
    f"Estimativa: {resultado:.2f} {unidade}",
    f"Incerteza padrão do exemplo: {u:.2f} {unidade}",
    "Origem: dados fictícios fornecidos para praticar a redação",
]
print("\n".join(linhas))`,
    output: "Registro SIM-T03 | método didático TEM-01, versão 1\nMensurando: temperatura média da amostra durante as três leituras\nEstimativa: 20.15 °C\nIncerteza padrão do exemplo: 0.08 °C\nOrigem: dados fictícios fornecidos para praticar a redação",
    mission: `Inclua faixa de validade, proveniência e regra de decisão; explicite limitações.`
  },

  {
    id: "proj_calibracao_sensor",
    section: "Projeto integrador",
    title: "Uma tensão de 0,650 V representa qual temperatura?",
    intro: "Um laboratório didático quer saber se um banho térmico atende a 15,00 °C ± 0,50 °C. O sensor fornece tensão. Na calibração simulada, três temperaturas de referência produziram três tensões. O modelo é V = aT + b. Leia o sinal de a e estime de cabeça a temperatura correspondente a 0,650 V antes de inverter a reta.\n\nAs referências têm incerteza desprezível diante das respostas neste modelo. A cada tensão de calibração atribuímos, a partir de informação externa ao ajuste, u = 0,002 V e erros independentes. Por isso pedimos a matriz de covariância sem reescaloná-la pelos resíduos. Os três pontos alinhados permitem exercitar a inversão. Em uma calibração real, seriam necessários dados independentes para avaliar a adequação da reta.",
    code: ajusteSensor + String.raw`

V = 0.650
if not cal_V.min() <= V <= cal_V.max():
    raise ValueError("Indicação fora da faixa de calibração.")
T = (V - b) / a
print(f"Inclinação: {a:.3f} V/°C; intercepto: {b:.3f} V")
print(f"Estimativa para {V:.3f} V: {T:.2f} °C")
print(f"Covariância de a e b: {cov_ab[0, 1]:.1e} V²/°C")`,
    output: "Inclinação: 0.010 V/°C; intercepto: 0.500 V\nEstimativa para 0.650 V: 15.00 °C\nCovariância de a e b: -2.0e-07 V²/°C",
    mission: "Troque a medição por 0,680 V e depois por 0,720 V. Qual estimativa a tabela sustenta? Indique a faixa e a unidade de cada eixo num esboço da reta. Guarde os coeficientes e a covariância para a etapa seguinte."
  },
  {
    id: "proj_orcamento",
    section: "Projeto integrador",
    title: "Quanto da incerteza vem da reta?",
    intro: "Na mesma montagem, estimamos a temperatura média do banho durante três indicações independentes sob condições estáveis. Resta uma correção estimada em zero, comum às três leituras do voltímetro em uso, com u = 0,0025 V. Assumimos que essa correção é independente do ruído de repetição e da calibração anterior, que usou outro leitor. A dispersão observada já inclui a digitalização deste exemplo.\n\nPara T = (V − b)/a, as sensibilidades de a e b são −T/a e −1/a. Na matriz cov_ab, a diagonal contém as variâncias e os outros dois elementos guardam a covariância fornecida pelo ajuste. A expressão sens @ cov_ab @ sens soma as duas contribuições quadráticas e o termo cruzado. Ela calcula, em °C², a parcela da variância de T devida à reta. Usamos a aproximação de primeira ordem na vizinhança de 15 °C.",
    code: orcamentoSensor + String.raw`

print(f"Temperatura estimada: {T:.2f} °C")
print(f"Repetição da média: {u_rep_C:.4f} °C")
print(f"Correção do leitor: {u_leitor_C:.4f} °C")
print(f"Reta, incluindo a covariância: {math.sqrt(var_reta_C2):.4f} °C")
print(f"Incerteza padrão combinada: {u_c:.4f} °C")`,
    output: "Temperatura estimada: 15.00 °C\nRepetição da média: 0.0577 °C\nCorreção do leitor: 0.2500 °C\nReta, incluindo a covariância: 0.1354 °C\nIncerteza padrão combinada: 0.2901 °C",
    mission: "Faça uma tabela com as três contribuições, suas unidades e a origem de cada valor. Qual delas diminuiria com mais repetições? Mesmo que essa parcela chegasse a zero, o dobro de u_c caberia na meia tolerância de 0,50 °C?"
  },
  {
    id: "proj_laboratorio_virtual",
    section: "Projeto integrador",
    title: "Podemos liberar o banho a 15 °C?",
    intro: "O objetivo é decidir sobre a temperatura média no sensor durante as três leituras. Um único sensor cobre esse ponto do banho. Para afirmar uniformidade em todo o volume seriam necessárias outras posições. A regra do exercício usa k = 2, sem atribuir probabilidade de abrangência. Aceitamos quando todo o intervalo cabe entre 14,50 e 15,50 °C, inclusive. Declaramos não conforme quando ele está inteiramente fora. Se houver sobreposição parcial, a decisão é inconclusiva.\n\nA célula reúne os mesmos dados brutos, a calibração e todas as parcelas do orçamento. Observe os extremos do intervalo antes de ler a decisão. Arredonde somente na apresentação.",
    code: orcamentoSensor + String.raw`

import matplotlib.pyplot as plt

k = 2.0
U = k * u_c
li, ls = 14.50, 15.50
inferior, superior = T - U, T + U
if li <= inferior and superior <= ls:
    decisao = "conforme"
elif superior < li or inferior > ls:
    decisao = "não conforme"
else:
    decisao = "inconclusivo"

rotulos = ["Limite inferior", "Banho", "Limite superior"]
fig, ax = plt.subplots()
ax.errorbar(rotulos, [li, T, ls], yerr=[0, U, 0], fmt="o", capsize=5)
ax.set(ylabel="Temperatura (°C)", title="Banho e especificação")
fig.tight_layout()
print(f"SIM-T01: {n} registros válidos; regra inclusiva, k={k:.1f}")
print(f"Temperatura média: ({T:.2f} ± {U:.2f}) °C")
print(f"Intervalo: [{inferior:.2f}, {superior:.2f}] °C")
print(f"Especificação: [{li:.2f}, {ls:.2f}] °C | Decisão: {decisao}")
plt.show()`,
    output: `SIM-T01: 3 registros válidos; regra inclusiva, k=2.0
Temperatura média: (15.00 ± 0.58) °C
Intervalo: [14.42, 15.58] °C
Especificação: [14.50, 15.50] °C | Decisão: inconclusivo`,
    chart: { type: "errorbar", title: "Banho e especificação", x: [1, 2, 3], xTicks: ["Limite inferior", "Banho", "Limite superior"], y: [14.5, 15, 15.5], yError: [0, 0.58023, 0], yLabel: "Temperatura (°C)" },
    mission: "O laboratório dispõe de um leitor cuja correção tem u = 0,001 V para o mesmo uso. Preveja se vale trocá-lo e altere apenas essa parcela. Entregue um parágrafo para cada cenário com o resultado, a faixa de aplicação, a decisão, a regra e a evidência que justificaria o valor de u adotado."
  }
];

