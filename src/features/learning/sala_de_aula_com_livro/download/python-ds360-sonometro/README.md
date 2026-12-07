# Python para automação do gerador DS360

Gere com Python e PyVISA os estímulos elétricos do roteiro aprovado para os ensaios aplicáveis da IEC 61672-3:2013 usando o SRS DS360. As rotinas programam o gerador, pedem confirmação antes de habilitar a saída e registram os sinais comandados em `estimulos_ds360.csv`. O pacote automatiza o gerador; não configura nem avalia o sonômetro.

## Primeira sessão

1. Extraia o ZIP, abra a pasta no VS Code e selecione o interpretador Python 3.10 ou mais recente.
2. Instale o driver da interface GPIB compatível com o VISA da bancada e execute `python -m pip install -r requirements.txt`.
3. Faça uma primeira verificação com uma carga de teste aprovada. Confira o endereço do DS360 no painel, a terminação, a saída física e o adaptador. Consulte a documentação antes de habilitar a saída.
4. Salve o exemplo a seguir como `identificar.py` na mesma pasta dos módulos e execute no terminal com `python identificar.py`.

```python
import pyvisa
from ds360_sine import Ds360

manager = pyvisa.ResourceManager()
try:
    print(manager.list_resources())
finally:
    manager.close()

with Ds360.connect("GPIB0::8::INSTR") as gerador:  # use o endereço confirmado
    print(gerador.query("*IDN?"))
    print(gerador.configure_readbacks())
```

A conexão seleciona a saída analógica, desabilita a emissão e consulta o estado. A preparação de um sinal configura o gerador com a saída desabilitada. Habilite a emissão apenas com a bancada verificada. Pressione Ctrl+C para encerrar uma espera pelo programa. Se perder comunicação, confira o estado da saída no painel.

## Escolha o roteiro

Copie o trecho Python do módulo correspondente no livro para um arquivo ao lado de `ds360_sine.py` e `iec61672_3_recipes.py`. Ajuste o endereço GPIB, o modo de saída, a terminação e os valores conforme a bancada. Para a varredura da cláusula 13, forneça a lista frequência–Vpp na ordem do roteiro aprovado; o código não escolhe pontos com base em classe de sonômetro.

| Cláusula | Estímulo ou estado do DS360 | Função |
| --- | --- | --- |
| 13 | Senoide, frequência e amplitude por ponto | `run_clause_13` |
| 14 | Senoide de referência, 1 kHz | `run_clause_14` |
| 15 | Senoide de referência, 1 kHz por 25 a 35 min | `run_clause_15` |
| 16 | Senoide de 8 kHz, lista de níveis | `run_clause_16` |
| 17 | Senoide de 1 kHz, níveis agrupados por rodada | `run_clause_17` |
| 18 | Bursts de 4 kHz, 800, 8 ou 1 ciclo | `run_clause_18` |
| 19 | Um ciclo a 8 kHz e semiciclos positivos e negativos a 500 Hz | `run_clause_19` |
| 20 | Senoide e semiciclos de 4 kHz em incrementos de 0,1 dB | `run_clause_20` |
| 21 | Senoide de 1 kHz em nível alto, por 5 min | `run_clause_21` |

- Para as listas de nível, use ponto e vírgula como separador. A vírgula decimal é aceita, por exemplo `0,05; 0,10; 0,20`. São apenas exemplos de entrada, não níveis para ensaio.
- O comando `AMPL…VP` recebe tensão de pico a pico. A tensão entregue depende da carga e do modo de saída. Confirme no osciloscópio antes de conectar à entrada de medição.
- O programa dispara um burst único com `*TRG` após configurar `TSRC2`. Para os semiciclos, confirme manualmente a ligação à saída física correspondente e a amplitude entregue. Consultar uma configuração pelo GPIB confirma um valor interno, não a tensão física.
- Na cláusula 20, informe um teto de tensão aprovado. A saída é desabilitada entre os pulsos e o avanço requer nova confirmação do operador.
- A duração dos bursts no CSV é calculada por ciclos/frequência. A duração da senoide registra o intervalo supervisionado pelo programa. Use instrumento apropriado para medir a duração e a amplitude físicas quando o procedimento exigir.

Fontes para conferir os comandos e o roteiro de estímulos: [Manual SRS DS360](https://www.thinksrs.com/downloads/pdfs/manuals/DS360m.pdf) · [IEC 61672-3:2013](https://webstore.iec.ch/en/publication/5710) · [PyVISA](https://pyvisa.readthedocs.io/en/latest/).
