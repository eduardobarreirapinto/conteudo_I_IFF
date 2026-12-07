export const generatorModes = [
    'none', 'none', 'demo', 'none', 'none', 'sine', 'acoustic', 'no-signal', 'acoustic',
    'sine', 'sine', 'sine', 'sine', 'sine', 'burst', 'peak', 'overload', 'sine', 'none', 'workflow', 'sine'
];

export const recipes = [
`# Comece definindo o escopo: IEC 61672-3:2013, modelo e classe do SLM.
# Esta etapa não envia sinal.
edicao = "IEC 61672-3:2013"
instrumento = {"modelo": "preencher", "classe": "1 ou 2", "serie": "preencher"}
print(edicao, instrumento)`,
`# Prepare os dados do próximo estímulo antes de abrir a sessão.
registro = {
    "frequencia_hz": 1000,
    "amplitude_vpp": 0.20,  # valor didático
    "terminacao": None,    # obter da ligação aprovada
    "duracao_s": 10,
}
print(registro)`,
`from math import sqrt

vp = 0.10                   # exemplo matemático, não nível de ensaio
vpp = 2 * vp                # senoide sem offset
vrms = vp / sqrt(2)
comando_ds360 = f"AMPL{vpp:.3f}VP"  # VP no DS360 significa Vpp
print(vp, vpp, vrms, comando_ds360)`,
`# Dois cabos diferentes:
# GPIB: computador -> DS360, apenas comandos e consultas.
# BNC: DS360 -> adaptador elétrico aprovado -> entrada do sonômetro.
# Não energize antes de conferir a terminação e a pinagem nos manuais.`,
`import pyvisa
from ds360_sine import Ds360

rm = pyvisa.ResourceManager()
try:
    print("Recursos VISA encontrados:", rm.list_resources())
finally:
    rm.close()

with Ds360.connect("GPIB0::8::INSTR") as gerador:  # confirme o endereço real
    print(gerador.query("*IDN?"))`,
`from ds360_sine import Ds360

with Ds360.connect("GPIB0::8::INSTR") as gerador:
    gerador.configure_sine(
        frequency_hz=1000,
        amplitude_vpp=0.20,     # exemplo; substituir pelo valor aprovado
        termination="Hi-Z",    # escolher conforme a carga/adaptador
        output_mode="unbalanced",
    )
    # A saída segue desligada. Só habilite após revisar a bancada.`,
`# Cláusula 10: verificação com calibrador acústico e acoplador apropriado.
# Esta etapa não é um sinal elétrico do DS360.
print("Cláusula 10: fora do roteiro de geração elétrica.")`,
`# Cláusula 11: confirme que o DS360 não injeta sinal.
from iec61672_3_recipes import run_clause_11

run_clause_11("GPIB0::8::INSTR")`,
`# Cláusula 12 é acústica: campo sonoro/método acústico especificado.
# Não use a saída elétrica do DS360 como substituta do campo no microfone.
print("Cláusula 12: fora do roteiro de geração elétrica.")`,
`# Cláusula 13: informe as frequências e os Vpp do roteiro elétrico aprovado.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_13

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"            # confirme a carga e o adaptador
# Edite a lista para coincidir com o roteiro elétrico aprovado.
frequencias_hz = (63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000)
niveis_aprovados_vpp = {
    hz: parse_vpp(input(f"Vpp aprovado em {hz} Hz: "), terminacao)
    for hz in frequencias_hz
}
run_clause_13(resource, niveis_aprovados_vpp, terminacao)`,
`# Cláusula 14: senoide de referência a 1 kHz com nível fixo.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_14

terminacao = "Hi-Z"
vpp_aprovado = parse_vpp(input("Vpp de referência aprovado: "), terminacao)
run_clause_14(resource="GPIB0::8::INSTR", amplitude_vpp=vpp_aprovado,
              termination=terminacao)`,
`# Cláusula 15: senoide contínua de 1 kHz por 25–35 min.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_15

terminacao = "Hi-Z"
vpp_aprovado = parse_vpp(input("Vpp de referência aprovado: "), terminacao)
run_clause_15(resource="GPIB0::8::INSTR", amplitude_vpp=vpp_aprovado,
              termination=terminacao, duration_minutes=30)`,
`# Cláusula 16: organize antes a lista Vpp pela regra 5 dB e depois 1 dB.
# Forneça os pontos e os extremos na ordem do roteiro aprovado.
from ds360_sine import parse_vpp_list
from iec61672_3_recipes import run_clause_16

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"
texto = input("Níveis Vpp aprovados na ordem do roteiro, separados por ponto e vírgula: ")
levels_vpp = parse_vpp_list(texto, terminacao)
run_clause_16(resource="GPIB0::8::INSTR", termination=terminacao,
              levels_vpp=levels_vpp)`,
`# Cláusula 17: senoide de 1 kHz, níveis agrupados por rodada.
from ds360_sine import parse_vpp_list
from iec61672_3_recipes import run_clause_17

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"
print("Separe os níveis aprovados em Vpp por ponto e vírgula.")
levels_by_group = {
    "rodada_1": parse_vpp_list(input("Rodada 1: "), terminacao),
    "rodada_2": parse_vpp_list(input("Rodada 2: "), terminacao),
}
run_clause_17(resource="GPIB0::8::INSTR", termination=terminacao,
              levels_by_group=levels_by_group)`,
`# Cláusula 18: senoide de 4 kHz em burst single disparado por *TRG.
# 200 ms = 800 ciclos; 2 ms = 8 ciclos; 0,25 ms = 1 ciclo.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_18

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"
limite_vpp_4khz = parse_vpp(input("Limite linear superior a 4 kHz (Vpp): "), terminacao)
run_clause_18(resource="GPIB0::8::INSTR", upper_boundary_vpp_4khz=limite_vpp_4khz,
              termination=terminacao, burst_cycles=(800, 8, 1))`,
`# Cláusula 19: ciclo completo a 8 kHz e meios ciclos +/- a 500 Hz.
# O cabo precisa ir à saída positiva ou negativa correspondente.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_19

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"
limite_pico_vpp = parse_vpp(input("Limite superior da faixa de pico (Vpp): "), terminacao)
run_clause_19(resource="GPIB0::8::INSTR", peak_upper_boundary_vpp=limite_pico_vpp,
              termination=terminacao)`,
`# Cláusula 20: 4 kHz, depois semiciclos em passos de 0,1 dB.
# Use a referência e o teto aprovados para a bancada.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_20

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"
limite_vpp = parse_vpp(input("Limite linear superior a 4 kHz (Vpp): "), terminacao)
teto_vpp = parse_vpp(input("Teto aprovado para os pulsos (Vpp): "), terminacao)
run_clause_20(resource="GPIB0::8::INSTR", upper_boundary_vpp=limite_vpp,
              termination=terminacao, max_pulse_vpp=teto_vpp)`,
`# Cláusula 21: senoide contínua de 1 kHz durante 5 minutos.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_21

terminacao = "Hi-Z"
limite_linear_vpp = parse_vpp(input("Limite linear superior a 1 kHz (Vpp): "), terminacao)
run_clause_21(resource="GPIB0::8::INSTR", upper_boundary_vpp=limite_linear_vpp,
              termination=terminacao)`,
`# Cláusula 22: registre os parâmetros do estímulo aplicado.
from csv import DictWriter
from datetime import datetime, timezone

with open("exemplo_registro_ds360.csv", "a", newline="", encoding="utf-8") as arquivo:
    campos = ["utc", "clausula", "frequencia_hz", "vpp_comandado",
              "duracao_s", "observacao"]
    writer = DictWriter(arquivo, fieldnames=campos)
    writer.writerow({"utc": datetime.now(timezone.utc).isoformat(),
                     "clausula": "preencher", "observacao": "revisar"})`,
`# Reutilize a rotina validada para aplicar uma senoide de referência.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_14

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"            # confira a carga e o adaptador
entrada_vpp = input("Vpp aprovado para 1 kHz: ")
amplitude_vpp = parse_vpp(entrada_vpp, terminacao)
run_clause_14(resource, amplitude_vpp, terminacao)`,
`# Projeto final: varredura da lista frequência–Vpp aprovada para o ensaio.
from ds360_sine import parse_vpp
from iec61672_3_recipes import run_clause_13

resource = "GPIB0::8::INSTR"  # confirme o endereço real
terminacao = "Hi-Z"  # confirme a carga conectada ao gerador
# Edite a lista para coincidir com o roteiro elétrico aprovado.
frequencias_hz = [63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]
niveis_aprovados_vpp = {
    hz: parse_vpp(input(f"Vpp aprovado em {hz} Hz: "), terminacao)
    for hz in frequencias_hz
}
run_clause_13(resource, niveis_aprovados_vpp, terminacao)`
];

