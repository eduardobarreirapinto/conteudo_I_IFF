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

const supplementalExamples = {
  metrologia_mensurando_unidades: {
    label: "Defina a espessura no centro de uma chapa",
    code: "mensurando = {\"grandeza\": \"espessura\", \"regiao\": \"centro\", \"unidade\": \"mm\"}\nprint(f\"{mensurando['grandeza']} no {mensurando['regiao']} em {mensurando['unidade']}\")",
    output: "espessura no centro em mm",
    comment: "A região é parte da definição porque as bordas podem ter outra espessura.",
  },
  metrologia_formato_dados: {
    label: "Registre o fuso explicitamente",
    code: "from datetime import datetime\n\ninstante = datetime.fromisoformat(\"2026-03-15T14:30:00-03:00\")\nprint(instante.isoformat())",
    output: "2026-03-15T14:30:00-03:00",
    comment: "O deslocamento −03:00 torna explícita a relação entre o horário local e UTC.",
  },
  metrologia_validacao_entrada: {
    label: "Interrompa uma mistura de unidades",
    code: "leituras = [(20.1, \"°C\"), (68.0, \"°F\")]\nunidades = {unidade for _, unidade in leituras}\nprint(\"Revisar unidades\" if unidades != {\"°C\"} else \"Pronto para calcular\")",
    output: "Revisar unidades",
    comment: "Um número dentro da faixa pode continuar inadequado se sua unidade for diferente.",
  },
  metrologia_certificado_leitura: {
    label: "Encontre a correção quando a leitura é baixa",
    code: "referencia_kPa = 100.0\nindicacao_kPa = 99.8\ncorrecao_kPa = referencia_kPa - indicacao_kPa\nprint(f\"{correcao_kPa:+.2f} kPa\")",
    output: "+0.20 kPa",
    comment: "A indicação está abaixo da referência. A correção a somar é positiva.",
  },
  metrologia_si_conversoes: {
    label: "Converta uma área",
    code: "area_mm2 = 2500\narea_m2 = area_mm2 * (1e-3)**2\nprint(f\"{area_m2:g} m²\")",
    output: "0.0025 m²",
    comment: "O fator linear aparece duas vezes porque a área tem dimensão de comprimento ao quadrado.",
  },
  estat_repetibilidade: {
    label: "Compare séries com a mesma média",
    code: "from statistics import mean, stdev\n\nfor serie in ([9.9, 10.0, 10.1], [9.8, 10.0, 10.2]):\n    print(f\"média {mean(serie):.1f} mm, s {stdev(serie):.1f} mm\")",
    output: "média 10.0 mm, s 0.1 mm\nmédia 10.0 mm, s 0.2 mm",
    comment: "A média localiza o centro. O desvio padrão ajuda a distinguir dispersões diferentes.",
  },
  estat_reprodutibilidade: {
    label: "Registre condições para comparar laboratórios",
    code: "series = [\n    (\"A\", \"operadora 1\", \"leitor X\"),\n    (\"B\", \"operador 2\", \"leitor Y\"),\n]\nfor local, operador, leitor in series:\n    print(local, operador, leitor)",
    output: "A operadora 1 leitor X\nB operador 2 leitor Y",
    comment: "O registro deixa claro quais condições mudaram. Por si só, duas séries não separam os efeitos de local, operador e leitor.",
  },
  estat_distribuicoes: {
    label: "Transforme limites em incerteza padrão",
    code: "from math import sqrt\n\nsemiamplitude_mm = 0.12\nu_mm = semiamplitude_mm / sqrt(3)\nprint(f\"{u_mm:.3f} mm\")",
    output: "0.069 mm",
    comment: "A divisão por √3 vale para uma distribuição retangular entre −0,12 e +0,12 mm.",
  },
  estat_outliers: {
    label: "Marque uma leitura e preserve a série",
    code: "leituras_mm = [10.0, 10.1, 12.0]\ntriagem = [(valor, abs(valor - 10.0) > 0.5) for valor in leituras_mm]\nprint(triagem)",
    output: "[(10.0, False), (10.1, False), (12.0, True)]",
    comment: "A marca indica investigação por um critério didático. O dado bruto continua disponível.",
  },
  estat_controle: {
    label: "Separe controle e especificação",
    code: "valor_mm = 10.08\ncontrole_mm = (9.94, 10.06)\nespecificacao_mm = (9.90, 10.10)\nprint(controle_mm[0] <= valor_mm <= controle_mm[1])\nprint(especificacao_mm[0] <= valor_mm <= especificacao_mm[1])",
    output: "False\nTrue",
    comment: "O ponto sinaliza no controle e ainda está dentro dos limites da especificação. Isso não define sozinho a conformidade.",
  },
  cal_modelo_linear: {
    label: "Inverta a reta do indicador",
    code: "a, b_mm = 1.002, 0.10\nindicacao_mm = 5.11\nreferencia_estimada_mm = (indicacao_mm - b_mm) / a\nprint(f\"{referencia_estimada_mm:.2f} mm\")",
    output: "5.00 mm",
    comment: "Subtraia o intercepto e divida pela inclinação. A estimativa fica entre as referências de 0 e 10 mm da aula.",
  },
  cal_regressao_ponderada: {
    label: "Compare quanto cada ponto contribui",
    code: "residuo_mm = 0.04\nfor u_mm in (0.02, 0.04):\n    print(f\"{(residuo_mm / u_mm)**2:.1f}\")",
    output: "4.0\n1.0",
    comment: "Com resíduo igual, duplicar u reduz a contribuição quadrática a um quarto.",
  },
  cal_residuos: {
    label: "Leia o sinal de dois resíduos",
    code: "observado_mm = [5.13, 10.10]\nprevisto_mm = [5.10, 10.12]\nfor observado, previsto in zip(observado_mm, previsto_mm):\n    print(f\"{observado - previsto:+.2f} mm\")",
    output: "+0.03 mm\n-0.02 mm",
    comment: "Resíduo positivo indica que a reta previu menos que o instrumento mostrou.",
  },
  cal_correcao_interpolacao: {
    label: "Interpole a um quarto do intervalo",
    code: "inicio_mm, fim_mm = 0.0, 20.0\nc_inicio_mm, c_fim_mm = -0.04, 0.04\nindicacao_mm = 5.0\nfracao = (indicacao_mm - inicio_mm) / (fim_mm - inicio_mm)\ncorrecao_mm = c_inicio_mm + fracao * (c_fim_mm - c_inicio_mm)\nprint(f\"{correcao_mm:+.2f} mm\")",
    output: "-0.02 mm",
    comment: "O cálculo avança um quarto da diferença entre as correções dos extremos.",
  },
  cal_deriva_histerese: {
    label: "Compare os sentidos no mesmo ponto",
    code: "subida_kPa = 50.08\ndescida_kPa = 50.02\nprint(f\"Subida menos descida: {subida_kPa - descida_kPa:+.2f} kPa\")",
    output: "Subida menos descida: +0.06 kPa",
    comment: "A comparação usa a mesma referência de 50 kPa em ambos os sentidos, sob condições simuladas iguais.",
  },
  inc_modelo_medicao: {
    label: "Compare resistência com e sem correção",
    code: "tensao_V = 4.98\ncorrecao_V = 0.02\ncorrente_A = 0.010\nprint(f\"Sem correção: {tensao_V / corrente_A:.0f} Ω\")\nprint(f\"Com correção: {(tensao_V + correcao_V) / corrente_A:.0f} Ω\")",
    output: "Sem correção: 498 Ω\nCom correção: 500 Ω",
    comment: "O modelo soma a correção em volts e divide pela corrente em ampères, supondo corrente estável.",
  },
  inc_tipo_a_b: {
    label: "Compare a dispersão da série com a da média",
    code: "from statistics import stdev\nfrom math import sqrt\n\nleituras_mm = [9.9, 10.0, 10.1]\ns_mm = stdev(leituras_mm)\nprint(f\"s = {s_mm:.3f} mm\")\nprint(f\"u da média = {s_mm / sqrt(len(leituras_mm)):.3f} mm\")",
    output: "s = 0.100 mm\nu da média = 0.058 mm",
    comment: "A divisão por √n descreve a incerteza padrão da média para leituras independentes e estáveis.",
  },
  inc_combinada: {
    label: "Compare dois modelos com a mesma entrada",
    code: "from math import hypot\n\nu_1_mm, u_2_mm = 0.03, 0.04\nprint(f\"y = x1 + x2: {hypot(u_1_mm, u_2_mm):.3f} mm\")\nprint(f\"y = 2*x1 + x2: {hypot(2*u_1_mm, u_2_mm):.3f} mm\")",
    output: "y = x1 + x2: 0.050 mm\ny = 2*x1 + x2: 0.072 mm",
    comment: "Com entradas independentes, cada contribuição é multiplicada por sua sensibilidade antes da combinação.",
  },
  inc_covariancia: {
    label: "Compare correlação positiva e negativa",
    code: "from math import sqrt\n\nu1_mm, u2_mm = 0.10, 0.20\nfor rho in (-0.5, 0.5):\n    u_soma = sqrt(u1_mm**2 + u2_mm**2 + 2*rho*u1_mm*u2_mm)\n    print(f\"ρ={rho:+.1f}: {u_soma:.3f} mm\")",
    output: "ρ=-0.5: 0.173 mm\nρ=+0.5: 0.265 mm",
    comment: "Em uma soma, correlação negativa reduz a variância combinada frente ao caso de correlação zero.",
  },
  inc_expandida_dof: {
    label: "Compare fatores de abrangência da tabela t",
    code: "from scipy.stats import t\n\nfor graus in (5, 30):\n    print(f\"ν={graus}: k={t.ppf(0.975, df=graus):.3f}\")",
    output: "ν=5: k=2.571\nν=30: k=2.042",
    comment: "Sob um modelo t para 95% bilateral, o fator é maior para poucos graus de liberdade.",
  },
  inc_monte_carlo: {
    label: "Confronte a média simulada com a média teórica",
    code: "import numpy as np\n\nrng = np.random.default_rng(42)\nx_mm = rng.normal(10.0, 0.1, 20_000)\nc_mm = rng.uniform(-0.05, 0.05, 20_000)\nprint(9.99 < (x_mm + c_mm).mean() < 10.01)",
    output: "True",
    comment: "Com entradas independentes, somamos um sorteio de cada distribuição. A média teórica é 10,00 mm e a amostra se aproxima dela.",
  },
  dec_tolerancia_guardband: {
    label: "Veja o que muda ao aumentar U",
    code: "y_mm = 10.04\nfor U_mm in (0.05, 0.07):\n    cabe = 9.90 <= y_mm - U_mm and y_mm + U_mm <= 10.10\n    print(f\"U={U_mm:.2f} mm: {cabe}\")",
    output: "U=0.05 mm: True\nU=0.07 mm: False",
    comment: "A hipótese e o critério didático permanecem iguais. Uma incerteza expandida maior alarga o intervalo.",
  },
  dec_risco: {
    label: "Calcule a chance de rejeitar um item dentro do limite",
    code: "from statistics import NormalDist\n\nmodelo = NormalDist(mu=10.08, sigma=0.02)\nrisco = 1 - modelo.cdf(10.10)\nprint(f\"{risco:.1%}\")",
    output: "15.9%",
    comment: "Sob o modelo normal, esse é o risco condicionado a um valor de peça de 10,08 mm. Ele não representa todo o lote.",
  },
  dec_declaracao: {
    label: "Reconheça uma sobreposição parcial",
    code: "from decimal import Decimal\n\ninferior, superior = Decimal(\"10.07\"), Decimal(\"10.13\")\nli, ls = Decimal(\"9.90\"), Decimal(\"10.10\")\nif li <= inferior and superior <= ls:\n    print(\"conforme\")\nelif superior < li or inferior > ls:\n    print(\"não conforme\")\nelse:\n    print(\"inconclusivo\")",
    output: "inconclusivo",
    comment: "O intervalo cruza 10,10 mm. Neste exercício, isso impede as classificações de conformidade e não conformidade.",
  },
  auto_scpi_parse: {
    label: "Separe o valor da unidade recebida",
    code: "resposta = \"+1.25E+0,V\"\ntexto, unidade = resposta.split(\",\")\nprint(f\"{float(texto):.2f} {unidade}\")\nprint(resposta)",
    output: "1.25 V\n+1.25E+0,V",
    comment: "O formato é fictício. Converta o campo numérico e preserve o texto original para revisar a interpretação.",
  },
  auto_serial_read: {
    label: "Distinga um quadro terminado de um parcial",
    code: "for quadro in (b\"0,12.5\\n\", b\"0,12.5\"):\n    print(\"completo\" if quadro.endswith(b\"\\n\") else \"parcial\")",
    output: "completo\nparcial",
    comment: "O terminador faz parte deste protocolo simulado. Ele permite distinguir dados disponíveis de um quadro encerrado.",
  },
  auto_aquisicao_registro: {
    label: "Separe dados aceitos sem descartar rejeições",
    code: "registros = [\n    {\"bruto\": \"0,20.1\", \"status\": \"OK\", \"C\": 20.1},\n    {\"bruto\": \"9,99.9\", \"status\": \"ERRO\", \"C\": None},\n]\nvalidos_C = [r[\"C\"] for r in registros if r[\"status\"] == \"OK\"]\nprint(validos_C, len(registros))",
    output: "[20.1] 2",
    comment: "Somente leituras válidas entram no cálculo. O total de registros inclui a mensagem rejeitada.",
  },
  sw_validacao: {
    label: "Confira uma unidade no limite",
    code: "def volts_para_mV(valor_V):\n    if not -2 <= valor_V <= 2:\n        raise ValueError(\"fora do intervalo didático\")\n    return 1000 * valor_V\n\nprint(volts_para_mV(-2), volts_para_mV(2))",
    output: "-2000 2000",
    comment: "Os dois extremos são aceitos. Os casos de fronteira verificam o significado de intervalo inclusivo.",
  },
  sw_auditoria_versionamento: {
    label: "Detecte a alteração de um caractere",
    code: "import hashlib\n\noriginal = b\"SIM-08,10.02\"\nalterado = b\"SIM-08,10.03\"\nprint(hashlib.sha256(original).digest() == hashlib.sha256(alterado).digest())",
    output: "False",
    comment: "Esse exemplo compara os resumos de dois conteúdos. Um hash não informa quem mudou o arquivo.",
  },
  sw_relatorio: {
    label: "Monte uma linha que explicite cobertura",
    code: "y_mm, U_mm, k = 10.02, 0.06, 2\nprint(f\"SIM-08: ({y_mm:.2f} ± {U_mm:.2f}) mm, U expandida, k={k}\")",
    output: "SIM-08: (10.02 ± 0.06) mm, U expandida, k=2",
    comment: "A unidade vale para os dois números. Nomear U e informar k evita ambiguidade. O registro é didático.",
  },
  proj_calibracao_sensor: {
    label: "Converta uma nova indicação dentro da faixa",
    code: "a_V_por_C, b_V = 0.010, 0.500\nindicacao_V = 0.680\nif 0.500 <= indicacao_V <= 0.700:\n    print(f\"{(indicacao_V - b_V) / a_V_por_C:.2f} °C\")",
    output: "18.00 °C",
    comment: "A tensão está entre os pontos extremos da calibração simulada. A inversão fornece uma estimativa nesse intervalo.",
  },
  proj_orcamento: {
    label: "Compare dois leitores, mantendo o resto igual",
    code: "from math import sqrt\n\nu_repeticao_C = 0.0577\nu_reta_C = 0.1354\nfor u_leitor_C in (0.25, 0.10):\n    u_c_C = sqrt(u_repeticao_C**2 + u_reta_C**2 + u_leitor_C**2)\n    print(f\"{u_c_C:.3f} °C\")",
    output: "0.290 °C\n0.178 °C",
    comment: "As parcelas são independentes neste projeto. Reduzir a parcela maior tem efeito claro sobre o total.",
  },
  proj_laboratorio_virtual: {
    label: "Aplique a regra após a troca simulada",
    code: "from decimal import Decimal\n\ncentro = Decimal(\"15.00\")\nU = Decimal(\"0.36\")\nli, ls = Decimal(\"14.50\"), Decimal(\"15.50\")\ncabe = li <= centro - U and centro + U <= ls\nprint(f\"[{centro - U}, {centro + U}] °C\")\nprint(\"conforme na simulação\" if cabe else \"avaliar o cruzamento\")",
    output: "[14.64, 15.36] °C\nconforme na simulação",
    comment: "Com U de 0,36 °C adotada para este exercício, o intervalo cabe na especificação. A conclusão vale no ponto observado.",
  },
};

