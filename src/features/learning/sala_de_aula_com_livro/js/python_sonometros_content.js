export const lessons = [
  {
    title: 'O que a IEC 61672-3 verifica', subtitle: 'Escopo e linguagem correta',
    lead: 'Antes de escrever o primeiro comando, precisamos saber que tipo de evidência este livro ajuda a produzir.',
    idea: 'A IEC 61672-3 descreve ensaios periódicos de sonômetros. Este livro trata da geração elétrica com o DS360 nas cláusulas 13 a 21. Os procedimentos acústicos das cláusulas 10 e 12 e a medição de ruído próprio da cláusula 11 não requerem esses sinais. A configuração, leitura e avaliação do sonômetro ficam fora deste volume.',
    example: 'Antes de programar, transforme cada ponto do procedimento em um conjunto de dados do gerador: forma de onda, frequência em Hz, amplitude aprovada em Vpp e, quando aplicável, número de ciclos e polaridade.',
    signal: 'Planejamento do ensaio', frequency: '—', duration: 'Conforme o procedimento',
    objective: 'Definir o escopo, a edição documental e as responsabilidades antes de conectar o gerador.',
    caution: 'A edição IEC 61672-3:2013 não deve receber automaticamente limites de aceitação retirados de um material didático baseado na edição 2002 da Parte 1. Confira a edição contratual e a documentação aplicável.',
    source: 'IEC 61672-3:2013, escopo e cláusula 22; Curso MNS, slides de referências normativas.'
  },
  {
    title: 'Planeje a automação do gerador', subtitle: 'Nível, carga e duração',
    lead: 'Prepare os parâmetros antes de abrir a sessão GPIB.',
    idea: 'Cada ponto precisa de frequência, amplitude aprovada para a bancada e terminação. Sinais contínuos têm tempo de exposição ou encerramento supervisionado. Bursts têm contagem de ciclos, disparo e indicação da saída física quando a polaridade importa.',
    example: 'Marque um ponto didático como senoide de 1 kHz e 0,20 Vpp, com saída inicialmente desligada. Acrescente a terminação depois de identificar a carga e o adaptador. Para um ensaio real, obtenha os valores do procedimento aprovado.',
    signal: 'Preparação', frequency: '—', duration: 'Estabilização indicada pelo fabricante',
    objective: 'Montar uma ficha dos parâmetros de geração.',
    caution: 'Os limites do DS360 descrevem a fonte. A tensão aplicável à carga e ao adaptador depende do procedimento aprovado.',
    source: 'Manual SRS DS360, seleção de impedância e controle de saída.'
  },
  {
    title: 'Sinal elétrico, nível e unidades', subtitle: 'Vp, Vpp e Vrms',
    lead: 'O DS360 recebe amplitude em Vpp. Distinguir as unidades evita programar um nível diferente do esperado.',
    idea: 'Para uma senoide sem offset, Vpp = 2·Vp e Vrms = Vp/√2. O sufixo remoto VP do DS360 representa tensão de pico a pico. Em ondas não senoidais ou com offset, essas relações simples não se aplicam da mesma forma.',
    example: 'Se o roteiro aprovado especificar 0,10 V de pico para uma senoide, isso corresponde a 0,20 Vpp. O comando remoto de amplitude será AMPL0.20VP. No DS360, o sufixo VP significa Vpp.',
    signal: 'Senoide', frequency: '1 kHz (demonstração)', duration: '—',
    objective: 'Converter Vp em Vpp e programar a amplitude no formato aceito pelo DS360.',
    caution: 'Use os níveis fornecidos pelo roteiro aprovado. O valor exibido na prévia interativa é ilustrativo, não ajusta o gerador real.',
    source: 'Manual SRS DS360, comandos de amplitude e unidades.'
  },
  {
    title: 'A bancada e os dois caminhos', subtitle: 'GPIB comanda; BNC conduz sinal',
    lead: 'O computador não envia o sinal de medição pelo GPIB. Ele configura o gerador; o sinal percorre outro caminho.',
    idea: 'O caminho de controle é computador → interface VISA/GPIB → DS360. O caminho analógico é a saída BNC do DS360 → cabo → carga ou adaptador elétrico aprovado. O GPIB transporta comandos; não conduz a tensão de saída.',
    example: 'Antes de energizar a saída, confira qual BNC está em uso, a carga conectada e o adaptador previsto. Ajuste TERM conforme a carga; em alta impedância, o manual recomenda Hi-Z para cargas acima de 5 kΩ. Confirme modo de saída, blindagem e conectores no manual do gerador.',
    signal: 'Caminho analógico', frequency: 'Conforme o ensaio', duration: '—',
    objective: 'Identificar o caminho de comando e o caminho analógico da saída do DS360.',
    caution: 'Não conecte a saída do gerador a uma entrada desconhecida. Confirme a carga e o adaptador elétrico no procedimento aprovado.',
    source: 'Curso MNS, diagrama de ligação do sistema; IEC 61672-3:2013, método elétrico aplicável.'
  },
  {
    title: 'Comunicação GPIB com PyVISA', subtitle: 'Endereço, recurso e driver',
    lead: 'PyVISA é uma camada de software. A interface física GPIB e seu driver continuam sendo necessários.',
    idea: 'Uma aplicação Python abre um recurso VISA, por exemplo GPIB0::8::INSTR. O endereço 8 é apenas um exemplo: confirme o endereço selecionado no DS360 e o nome da interface instalada no sistema. O DS360 utiliza comandos ASCII próprios; não presuma que sua linguagem seja SCPI.',
    example: 'Primeiro liste os recursos VISA e confira se o endereço aparece. Depois abra o instrumento com timeout limitado, configure terminações de acordo com o manual e consulte uma grandeza simples antes de preparar um ensaio.',
    signal: 'Sem saída habilitada', frequency: '—', duration: 'Timeout limitado',
    objective: 'Distinguir PyVISA, VISA, driver do fabricante, interface GPIB e endereço do DS360.',
    caution: 'Não instale drivers aleatórios na estação de calibração. Use a interface e o driver aprovados pelo laboratório e verifique compatibilidade com o sistema operacional.',
    source: 'Manual SRS DS360, comunicação remota e GPIB; documentação PyVISA.'
  },
  {
    title: 'Seu primeiro programa seguro', subtitle: 'Desligar antes de configurar',
    lead: 'O padrão de segurança é manter a saída desabilitada enquanto se escreve e confere a configuração.',
    idea: 'O programa deve abrir a sessão, enviar o comando que garante a saída desligada, preparar função e parâmetros, consultar o estado quando disponível e encerrar sempre desligando a saída. A habilitação da saída deve ser uma ação deliberada após a conferência da bancada; exceções devem falhar em estado seguro.',
    example: 'Use configure_sine(frequency_hz, amplitude_vpp) para programar e consultar os parâmetros. Habilite a saída em uma etapa separada e desabilite-a no bloco finally. O contexto with também fecha a sessão VISA.',
    signal: 'Senoide segura', frequency: 'Selecionável', duration: '—',
    objective: 'Entender por que configuração e habilitação são etapas separadas.',
    caution: 'A sequência da apostila é exemplo didático. Confirme cada comando, resposta e limite na revisão do manual do DS360 instalada no laboratório.',
    source: 'Manual SRS DS360, comandos OUTE/FUNC/FREQ/AMPL; Curso MNS, operação da bancada.'
  },
  {
    title: 'Escopo do DS360 na cláusula 10', subtitle: 'Cláusula 10 · método acústico',
    lead: 'Este ensaio de verificação usa calibrador acústico; não é um teste elétrico comandado pelo DS360.',
    idea: 'A cláusula 10 envolve uma fonte acústica. O roteiro de geração elétrica passa diretamente para as cláusulas que aplicam sinais pelo DS360.',
    example: 'Marque a cláusula 10 como fora da lista de pontos do gerador.',
    signal: 'Calibrador acústico', frequency: 'Conforme calibrador', duration: 'Fora deste volume',
    objective: 'Separar a verificação acústica do trabalho elétrico do DS360.',
    caution: 'Mantenha a saída do DS360 desligada.',
    source: 'IEC 61672-3:2013, cláusula 10.'
  },
  {
    title: 'Saída desabilitada no ensaio de ruído próprio', subtitle: 'Cláusula 11 · entrada terminada',
    lead: 'A cláusula 11 não requer injeção de sinal pelo DS360.',
    idea: 'Este tópico mostra como confirmar por GPIB que a saída está desabilitada. A terminação da entrada e o procedimento de ruído próprio são tratados fora deste volume.',
    example: 'Envie OUTE0 e consulte OUTE?. A resposta 0 confirma o estado desabilitado da saída analógica.',
    signal: 'Saída do gerador desabilitada', frequency: 'Sem sinal de ensaio', duration: 'Conforme manual e estabilidade',
    objective: 'Confirmar por GPIB que o gerador não injeta estímulo.',
    caution: 'Saída desabilitada não define a terminação elétrica usada no procedimento.',
    source: 'IEC 61672-3:2013, cláusula 11.2.'
  },
  {
    title: 'Escopo do DS360 na cláusula 12', subtitle: 'Cláusula 12 · não é o ensaio elétrico',
    lead: 'A cláusula 12 verifica ponderações acústicas e requer campo sonoro ou método acústico especificado.',
    idea: 'A cláusula 12 trata da resposta acústica. A geração elétrica deste livro começa na cláusula 13.',
    example: 'Identifique a cláusula 12 como fora da lista de estímulos do DS360.',
    signal: 'Campo sonoro controlado', frequency: '—', duration: 'Fora deste volume',
    objective: 'Reconhecer quando o DS360 não é a fonte apropriada para o ensaio.',
    caution: 'Mantenha a saída do DS360 desligada.',
    source: 'IEC 61672-3:2013, cláusula 12.'
  },
  {
    title: 'Gerar senoides nas frequências do roteiro', subtitle: 'Cláusula 13 · frequência e nível por ponto',
    lead: 'O DS360 percorre uma lista de frequências e níveis Vpp preparada antes da sessão.',
    idea: 'O programa recebe os pares frequência–Vpp já aprovados no roteiro controlado e gera uma senoide em cada ponto. A rotina não escolhe frequências nem calcula níveis de ensaio: ela executa a lista recebida.',
    example: 'Prepare uma lista ordenada, por exemplo 63 Hz, 125 Hz, 250 Hz, 500 Hz, 1 kHz, 2 kHz, 4 kHz e 8 kHz. Para cada frequência, associe o Vpp aprovado e a duração prevista. Adapte a lista ao roteiro em uso.',
    signal: 'Senoide por ponto', frequency: 'Lista do roteiro aprovado', duration: 'Janela programada por ponto',
    objective: 'Automatizar frequências e amplitudes sem embutir decisões técnicas dentro do código.',
    caution: 'Use somente a tabela Vpp aprovada para a bancada. Confira carga, terminação e limites do DS360 antes da emissão.',
    source: 'IEC 61672-3:2013, cláusula 13; manual SRS DS360.'
  },
  {
    title: 'Gerar a senoide de referência', subtitle: 'Cláusula 14 · saída em 1 kHz',
    lead: 'Este ponto automatiza a geração de uma senoide de referência a 1 kHz.',
    idea: 'O código programa frequência e amplitude aprovadas, consulta os parâmetros enviados e habilita a saída somente após a confirmação do operador.',
    example: 'Prepare a senoide, consulte FREQ? e AMPL?VP e habilite a saída. Encerre a emissão antes de alterar cabos ou parâmetros.',
    signal: 'Senoide estável', frequency: '1 kHz', duration: 'Encerramento pelo operador',
    objective: 'Aplicar uma senoide de referência em 1 kHz com desligamento controlado.',
    caution: 'Determine a amplitude elétrica aprovada antes de rodar o exemplo.',
    source: 'IEC 61672-3:2013, cláusula 14.'
  },
  {
    title: 'Gerar senoide contínua temporizada', subtitle: 'Cláusula 15 · 1 kHz por 25 a 35 minutos',
    lead: 'Programe a senoide de referência e controle a duração da emissão pelo código.',
    idea: 'A automação mantém frequência e nível constantes pelo intervalo definido no procedimento. Para o roteiro desta cláusula, o tempo fica entre 25 e 35 minutos.',
    example: 'Com a saída habilitada e supervisionada, inicie o temporizador. Mantenha o mesmo ponto do DS360 durante todo o intervalo e registre início e duração da aplicação.',
    signal: 'Senoide contínua', frequency: '1 kHz', duration: '25–35 min',
    objective: 'Construir um controle de tempo que preserve a configuração e produza registros auditáveis.',
    caution: 'Não interrompa o sinal inadvertidamente durante o intervalo. Planeje parada de emergência; não deixe uma saída habilitada sem supervisão.',
    source: 'IEC 61672-3:2013, cláusula 15.'
  },
  {
    title: 'Percorrer níveis em 8 kHz', subtitle: 'Cláusula 16 · lista Vpp do roteiro',
    lead: 'O código percorre uma lista de níveis Vpp aprovados usando uma senoide de 8 kHz.',
    idea: 'O programa usa uma lista de amplitudes para reproduzir os trechos do roteiro, inclusive regiões com passos de 5 dB e 1 dB. A sequência, os pontos iniciais e as fronteiras vêm do procedimento aprovado.',
    example: 'O programa percorre os Vpp na ordem recebida. A lista pode conter trechos de 5 dB e 1 dB, mas os pontos iniciais e os limites devem ser informados pelo roteiro aprovado.',
    signal: 'Senoide em níveis escalonados', frequency: '8 kHz', duration: 'Aguardar estabilidade a cada nível',
    objective: 'Gerar e registrar uma sequência de níveis sem extrapolar os limites do instrumento.',
    caution: 'Confira todos os níveis e os limites elétricos da bancada antes de habilitar a saída.',
    source: 'IEC 61672-3:2013, cláusula 16; manual SRS DS360.'
  },
  {
    title: 'Aplicar grupos de níveis em 1 kHz', subtitle: 'Cláusula 17 · listas por rodada',
    lead: 'O DS360 mantém 1 kHz e percorre grupos de amplitudes aprovadas.',
    idea: 'Organize os pontos em grupos identificados pelo procedimento. O gerador repete a mesma frequência contínua e troca a tensão com a saída desligada entre os pontos.',
    example: 'Guarde grupos como “rodada 1” e “rodada 2”, cada um com sua lista em Vpp na ordem aprovada. Registre o grupo junto ao valor aplicado.',
    signal: 'Senoide escalonada', frequency: '1 kHz', duration: 'Aguardar após cada mudança',
    objective: 'Programar e registrar grupos de níveis em 1 kHz.',
    caution: 'Consulte o procedimento para obter as listas de tensões de cada grupo.',
    source: 'IEC 61672-3:2013, cláusula 17.'
  },
  {
    title: 'Bursts de tom', subtitle: 'Cláusula 18 · duração em ciclos',
    lead: 'Burst é uma senoide limitada no tempo; duração, fase de início e repetição importam.',
    idea: 'O ensaio usa bursts de senoide de 4 kHz, com início e fim em cruzamentos por zero. As durações de 200 ms, 2 ms e 0,25 ms correspondem a 800, 8 e 1 ciclo, respectivamente. Controle a contagem com BCNT, habilite o burst com MENA e use TSRC e *TRG para o disparo único.',
    example: 'Para uma rodada de burst único, configure tipo BURST, fonte SINGLE e contagem de ciclos. 200 ms × 4 kHz = 800 ciclos; 2 ms × 4 kHz = 8 ciclos; 0,25 ms × 4 kHz = 1 ciclo. A taxa RCNT precisa permanecer ao menos um ciclo acima de BCNT conforme a regra do gerador.',
    signal: 'Burst senoidal com cruzamento por zero', frequency: '4 kHz', duration: '200 ms, 2 ms ou 0,25 ms',
    objective: 'Programar o burst pelo número de ciclos e executar um disparo único.',
    caution: 'O *TRG exige TSRC=2 (SINGLE). Confirme a forma de onda e a fase com osciloscópio e supervisione a saída antes do ensaio.',
    source: 'IEC 61672-3:2013, cláusula 18; manual DS360, remote programming 4.13–4.15 e operação 3.13–3.16.'
  },
  {
    title: 'Gerar ciclo completo e semiciclos', subtitle: 'Cláusula 19 · frequência, duração e polaridade',
    lead: 'Programe um ciclo completo e semiciclos isolados com as frequências e polaridades previstas.',
    idea: 'A sequência de sinais contém um ciclo completo de 8 kHz e semiciclos positivo e negativo de 500 Hz, com início em zero. O nível aprovado depende da referência elétrica do método. Use BCNT1 para o ciclo inteiro e BCNT.5 para o semiciclo. A polaridade é determinada pela ligação física.',
    example: 'Um ciclo de 8 kHz dura 125 µs; configure BCNT1. Um semiciclo de 500 Hz dura 1 ms; configure BCNT.5. Para o semiciclo positivo use a saída positiva do gerador; para o negativo, a saída negativa. Verifique a ligação e o alinhamento com osciloscópio.',
    signal: 'Ciclo completo / semiciclo', frequency: '8 kHz e 500 Hz', previewFrequency: 500, duration: '125 µs e 1 ms de evento',
    objective: 'Programar um ciclo completo e dois semiciclos com as polaridades previstas.',
    caution: 'O DS360 define a polaridade do meio ciclo pela saída física +/−; o programa não troca o conector por você. Verifique cabos, referência comum, impedância e forma no osciloscópio. VP no comando significa Vpp.',
    source: 'IEC 61672-3:2013, cláusula 19; manual DS360, operação 3.15 e remote programming 4.15.'
  },
  {
    title: 'Gerar senoide e pulsos em 4 kHz', subtitle: 'Cláusula 20 · nível e polaridade',
    lead: 'O código configura a senoide de referência e aplica semiciclos positivos e negativos em incrementos controlados.',
    idea: 'Comece com uma senoide contínua de 4 kHz. Em seguida, aplique semiciclos positivos e negativos com incrementos de 0,1 dB até o encerramento autorizado pelo operador ou pelo limite aprovado.',
    example: 'O DS360 possui burst especial de meio ciclo. Configure BCNT.5, calcule cada Vpp a partir do limite superior documentado e faça os passos de 0,1 dB. Use as saídas positiva e negativa para as duas polaridades. O operador interrompe a sequência quando surgir sobrecarga.',
    signal: 'Senoide e meios ciclos com incrementos', frequency: '4 kHz', duration: 'Semiciclo de 125 µs por ponto',
    objective: 'Gerar a senoide contínua e os semiciclos de 4 kHz em passos de 0,1 dB.',
    caution: 'O DS360 documenta burst de meio ciclo por BCNT.5; a polaridade vem da saída física positiva/negativa. O programa não seleciona o conector nem valida o nível aplicado. Comprove cabos, amplitude e forma no osciloscópio antes do ensaio.',
    source: 'IEC 61672-3:2013, cláusula 20; manual DS360, operação 3.15 e remote programming 4.15.'
  },
  {
    title: 'Gerar senoide temporizada em nível alto', subtitle: 'Cláusula 21 · 1 kHz por 5 minutos',
    lead: 'Programe o nível definido no roteiro e mantenha a senoide de 1 kHz por cinco minutos.',
    idea: 'Programe uma senoide de 1 kHz em 1 dB abaixo do limite elétrico de referência aprovado para esse ponto. Mantenha a emissão por cinco minutos.',
    example: 'Automatize o temporizador e os registros de início/fim. O nível “1 dB abaixo” deve ser informado pelo roteiro aprovado, não codificado como valor universal.',
    signal: 'Senoide contínua em nível alto', frequency: '1 kHz', duration: '5 min',
    objective: 'Executar exposição temporizada com indicação de estado e desligamento seguro.',
    caution: 'A supervisão da bancada e o desligamento de emergência são obrigatórios. Não mantenha saída habilitada após cancelamento, falha do programa ou perda de comunicação.',
    source: 'IEC 61672-3:2013, cláusula 21.'
  },
  {
    title: 'Registre os sinais aplicados', subtitle: 'Cláusula 22 · rastreabilidade do estímulo',
    lead: 'Um registro do DS360 permite reconstruir quais sinais o programa gerou.',
    idea: 'Guarde a cláusula, o horário, os comandos relevantes e os parâmetros de geração. Separe esse histórico da avaliação do sonômetro e do relatório metrológico.',
    example: 'Salve em CSV o horário UTC, frequência em Hz, amplitude programada em Vpp, modo de emissão, duração e polaridade quando aplicável.',
    signal: 'Histórico do estímulo DS360', frequency: 'Por ponto', duration: 'Data/hora de cada etapa',
    objective: 'Criar um registro reproduzível da geração elétrica.',
    caution: 'Não gere um certificado automático nem uma decisão de conformidade sem critérios, revisão técnica e aprovação do laboratório.',
    source: 'IEC 61672-3:2013, cláusula 22.'
  },
  {
    title: 'Construindo um roteiro automatizado', subtitle: 'Um passo por vez, revisão humana',
    lead: 'A automação mais segura prepara o próximo ponto, mostra o que vai acontecer e exige confirmação.',
    idea: 'Antes de executar, valide todos os pontos do roteiro. Para cada um, configure a fonte com a saída desligada, consulte os parâmetros, confirme a bancada, aplique o sinal e desligue a saída antes do próximo ponto.',
    example: 'Na lista de pontos, separe frequência, Vpp, terminação e duração. Um lote de bursts precisa também de ciclos e da ligação física correspondente.',
    signal: 'Senoide por ponto', frequency: 'Lista de procedimento', duration: 'Temporização explícita',
    objective: 'Automatizar a ordem dos pontos e garantir a finalização de cada emissão.',
    caution: 'A versão interativa deste livro não se conecta à bancada. Hardware real requer validação independente, revisão de risco e autorização do responsável técnico.',
    source: 'Projeto didático com base nos estímulos das cláusulas 13–21 da IEC 61672-3:2013.'
  },
  {
    title: 'Projeto final: varredura de resposta elétrica', subtitle: 'Integração do processo',
    lead: 'Reúna a lista de frequências e amplitudes, o controle do DS360 e a temporização da emissão.',
    idea: 'O projeto final percorre frequências discretas da cláusula 13. Em cada ponto, prepara o gerador com saída desligada, consulta os parâmetros, habilita, aguarda a duração programada e desabilita. As amplitudes vêm da tabela aprovada.',
    example: 'Comece em uma única frequência e use carga de teste aprovada. Confirme comandos, unidades e forma com um osciloscópio ou voltímetro apropriado. Depois amplie a lista de frequências e amplitudes conforme o roteiro elétrico aprovado.',
    signal: 'Senoide programada', frequency: 'Varredura por oitavas', duration: 'Janela programada por ponto',
    objective: 'Criar um fluxo reproduzível sem esconder a decisão humana ou os limites da fonte.',
    caution: 'Uma demonstração bem-sucedida não comprova conformidade com IEC nem valida o equipamento, o adaptador ou o procedimento.',
    source: 'IEC 61672-3:2013, cláusula 13; manual do DS360.'
  }
];