export const recipeExplanations = [
    'Cria uma ficha com frequência, nível, terminação e duração para revisar antes de abrir a sessão. O print só exibe os dados; nenhum comando é enviado ao gerador.',
    'Guarda frequência, Vpp, terminação e duração em um dicionário para validar o ponto antes de se conectar ao DS360.',
    'Converte Vp em Vpp e Vrms para uma senoide, depois monta o texto do comando AMPL. A string é apenas mostrada: não configura o equipamento.',
    'Registra a diferença entre o cabo GPIB, que transporta comandos, e o BNC, que conduz o sinal analógico. O exemplo serve como conferência antes da emissão.',
    'Procura os recursos VISA disponíveis e fecha o gerenciador mesmo se houver erro. Depois abre o DS360, consulta a identificação e encerra a sessão com o bloco with.',
    'Configura uma senoide usando frequência, amplitude Vpp, terminação e modo de saída. A emissão continua desligada até a confirmação deliberada do operador.',
    'Este tópico trata de fonte acústica e não programa sinal elétrico no DS360.',
    'Este tópico apenas verifica que a saída está desligada; não gera um estímulo elétrico.',
    'Este tópico trata de campo acústico e não programa sinal elétrico no DS360.',
    'Valida os níveis aprovados por frequência e chama a rotina da cláusula 13 para configurar cada senoide da lista recebida.',
    'Lê o Vpp de referência aprovado e chama a rotina da cláusula 14 para gerar uma senoide de 1 kHz.',
    'Lê o nível aprovado e programa uma senoide contínua de 1 kHz pelo tempo escolhido dentro do intervalo do ensaio.',
    'Converte a lista digitada em níveis Vpp validados e aplica os pontos da cláusula 16, aguardando confirmação entre eles.',
    'Organiza níveis Vpp em grupos identificados e aplica cada ponto a 1 kHz, registrando a qual rodada pertence.',
    'Calcula o nível a partir do limite aprovado e programa bursts de 4 kHz com 800, 8 ou 1 ciclo, cada um disparado uma vez.',
    'Gera um ciclo completo a 8 kHz e semiciclos a 500 Hz. A seleção de polaridade no código precisa corresponder à saída física conectada.',
    'Aplica primeiro a senoide de referência e depois semiciclos de 4 kHz em incrementos de 0,1 dB, pedindo autorização antes de cada pulso.',
    'Calcula o Vpp relativo ao limite aprovado e gera a senoide contínua de 1 kHz durante cinco minutos.',
    'Acrescenta ao CSV a data e os parâmetros comandados de um ponto, para relacionar o estímulo configurado ao registro do ensaio.',
    'Lê um Vpp aprovado, valida a terminação e chama uma rotina reutilizável para gerar a senoide de referência de 1 kHz.',
    'Coleta as frequências e os níveis Vpp do roteiro aprovado e executa a varredura da cláusula 13 com a rotina reutilizável.'
];

export const recipeModes = generatorModes;