const lessons = [
  {
    id: "metrologia_mensurando_unidades",
    section: "Fundamentos metrológicos",
    title: "Defina o mensurando antes de medir",
    intro: "Dois grupos medem a mesma barra. Um acabou de segurá-la. O outro esperou que ela chegasse a 20 °C. Qual comprimento deve entrar no relatório?\n\nO mensurando é a grandeza que queremos medir, com as condições que ajudam a defini-la. Aqui medimos a distância entre duas faces a 20 °C.\n\nAntes de rodar o código, procure a grandeza, a unidade e a condição de referência.",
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
    intro: "Você abre uma planilha e encontra 20,14. Que unidade é essa? Qual foi o instrumento? Em que momento e por qual método o valor foi obtido?\n\nCada linha abaixo guarda uma indicação fictícia e informações que permitem interpretá-la. Se os horários vierem de fusos diferentes, registre o deslocamento em relação a UTC.",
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
    table: {
      caption: "Registros simulados com metadados",
      headers: ["execucao", "instante", "indicacao", "unidade", "metodo", "origem"],
      rows: [
        ["SIM-001", "2026-01-15T10:00:00", 20.14, "°C", "sensor_simulado_v1", "fixture didática"],
        ["SIM-001", "2026-01-15T10:00:01", 20.16, "°C", "sensor_simulado_v1", "fixture didática"],
      ],
    },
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
    intro: "Antes de calcular, confira se o valor existe, é finito, está na faixa e usa a unidade esperada.\n\nUm valor rejeitado continua importante para investigar a origem da falha. Preserve-o no registro. Os limites deste exemplo são didáticos. Em um laboratório, eles vêm do procedimento e do sistema de medição.",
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
    intro: "Um manômetro indica 100,30 kPa quando a referência vale 100,00 kPa. Qual deve ser o sinal da correção?\n\nO erro de indicação é indicação menos referência. A correção a somar tem sinal oposto. No certificado fictício, divida a incerteza expandida U da correção pelo fator k para recuperar sua incerteza padrão.\n\nA calibração estabelece uma relação entre referência e indicação. O ajuste altera a resposta do instrumento. Registre a condição em que ele foi calibrado e se houve ajuste.\n\nA rastreabilidade metrológica pertence ao resultado. Documente a cadeia de calibrações que o liga à referência e a incerteza de cada elo (VIM 2.41). O identificador do certificado permite localizar parte dessa evidência.",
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
    intro: "Uma distância pode aparecer como 0,012 m ou 12 mm. Muda o número, mas a distância é a mesma.\n\nMetro é a unidade SI de comprimento. O prefixo mili representa 10⁻³. Antes de comparar ou somar valores, converta para uma unidade comum.\n\nO exemplo usa `Decimal` para representar exatamente os números decimais informados como texto.",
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
    intro: "Repetibilidade descreve a dispersão quando mantemos o método, o operador, o sistema e outras condições, em um intervalo curto.\n\nAs leituras fictícias estão em mm. `statistics.stdev` calcula o desvio padrão amostral. A variância usa n − 1 como divisor.",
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
    intro: "Duas pessoas medem a mesma peça no mesmo laboratório, com o mesmo aparelho, em dias diferentes. Cada série pode mostrar a repetibilidade em seu próprio turno.\n\nNo mesmo local, variar dias ou operadores ajuda a estudar a precisão intermediária. Para estudar reprodutibilidade, planeje medições com locais, operadores e sistemas distintos. Registre também as condições que ficaram fixas (VIM 2.20–2.25).",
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
    intro: "Uma distribuição descreve os valores plausíveis de uma entrada. Na normal, os valores se concentram perto do centro. O desvio padrão σ resume a dispersão.\n\nNa retangular, o peso se espalha uniformemente entre dois limites. Entre −a e +a, a incerteza padrão é a/√3.\n\nEscolha a distribuição a partir das informações disponíveis. Os valores a seguir são hipóteses didáticas.",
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
    intro: "Um ponto distante pode indicar erro de registro, mudança de condição, um evento físico ou uma leitura legítima.\n\nNo exemplo, a mediana localiza o centro e o MAD é a mediana das distâncias absolutas até esse centro. Usamos os dois para sinalizar uma observação sintética. Investigue a causa antes de decidir o que fazer com ela.",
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
    intro: "Um laboratório mede a mesma peça de controle em quatro turnos. Uma linha de base anterior e estável forneceu média de 10,00 mm e desvio padrão de 0,02 mm.\n\nPara estas leituras individuais, a regra didática sinaliza indicações além da média ± 3 desvios padrão. Encontre o primeiro sinal. O que você perguntaria sobre aquele turno?",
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
    intro: "Com 0 mm de referência, o indicador mostra 0,10 mm. Com 10 mm, mostra 10,12 mm. Como explicar as duas diferenças?\n\nO modelo é indicação = a × referência + b. A inclinação a representa a escala. O intercepto b é o deslocamento quando a referência vale zero.\n\nOs dois eixos estão em mm, então a é adimensional e b está em mm. Neste exercício consideramos desprezível a incerteza da referência diante da incerteza da indicação.",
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
    intro: "Temos três pares de comprimentos em mm. O ponto central tem o dobro da incerteza padrão dos outros dois. Qual desvio deve pesar mais no ajuste?\n\nSuponha referências com incerteza desprezível e erros independentes na indicação. O ajuste minimiza a soma de (resíduo/u)².\n\nEm `np.polyfit`, `w=1/u` multiplica o resíduo antes que ele seja elevado ao quadrado.",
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
    intro: "O modelo prevê a indicação y a partir da referência x. Ambas estão em mm.\n\nResíduo é o observado menos o previsto. Uma soma próxima de zero pode esconder resíduos com sinais diferentes.\n\nLeia os pontos do gráfico. Em quais a reta previu uma indicação menor que a observada?",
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
    intro: "A tabela fornece uma correção em mm para cada indicação em mm. Some a correção à indicação.\n\nEntre dois pontos da tabela, supomos que a correção varia linearmente. A função localiza esses pontos e calcula qual fração do intervalo a indicação percorreu.",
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
    intro: "Deriva é a mudança de indicação ao longo do tempo sob condições especificadas.\n\nHisterese é a diferença associada ao sentido de aproximação ao mesmo ponto. A série fictícia separa dois experimentos: antes e depois de um intervalo, e subida e descida no mesmo ponto.",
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
    intro: "Um modelo de medição liga as entradas ao mensurando. Neste exemplo, R = (V + cV)/I calcula a resistência a partir da tensão corrigida e da corrente.\n\nOs valores são simulados. Supomos estabilidade e comportamento ôhmico. Para propagar incertezas, verifique as unidades e declare como as entradas influenciam o resultado.",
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
    intro: "A avaliação Tipo A usa a análise estatística de observações. Para a média de n leituras independentes e estáveis, a parcela de repetição vale s/√n.\n\nA avaliação Tipo B usa outras informações disponíveis, como o passo d do visor. Se o erro de arredondamento for uniforme entre −d/2 e +d/2, a incerteza padrão de uma indicação vale d/√12.\n\nOs cálculos abaixo ficam separados. Antes de combiná-los, confirme que pertencem ao mesmo modelo e verifique se a repetição já inclui o efeito do visor.",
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
    intro: "A sensibilidade cᵢ indica quanto y muda quando alteramos a entrada xᵢ. Em y = x₁ + x₂, as duas valem 1. Em y = 2x₁ + x₂, a primeira vale 2 e sua contribuição dobra.\n\nPara entradas independentes, multiplique cada incerteza padrão pela sua sensibilidade. Some os quadrados das contribuições e tire a raiz. A independência precisa ser justificada no modelo.",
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
    intro: "Duas réguas podem compartilhar um pequeno erro de escala. Somar as leituras pode reforçá-lo. Subtrair pode cancelar parte do efeito.\n\nO exemplo usa entradas em mm e supõe correlação ρ = 0,5. A covariância ρu₁u₂ está em mm². A variância da soma tem o termo +2 cov. A variância da diferença usa −2 cov.\n\nJustifique a correlação com dados ou com a estrutura do modelo de medição.",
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
    intro: "A incerteza combinada u_c reúne as parcelas padrão. Multiplicamos por k para obter a incerteza expandida U. Com poucos graus de liberdade, k pode aumentar para a mesma abrangência desejada.\n\nNeste exemplo queremos abrangência bilateral aproximada de 95%. As parcelas têm estimativas com 10 e 20 graus de liberdade, e assumimos independência e aproximação normal para as entradas.\n\nWelch–Satterthwaite estima os graus de liberdade efetivos. Consultamos a distribuição t em 0,975, pois restam 2,5% em cada cauda.",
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
    intro: "Cada ensaio virtual sorteia um comprimento x de uma normal com média 10 mm e desvio padrão 0,10 mm. Sorteia também uma correção c uniforme entre −0,05 e +0,05 mm. O modelo assume independência.\n\nSomar cada par gera um valor de y = x + c. Os quantis 2,5% e 97,5% delimitam um intervalo central estimado de 95% da distribuição propagada.\n\nUse a média e a variância teóricas para conferir a simulação. Uma semente torna o exemplo reproduzível. Mais sorteios costumam estabilizar os quantis. Compare sementes para observar a oscilação numérica.",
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
    intro: "A peça tem limites de especificação de 9,90 a 10,10 mm, inclusive. A regra acordada para o exercício aceita quando todo o intervalo y ± U cabe nessa faixa.\n\nCom U = 0,05 mm, os valores de y aceitos vão de 9,95 a 10,05 mm. A banda de guarda de 0,05 mm é a distância entre cada limite de especificação e o limite de aceitação mais próximo.",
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
    intro: "O limite superior é 10,10 mm. Considere peças hipotéticas cujo valor é exatamente 10,12 mm. O erro de medição é normal, centrado, com desvio padrão de 0,02 mm.\n\nSe aceitarmos toda indicação até o limite, que fração dessas peças passaria? A distribuição acumulada fornece P(aceitar | valor da peça).\n\nPara encontrar a fração fora da especificação entre todas as peças aceitas, você também precisa da distribuição dos valores das peças produzidas.",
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
    intro: "O laboratório e o solicitante acordam a regra antes da análise. Neste exercício, o resultado é conforme quando todo o intervalo y ± U cabe na especificação. É não conforme quando o intervalo fica inteiro fora. Nos demais casos, é inconclusivo.\n\nOs limites são inclusivos. Compare com os valores de cálculo e arredonde apenas na apresentação.",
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
    intro: "SCPI usa comandos em texto. A documentação do equipamento diz o que cada comando faz e qual formato esperar na resposta.\n\nAqui interpretamos uma resposta inventada sem conectar um instrumento. Guarde o texto bruto e valide os campos antes de usar o valor.",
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
    intro: "Neste protocolo fictício, uma quebra de linha indica o fim do quadro. O status 0 identifica uma leitura válida neste modelo.\n\nGuarde os bytes originais, inclusive o terminador. Assim você consegue distinguir três casos: tempo esgotado sem dados, quadro parcial e quadro completo com status de erro.",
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
    intro: "No meio da aquisição, o instrumento simulado envia um quadro incompleto e depois um status de erro. Quem revisar precisa recuperar as quatro mensagens e descobrir quais valores entraram no cálculo.\n\nPrimeiro, registre mensagem, instante e versão do interpretador. Depois, acrescente o resultado da validação ao mesmo registro.",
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
    intro: "Antes de usar uma função de conversão, registre a faixa permitida e reúna exemplos com respostas conhecidas. O leitor fictício aceita de −2 a +2 V, incluindo os limites.\n\nVerifique a conversão nos extremos e em pontos internos. Confira como a função reage a valores fora da faixa ou indefinidos.",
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
    intro: "Uma trilha de auditoria registra a versão do código e do método, os parâmetros, os dados usados e o ambiente.\n\nUm hash ajuda a detectar mudanças no conteúdo. Para comprovar autoria, imutabilidade ou validade, é preciso evidência adicional. O conjunto de referência abaixo é sintético.",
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
    intro: "Um relatório liga resultado e unidade aos dados, ao modelo, à incerteza, à regra e às limitações.\n\nAutomatizar a montagem economiza transcrição. Confira os dados antes de publicar. O código monta um texto didático em memória para praticar o formato.",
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
    intro: "Um laboratório didático quer saber se a temperatura de um banho está em 15,00 °C ± 0,50 °C. O sensor fornece tensão. Três temperaturas de referência produziram três tensões simuladas.\n\nO modelo é V = aT + b. Antes de inverter a reta, observe o sinal da inclinação e estime de cabeça a temperatura para 0,650 V.\n\nA incerteza das referências é desprezível diante das respostas. Atribuímos u = 0,002 V a cada tensão de calibração a partir de informação externa ao ajuste. Assumimos erros independentes e usamos a covariância sem reescaloná-la pelos resíduos.\n\nOs três pontos alinhados permitem praticar a inversão. Para avaliar a adequação de uma reta em calibração real, seriam necessários dados independentes.",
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
    intro: "Queremos estimar a temperatura média a partir de três indicações independentes sob condições estáveis. O voltímetro em uso tem uma correção comum às três indicações, estimada em zero com u = 0,0025 V.\n\nAssumimos que essa correção é independente do ruído de repetição e da calibração anterior, que usou outro leitor. A dispersão observada já inclui a digitalização neste exemplo.\n\nEm T = (V − b)/a, as sensibilidades de a e b são −T/a e −1/a. Na matriz `cov_ab`, a diagonal guarda variâncias. Os dois elementos fora da diagonal são a covariância dos coeficientes.\n\nA expressão `sens @ cov_ab @ sens` calcula a contribuição da reta em °C² ao combinar as duas parcelas quadráticas e o termo cruzado. Usamos uma aproximação de primeira ordem perto de 15 °C.",
    code: orcamentoSensor + String.raw`

print(f"Temperatura estimada: {T:.2f} °C")
print(f"Repetição da média: {u_rep_C:.4f} °C")
print(f"Correção do leitor: {u_leitor_C:.4f} °C")
print(f"Reta, incluindo a covariância: {math.sqrt(var_reta_C2):.4f} °C")
print(f"Incerteza padrão combinada: {u_c:.4f} °C")`,
    table: [
      {
        caption: "Pontos da calibração simulada",
        headers: ["referência (°C)", "tensão (V)", "u da calibração (V)"],
        rows: [[0, 0.5, 0.002], [10, 0.6, 0.002], [20, 0.7, 0.002]],
      },
      {
        caption: "Indicações repetidas do banho",
        headers: ["sequência", "tensão bruta (V)", "status"],
        rows: [[1, 0.649, "OK"], [2, 0.65, "OK"], [3, 0.651, "OK"]],
      },
    ],
    output: "Temperatura estimada: 15.00 °C\nRepetição da média: 0.0577 °C\nCorreção do leitor: 0.2500 °C\nReta, incluindo a covariância: 0.1354 °C\nIncerteza padrão combinada: 0.2901 °C",
    mission: "Faça uma tabela com as três contribuições, suas unidades e a origem de cada valor. Qual delas diminuiria com mais repetições? Mesmo que essa parcela chegasse a zero, o dobro de u_c caberia na meia tolerância de 0,50 °C?"
  },
  {
    id: "proj_laboratorio_virtual",
    section: "Projeto integrador",
    title: "Podemos liberar o banho a 15 °C?",
    intro: "Queremos decidir sobre a temperatura média no ponto monitorado durante as três leituras. Para afirmar uniformidade no volume do banho, precisaríamos de outras posições.\n\nA regra didática usa k = 2, sem atribuir uma probabilidade de abrangência. O intervalo inteiro dentro de 14,50 a 15,50 °C, inclusive, leva a uma decisão conforme. Um intervalo inteiro fora leva a não conforme. Se só parte dele estiver na faixa, o resultado é inconclusivo.\n\nA célula reúne dados brutos, calibração e orçamento. Compare os extremos antes de ler a decisão. Arredonde somente na apresentação.",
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

const practiceAfter = {
  metrologia_si_conversoes: {
    id: "metrologia_fundamentos_exercicios",
    section: "Fundamentos metrológicos",
    title: "Exercícios de fundamentos metrológicos",
    intro: "Comece pela definição do que se mede. Em seguida, confira unidades, registros e correções.",
    exercises: [
      {
        title: "Escolha a grandeza",
        prompt: "Uma barra tem largura de 4 cm e comprimento de 12 cm. Mostre o comprimento com unidade.",
        code: "largura_cm = 4\ncomprimento_cm = 12\nprint(f'Comprimento: {comprimento_cm} cm')",
        output: "Comprimento: 12 cm",
        comment: "O nome da grandeza distingue duas medidas que usam a mesma unidade.",
      },
      {
        title: "Identifique a região",
        prompt: "Uma chapa varia da borda ao centro. Registre que o objetivo é medir a espessura no centro.",
        code: "ficha = {'mensurando': 'espessura no centro', 'unidade': 'mm'}\nprint(ficha['mensurando'], ficha['unidade'])",
        output: "espessura no centro mm",
        comment: "A região limita o significado do resultado e permite repetir a tarefa.",
      },
      {
        title: "Passe para metros",
        prompt: "Converta 1250 mm para metros.",
        code: "comprimento_mm = 1250\ncomprimento_m = comprimento_mm / 1000\nprint(f'{comprimento_m:.3f} m')",
        output: "1.250 m",
        comment: "Mil milímetros correspondem a um metro.",
      },
      {
        title: "Compare na mesma unidade",
        prompt: "Determine qual comprimento é maior: 0,025 m ou 24 mm.",
        code: "primeiro_mm = 0.025 * 1000\nsegundo_mm = 24\nprint(f'{max(primeiro_mm, segundo_mm):.0f} mm')",
        output: "25 mm",
        comment: "Converta antes de comparar. O 0,025 numericamente pequeno representa 25 mm.",
      },
      {
        title: "Converta um volume",
        prompt: "Uma amostra tem 2500 mm³. Expresse em cm³.",
        code: "volume_mm3 = 2500\nvolume_cm3 = volume_mm3 / 10**3\nprint(f'{volume_cm3:g} cm³')",
        output: "2.5 cm³",
        comment: "O fator 10 vale em cada dimensão. De mm³ para cm³, divida por mil.",
      },
      {
        title: "Preserve o horário da medição",
        prompt: "Converta 09:00 com deslocamento −03:00 para UTC, usando data de 20 de maio de 2026.",
        code: "from datetime import datetime, timezone\n\nlocal = datetime.fromisoformat('2026-05-20T09:00:00-03:00')\nprint(local.astimezone(timezone.utc).isoformat())",
        output: "2026-05-20T12:00:00+00:00",
        comment: "Converter para UTC permite comparar medições de origens com fusos diferentes.",
      },
      {
        title: "Identifique leituras não finitas",
        prompt: "Conte quantas leituras da sequência [1, NaN, 2, infinito] podem entrar num cálculo numérico.",
        code: "from math import inf, isfinite, nan\n\nleituras = [1, nan, 2, inf]\nvalidas = [valor for valor in leituras if isfinite(valor)]\nprint(validas)",
        output: "[1, 2]",
        comment: "A validação remove NaN e infinito do cálculo, sem modificar a sequência de origem.",
      },
      {
        title: "Corrija uma indicação",
        prompt: "Um instrumento fictício indica 50,06 kPa diante de uma referência de 50,00 kPa. Mostre erro e correção.",
        code: "referencia_kPa = 50.00\nindicacao_kPa = 50.06\nerro_kPa = indicacao_kPa - referencia_kPa\nprint(f'Erro: {erro_kPa:+.2f} kPa')\nprint(f'Correção: {-erro_kPa:+.2f} kPa')",
        output: "Erro: +0.06 kPa\nCorreção: -0.06 kPa",
        comment: "Neste ponto, a indicação está alta. A correção a somar tem sinal negativo.",
      },
      {
        title: "Leia a informação de incerteza",
        prompt: "Num certificado de exercício, a correção tem U de 0,08 kPa e k igual a 2. Calcule u e mostre o identificador SIM-P02.",
        code: "ficha = {'certificado': 'SIM-P02', 'U_kPa': 0.08, 'k': 2}\nu_kPa = ficha['U_kPa'] / ficha['k']\nprint(f\"{ficha['certificado']}: u = {u_kPa:.2f} kPa\")",
        output: "SIM-P02: u = 0.04 kPa",
        comment: "Dividir por k recupera a incerteza padrão indicada pelo modelo. O identificador ajuda a localizar o registro correspondente.",
      },
      {
        title: "Prepare uma ficha auditável",
        prompt: "Há dois registros fictícios em mm da espessura central a 20 °C: 4,98 e 5,02. Guarde os brutos e relate média, quantidade e condição.",
        code: "from statistics import mean\n\nbrutos_mm = (4.98, 5.02)\nmedia_mm = mean(brutos_mm)\nprint(f'Espessura central a 20 °C: média {media_mm:.2f} mm, n={len(brutos_mm)}')",
        output: "Espessura central a 20 °C: média 5.00 mm, n=2",
        comment: "A ficha indica o que a média resume. O valor apresentado sozinho não documenta a incerteza ou a rastreabilidade.",
      },
    ],
  },
  estat_controle: {
    id: "metrologia_estatistica_exercicios",
    section: "Estatística de medições",
    title: "Exercícios de estatística de medições",
    intro: "Compare centros, dispersões e sinais de mudança sem descartar observações de forma automática.",
    exercises: [
      {
        title: "Conte as repetições",
        prompt: "Conte as leituras de 10,0 mm, 10,1 mm e 9,9 mm.",
        code: "leituras_mm = [10.0, 10.1, 9.9]\nprint(len(leituras_mm))",
        output: "3",
        comment: "O tamanho da série informa quantas observações sustentam o resumo.",
      },
      {
        title: "Encontre a amplitude",
        prompt: "Qual é a amplitude em mm de [8, 11, 10]?",
        code: "leituras_mm = [8, 11, 10]\nprint(f'{max(leituras_mm) - min(leituras_mm)} mm')",
        output: "3 mm",
        comment: "A amplitude é a distância entre o maior e o menor valor.",
      },
      {
        title: "Calcule a média",
        prompt: "Resuma três leituras fictícias de 2,1, 2,2 e 2,3 mm.",
        code: "from statistics import mean\n\nprint(f'{mean([2.1, 2.2, 2.3]):.1f} mm')",
        output: "2.2 mm",
        comment: "A média soma as três leituras e divide pela quantidade.",
      },
      {
        title: "Meça a dispersão",
        prompt: "Calcule o desvio padrão amostral de [19, 20, 21] °C.",
        code: "from statistics import stdev\n\nprint(f'{stdev([19, 20, 21]):.1f} °C')",
        output: "1.0 °C",
        comment: "Na variância amostral, 1² + 0² + 1² é dividido por n − 1, que vale 2.",
      },
      {
        title: "Compare duas bancadas",
        prompt: "Bancada A mediu 99, 100 e 101 g. B mediu 98, 100 e 102 g. Qual variou mais?",
        code: "from statistics import stdev\n\nseries_g = {'A': [99, 100, 101], 'B': [98, 100, 102]}\nfor bancada, valores in series_g.items():\n    print(f'{bancada}: s={stdev(valores):.1f} g')",
        output: "A: s=1.0 g\nB: s=2.0 g",
        comment: "As médias coincidem, mas B tem maior dispersão. Registre as condições antes de atribuir uma causa.",
      },
      {
        title: "Separe desvio da média",
        prompt: "Suponha 25 leituras independentes e estáveis com desvio amostral de 0,10 mm. Estime u da média.",
        code: "from math import sqrt\n\ns_mm, n = 0.10, 25\nprint(f'{s_mm / sqrt(n):.2f} mm')",
        output: "0.02 mm",
        comment: "Para a média de repetições nessas condições, divida s por √n.",
      },
      {
        title: "Resuma um limite retangular",
        prompt: "Um erro é igualmente plausível entre −0,03 e +0,03 V. Calcule sua incerteza padrão.",
        code: "from math import sqrt\n\nsemiamplitude_V = 0.03\nprint(f'{semiamplitude_V / sqrt(3):.4f} V')",
        output: "0.0173 V",
        comment: "Use o divisor √3 para a semiamplitude da distribuição retangular.",
      },
      {
        title: "Investigue um valor distante",
        prompt: "Use 0,5 mm como limiar didático de distância à mediana. Sinalize leituras em [3,0, 3,1, 2,9, 4,0] mm.",
        code: "from statistics import median\n\nleituras_mm = [3.0, 3.1, 2.9, 4.0]\ncentro_mm = median(leituras_mm)\nsinais_mm = [x for x in leituras_mm if abs(x - centro_mm) > 0.5]\nprint(sinais_mm)",
        output: "[4.0]",
        comment: "A marca indica investigação. Verifique registro, ambiente e procedimento antes de decidir qualquer exclusão.",
      },
      {
        title: "Detecte um sinal de controle",
        prompt: "Com média histórica 20,00 °C e s histórico 0,05 °C, sinalize leitura além de 3s em [20,08, 19,98, 20,18] °C.",
        code: "media_C, s_C = 20.00, 0.05\nleituras_C = [20.08, 19.98, 20.18]\nfor i, leitura in enumerate(leituras_C, start=1):\n    if abs(leitura - media_C) > 3 * s_C:\n        print(f'Turno {i}: {leitura:.2f} °C')",
        output: "Turno 3: 20.18 °C",
        comment: "O turno 3 ultrapassa 20,15 °C. O sinal descreve o processo em relação à linha de base, não o atendimento a uma especificação.",
      },
      {
        title: "Planeje uma comparação de condições",
        prompt: "Organize o cruzamento de dois laboratórios, dois operadores e duas repetições por combinação. Quantas observações resultam?",
        code: "from itertools import product\n\nplano = list(product(['L1', 'L2'], ['O1', 'O2'], [1, 2]))\nprint(len(plano))",
        output: "8",
        comment: "Cada operador participa nos dois locais. O planejamento permite observar diferenças, desde que a ordem, a montagem e os demais fatores também sejam registrados.",
      },
    ],
  },
  cal_deriva_histerese: {
    id: "metrologia_calibracao_exercicios",
    section: "Modelos de calibração",
    title: "Exercícios de modelos de calibração",
    intro: "Use uma reta como hipótese de trabalho e examine onde ela deixa de ser sustentada pelos dados.",
    exercises: [
      {
        title: "Identifique o intercepto",
        prompt: "A regra diz indicação = 1,01 × referência + 0,02 mm. O que se prevê para referência zero?",
        code: "referencia_mm = 0\nprint(f'{1.01 * referencia_mm + 0.02:.2f} mm')",
        output: "0.02 mm",
        comment: "Em referência zero, o termo de escala desaparece e resta o intercepto.",
      },
      {
        title: "Ache a inclinação",
        prompt: "Entre 0 e 20 mm de referência, a indicação passa de 0,04 a 20,24 mm. Calcule a inclinação.",
        code: "delta_referencia_mm = 20\ndelta_indicacao_mm = 20.24 - 0.04\nprint(f'{delta_indicacao_mm / delta_referencia_mm:.3f}')",
        output: "1.010",
        comment: "A inclinação é uma razão entre grandezas com a mesma unidade e vale 1,010.",
      },
      {
        title: "Faça uma previsão",
        prompt: "Use a = 1,01 e b = 0,04 mm para prever indicação a 10 mm.",
        code: "a, b_mm = 1.01, 0.04\nreferencia_mm = 10\nprint(f'{a * referencia_mm + b_mm:.2f} mm')",
        output: "10.14 mm",
        comment: "Multiplique referência pela inclinação e some o deslocamento.",
      },
      {
        title: "Inverta a expressão",
        prompt: "Uma leitura de 15,19 mm segue indicação = 1,01 × referência + 0,04 mm. Estime a referência.",
        code: "indicacao_mm = 15.19\nprint(f'{(indicacao_mm - 0.04) / 1.01:.2f} mm')",
        output: "15.00 mm",
        comment: "A inversão desfaz a soma e depois a multiplicação. O valor está na faixa de 0 a 20 mm dos exemplos.",
      },
      {
        title: "Calcule um resíduo",
        prompt: "A reta prevê 8,10 mm e a indicação é 8,06 mm. Calcule o resíduo.",
        code: "previsto_mm, observado_mm = 8.10, 8.06\nprint(f'{observado_mm - previsto_mm:+.2f} mm')",
        output: "-0.04 mm",
        comment: "A observação ficou abaixo da previsão. Por isso o resíduo observado menos previsto é negativo.",
      },
      {
        title: "Compare contribuição ponderada",
        prompt: "Dois resíduos valem 0,06 mm. Use u de 0,02 e 0,06 mm para calcular (resíduo/u)².",
        code: "for u_mm in (0.02, 0.06):\n    print(f'{(0.06 / u_mm)**2:.1f}')",
        output: "9.0\n1.0",
        comment: "Um desvio tem mais influência no objetivo quando sua incerteza padrão é menor.",
      },
      {
        title: "Interpole uma correção",
        prompt: "A correção vale −0,08 mm na indicação 0 mm e 0,00 mm na indicação 20 mm. Interpole a 15 mm.",
        code: "fracao = 15 / 20\ncorrecao_mm = -0.08 + fracao * (0.00 - (-0.08))\nprint(f'{correcao_mm:+.2f} mm')",
        output: "-0.02 mm",
        comment: "15 mm fica a três quartos do intervalo. Aplicar a mesma fração à diferença pressupõe variação linear.",
      },
      {
        title: "Recuse extrapolação automática",
        prompt: "A função aceita indicações de 0 a 20 mm. Classifique 20 mm e 21 mm.",
        code: "for indicacao_mm in (20, 21):\n    if 0 <= indicacao_mm <= 20:\n        print(f'{indicacao_mm} mm: dentro da faixa')\n    else:\n        print(f'{indicacao_mm} mm: revisar fora da faixa')",
        output: "20 mm: dentro da faixa\n21 mm: revisar fora da faixa",
        comment: "O extremo de 20 mm está coberto. Usar a reta a 21 mm exige nova justificativa.",
      },
      {
        title: "Separe deriva e histerese",
        prompt: "No ponto de 50 kPa, calcule mudança após uma hora de 50,01 para 50,04 kPa. Em outro ensaio, calcule subida menos descida de 50,06 e 50,02 kPa.",
        code: "antes_kPa, depois_kPa = 50.01, 50.04\nsubida_kPa, descida_kPa = 50.06, 50.02\nprint(f'Tempo: {depois_kPa - antes_kPa:+.2f} kPa')\nprint(f'Sentido: {subida_kPa - descida_kPa:+.2f} kPa')",
        output: "Tempo: +0.03 kPa\nSentido: +0.04 kPa",
        comment: "Cada diferença compara uma condição distinta. Preserve referência e condições comparáveis dentro de cada ensaio.",
      },
      {
        title: "Inspecione a forma dos resíduos",
        prompt: "O modelo prevê [0, 10, 20, 30, 40] mm. As indicações diferem em [+0,04, −0,02, −0,04, −0,02, +0,04] mm. Compare média e extremos.",
        code: "from statistics import mean\n\nresiduos_mm = [0.04, -0.02, -0.04, -0.02, 0.04]\nprint(f'Média: {mean(residuos_mm):.2f} mm')\nprint(f'Pontas: {residuos_mm[0]:+.2f} e {residuos_mm[-1]:+.2f} mm')",
        output: "Média: 0.00 mm\nPontas: +0.04 e +0.04 mm",
        comment: "A média zero esconde um padrão de sinais que sugere investigar curvatura. Repetições e dados independentes ajudam a decidir.",
      },
    ],
  },
  inc_combinada: {
    id: "metrologia_incerteza_exercicios",
    section: "Orçamento de incerteza",
    title: "Exercícios de orçamento de incerteza",
    intro: "Comece pelo modelo e pela unidade. Depois, combine parcelas de um orçamento sob hipóteses explícitas.",
    exercises: [
      {
        title: "Aplique uma correção",
        prompt: "Some a correção de −0,02 mm à indicação de 5,04 mm.",
        code: "indicacao_mm, correcao_mm = 5.04, -0.02\nprint(f'{indicacao_mm + correcao_mm:.2f} mm')",
        output: "5.02 mm",
        comment: "O modelo declarava uma correção a somar. Aqui o sinal reduz a indicação.",
      },
      {
        title: "Modele o comprimento total",
        prompt: "Some dois segmentos alinhados de 3,2 cm e 45 mm. Apresente em mm.",
        code: "primeiro_mm = 3.2 * 10\nsegundo_mm = 45\nprint(f'{primeiro_mm + segundo_mm:.0f} mm')",
        output: "77 mm",
        comment: "As entradas precisam usar unidades compatíveis antes da soma.",
      },
      {
        title: "Transforme U em u",
        prompt: "Uma referência fictícia informa U de 0,24 g com k=2. Calcule u.",
        code: "U_g, k = 0.24, 2\nprint(f'{U_g / k:.2f} g')",
        output: "0.12 g",
        comment: "O fator k vincula a incerteza expandida U à incerteza padrão u.",
      },
      {
        title: "Calcule uma parcela Tipo A",
        prompt: "Quatro observações independentes e estáveis têm s=0,12 g. Qual a incerteza padrão da média?",
        code: "from math import sqrt\n\ns_g, n = 0.12, 4\nprint(f'{s_g / sqrt(n):.2f} g')",
        output: "0.06 g",
        comment: "O resultado vem da variação observada, por isso a avaliação é Tipo A.",
      },
      {
        title: "Calcule uma parcela Tipo B",
        prompt: "Um visor tem divisões de 0,06 V. Suponha arredondamento uniforme no intervalo de uma divisão. Calcule u.",
        code: "from math import sqrt\n\npasso_V = 0.06\nprint(f'{passo_V / sqrt(12):.4f} V')",
        output: "0.0173 V",
        comment: "Os extremos ficam a ±0,03 V. A hipótese retangular leva ao divisor √12 para o passo completo.",
      },
      {
        title: "Use uma sensibilidade",
        prompt: "O modelo y=3x envia x em V para y em mV com fator 3 mV/V. Qual a contribuição de u(x)=0,02 V?",
        code: "c_mV_por_V, u_x_V = 3, 0.02\nprint(f'{abs(c_mV_por_V) * u_x_V:.2f} mV')",
        output: "0.06 mV",
        comment: "A sensibilidade converte a incerteza da entrada para a unidade da saída.",
      },
      {
        title: "Combine duas parcelas",
        prompt: "Uma distância corrigida reúne parcelas padrão independentes de 0,03 mm e 0,04 mm. Combine-as.",
        code: "from math import hypot\n\nprint(f'{hypot(0.03, 0.04):.2f} mm')",
        output: "0.05 mm",
        comment: "A raiz da soma dos quadrados aplica a hipótese de independência.",
      },
      {
        title: "Identifique a parcela de maior efeito",
        prompt: "Compare parcelas padrão de 0,03 mm, 0,04 mm e 0,12 mm. Qual tem a maior participação na variância independente?",
        code: "parcelas_mm = {'repetição': 0.03, 'resolução': 0.04, 'referência': 0.12}\nvariancia_mm2 = {nome: u**2 for nome, u in parcelas_mm.items()}\nmaior = max(variancia_mm2, key=variancia_mm2.get)\npercentual = variancia_mm2[maior] / sum(variancia_mm2.values())\nprint(f'{maior}: {percentual:.1%}')",
        output: "referência: 85.2%",
        comment: "Compare os quadrados, porque cada termo contribui para a variância total.",
      },
      {
        title: "Detecte um possível duplo cômputo",
        prompt: "A dispersão medida já inclui o arredondamento do visor. Marque a parcela de resolução para revisão antes de combinar.",
        code: "parcelas = {'repetição': {'inclui_visor': True}, 'resolução': {'proposta': True}}\nif parcelas['repetição']['inclui_visor'] and parcelas['resolução']['proposta']:\n    print('Revisar possível duplo cômputo')",
        output: "Revisar possível duplo cômputo",
        comment: "Saber que uma fonte já afeta outra avaliação é motivo para revisar o modelo antes de acrescentá-la novamente.",
      },
      {
        title: "Relate um orçamento curto",
        prompt: "Combine 0,03 e 0,04 mm independentes para y=12,24 mm. Use k=2 e indique origem de cada termo na saída.",
        code: "from math import hypot\n\nrepeticao_mm, referencia_mm = 0.03, 0.04\nU_mm = 2 * hypot(repeticao_mm, referencia_mm)\nprint(f'(12.24 ± {U_mm:.2f}) mm, U expandida, k=2')\nprint('Parcelas: repetição e referência independentes')",
        output: "(12.24 ± 0.10) mm, U expandida, k=2\nParcelas: repetição e referência independentes",
        comment: "O resultado declara o significado de ± e a hipótese do orçamento. k=2 por si só não determina uma probabilidade de abrangência.",
      },
    ],
  },
  inc_monte_carlo: {
    id: "metrologia_incerteza_avancada_exercicios",
    section: "Orçamento de incerteza",
    title: "Exercícios de incerteza em casos avançados",
    intro: "Explore covariância, graus de liberdade e simulação com parâmetros didáticos.",
    exercises: [
      {
        title: "Obtenha uma covariância",
        prompt: "Em duas leituras em mm, u₁=0,10 mm, u₂=0,20 mm e ρ=0,5. Calcule a covariância.",
        code: "rho, u1_mm, u2_mm = 0.5, 0.10, 0.20\nprint(f'{rho * u1_mm * u2_mm:.3f} mm²')",
        output: "0.010 mm²",
        comment: "A correlação não tem unidade. Multiplicar as duas incertezas produz mm².",
      },
      {
        title: "Inclua o termo na soma",
        prompt: "Com u₁=0,10 mm, u₂=0,20 mm e covariância 0,010 mm², calcule a incerteza padrão da soma.",
        code: "from math import sqrt\n\nprint(f'{sqrt(0.10**2 + 0.20**2 + 2*0.010):.3f} mm')",
        output: "0.265 mm",
        comment: "A soma usa sensibilidades ambas positivas. A covariância aumenta a variância.",
      },
      {
        title: "Troque a soma pela diferença",
        prompt: "Com os mesmos valores de incerteza e covariância, encontre u(x₁−x₂).",
        code: "from math import sqrt\n\nprint(f'{sqrt(0.10**2 + 0.20**2 - 2*0.010):.3f} mm')",
        output: "0.173 mm",
        comment: "As sensibilidades têm sinais opostos. O termo cruzado muda de sinal.",
      },
      {
        title: "Veja o cancelamento de um termo comum",
        prompt: "Duas leituras compartilham somente a mesma correção c de u=0,03 V. Modele a sensibilidade de (x₁+c)−(x₂+c) a c.",
        code: "sensibilidade = 1 - 1\nu_correcao_V = 0.03\nprint(f'{abs(sensibilidade) * u_correcao_V:.2f} V')",
        output: "0.00 V",
        comment: "A correção comum cancela na diferença. Outras parcelas das leituras ainda podem contribuir.",
      },
      {
        title: "Compare graus de liberdade",
        prompt: "Use quantil 0,975 de Student para 10 e 30 graus de liberdade.",
        code: "from scipy.stats import t\n\nfor graus in (10, 30):\n    print(f'{t.ppf(0.975, df=graus):.3f}')",
        output: "2.228\n2.042",
        comment: "O quantil corresponde a 95% bilateral no modelo Student. Poucos graus geram caudas mais largas.",
      },
      {
        title: "Calcule graus efetivos",
        prompt: "Em uma soma independente, duas parcelas iguais têm 8 graus de liberdade cada. Calcule os graus efetivos por Welch–Satterthwaite.",
        code: "u1, u2 = 0.04, 0.04\nnu1, nu2 = 8, 8\nvariancia = u1**2 + u2**2\nnu_efetivo = variancia**2 / (u1**4/nu1 + u2**4/nu2)\nprint(f'{nu_efetivo:.0f}')",
        output: "16",
        comment: "O denominador pondera cada parcela por sua quarta potência. Aqui elas têm peso igual.",
      },
      {
        title: "Calcule um intervalo central por quantis",
        prompt: "Use NumPy para obter os quantis de 25% e 75% do conjunto [10, 11, 12, 13, 14] mm.",
        code: "import numpy as np\n\nq1, q3 = np.quantile([10, 11, 12, 13, 14], [0.25, 0.75])\nprint(f'[{q1:.0f}, {q3:.0f}] mm')",
        output: "[11, 13] mm",
        comment: "Esse intervalo central é uma descrição dos valores do exemplo. Em Monte Carlo, quantis podem descrever a distribuição propagada.",
      },
      {
        title: "Propague uma entrada retangular",
        prompt: "Simule 50 mil correções uniformes entre −0,03 e +0,03 V com semente 18. Confira se o desvio amostral está entre 0,016 e 0,019 V.",
        code: "import numpy as np\n\nrng = np.random.default_rng(18)\ncorrecoes_V = rng.uniform(-0.03, 0.03, 50_000)\ns_V = correcoes_V.std(ddof=1)\nprint(0.016 < s_V < 0.019)",
        output: "True",
        comment: "A faixa envolve 0,03/√3. O valor simulado oscila em torno da referência teórica.",
      },
      {
        title: "Simule uma dependência comum",
        prompt: "Modele x₁=3+c e x₂=1+c em mm, com a mesma série simulada de c. Verifique que todas as diferenças são aproximadamente 2 mm.",
        code: "import numpy as np\n\nrng = np.random.default_rng(9)\nc_mm = rng.normal(0, 0.05, 1000)\nx1_mm, x2_mm = 3 + c_mm, 1 + c_mm\nprint(np.allclose(x1_mm - x2_mm, 2.0))",
        output: "True",
        comment: "Use o mesmo sorteio para o efeito comum. Sorteios independentes apagariam a dependência que o modelo especifica.",
      },
      {
        title: "Verifique a propagação por duas vias",
        prompt: "Some uma entrada normal com desvio 0,10 mm a uma correção retangular de semiamplitude 0,06 mm. Compare o desvio de 100 mil sorteios independentes com o analítico, tolerando 0,003 mm de distância.",
        code: "import numpy as np\nfrom math import sqrt\n\nrng = np.random.default_rng(21)\nx_mm = rng.normal(10, 0.10, 100_000)\nc_mm = rng.uniform(-0.06, 0.06, x_mm.size)\nu_analitico_mm = sqrt(0.10**2 + 0.06**2 / 3)\nu_simulado_mm = (x_mm + c_mm).std(ddof=1)\nprint(f'Analítico: {u_analitico_mm:.4f} mm')\nprint(abs(u_simulado_mm - u_analitico_mm) < 0.003)",
        output: "Analítico: 0.1058 mm\nTrue",
        comment: "A comparação detecta discrepâncias grandes entre implementações do mesmo modelo. Concordância numérica não valida as hipóteses físicas.",
      },
    ],
  },
  dec_declaracao: {
    id: "metrologia_conformidade_exercicios",
    section: "Conformidade",
    title: "Exercícios de conformidade",
    intro: "Leia os limites, declare a regra antes do cálculo e diferencie aceitação, não conformidade e resultado inconclusivo.",
    exercises: [
      {
        title: "Leia dois limites",
        prompt: "A especificação didática aceita valores entre 9,90 e 10,10 mm inclusive. Verifique se a indicação 10,10 mm está nessa faixa.",
        code: "from decimal import Decimal as D\n\nprint(D('9.90') <= D('10.10') <= D('10.10'))",
        output: "True",
        comment: "A igualdade no extremo está prevista. Aqui a pergunta trata somente da indicação.",
      },
      {
        title: "Calcule os extremos",
        prompt: "Calcule o intervalo para y=10,02 mm e U=0,04 mm.",
        code: "from decimal import Decimal as D\n\ny, U = D('10.02'), D('0.04')\nprint(f'[{y-U}, {y+U}] mm')",
        output: "[9.98, 10.06] mm",
        comment: "Subtraia e some a incerteza expandida à estimativa central.",
      },
      {
        title: "Desenhe uma banda de guarda",
        prompt: "Para limites 9,90 e 10,10 mm, aplique uma guarda de 0,03 mm nos dois lados.",
        code: "from decimal import Decimal as D\n\nli, ls, guarda = D('9.90'), D('10.10'), D('0.03')\nprint(f'[{li+guarda}, {ls-guarda}] mm')",
        output: "[9.93, 10.07] mm",
        comment: "A guarda desloca as fronteiras da zona de aceitação para dentro.",
      },
      {
        title: "Confira igualdade com a guarda",
        prompt: "Pela regra do intervalo inteiro, avalie y=10,07 mm com U=0,03 mm.",
        code: "from decimal import Decimal as D\n\ny, U = D('10.07'), D('0.03')\nprint(D('9.90') <= y-U and y+U <= D('10.10'))",
        output: "True",
        comment: "O extremo superior toca 10,10 mm. A regra inclusiva aceita essa igualdade.",
      },
      {
        title: "Compare regras",
        prompt: "Para y=10,08 mm e U=0,03 mm, compare aceitação pela indicação e pelo intervalo inteiro.",
        code: "from decimal import Decimal as D\n\nli, ls = D('9.90'), D('10.10')\ny, U = D('10.08'), D('0.03')\nprint('Indicação:', li <= y <= ls)\nprint('Intervalo:', li <= y-U and y+U <= ls)",
        output: "Indicação: True\nIntervalo: False",
        comment: "A segunda regra exige que 10,11 mm também esteja na faixa. Falhar na aceitação não basta para declarar não conformidade.",
      },
      {
        title: "Interprete um intervalo totalmente fora",
        prompt: "O intervalo obtido é [10,12, 10,18] mm. Verifique se ele fica inteiro acima do limite 10,10 mm.",
        code: "from decimal import Decimal as D\n\ninferior, superior = D('10.12'), D('10.18')\nprint(inferior > D('10.10'))",
        output: "True",
        comment: "Pela regra didática, basta o extremo mais baixo ultrapassar o limite superior para todo o intervalo estar fora.",
      },
      {
        title: "Identifique uma zona vazia",
        prompt: "Com limites 9,90 e 10,10 mm adote guarda de 0,12 mm em ambos os lados. Existe indicação aceitada?",
        code: "from decimal import Decimal as D\n\nli, ls, guarda = D('9.90'), D('10.10'), D('0.12')\nprint(li + guarda <= ls - guarda)",
        output: "False",
        comment: "As fronteiras internas se cruzam. Com esses parâmetros, nenhuma indicação satisfaz a exigência.",
      },
      {
        title: "Estime falsa aceitação condicionada",
        prompt: "Suponha valor da peça de 10,14 mm, erro normal centrado de desvio 0,02 mm e aceitação para indicação até 10,10 mm. Calcule a chance.",
        code: "from statistics import NormalDist\n\nindicacoes = NormalDist(10.14, 0.02)\nprint(f'{indicacoes.cdf(10.10):.1%}')",
        output: "2.3%",
        comment: "O risco é condicionado ao valor hipotético da peça. Estimar o risco entre todas as peças aceitas exige também informações da produção.",
      },
      {
        title: "Compare riscos ao mover o limite",
        prompt: "Para o mesmo cenário de 10,14 mm e desvio 0,02 mm, compare aceitação até 10,10 mm e até 10,08 mm.",
        code: "from statistics import NormalDist\n\nmodelo = NormalDist(10.14, 0.02)\nfor limite_mm in (10.10, 10.08):\n    print(f'{limite_mm:.2f} mm: {modelo.cdf(limite_mm):.2%}')",
        output: "10.10 mm: 2.28%\n10.08 mm: 0.13%",
        comment: "Reduzir o limiar reduz a falsa aceitação nesse cenário. O efeito sobre rejeição de peças conformes exige outro cenário.",
      },
      {
        title: "Emita uma decisão com ressalva",
        prompt: "Registre y=10,09 mm e U=0,03 mm. Use limites inclusivos [9,90, 10,10] mm, com aceitação pelo intervalo inteiro e não conformidade quando ele fica inteiro fora.",
        code: "from decimal import Decimal as D\n\nli, ls = D('9.90'), D('10.10')\ny, U = D('10.09'), D('0.03')\ninicio, fim = y-U, y+U\nif li <= inicio and fim <= ls:\n    decisao = 'conforme'\nelif fim < li or inicio > ls:\n    decisao = 'não conforme'\nelse:\n    decisao = 'inconclusivo'\nprint(f'Simulação: [{inicio}, {fim}] mm → {decisao}')",
        output: "Simulação: [10.06, 10.12] mm → inconclusivo",
        comment: "O intervalo toca a região permitida e ultrapassa o limite. Relate a regra junto da conclusão.",
      },
    ],
  },
  auto_aquisicao_registro: {
    id: "metrologia_automacao_exercicios",
    section: "Automação de instrumentos",
    title: "Exercícios de automação de instrumentos",
    intro: "Pratique a leitura de mensagens fictícias, a validação do quadro e o registro de rejeições.",
    exercises: [
      {
        title: "Leia a notação científica",
        prompt: "Converta o texto +1.2E-1 em volts.",
        code: "texto = '+1.2E-1'\nprint(f'{float(texto):.2f} V')",
        output: "0.12 V",
        comment: "E−1 significa multiplicar por 10⁻¹. A unidade vem do contexto simulado.",
      },
      {
        title: "Separe o valor da unidade",
        prompt: "Interprete a mensagem didática 23.5,C em dois campos.",
        code: "mensagem = '23.5,C'\nvalor, unidade = mensagem.split(',')\nprint(float(valor), unidade)",
        output: "23.5 C",
        comment: "C é o código de unidade deste protocolo fictício. A interface pode apresentá-lo como °C.",
      },
      {
        title: "Preserve o terminador bruto",
        prompt: "Exiba em hexadecimal os bytes de uma mensagem 0,7 seguida de quebra de linha.",
        code: "bruto = b'0,7\\n'\nprint(bruto.hex(' '))",
        output: "30 2c 37 0a",
        comment: "0a é a quebra de linha em hexadecimal. O registro mantém todos os bytes recebidos.",
      },
      {
        title: "Reconheça o fim de quadro",
        prompt: "Classifique b'0,7\\n' e b'0,7' pela presença do terminador.",
        code: "for quadro in (b'0,7\\n', b'0,7'):\n    if quadro.endswith(b'\\n'):\n        print('terminado')\n    else:\n        print('parcial')",
        output: "terminado\nparcial",
        comment: "A mensagem parcial pode ainda receber bytes. O código evita tratá-la como leitura completa.",
      },
      {
        title: "Diferencie espera e quadro parcial",
        prompt: "Classifique um retorno vazio e uma mensagem incompleta após esgotar o tempo.",
        code: "for bruto in (b'', b'0,7'):\n    estado = 'parcial' if bruto else 'sem bytes até o prazo'\n    print(estado)",
        output: "sem bytes até o prazo\nparcial",
        comment: "O retorno vazio e o quadro incompleto indicam situações diferentes para investigar.",
      },
      {
        title: "Cheque quantidade de campos",
        prompt: "Neste protocolo a resposta precisa ter status, leitura e unidade. Classifique '0,12' e '0,12,V'.",
        code: "for texto in ('0,12', '0,12,V'):\n    campos = texto.split(',')\n    print('formato OK' if len(campos) == 3 else 'campos insuficientes')",
        output: "campos insuficientes\nformato OK",
        comment: "O formato pode estar correto mesmo quando um campo contém valor inválido. Valide cada campo em seguida.",
      },
      {
        title: "Valide o código de status",
        prompt: "O protocolo fictício usa status 0 para válido e 9 para erro. Classifique '9,99.0,V'.",
        code: "mensagem = '9,99.0,V'\nstatus, valor, unidade = mensagem.split(',')\nprint('aceita' if status == '0' else 'rejeitada')\nprint(mensagem)",
        output: "rejeitada\n9,99.0,V",
        comment: "O campo numérico é legível, mas o status indicou erro. Preserve a mensagem antes de decidir.",
      },
      {
        title: "Rejeite um número não finito",
        prompt: "A mensagem '0,nan,V' tem status OK. Confira se ela produz um valor utilizável.",
        code: "from math import isfinite\n\nstatus, texto, unidade = '0,nan,V'.split(',')\nleitura = float(texto)\nprint('aceita' if status == '0' and isfinite(leitura) else 'rejeitada')",
        output: "rejeitada",
        comment: "A validação do status e do número é separada. Converter um texto com sucesso não garante um número finito.",
      },
      {
        title: "Separe leitura de auditoria",
        prompt: "Conte as leituras aceitas e as mensagens registradas em uma execução simulada, incluindo uma resposta fora da unidade esperada.",
        code: "registros = [('0,1.2,V', True), ('0,1.4,A', False), ('0,1.6,V', True)]\naceitas = [texto for texto, valida in registros if valida]\nprint(f'{len(aceitas)} leituras aceitas, {len(registros)} mensagens preservadas')",
        output: "2 leituras aceitas, 3 mensagens preservadas",
        comment: "A média de tensão só deve receber as duas leituras em V. A mensagem em A continua na trilha.",
      },
      {
        title: "Monte um pequeno interpretador",
        prompt: "Receba três quadros fictícios. Aceite apenas mensagem terminada com status 0, valor finito e unidade V. Preserve todos os quadros, incluindo um parcial.",
        code: "from math import isfinite\n\ndef interpretar(bruto):\n    if not bruto.endswith(b'\\n'):\n        return 'parcial', None\n    campos = bruto.decode('ascii').strip().split(',')\n    if len(campos) != 3:\n        return 'formato', None\n    status, texto, unidade = campos\n    if status != '0' or unidade != 'V':\n        return 'status ou unidade', None\n    try:\n        valor = float(texto)\n    except ValueError:\n        return 'número inválido', None\n    return ('aceita', valor) if isfinite(valor) else ('número inválido', None)\n\nquadros = (b'0,1.2,V\\n', b'0,1.4,V', b'9,99,V\\n')\nregistros = [(bruto, *interpretar(bruto)) for bruto in quadros]\nfor bruto, estado, valor in registros:\n    print(estado, valor)",
        output: "aceita 1.2\nparcial None\nstatus ou unidade None",
        comment: "O exemplo recebe somente bytes ASCII fictícios. A lista guarda o bruto junto da interpretação e diferencia causas de rejeição.",
      },
    ],
  },
  sw_relatorio: {
    id: "metrologia_qualidade_exercicios",
    section: "Qualidade e software",
    title: "Exercícios de qualidade e software",
    intro: "Treine verificações de cálculo e registros que outra pessoa consegue reproduzir.",
    exercises: [
      {
        title: "Confira a unidade esperada",
        prompt: "Converta 1,25 V para milivolts e compare com 1250 mV.",
        code: "tensao_V = 1.25\nprint(tensao_V * 1000 == 1250)",
        output: "True",
        comment: "O caso tem resposta conhecida. Uma verificação simples detectaria um fator de escala invertido.",
      },
      {
        title: "Teste as fronteiras",
        prompt: "Verifique se −2, 0 e 2 V estão dentro da faixa inclusiva de −2 a +2 V.",
        code: "limites_V = (-2, 2)\nfor valor_V in (-2, 0, 2):\n    print(valor_V, limites_V[0] <= valor_V <= limites_V[1])",
        output: "-2 True\n0 True\n2 True",
        comment: "Inclua extremos e ponto interno para verificar a regra.",
      },
      {
        title: "Inclua valores inválidos",
        prompt: "Classifique 2,1 V e NaN como inválidos para uma faixa didática de −2 a +2 V.",
        code: "from math import isfinite, nan\n\nfor valor_V in (2.1, nan):\n    print(isfinite(valor_V) and -2 <= valor_V <= 2)",
        output: "False\nFalse",
        comment: "O verificador precisa lidar tanto com um número fora da faixa quanto com um valor não finito.",
      },
      {
        title: "Compare com uma tolerância numérica",
        prompt: "Verifique se 0,1 + 0,2 concorda com 0,3 até 10⁻¹² V de diferença.",
        code: "from math import isclose\n\nprint(isclose(0.1 + 0.2, 0.3, rel_tol=0, abs_tol=1e-12))",
        output: "True",
        comment: "Uma tolerância numérica explícita acomoda a representação binária. Ela não é uma tolerância metrológica da peça.",
      },
      {
        title: "Guarde a versão do modelo",
        prompt: "Crie registros para uma conversão de versão 1 e outra de versão 2 com correções diferentes.",
        code: "modelos = {'v1': -0.01, 'v2': -0.02}\nfor versao, correcao_mm in modelos.items():\n    print(f'{versao}: {10.10 + correcao_mm:.2f} mm')",
        output: "v1: 10.09 mm\nv2: 10.08 mm",
        comment: "Registrar a versão permite explicar resultados diferentes para o mesmo dado bruto.",
      },
      {
        title: "Identifique os dados pelo conteúdo",
        prompt: "Gere um SHA-256 para o texto 'SIM-2,10.02' e mostre o comprimento em hexadecimal.",
        code: "from hashlib import sha256\n\nbruto = b'SIM-2,10.02'\nprint(len(sha256(bruto).hexdigest()))",
        output: "64",
        comment: "O resumo tem 64 dígitos hexadecimais. Para comparar arquivos, use o hash completo.",
      },
      {
        title: "Detecte mudança na serialização",
        prompt: "Compare 'SIM-2,10.02' com a mesma linha terminada por quebra de linha.",
        code: "from hashlib import sha256\n\nsem_final = b'SIM-2,10.02'\ncom_final = b'SIM-2,10.02\\n'\nprint(sha256(sem_final).digest() == sha256(com_final).digest())",
        output: "False",
        comment: "O hash compara bytes. Um terminador pode mudar o resumo mesmo quando a leitura numérica permanece igual.",
      },
      {
        title: "Catalogue casos de referência",
        prompt: "Teste a função de correção com dois casos conhecidos, registrando quantos passam com tolerância absoluta 10⁻¹² mm.",
        code: "from math import isclose\n\ndef corrigir(valor_mm, correcao_mm):\n    return valor_mm + correcao_mm\n\ncasos = [(10.0, 0.02, 10.02), (1.5, -0.1, 1.4)]\nresultados = [isclose(corrigir(x, c), y, rel_tol=0, abs_tol=1e-12)\n              for x, c, y in casos]\nprint(f'{sum(resultados)}/{len(casos)}')",
        output: "2/2",
        comment: "As respostas conhecidas ficam explícitas e revisáveis. A tolerância verifica a precisão numérica do exemplo.",
      },
      {
        title: "Produza um resultado rastreável no código",
        prompt: "Formate média de 25,12 °C com U=0,10 °C, k=2 e método fictício TEM-v3.",
        code: "resultado_C, U_C, k = 25.12, 0.10, 2\nmetodo = 'TEM-v3'\nprint(f'{metodo}: ({resultado_C:.2f} ± {U_C:.2f}) °C, U expandida, k={k}')",
        output: "TEM-v3: (25.12 ± 0.10) °C, U expandida, k=2",
        comment: "Inclua origem, faixa de validade e condições no relatório completo. Esta linha mostra como apresentar o valor e sua incerteza.",
      },
      {
        title: "Reproduza dois relatórios depois de uma mudança",
        prompt: "Preserve leituras fictícias 10,02 e 10,04 mm. Compare a média com correções de 0,00 e −0,02 mm usando versões v1 e v2.",
        code: "from statistics import mean\n\nbruto_mm = (10.02, 10.04)\nversoes = [('v1', 0.00), ('v2', -0.02)]\nfor versao, correcao_mm in versoes:\n    print(f'{versao}: {mean(bruto_mm) + correcao_mm:.2f} mm')\nprint(bruto_mm)",
        output: "v1: 10.03 mm\nv2: 10.01 mm\n(10.02, 10.04)",
        comment: "Dados brutos e parâmetros ficam separados. Relatórios podem ser reconstituídos com a versão correspondente.",
      },
    ],
  },
  proj_laboratorio_virtual: {
    id: "metrologia_projeto_exercicios",
    section: "Projeto integrador",
    title: "Exercícios de projeto integrador",
    intro: "Reconstrua a análise de um sensor fictício de temperatura, da tensão bruta à decisão na faixa simulada.",
    exercises: [
      {
        title: "Reconheça as unidades",
        prompt: "O modelo V=0,010T+0,500 tem saída em V e temperatura em °C. Registre a unidade de cada coeficiente.",
        code: "modelo = {'a': 'V/°C', 'b': 'V'}\nprint(modelo['a'], modelo['b'])",
        output: "V/°C V",
        comment: "A inclinação multiplica uma temperatura e precisa produzir volts. O intercepto já é dado em volts.",
      },
      {
        title: "Preveja a tensão",
        prompt: "Use V=0,010T+0,500 para prever a tensão a 12 °C.",
        code: "temperatura_C = 12\nprint(f'{0.010 * temperatura_C + 0.500:.3f} V')",
        output: "0.620 V",
        comment: "Primeiro aplique a inclinação e depois some o intercepto.",
      },
      {
        title: "Inverta o modelo",
        prompt: "Estime a temperatura que corresponde a 0,570 V pelo mesmo modelo.",
        code: "tensao_V = 0.570\nprint(f'{(tensao_V - 0.500) / 0.010:.2f} °C')",
        output: "7.00 °C",
        comment: "Retire o intercepto e divida pela inclinação. O cálculo está na faixa de 0 a 20 °C.",
      },
      {
        title: "Bloqueie leituras fora da faixa",
        prompt: "Compare 0,680 e 0,705 V com a faixa calibrada de 0,500 a 0,700 V.",
        code: "for tensao_V in (0.680, 0.705):\n    print(f'{tensao_V:.3f} V:', 0.500 <= tensao_V <= 0.700)",
        output: "0.680 V: True\n0.705 V: False",
        comment: "A inversão é sustentada pelos dados didáticos somente dentro da faixa calibrada.",
      },
      {
        title: "Calcule a média das indicações",
        prompt: "Resuma 0,649, 0,650 e 0,651 V e converta a média em temperatura.",
        code: "from statistics import mean\n\nleituras_V = [0.649, 0.650, 0.651]\nmedia_V = mean(leituras_V)\nprint(f'{media_V:.3f} V → {(media_V - 0.500) / 0.010:.2f} °C')",
        output: "0.650 V → 15.00 °C",
        comment: "Com modelo linear, a temperatura da tensão média equivale à média das temperaturas transformadas.",
      },
      {
        title: "Converta a incerteza do leitor",
        prompt: "A correção comum do leitor tem u=0,0020 V. Expresse em °C para inclinação 0,010 V/°C.",
        code: "u_leitor_V = 0.0020\na_V_por_C = 0.010\nprint(f'{u_leitor_V / abs(a_V_por_C):.2f} °C')",
        output: "0.20 °C",
        comment: "O efeito é comum às leituras. Não divide por √n porque não se trata de repetições independentes desse efeito.",
      },
      {
        title: "Combine três parcelas",
        prompt: "Combine as parcelas de 0,06, 0,14 e 0,20 °C, consideradas independentes neste exercício.",
        code: "from math import sqrt\n\nparcelas_C = [0.06, 0.14, 0.20]\nu_C = sqrt(sum(u**2 for u in parcelas_C))\nprint(f'{u_C:.3f} °C')",
        output: "0.251 °C",
        comment: "A soma dos quadrados supõe que as parcelas declaradas sejam independentes entre si.",
      },
      {
        title: "Evite decidir com números arredondados",
        prompt: "Para y=15,00 °C e U=0,501 °C compare o intervalo sem arredondar com [14,50, 15,50] °C.",
        code: "from decimal import Decimal as D\n\ny, U = D('15.00'), D('0.501')\nli, ls = D('14.50'), D('15.50')\nprint(f'[{y-U}, {y+U}] °C')\nprint(li <= y-U and y+U <= ls)",
        output: "[14.499, 15.501] °C\nFalse",
        comment: "Arredondar para duas casas antes de comparar mascararia o cruzamento dos limites.",
      },
      {
        title: "Estime o máximo para uma parcela",
        prompt: "Para y no centro da faixa, k=2 e meia tolerância de 0,50 °C, encontre a maior incerteza padrão do leitor quando as outras parcelas independentes valem 0,06 e 0,14 °C.",
        code: "from math import sqrt\n\nu_max_C = 0.50 / 2\nu_leitor_max_C = sqrt(u_max_C**2 - 0.06**2 - 0.14**2)\nprint(f'{u_leitor_max_C:.3f} °C')",
        output: "0.198 °C",
        comment: "O cálculo destina ao leitor o saldo da variância permitida. A estimativa pressupõe centro exato e parcelas fixas.",
      },
      {
        title: "Compare dois cenários e relate a decisão",
        prompt: "Compare leitores com u de 0,25 e 0,10 °C. Use y=15 °C, u das outras parcelas de 0,06 e 0,14 °C, k=2 e faixa inclusiva de 14,50 a 15,50 °C. Declare inconclusivo quando houver sobreposição parcial.",
        code: "from math import sqrt\n\nfor leitor, u_leitor_C in [('A', 0.25), ('B', 0.10)]:\n    U_C = 2 * sqrt(0.06**2 + 0.14**2 + u_leitor_C**2)\n    inferior_C, superior_C = 15 - U_C, 15 + U_C\n    if 14.50 <= inferior_C and superior_C <= 15.50:\n        decisao = 'conforme na simulação'\n    elif superior_C < 14.50 or inferior_C > 15.50:\n        decisao = 'não conforme na simulação'\n    else:\n        decisao = 'inconclusivo'\n    print(f'{leitor}: [{inferior_C:.2f}, {superior_C:.2f}] °C → {decisao}')",
        output: "A: [14.41, 15.59] °C → inconclusivo\nB: [14.64, 15.36] °C → conforme na simulação",
        comment: "A troca reduz a incerteza sem alterar o centro neste cenário. A decisão descreve o ponto monitorado e o modelo do exercício.",
      },
    ],
  },
};

export default lessons.flatMap((lesson) => {
  const enriched = { ...lesson, examples: [supplementalExamples[lesson.id]] };
  const exercises = practiceAfter[lesson.id];
  return exercises ? [enriched, exercises] : [enriched];
});

