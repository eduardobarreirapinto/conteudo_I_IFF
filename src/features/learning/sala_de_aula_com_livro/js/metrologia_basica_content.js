// Conteúdo autoral desenvolvido a partir dos eixos da ementa e dos materiais
// de fundamentos de Metrologia fornecidos pelo estudante.
export const lessons = [
  {
    title: 'Por que medir?', subtitle: 'Da observação a uma decisão confiável',
    lead: 'Medir transforma uma observação em informação que pode ser comparada, comunicada e usada para decidir.',
    idea: 'Uma medida só ganha sentido quando sabemos qual propriedade foi observada, em que condições e com qual finalidade. Na indústria, no comércio, na ciência e na vida cotidiana, medições coerentes reduzem ambiguidades e tornam resultados comparáveis.',
    formula: 'mensurando + procedimento + referência → resultado interpretável',
    formulaNote: 'Um número isolado não descreve uma medição: grandeza, unidade e contexto fazem parte da informação.',
    example: ['Pergunta: uma chapa atende à espessura especificada de 2,0 mm?', 'Defina a região da chapa, a condição de medição e o instrumento apropriado.', 'Registre a indicação com unidade e informação de incerteza antes de comparar com o requisito.'],
    caution: 'Medir não é simplesmente ler um visor; a definição do que será medido vem primeiro.',
    labTitle: 'A medição começa pela pergunta', labIntro: 'Avance pelas etapas de uma medição e veja quais informações precisam estar definidas antes da leitura.',
    labMeaning: 'Uma decisão confiável depende da cadeia completa de informações, não apenas do instrumento.',
    challenge: 'Duas pessoas medem a espessura da mesma chapa em regiões diferentes. Obtiveram o mesmo mensurando?',
    answer: 'Não necessariamente. A região de interesse deve fazer parte da definição do mensurando.',
    visual: 'sequence', slider: { label: 'Etapa da medição', min: 1, max: 5, step: 1, value: 1 },
    data: [1.98, 2.01, 2.00, 1.99, 2.02], unit: 'mm'
  },
  {
    title: 'Como a metrologia se tornou global', subtitle: 'Padrões comuns permitem comparar resultados',
    lead: 'Comércio, produção e ciência precisam de unidades e referências reconhecidas entre regiões e países.',
    idea: 'Sistemas locais de medida foram importantes durante séculos, mas dificultavam trocas e comparações. A Convenção do Metro, firmada em 1875, organizou a cooperação internacional que sustenta padrões e comparações metrológicas atuais.',
    formula: 'referências compartilhadas → resultados comparáveis → confiança nas trocas',
    formulaNote: 'A harmonização não exige que todos os instrumentos sejam iguais; exige que os resultados se relacionem a referências reconhecidas.',
    example: ['Uma peça produzida no Brasil deve encaixar em um conjunto fabricado em outro país.', 'Dimensões declaradas na mesma unidade reduzem ambiguidades.', 'Padrões, calibrações e comparações sustentam essa equivalência na prática.'],
    caution: 'A mesma unidade escrita em dois relatórios não garante, sozinha, equivalência metrológica.',
    labTitle: 'Da referência local à comparação internacional', labIntro: 'Explore os elos de uma cadeia de confiança: cada etapa aproxima a realização local de uma referência comum.',
    labMeaning: 'A rastreabilidade conecta resultados; cada comparação precisa ter evidências e incertezas associadas.',
    challenge: 'Por que uma especificação de 10 mm deveria significar a mesma dimensão em laboratórios diferentes?',
    answer: 'Porque a unidade e as realizações de referência são relacionadas internacionalmente por padrões e comparações documentadas.',
    visual: 'sequence', slider: { label: 'Elos da comparação', min: 1, max: 5, step: 1, value: 3 },
    data: [9.999, 10.001, 10.000, 9.998, 10.002], unit: 'mm'
  },
  {
    title: 'As áreas da metrologia', subtitle: 'Ciência, indústria e comércio',
    lead: 'A metrologia atende necessidades diferentes, mas compartilha o objetivo de produzir resultados adequados ao uso.',
    idea: 'A metrologia científica desenvolve e realiza padrões; a industrial apoia processos, produtos e equipamentos; a legal trata de medições sob controle regulatório, como certas transações comerciais. As fronteiras podem se complementar.',
    formula: 'científica: referências  |  industrial: processos  |  legal: confiança regulada',
    formulaNote: 'Uma mesma grandeza pode aparecer nas três áreas, com finalidades e responsabilidades distintas.',
    example: ['Um laboratório nacional realiza padrões de massa: metrologia científica.', 'Uma fábrica verifica o torque aplicado em parafusos: metrologia industrial.', 'Uma balança usada em uma venda pode estar sujeita a requisitos de metrologia legal.'],
    caution: 'Classificar pela grandeza (massa, temperatura, comprimento) não basta; observe a finalidade e o contexto.',
    labTitle: 'Qual necessidade está em primeiro plano?', labIntro: 'Selecione a escala de atuação e compare a pergunta metrológica que cada área precisa responder.',
    labMeaning: 'As áreas formam uma rede: padrões sustentam calibrações e requisitos protegem usuários e mercado.',
    challenge: 'A calibração de um termômetro de processo é sempre metrologia científica?',
    answer: 'Não. A finalidade e o nível de atuação determinam se o trabalho se situa na metrologia industrial, científica ou legal.',
    visual: 'sequence', stages: ['Metrologia científica', 'Metrologia industrial', 'Metrologia legal'], slider: { label: 'Área em destaque', min: 1, max: 3, step: 1, value: 2 },
    data: [20.1, 20.0, 20.2, 19.9, 20.1], unit: '°C'
  },
  {
    title: 'A estrutura metrológica', subtitle: 'Cooperação mundial, regional e nacional',
    lead: 'Organizações coordenam unidades, comparações e reconhecimento para que medições circulem com credibilidade.',
    idea: 'A Conferência Geral de Pesos e Medidas (CGPM), o Comitê Internacional (CIPM) e o BIPM compõem a estrutura internacional ligada à Convenção do Metro. Institutos nacionais, organizações regionais como o SIM e acordos de reconhecimento completam a cooperação.',
    formula: 'CGPM → CIPM / BIPM → institutos nacionais → laboratórios e usuários',
    formulaNote: 'O diagrama representa cooperação e responsabilidades, não uma hierarquia administrativa simples.',
    example: ['Um instituto nacional participa de comparações-chave em uma grandeza.', 'Os resultados são publicados na base de comparações do BIPM (KCDB).', 'A evidência contribui para o reconhecimento de capacidades de medição e calibração.'],
    caution: 'Participar de uma organização não torna automaticamente todo resultado equivalente; cada capacidade precisa de evidência.',
    labTitle: 'Percorra a estrutura de reconhecimento', labIntro: 'Avance entre as escalas de cooperação e acompanhe como uma capacidade de medição ganha visibilidade.',
    labMeaning: 'Comparações e publicação de capacidades são elementos de confiança internacional.',
    challenge: 'Qual é a função das comparações-chave?',
    answer: 'Avaliar a equivalência entre resultados de institutos participantes e apoiar a demonstração de capacidades metrológicas.',
    visual: 'structure', slider: { label: 'Nível da estrutura', min: 1, max: 4, step: 1, value: 2 },
    data: [100.02, 100.01, 100.00, 99.99, 100.01], unit: 'kPa'
  },
  {
    title: 'O que é uma medição?', subtitle: 'Grandeza, procedimento, indicação e resultado',
    lead: 'Uma medição é um processo experimental que obtém valores atribuídos a uma grandeza.',
    idea: 'A indicação é o que o sistema apresenta; o resultado de medição é a informação usada para caracterizar o mensurando, normalmente com incerteza. O modelo pode incluir correções, fatores de influência e condições de uso.',
    formula: 'resultado = modelo(indicações, correções, influências)',
    formulaNote: 'O modelo expressa como as grandezas de entrada contribuem para o mensurando.',
    example: ['Mensurando: temperatura do banho no centro, em equilíbrio.', 'Indicação do sensor: 20,14 °C; correção obtida na calibração: +0,03 °C.', 'Resultado corrigido: 20,17 °C, acompanhado da incerteza e das condições relevantes.'],
    caution: 'Indicação e resultado não são sinônimos quando o modelo requer correções ou outras entradas.',
    labTitle: 'Monte o caminho da indicação ao resultado', labIntro: 'Avance pela cadeia de medição. O resultado final depende da definição do mensurando e do modelo adotado.',
    labMeaning: 'A separação entre mensurando, indicação e resultado previne interpretações erradas.',
    challenge: 'O visor indica 20,14 °C. Esse valor é sempre o resultado final?',
    answer: 'Não. Podem ser necessários correção de calibração, modelo e avaliação da incerteza.',
    visual: 'sequence', slider: { label: 'Etapa da cadeia', min: 1, max: 5, step: 1, value: 2 },
    data: [20.14, 20.16, 20.13, 20.15, 20.14], unit: '°C'
  },
  {
    title: 'Grandezas, dimensões e unidades', subtitle: 'Descreva o que se mede e em que escala',
    lead: 'Grandeza é uma propriedade quantificável; unidade é a referência convencional usada para expressar seu valor.',
    idea: 'Comprimento, massa, tempo e temperatura são exemplos de grandezas. Dimensões mostram como grandezas se relacionam; unidades tornam o valor comunicável. Em uma equação coerente, os dois lados devem ter dimensões compatíveis.',
    formula: 'valor da grandeza = valor numérico × unidade',
    formulaNote: '20 mm e 20 m têm o mesmo número, mas representam comprimentos muito diferentes.',
    example: ['Uma área de 25 cm² tem dimensão de comprimento ao quadrado.', 'Como 1 cm = 10⁻² m, então 1 cm² = (10⁻² m)² = 10⁻⁴ m².', 'Logo, 25 cm² = 0,0025 m².'],
    caution: 'Ao converter área ou volume, eleve também o fator de conversão à potência correspondente.',
    labTitle: 'Converta sem perder a dimensão', labIntro: 'Ajuste um comprimento em milímetros e veja seus equivalentes em metro e micrômetro.',
    labMeaning: 'O valor numérico muda quando a unidade muda; a grandeza física permanece a mesma.',
    challenge: 'Quantos metros quadrados há em 2500 mm²?',
    answer: 'Como 1 mm² = 10⁻⁶ m², 2500 mm² = 0,0025 m².',
    visual: 'units', slider: { label: 'Comprimento (mm)', min: 1, max: 100, step: 1, value: 25 },
    data: [24.9, 25.0, 25.1, 25.0, 24.8], unit: 'mm'
  },
  {
    title: 'O Sistema Internacional de Unidades', subtitle: 'Sete unidades de base e uma rede de unidades derivadas',
    lead: 'O SI fornece uma linguagem coerente para expressar resultados de medição em escala mundial.',
    idea: 'As sete unidades de base são metro, quilograma, segundo, ampere, kelvin, mol e candela. Unidades derivadas são construídas a partir delas; algumas recebem nomes especiais, como newton, pascal e joule.',
    formula: '1 N = 1 kg·m·s⁻²  |  1 Pa = 1 N·m⁻²',
    formulaNote: 'As definições modernas do SI se baseiam em valores fixados de constantes da natureza.',
    example: ['Pressão é força dividida por área: Pa = N/m².', 'Substitua N por kg·m/s².', 'A dimensão resultante é kg·m⁻¹·s⁻².'],
    caution: 'O quilograma é a unidade de base do SI para massa; o grama é uma subunidade.',
    labTitle: 'Construa unidades derivadas', labIntro: 'Escolha a combinação dimensional e veja como a unidade derivada se relaciona com as unidades de base.',
    labMeaning: 'As unidades derivadas preservam coerência entre equações e resultados.',
    challenge: 'Qual é a unidade SI de pressão escrita apenas com unidades de base?',
    answer: 'Pa = kg·m⁻¹·s⁻².',
    visual: 'structure', slider: { label: 'Unidade derivada', min: 1, max: 4, step: 1, value: 2 },
    data: [101.2, 101.3, 101.1, 101.2, 101.4], unit: 'kPa'
  },
  {
    title: 'Prefixos e escrita das unidades', subtitle: 'Potências de dez sem ambiguidades',
    lead: 'Prefixos SI expressam múltiplos e submúltiplos decimais de unidades.',
    idea: 'Quilo (k) representa 10³; mili (m), 10⁻³; micro (µ), 10⁻⁶; e nano (n), 10⁻⁹. Símbolos de unidades são sensíveis a maiúsculas e minúsculas, não recebem plural nem ponto final.',
    formula: '1 mm = 10⁻³ m  |  1 µm = 10⁻⁶ m  |  1 km = 10³ m',
    formulaNote: 'A capitalização importa: m é metro; M é o prefixo mega.',
    example: ['Expresse 0,00042 m com prefixo conveniente.', '0,00042 m = 420 µm porque 1 µm = 10⁻⁶ m.', 'Escolha o prefixo para facilitar leitura sem alterar a quantidade física.'],
    caution: 'Não encadeie prefixos: escreva 1 µm, não 1 mµm.',
    labTitle: 'Encontre a escala mais legível', labIntro: 'Mude o valor e compare a escrita em metro, milímetro e micrômetro.',
    labMeaning: 'Prefixos tornam escalas extremas legíveis; a conversão deve preservar o mesmo comprimento.',
    challenge: 'Escreva 0,000006 m usando o prefixo micro.',
    answer: '0,000006 m = 6 µm.',
    visual: 'units', slider: { label: 'Valor (mm)', min: 0.1, max: 10, step: 0.1, value: 2.5 },
    data: [2.48, 2.50, 2.51, 2.49, 2.52], unit: 'mm'
  },
  {
    title: 'Defina o mensurando e o método', subtitle: 'Uma pergunta operacional evita resultados vagos',
    lead: 'O mensurando é a grandeza que se pretende medir, definida com detalhe suficiente para o uso pretendido.',
    idea: 'Estado do objeto, região, instante, condições ambientais e procedimento podem afetar o significado do resultado. Um método descreve como obter e tratar as indicações, inclusive as correções aplicáveis.',
    formula: 'mensurando bem definido = grandeza + objeto + condições relevantes',
    formulaNote: 'A definição depende do propósito: controle de processo, conformidade ou investigação podem pedir detalhes diferentes.',
    example: ['Objetivo: verificar o diâmetro de um eixo para montagem.', 'Defina a seção, orientação, condição térmica e instrumento.', 'Use um procedimento que indique pontos de contato, força e regra de registro.'],
    caution: 'Procedimentos consistentes não compensam um mensurando mal definido.',
    labTitle: 'Complete a especificação da medição', labIntro: 'Avance pelos elementos que transformam “medir o eixo” em uma tarefa reprodutível.',
    labMeaning: 'A definição operacional melhora comparações entre pessoas, momentos e equipamentos.',
    challenge: 'Por que medir o diâmetro em qualquer ponto pode não responder à pergunta de montagem?',
    answer: 'O eixo pode variar ao longo do comprimento; a região funcional precisa ser especificada.',
    visual: 'sequence', slider: { label: 'Elemento definido', min: 1, max: 5, step: 1, value: 2 },
    data: [12.01, 12.00, 11.99, 12.02, 12.01], unit: 'mm'
  },
  {
    title: 'Características dos instrumentos', subtitle: 'Faixa, resolução, sensibilidade e estabilidade',
    lead: 'A escolha do instrumento depende da faixa de uso, do comportamento esperado e da incerteza necessária.',
    idea: 'Faixa descreve limites de operação; resolução é a menor variação indicada ou distinguível; sensibilidade relaciona variação da indicação à variação da grandeza. Estabilidade e repetibilidade também afetam o uso.',
    formula: 'sensibilidade ≈ Δ indicação / Δ entrada',
    formulaNote: 'Resolução não é sinônimo de exatidão nem de incerteza.',
    example: ['Um indicador digital mostra 12,34 mm; seu passo de indicação é 0,01 mm.', 'Isso descreve resolução de indicação, não a proximidade ao valor de referência.', 'Verifique faixa, calibração, condição e adequação à tolerância.'],
    caution: 'Mais casas decimais no visor não garantem menor erro ou menor incerteza.',
    labTitle: 'O visor não conta toda a história', labIntro: 'Explore uma indicação digital e veja o efeito do passo do mostrador diante de uma referência.',
    labMeaning: 'A indicação pode mudar em degraus; a resposta total do sistema exige outras evidências.',
    challenge: 'Um instrumento com resolução de 0,001 mm é necessariamente mais exato que um de 0,01 mm?',
    answer: 'Não. Resolução é apenas uma característica; calibração, estabilidade e incerteza também importam.',
    visual: 'meter', slider: { label: 'Indicação explorada (mm)', min: 11.8, max: 12.2, step: 0.01, value: 12.04 },
    data: [12.03, 12.04, 12.03, 12.05, 12.04], unit: 'mm'
  },
  {
    title: 'Erro, correção e incerteza', subtitle: 'Conceitos diferentes para perguntas diferentes',
    lead: 'Erro descreve a diferença entre um valor medido e um valor de referência; incerteza expressa a dispersão de valores atribuíveis ao mensurando.',
    idea: 'O erro verdadeiro geralmente não é conhecido, pois o valor verdadeiro exato não está disponível. Correção compensa um efeito estimado do erro sistemático. A incerteza não é o erro e não desaparece simplesmente ao aplicar uma correção.',
    formula: 'erro indicado = indicação − referência  |  correção = − erro estimado',
    formulaNote: 'A convenção de sinal deve ser declarada e aplicada com consistência.',
    example: ['Referência: 100,00 kPa; indicação: 99,80 kPa.', 'Erro estimado da indicação: −0,20 kPa.', 'Correção estimada: +0,20 kPa; o resultado corrigido é 100,00 kPa, ainda com incerteza.'],
    caution: 'Não declare “erro zero” apenas porque uma correção foi aplicada.',
    labTitle: 'Corrija sem confundir correção e incerteza', labIntro: 'Mova a indicação em torno da referência e observe o sinal do erro e da correção.',
    labMeaning: 'Corrigir desloca a estimativa; a incerteza descreve o conhecimento que ainda falta.',
    challenge: 'Uma correção de +0,20 kPa garante que o valor corrigido seja exato?',
    answer: 'Não. A correção estima o efeito conhecido; outras fontes e a incerteza da própria correção permanecem.',
    visual: 'correction', slider: { label: 'Indicação (kPa)', min: 99.5, max: 100.5, step: 0.01, value: 99.8 },
    data: [99.79, 99.81, 99.80, 99.78, 99.82], unit: 'kPa'
  },
  {
    title: 'Calibração, verificação e ajuste', subtitle: 'Três atividades que não devem ser confundidas',
    lead: 'Calibração estabelece relação entre padrões e indicações; verificação compara requisitos; ajuste modifica a resposta do instrumento.',
    idea: 'Uma calibração produz informações sobre erros, correções e incertezas. Uma verificação avalia se requisitos especificados foram atendidos. Um ajuste, como zerar ou regular, altera o instrumento e deve ser seguido por nova evidência de desempenho.',
    formula: 'calibrar: caracterizar  |  verificar: comparar com critério  |  ajustar: modificar',
    formulaNote: 'A calibração, por si só, não aprova nem reprova o instrumento.',
    example: ['Calibração: em 10,00 mm, o micrômetro indica 10,02 mm.', 'Verificação: o erro está dentro do limite definido pelo usuário?', 'Ajuste: o usuário altera o zero; depois precisa confirmar o comportamento novamente.'],
    caution: 'O critério de aceitação vem do uso ou de um requisito; não deve ser inventado após ver o resultado.',
    labTitle: 'Identifique a finalidade da atividade', labIntro: 'Percorra o ciclo entre caracterizar, comparar com um requisito e intervir no instrumento.',
    labMeaning: 'Separar as atividades protege a rastreabilidade do estado do equipamento e das decisões tomadas.',
    challenge: 'Um certificado de calibração declara automaticamente o instrumento aprovado?',
    answer: 'Não. A aprovação depende de uma regra de decisão e de requisitos previamente especificados.',
    visual: 'sequence', stages: ['Calibrar', 'Verificar', 'Ajustar'], slider: { label: 'Atividade', min: 1, max: 3, step: 1, value: 1 },
    data: [10.01, 10.02, 10.01, 10.03, 10.02], unit: 'mm'
  },
  {
    title: 'Rastreabilidade metrológica', subtitle: 'Uma cadeia documentada de calibrações',
    lead: 'Rastreabilidade metrológica relaciona um resultado a uma referência por uma cadeia documentada e ininterrupta de calibrações.',
    idea: 'Cada elo contribui para a incerteza e depende de competência técnica, procedimentos e registros adequados. A rastreabilidade é propriedade de um resultado, não um selo automático que um instrumento possui para qualquer uso.',
    formula: 'resultado → calibração → padrão de referência → realização do SI',
    formulaNote: 'Uma cadeia curta ou longa precisa manter evidências, incertezas e referências identificáveis.',
    example: ['Um termômetro de trabalho é calibrado por um laboratório competente.', 'O padrão de trabalho desse laboratório foi calibrado contra uma referência superior.', 'Os certificados e incertezas documentam os elos até a realização da unidade.'],
    caution: 'Ter certificado não basta: verifique escopo, grandeza, faixa, incerteza, condições e validade para o uso.',
    labTitle: 'Siga os elos até a referência', labIntro: 'Aumente o número de elos documentados e acompanhe a relação entre níveis de padrão e incerteza.',
    labMeaning: 'A incerteza de cada comparação participa do conhecimento final do resultado.',
    challenge: 'A rastreabilidade garante que qualquer medição seja adequada ao uso?',
    answer: 'Não. Ela conecta o resultado à referência; a adequação depende também da incerteza e dos requisitos do uso.',
    visual: 'traceability', slider: { label: 'Níveis rastreados', min: 1, max: 5, step: 1, value: 3 },
    data: [20.03, 20.02, 20.04, 20.03, 20.02], unit: '°C'
  },
  {
    title: 'Vocabulário Internacional de Metrologia', subtitle: 'Termos compartilhados para comunicar com precisão',
    lead: 'O VIM organiza definições e notas que ajudam especialistas a usar conceitos metrológicos de maneira consistente.',
    idea: 'Termos como mensurando, resultado de medição, erro, incerteza, calibração, padrão e resolução possuem sentidos técnicos. Usá-los corretamente evita que um relatório pareça dizer mais do que os dados permitem.',
    formula: 'termo definido + contexto + unidade → comunicação inequívoca',
    formulaNote: 'O VIM é vocabulário; não substitui método, norma de competência nem especificação do usuário.',
    example: ['No relatório, diferencie valor medido e valor de referência.', 'Defina a incerteza como informação associada ao resultado, não como “erro máximo conhecido”.', 'Use o termo calibração para a relação entre padrões, indicações e incertezas.'],
    caution: 'O uso informal de “precisão” como sinônimo de exatidão pode esconder a pergunta que realmente precisa ser respondida.',
    labTitle: 'Escolha o conceito que descreve a evidência', labIntro: 'Avance pelos conceitos e conecte cada termo ao tipo de informação que ele expressa.',
    labMeaning: 'Vocabulário comum melhora a leitura crítica de certificados e a comunicação entre equipes.',
    challenge: 'Resolução e incerteza significam a mesma coisa?',
    answer: 'Não. Resolução caracteriza capacidade de distinguir indicações; incerteza caracteriza a dispersão de valores atribuíveis ao mensurando.',
    visual: 'sequence', slider: { label: 'Conceito em foco', min: 1, max: 5, step: 1, value: 1 },
    data: [5.01, 4.99, 5.00, 5.02, 4.98], unit: 'g'
  },
  {
    title: 'Resumir dados: centro e dispersão', subtitle: 'Média, mediana, amplitude e desvio padrão',
    lead: 'Séries de medições repetidas ajudam a descrever o centro e a variação observada sob condições definidas.',
    idea: 'A média usa todos os valores, mas pode ser puxada por extremos; a mediana é mais robusta a valores muito distantes. Amplitude mostra a extensão total; desvio padrão amostral resume a dispersão em torno da média.',
    formula: 'x̄ = Σxᵢ/n  |  s = √[Σ(xᵢ − x̄)²/(n − 1)]',
    formulaNote: 'Desvio padrão descreve dispersão; ainda não é a incerteza completa do resultado.',
    example: ['Leituras: 10,02; 10,01; 9,99; 10,00 mm.', 'A média é 10,005 mm e a amplitude é 0,03 mm.', 'Compare a dispersão com as condições de medição antes de interpretar a série.'],
    caution: 'Poucas repetições descrevem somente o conjunto obtido e podem representar mal a variabilidade futura.',
    labTitle: 'Veja como uma repetição muda a série', labIntro: 'Ajuste o espalhamento das leituras e compare a média com o desvio padrão.',
    labMeaning: 'Duas séries podem ter a mesma média e dispersões diferentes.',
    challenge: 'Se a média ficou estável, isso prova que não há efeitos sistemáticos?',
    answer: 'Não. Repetibilidade descreve variações aleatórias sob condições similares; um desvio constante pode permanecer.',
    visual: 'distribution', slider: { label: 'Espalhamento das leituras', min: 0.5, max: 3, step: 0.1, value: 1 },
    data: [10.02, 10.01, 9.99, 10.00, 10.01], unit: 'mm'
  },
  {
    title: 'Escolher uma medida de centro', subtitle: 'A média certa depende do significado dos dados',
    lead: 'Média aritmética, ponderada, geométrica e harmônica resumem dados de maneiras diferentes.',
    idea: 'A média aritmética é apropriada para somas aditivas. Pesos representam frequências ou participações conhecidas. A geométrica resume fatores multiplicativos; a harmônica é útil para certas taxas e razões. A escolha deve refletir o modelo físico e a pergunta.',
    formula: 'x̄ = Σxᵢ/n  ·  x̄w = Σwᵢxᵢ/Σwᵢ  ·  x̄g = ∛(Πxᵢ)  ·  x̄h = n/Σ(1/xᵢ)',
    formulaNote: 'Médias geométrica e harmônica requerem valores positivos; pesos devem ter interpretação explícita.',
    example: ['Para fatores 2, 4 e 8, a média geométrica é ∛64 = 4.', 'Com pesos 1, 2 e 1, a média ponderada é (2 + 8 + 8)/4 = 4,5.', 'Para velocidades em trechos de igual distância, a média harmônica pode ser mais adequada que a aritmética.'],
    caution: 'Não escolha uma média porque ela é mais fácil de calcular; verifique as unidades e o modelo.',
    labTitle: 'A mesma série, quatro centros', labIntro: 'Alterne a medida de centro e veja como a pergunta muda o valor que representa os dados.',
    labMeaning: 'Nenhuma média é universal: cada uma corresponde a uma relação matemática diferente.',
    challenge: 'Qual é a média geométrica de 2, 4 e 8?', answer: 'A média geométrica é ∛(2·4·8) = ∛64 = 4.',
    visual: 'mean', slider: { label: 'Medida de centro', min: 1, max: 4, step: 1, value: 1 },
    data: [2, 4, 8], unit: 'fator'
  },
  {
    title: 'Comparar dispersão e homogeneidade', subtitle: 'Variância e desvio padrão comparam variação',
    lead: 'Séries com médias semelhantes podem diferir muito na dispersão e, portanto, na utilidade para uma decisão.',
    idea: 'Variância amostral s² e desvio padrão s descrevem dispersão. Para comparar variâncias entre grupos, verifique independência, distribuição e desenho experimental; homogeneidade de variâncias é um pressuposto de alguns métodos, não uma exigência universal da medição.',
    formula: 's² = Σ(xᵢ − x̄)²/(n − 1)  |  s = √s²',
    formulaNote: 'A variância tem unidade ao quadrado; o desvio padrão mantém a unidade original.',
    example: ['Duas séries têm média 10,00 mm.', 'A série A varia cerca de 0,02 mm; a B, cerca de 0,08 mm.', 'A média comum não revela a diferença de espalhamento; compare s, s² e condições.'],
    caution: 'Variâncias diferentes podem refletir uma condição real, um procedimento diferente ou uma alteração do processo.',
    labTitle: 'Duas séries, mesmo centro', labIntro: 'Aumente o espalhamento da segunda série e compare seus desvios padrão e variâncias.',
    labMeaning: 'A dispersão é parte do comportamento observado; investigar suas causas precede uma afirmação de homogeneidade.',
    challenge: 'Se s dobra, o que acontece com a variância?', answer: 'A variância quadruplica, pois s² passa a (2s)² = 4s².',
    visual: 'compareSpread', slider: { label: 'Escala de dispersão da série B', min: 0.5, max: 4, step: 0.1, value: 2 },
    data: [9.98, 10.00, 10.02, 9.99, 10.01], unit: 'mm'
  },
  {
    title: 'Valores atípicos com critério', subtitle: 'Investigar antes de excluir',
    lead: 'Uma observação distante das demais pode indicar erro de registro, uma condição diferente ou uma variação genuína.',
    idea: 'Critérios como Dixon ou Chauvenet podem apoiar uma análise em contextos adequados, mas dependem de pressupostos, tamanho amostral e decisão documentada. Não substituem investigação da causa nem justificam exclusão automática.',
    formula: 'suspeita → verificar registro e condições → aplicar critério apropriado → documentar',
    formulaNote: 'O conjunto original e a justificativa da decisão devem continuar rastreáveis.',
    example: ['Uma série de temperaturas inclui 20,1; 20,2; 20,1; 24,8 °C.', 'Confira caderno, sensor e estabilidade do banho antes de rejeitar 24,8 °C.', 'Se um critério de rejeição for aplicável, registre teste, pressupostos e efeito no resultado.'],
    caution: 'Não elimine valores apenas para reduzir o desvio padrão ou aproximar a média do esperado.',
    labTitle: 'O ponto distante conta uma história?', labIntro: 'Mova a leitura extrema e observe como ela desloca a média; decida quais verificações faria antes de excluí-la.',
    labMeaning: 'O gráfico ajuda a localizar um ponto, mas não revela sozinho sua causa.',
    challenge: 'Um critério estatístico isolado pode provar que uma observação está errada?',
    answer: 'Não. Ele indica compatibilidade com pressupostos estatísticos; a causa e a decisão precisam de avaliação e registro.',
    visual: 'distribution', slider: { label: 'Leitura sob investigação (°C)', min: 19, max: 25, step: 0.1, value: 24.8 },
    data: [20.1, 20.2, 20.1, 19.9, 20.0, 24.8], unit: '°C'
  },
  {
    title: 'Avaliação Tipo A', subtitle: 'Informação estatística de observações repetidas',
    lead: 'Uma avaliação Tipo A de incerteza padrão usa análise estatística de valores obtidos em condições definidas.',
    idea: 'Para n repetições independentes de uma mesma condição, a incerteza padrão da média pode ser estimada por s/√n. Essa expressão descreve a média da série; não deve ser confundida com o desvio padrão de uma leitura individual.',
    formula: 'uₐ(x̄) = s/√n',
    formulaNote: 'O pressuposto de independência e a estabilidade do processo precisam ser considerados.',
    example: ['Cinco leituras produzem s = 0,020 mm.', 'A incerteza padrão da média é 0,020/√5 ≈ 0,0089 mm.', 'Use esse componente no modelo do resultado e combine-o com outras fontes relevantes.'],
    caution: 'Aumentar n reduz s/√n sob as condições do modelo; não remove viés ou instabilidade.',
    labTitle: 'Repetir reduz a incerteza da média?', labIntro: 'Altere o número de leituras e compare o desvio padrão observado com a incerteza padrão da média.',
    labMeaning: 'A incerteza da média diminui com n se o modelo e as condições forem adequados.',
    challenge: 'Se cada leitura tem dispersão 0,02 mm, qual é u da média com n = 4?',
    answer: 'u = s/√n = 0,02/2 = 0,01 mm.',
    visual: 'distribution', slider: { label: 'Número de repetições', min: 2, max: 20, step: 1, value: 5 },
    data: [0.002, -0.006, 0.008, -0.002, -0.002], unit: 'mm'
  },
  {
    title: 'Avaliação Tipo B', subtitle: 'Especificações, certificados e outras informações',
    lead: 'Tipo B usa informações além de uma análise estatística direta de repetições.',
    idea: 'Fontes incluem certificados, resolução, especificações técnicas, dados anteriores e conhecimento sobre condições. A distribuição atribuída deve refletir o que realmente se sabe; uma faixa retangular de semilargura a, por exemplo, leva a u = a/√3.',
    formula: 'faixa retangular ±a  →  u = a/√3',
    formulaNote: 'A escolha da distribuição precisa de justificativa; não é apenas uma opção matemática.',
    example: ['Uma especificação informa erro dentro de ±0,30 °C.', 'Se todos os valores do intervalo forem considerados igualmente plausíveis, use a distribuição retangular.', 'u = 0,30/√3 ≈ 0,173 °C.'],
    caution: 'Não divida uma faixa por √3 sem confirmar que a hipótese retangular é defensável.',
    labTitle: 'Transforme um limite em incerteza padrão', labIntro: 'Mude a semilargura da faixa e acompanhe u sob uma hipótese retangular.',
    labMeaning: 'Uma faixa limitada e uma distribuição triangular produzem conversões diferentes.',
    challenge: 'Uma faixa de ±0,6 unidade com distribuição retangular resulta em qual u?',
    answer: 'u = 0,6/√3 ≈ 0,346 unidade.',
    visual: 'distribution', slider: { label: 'Semilargura da faixa', min: 0.05, max: 1, step: 0.01, value: 0.3 },
    data: [0.2, -0.1, 0.1, 0.0, -0.2], unit: '°C'
  },
  {
    title: 'Orçamento de incerteza', subtitle: 'Reúna fontes relevantes sem contar duas vezes',
    lead: 'Um orçamento explicita as grandezas de entrada, suas incertezas e como cada uma influencia o resultado.',
    idea: 'As fontes podem vir de repetição, calibração, resolução, ambiente, operador e modelo. Liste apenas componentes relevantes para o mensurando, defina unidades compatíveis e evite contabilizar duas vezes o mesmo efeito.',
    formula: 'modelo: y = f(x₁, x₂, …)  |  orçamento: fonte → u → contribuição',
    formulaNote: 'Uma tabela bem feita torna pressupostos e contribuições auditáveis.',
    example: ['Para um termômetro, considere repetibilidade, calibração e resolução.', 'Converta cada componente para incerteza padrão em °C.', 'Registre distribuição, divisor, unidade, sensibilidade e contribuição.'],
    caution: 'Uma fonte ignorada por ser pequena precisa de justificativa, principalmente quando muitas fontes pequenas se acumulam.',
    labTitle: 'Compare as contribuições', labIntro: 'Ajuste a contribuição de calibração e veja como ela pesa no conjunto do orçamento.',
    labMeaning: 'Uma barra maior não significa automaticamente que a fonte está errada; pode indicar onde obter melhor informação.',
    challenge: 'Se duas fontes descrevem a mesma correção de calibração, devemos somar ambas?',
    answer: 'Não sem verificar sobreposição: isso contaria o mesmo efeito duas vezes.',
    visual: 'budget', slider: { label: 'Contribuição da calibração', min: 0.02, max: 0.3, step: 0.01, value: 0.12 },
    data: [0.08, 0.12, 0.05, 0.10, 0.07], unit: 'mV'
  },
  {
    title: 'Combinação e propagação', subtitle: 'Sensibilidade e independência entre componentes',
    lead: 'A incerteza combinada considera como as incertezas das entradas se propagam pelo modelo de medição.',
    idea: 'Para entradas não correlacionadas, a lei de propagação combina contribuições em quadratura: uc²(y) = Σ[ci u(xi)]². O coeficiente de sensibilidade ci é a derivada parcial do modelo em relação à entrada. Correlações exigem termos de covariância.',
    formula: 'uᴄ(y) = √Σ[cᵢ u(xᵢ)]²',
    formulaNote: 'O resultado e os componentes devem usar unidades consistentes; correlação altera a combinação.',
    example: ['Duas contribuições independentes são 0,10 e 0,20 mm.', 'uᴄ = √(0,10² + 0,20²) = 0,224 mm.', 'Não some linearmente, a menos que o modelo ou a regra aplicável exija outra abordagem.'],
    caution: 'Assumir independência sem avaliar causas comuns pode subestimar ou superestimar o resultado.',
    labTitle: 'Observe a soma em quadratura', labIntro: 'Altere uma contribuição e acompanhe a incerteza combinada calculada em tempo real.',
    labMeaning: 'Aumentar uma contribuição eleva uc, mas o efeito depende das demais entradas.',
    challenge: 'Combine u1 = 0,3 e u2 = 0,4, independentes.',
    answer: 'uc = √(0,3² + 0,4²) = 0,5.',
    visual: 'budget', slider: { label: 'Componente u₁', min: 0.05, max: 0.5, step: 0.01, value: 0.3 },
    data: [0.30, 0.40, 0.20, 0.15, 0.25], unit: 'unidade'
  },
  {
    title: 'Incerteza expandida e cobertura', subtitle: 'Uma faixa associada ao resultado',
    lead: 'A incerteza expandida U é obtida multiplicando a incerteza combinada por um fator de abrangência k.',
    idea: 'U = k uc fornece um intervalo associado ao resultado. A interpretação de cobertura depende da distribuição, dos graus de liberdade e do procedimento usado para escolher k. Um valor como k = 2 costuma ser usado em situações justificadas, mas não significa automaticamente 95% em qualquer caso.',
    formula: 'U = k · uᴄ',
    formulaNote: 'Declare o fator e o significado pretendido; não trate “k=2” como regra universal sem pressupostos.',
    example: ['Uma avaliação obteve uc = 0,12 °C.', 'Com k = 2, U = 0,24 °C.', 'Relate o resultado como valor ± U e declare k e a base da cobertura.'],
    caution: 'Incerteza expandida não é um limite absoluto de erro.',
    labTitle: 'Aumente a cobertura pretendida', labIntro: 'Mude k e acompanhe a largura do intervalo em torno do resultado.',
    labMeaning: 'Intervalos mais largos abrangem uma região maior sob as hipóteses adotadas.',
    challenge: 'Se uc = 0,05 mm e k = 2, qual é U?',
    answer: 'U = 2 × 0,05 = 0,10 mm.',
    visual: 'normal', slider: { label: 'Fator de abrangência k', min: 1, max: 3, step: 0.1, value: 2 },
    data: [0.01, -0.02, 0.00, 0.02, -0.01], unit: 'mm'
  },
  {
    title: 'Relate o resultado corretamente', subtitle: 'Unidade, arredondamento e algarismos',
    lead: 'Um resultado legível apresenta valor, unidade e incerteza compatíveis com o uso e com as regras de relato.',
    idea: 'Arredonde a incerteza de modo coerente e apresente o valor medido na mesma casa decimal. Mantenha dígitos adicionais durante o cálculo e arredonde ao final; a unidade deve acompanhar tanto o resultado quanto a incerteza.',
    formula: 'y = (valor ± U) unidade, com k e condições declarados',
    formulaNote: 'Algarismos extras não criam informação; arredondamento prematuro pode distorcer o resultado.',
    example: ['Valor calculado: 20,1748 °C; U calculada: 0,236 °C.', 'Arredonde U para 0,24 °C e o valor para a mesma posição decimal.', 'Relato: (20,17 ± 0,24) °C, k = 2.'],
    caution: 'A forma final precisa permitir reconstruir o sentido e as condições do resultado.',
    labTitle: 'Monte uma declaração de resultado', labIntro: 'Ajuste a incerteza expandida e veja o valor arredondado na mesma casa decimal.',
    labMeaning: 'A escrita explícita reduz a chance de comparar resultados com unidades ou casas incompatíveis.',
    challenge: 'Como apresentar 12,345 mm com U = 0,067 mm, arredondando U para duas casas significativas?',
    answer: 'U ≈ 0,067 mm; o valor acompanha a casa dos milésimos: (12,345 ± 0,067) mm.',
    visual: 'certificate', slider: { label: 'Incerteza expandida', min: 0.01, max: 0.5, step: 0.01, value: 0.24 },
    data: [20.15, 20.17, 20.16, 20.18, 20.17], unit: '°C'
  },
  {
    title: 'Conformidade e regra de decisão', subtitle: 'Decidir com limites e risco explícitos',
    lead: 'Uma declaração de conformidade depende dos limites especificados e da regra usada para considerar a incerteza.',
    idea: 'Comparar apenas o valor medido com a tolerância pode ignorar resultados próximos ao limite. Uma banda de guarda pode reduzir risco de aceitação falsa, mas também pode aumentar rejeições. A regra deve ser acordada, documentada e adequada ao risco.',
    formula: 'limite de aceitação = limite de tolerância − banda de guarda',
    formulaNote: 'A regra adotada determina como a incerteza afeta a decisão de conformidade.',
    example: ['Especificação: 9,90 a 10,10 mm; banda de guarda: 0,02 mm.', 'Com a regra escolhida, a faixa de aceitação fica entre 9,92 e 10,08 mm.', 'Uma leitura de 10,09 mm está no limite especificado, mas fora da faixa de aceitação protegida.'],
    caution: 'Não declare conforme ou não conforme sem identificar requisito e regra de decisão.',
    labTitle: 'Teste um valor perto do limite', labIntro: 'Mova o resultado observado e veja a diferença entre tolerância e faixa de aceitação com banda de guarda.',
    labMeaning: 'Regiões próximas aos limites exigem comunicação clara do risco e da regra aplicada.',
    challenge: 'Uma leitura exatamente no limite superior é sempre aceita?',
    answer: 'Depende do requisito e da regra de decisão acordada; uma banda de guarda pode tornar a faixa de aceitação menor.',
    visual: 'tolerance', slider: { label: 'Valor medido (mm)', min: 9.85, max: 10.15, step: 0.01, value: 10.04 },
    data: [9.98, 10.01, 10.03, 10.00, 10.02], unit: 'mm'
  },
  {
    title: 'Competência e ISO/IEC 17025', subtitle: 'Confiabilidade técnica e evidência documentada',
    lead: 'A ISO/IEC 17025 define requisitos de competência para laboratórios de ensaio e calibração.',
    idea: 'A norma aborda imparcialidade, confidencialidade, pessoal competente, instalações, equipamentos, rastreabilidade, métodos, validade de resultados, controle de dados e relato. O sistema de gestão apoia a consistência técnica; formulários sozinhos não demonstram competência.',
    formula: 'resultado confiável = capacidade técnica + controles + evidências',
    formulaNote: 'Use sempre a edição vigente da norma e o escopo aplicável ao laboratório.',
    example: ['Antes da calibração, confirme método, faixa, equipamento e condições.', 'Registre dados brutos, identificação dos padrões e desvios do procedimento.', 'Revise cálculos e relatório para garantir rastreabilidade do resultado.'],
    caution: 'A acreditação é reconhecida para um escopo definido; não se deve extrapolá-la a atividades fora dele.',
    labTitle: 'Conclua uma verificação de prontidão', labIntro: 'Marque as evidências essenciais para liberar uma calibração simulada.',
    labMeaning: 'Pular um controle pode invalidar a interpretação mesmo que a planilha calcule sem erro.',
    challenge: 'Por que guardar dados brutos se o relatório já tem o resultado final?',
    answer: 'Dados brutos permitem reconstruir, revisar e auditar o resultado e as decisões tomadas.',
    visual: 'checklist', slider: { label: 'Controles documentados', min: 1, max: 6, step: 1, value: 4 },
    data: [1, 1, 0, 1, 1, 0], unit: 'controles'
  },
  {
    title: 'Documentos, auditorias e melhoria', subtitle: 'O sistema de qualidade precisa funcionar no trabalho real',
    lead: 'Procedimentos e registros tornam o trabalho reproduzível; auditorias e ações tratam lacunas de forma sistemática.',
    idea: 'Controle de documentos evita uso de versões obsoletas. Registros demonstram o que ocorreu. Auditorias procuram evidências frente a critérios definidos. Uma não conformidade requer correção e análise de causa; uma ação corretiva busca evitar recorrência e precisa ter eficácia avaliada.',
    formula: 'detectar → conter/corrigir → investigar causa → agir → verificar eficácia',
    formulaNote: 'Uma lista preenchida não substitui evidência de competência, controle e melhoria eficazes.',
    example: ['Uma revisão identifica uma planilha de cálculo obsoleta.', 'Interrompa o uso e avalie resultados emitidos desde a troca da versão.', 'Identifique a causa, corrija os registros pertinentes e confirme que o novo controle impede recorrência.'],
    caution: '“Treinar novamente” não é causa raiz por si só; investigue por que o sistema permitiu o problema.',
    labTitle: 'Feche o ciclo de uma não conformidade', labIntro: 'Selecione os controles realizados e perceba por que uma ação só termina quando sua eficácia é verificada.',
    labMeaning: 'Registros objetivos permitem aprender com desvios e demonstrar que as mudanças funcionaram.',
    challenge: 'Corrigir o arquivo defeituoso é suficiente para encerrar a ação corretiva?',
    answer: 'Não necessariamente. Ainda é preciso avaliar causa, alcance, risco de recorrência e eficácia da ação.',
    visual: 'checklist', slider: { label: 'Etapas do tratamento', min: 1, max: 6, step: 1, value: 3 },
    data: [1, 1, 1, 0, 0, 0], unit: 'etapas'
  },
  {
    title: 'O sistema metrológico brasileiro', subtitle: 'Sinmetro, Conmetro e Inmetro',
    lead: 'A estrutura nacional articula normalização, qualidade e metrologia em apoio à sociedade, ao mercado e à ciência.',
    idea: 'O Sinmetro é o sistema brasileiro de metrologia, normalização e qualidade industrial. O Conmetro é seu conselho normativo; o Inmetro exerce funções executivas e de coordenação, incluindo atividades de metrologia científica e industrial organizadas em diretorias técnicas.',
    formula: 'Sinmetro: sistema  |  Conmetro: conselho  |  Inmetro: atuação executiva e técnica',
    formulaNote: 'A distribuição de atribuições segue a legislação e a estrutura institucional vigente.',
    example: ['Uma necessidade de medição chega ao laboratório ou setor regulado.', 'Padrões nacionais e cooperação técnica apoiam resultados comparáveis.', 'Regras e serviços coordenados ajudam a proteger relações de consumo e produção.'],
    caution: 'Instituições podem ter papéis diferentes; confirme atribuições em fontes oficiais atualizadas.',
    labTitle: 'Localize a função na estrutura nacional', labIntro: 'Explore as camadas do sistema e associe cada uma à sua responsabilidade principal.',
    labMeaning: 'Compreender a estrutura ajuda a localizar serviços, requisitos e instâncias de coordenação.',
    challenge: 'Sinmetro e Inmetro são nomes diferentes para a mesma instituição?',
    answer: 'Não. Sinmetro é o sistema nacional; Inmetro é uma instituição que atua nesse sistema.',
    visual: 'structure', slider: { label: 'Camada em foco', min: 1, max: 4, step: 1, value: 3 },
    data: [1, 2, 2, 3, 3], unit: 'nível'
  },
  {
    title: 'Ambiente, sustentabilidade e medição', subtitle: 'Dados confiáveis apoiam gestão ambiental',
    lead: 'Medições ambientais e de processos sustentáveis precisam de métodos, referências e incertezas apropriadas.',
    idea: 'Temperatura, vazão, concentração e composição de biocombustíveis podem orientar controle, segurança e políticas ambientais. Uma tendência só é comparável se instrumentos, amostragem, método e condições forem conhecidos.',
    formula: 'monitorar → validar dados → interpretar tendência → agir',
    formulaNote: 'A decisão ambiental depende da qualidade da medição e da representatividade da amostra.',
    example: ['Um sensor monitora a temperatura de armazenamento de um biocombustível.', 'Registre a calibração, a localização, o intervalo de amostragem e as condições.', 'Compare períodos somente quando os métodos e as unidades são compatíveis.'],
    caution: 'Uma série longa de dados não corrige um sensor mal posicionado ou um procedimento enviesado.',
    labTitle: 'Encontre uma mudança no monitoramento', labIntro: 'Explore uma série ambiental simplificada e perceba como o intervalo de observação altera a interpretação.',
    labMeaning: 'A resolução temporal e a calibração precisam ser adequadas ao fenômeno acompanhado.',
    challenge: 'Uma mudança de 0,1 °C no sensor prova uma mudança ambiental real?',
    answer: 'Não por si só. Compare a mudança com a incerteza, a estabilidade do sensor e as condições de coleta.',
    visual: 'trend', slider: { label: 'Intensidade da variação', min: 0, max: 10, step: 1, value: 5 },
    data: [22.1, 22.3, 22.0, 22.4, 22.6], unit: '°C'
  },
  {
    title: 'Estudo integrado: calibrar um sensor', subtitle: 'Da pergunta ao relato final',
    lead: 'Uma calibração integra definição do mensurando, padrão, dados, correções, incerteza e comunicação.',
    idea: 'Comece pela faixa e pelo uso. Compare pontos de referência com as indicações, estime erros ou correções, avalie fontes Tipo A e B e construa o resultado com unidade e incerteza. Preserve dados brutos, condições e decisões.',
    formula: 'T = f(indicação, correção)  |  U = k·uᴄ(T)',
    formulaNote: 'Este exemplo didático simplifica a calibração; um serviço real exige método e escopo adequados.',
    example: ['Referências: 0, 10 e 20 °C. Faça três leituras em cada ponto: 0 °C → 0,0; 0,1; 0,1 °C; 10 °C → 10,1; 10,2; 10,2 °C; 20 °C → 20,2; 20,2; 20,3 °C.', 'As médias são 0,067; 10,167; 20,233 °C. Subtraia a referência para obter erros aproximados de +0,067; +0,167; +0,233 °C; as correções têm sinais opostos.', 'Exemplo didático de incerteza em cada ponto: s/√3 ≈ 0,033 °C (Tipo A); certificado com U=0,10 °C e k=2 dá u=0,050 °C; resolução de 0,1 °C com distribuição retangular dá u≈0,029 °C.', 'Supondo independência e coeficientes de sensibilidade unitários, uᶜ≈0,067 °C e, com k=2, U≈0,13 °C. Relate média corrigida ± U, unidade, k, método, condições e identificação.'],
    caution: 'Não extrapole uma correção para fora da faixa calibrada sem justificar o modelo e sua validade.',
    labTitle: 'Explore a curva de calibração', labIntro: 'Mova a temperatura de referência e veja a média indicada, o erro e a correção estimados nos três pontos.',
    labMeaning: 'A curva resume as médias observadas; ela não mostra a faixa de incerteza. Entre pontos e fora da faixa, a validade depende do método.',
    challenge: 'No ponto de referência 10 °C, as leituras são 10,1; 10,2; 10,2 °C. Qual correção estimada pela média?',
    answer: 'A média é 10,167 °C. O erro é cerca de +0,167 °C; a correção estimada é −0,167 °C.',
    visual: 'calibration', slider: { label: 'Temperatura de referência (°C)', min: 0, max: 20, step: 0.5, value: 10 },
    data: [0.0667, 10.1667, 20.2333], unit: '°C'
  },
  {
    title: 'Próximos passos em Metrologia', subtitle: 'Use os fundamentos para aprofundar a prática',
    lead: 'Os conceitos básicos formam uma base para estudar calibrações, incerteza, qualidade e aplicações específicas.',
    idea: 'A ementa que orientou este livro conecta fundamentos, estrutura metrológica mundial e brasileira, SI, VIM, estatística, incerteza, sustentabilidade e ISO/IEC 17025. A partir daqui, cada grandeza requer aprofundamento em métodos e normas próprios.',
    formula: 'perguntar → medir → avaliar evidências → comunicar → melhorar',
    formulaNote: 'A metrologia é uma prática técnica que evolui com referências, tecnologia e necessidades sociais.',
    example: ['Escolha uma grandeza de interesse: massa, temperatura, pressão, dimensão ou som.', 'Defina uma aplicação e identifique requisitos e métodos reconhecidos.', 'Planeje padrões, dados, incerteza, rastreabilidade e forma de comunicar resultados.'],
    caution: 'Este livro apresenta fundamentos; requisitos legais, normativos e técnicos devem ser consultados em suas fontes vigentes.',
    labTitle: 'Monte seu roteiro de estudo', labIntro: 'Selecione o estágio em que está uma medição e descubra qual evidência procurar em seguida.',
    labMeaning: 'Um plano de estudo eficaz parte de uma pergunta real e progride até método, incerteza e comunicação.',
    challenge: 'Qual deve ser o próximo passo antes de comparar uma leitura a um limite?',
    answer: 'Definir mensurando, unidade, método e regra de decisão, além de avaliar a incerteza pertinente.',
    visual: 'sequence', slider: { label: 'Estágio do roteiro', min: 1, max: 5, step: 1, value: 1 },
    data: [1, 2, 3, 4, 5], unit: 'etapa'
  },
  {
    title: 'Materiais de referência desta edição', subtitle: 'Uma trilha autoral orientada pela ementa e pelas apostilas',
    lead: 'Os documentos da disciplina serviram como mapa de assuntos; esta edição reorganiza os conceitos em uma experiência digital com exemplos e dados didáticos próprios.',
    idea: 'A trilha cobre história e conceitos fundamentais, estrutura mundial e nacional, Sistema Internacional de Unidades, VIM, estatística aplicada, incerteza de medição, sustentabilidade e requisitos de competência laboratorial. Gráficos e conjuntos de dados do livro são exemplos originais para aprendizagem; não são certificados nem resultados de calibrações reais.',
    formula: 'material de referência → seleção de temas → explicação autoral → exploração interativa',
    formulaNote: 'A consulta à edição vigente de normas, leis, recomendações e vocabulários oficiais continua indispensável na prática profissional.',
    example: ['A ementa e o plano de aulas organizam os blocos temáticos e suas relações.', 'As apostilas de fundamentos oferecem contexto conceitual e exemplos de aplicação.', 'O livro digital reescreve as explicações, cria exemplos e simulações adequados à leitura interativa.'],
    caution: 'Materiais de 2015–2016 são referências de conteúdo; confirme a atualidade de definições normativas, leis e organizações antes de aplicá-las.',
    labTitle: 'Conecte um tópico à sua fonte', labIntro: 'Avance por uma sequência de seleção e reescrita: a referência inspira o conteúdo sem ser reproduzida como capítulo.',
    labMeaning: 'A distinção entre fonte consultada e material didático novo facilita atualização, atribuição e leitura crítica.',
    challenge: 'Por que o livro não deve tratar uma apostila antiga como substituto de uma norma atual?',
    answer: 'Apostilas são referências educacionais; normas e regulamentos podem mudar e devem ser consultados nas fontes oficiais vigentes.',
    visual: 'sequence', stages: ['Ementa e plano', 'Apostilas de fundamentos', 'Seleção de conceitos', 'Exemplos e dados novos', 'Experiência interativa'],
    slider: { label: 'Etapa de produção', min: 1, max: 5, step: 1, value: 4 },
    data: [1, 2, 3, 4, 5], unit: 'etapa',
    references: [
      'Plano de Aulas_Ementa_Metrologia_2016.pdf',
      'Metrologia_Apostila_Mestrado.pdf',
      'Metrologia_Fundamentos_A5_2015_A.pdf',
      'Metrologia_Fundamentos_Auka2.pdf',
      'Metrologia_Fundamentos_Aula1.pdf',
      'Metrologia_Fundamentos_Aula3.pdf',
      'Mestrado_Aula 4_2015.pdf'
    ]
  }
];

// Galerias de conceitos independentes substituem os antigos diagramas verticais
// que pareciam etapas obrigatórias, mesmo quando descreviam categorias ou relações.
const conceptGalleries = {
  0: {
    title: 'Compare usos da medição', intro: 'Escolha um contexto para ver uma pergunta prática e o tipo de informação que ajuda a respondê-la.',
    cards: [
      { title: 'Produção', summary: 'Verificar dimensões de uma peça.', detail: 'Exemplo: conferir se a espessura de uma chapa está dentro do requisito definido para o produto.' },
      { title: 'Comércio', summary: 'Determinar uma quantidade negociada.', detail: 'Exemplo: uma balança fornece a indicação de massa usada em uma transação comercial.' },
      { title: 'Ciência', summary: 'Observar uma grandeza em um estudo.', detail: 'Exemplo: registrar temperatura e horário para comparar condições experimentais.' }
    ]
  },
  1: {
    title: 'Veja o que torna resultados comparáveis', intro: 'Estes elementos se complementam; o diagrama não representa uma sequência de execução.',
    cards: [
      { title: 'Unidade comum', summary: 'Expressa resultados na mesma escala.', detail: 'Exemplo: declarar dimensões em milímetros permite comparar especificações e peças produzidas em locais diferentes.' },
      { title: 'Referências', summary: 'Realizam unidades com base compartilhada.', detail: 'Padrões e realizações das unidades ajudam a relacionar medições a referências comuns.' },
      { title: 'Comparações', summary: 'Produzem evidência de equivalência.', detail: 'Resultados de comparações documentadas ajudam instituições a avaliar a equivalência de suas medições.' }
    ]
  },
  2: {
    title: 'As três áreas em paralelo', intro: 'Cada cartão apresenta uma finalidade diferente; nenhuma área fica “antes” das outras.',
    cards: [
      { title: 'Metrologia científica', summary: 'Desenvolve e realiza padrões.', detail: 'Exemplo: um instituto nacional realiza padrões de massa e participa de comparações entre institutos.' },
      { title: 'Metrologia industrial', summary: 'Apoia processos, produtos e equipamentos.', detail: 'Exemplo: uma fábrica controla o torque aplicado em parafusos para atender aos requisitos do produto.' },
      { title: 'Metrologia legal', summary: 'Abrange medições sujeitas a controle regulatório.', detail: 'Exemplo: instrumentos usados em certas transações comerciais podem estar sujeitos a requisitos legais.' }
    ]
  },
  3: {
    title: 'Organizações e evidências de reconhecimento', intro: 'Selecione uma organização ou mecanismo para consultar sua função; as relações são institucionais, não etapas de uma medição.',
    cards: [
      { title: 'CGPM', summary: 'Conferência Geral de Pesos e Medidas.', detail: 'É a instância intergovernamental em que os Estados membros tratam de decisões ligadas à Convenção do Metro.' },
      { title: 'CIPM e BIPM', summary: 'Cooperação e apoio técnico internacional.', detail: 'O CIPM promove a cooperação metrológica; o BIPM coordena atividades e infraestrutura internacional previstas na Convenção.' },
      { title: 'Institutos nacionais', summary: 'Mantêm capacidades metrológicas nacionais.', detail: 'Institutos participam de comparações e publicam capacidades reconhecidas em mecanismos como a base KCDB.' },
      { title: 'SIM', summary: 'Cooperação metrológica regional.', detail: 'O Sistema Interamericano de Metrologia apoia a cooperação entre institutos da região.' }
    ]
  },
  4: {
    title: 'Diferencie indicação e resultado', intro: 'Os cartões mostram informações relacionadas, sem sugerir que um único roteiro sirva para toda medição.',
    cards: [
      { title: 'Mensurando', summary: 'Grandeza que se pretende medir.', detail: 'Exemplo: temperatura do banho no centro, em equilíbrio.' },
      { title: 'Indicação', summary: 'Valor apresentado pelo sistema de medição.', detail: 'Exemplo: o sensor indica 20,14 °C.' },
      { title: 'Correção', summary: 'Ajuste aditivo associado ao modelo.', detail: 'Exemplo: a informação de calibração pode fornecer uma correção de +0,03 °C nas condições especificadas.' },
      { title: 'Resultado', summary: 'Valor atribuído ao mensurando com incerteza.', detail: 'Exemplo didático: 20,17 °C, acompanhado da incerteza e das condições relevantes.' }
    ]
  },
  6: {
    title: 'Explore relações entre unidades SI', intro: 'Escolha uma unidade derivada para ver como ela se escreve com unidades de base.',
    cards: [
      { title: 'Hertz (Hz)', summary: 'Frequência.', detail: '1 Hz = 1 s⁻¹: um ciclo por segundo.' },
      { title: 'Newton (N)', summary: 'Força.', detail: '1 N = 1 kg·m·s⁻².' },
      { title: 'Pascal (Pa)', summary: 'Pressão.', detail: '1 Pa = 1 N·m⁻² = 1 kg·m⁻¹·s⁻².' },
      { title: 'Joule (J)', summary: 'Energia.', detail: '1 J = 1 N·m = 1 kg·m²·s⁻².' }
    ]
  },
  8: {
    title: 'Especifique uma medição com clareza', intro: 'Cada cartão destaca uma informação que pode ser necessária para repetir ou interpretar uma medição.',
    cards: [
      { title: 'Objeto e região', summary: 'O que será medido e onde.', detail: 'Exemplo: diâmetro do eixo em uma seção funcional indicada no desenho.' },
      { title: 'Condições', summary: 'Estado e ambiente relevantes.', detail: 'Exemplo: condição térmica, orientação e instante da medição.' },
      { title: 'Método', summary: 'Como obter e tratar indicações.', detail: 'Exemplo: pontos de contato e instrumento usados para medir o diâmetro.' },
      { title: 'Uso do resultado', summary: 'Pergunta respondida pela medição.', detail: 'Exemplo: avaliar uma dimensão para montagem, seguindo o requisito aplicável.' }
    ]
  },
  11: {
    title: 'Compare três atividades distintas', intro: 'Calibração, verificação e ajuste têm propósitos diferentes; não são uma cadeia automática.',
    cards: [
      { title: 'Calibrar', summary: 'Caracterizar relações entre padrões e indicações.', detail: 'Pode produzir erros, correções e incertezas para pontos e condições definidos.' },
      { title: 'Verificar', summary: 'Comparar evidências com um requisito.', detail: 'A decisão depende de limites e de uma regra definidos para o uso.' },
      { title: 'Ajustar', summary: 'Modificar o instrumento.', detail: 'Um ajuste altera o estado do instrumento; novas medições podem ser necessárias para caracterizar seu desempenho.' }
    ]
  },
  12: {
    title: 'Examine evidências da rastreabilidade', intro: 'A rastreabilidade é uma propriedade documentada do resultado; estes elementos ajudam a avaliá-la.',
    cards: [
      { title: 'Resultado', summary: 'Valor atribuído à grandeza.', detail: 'Associe unidade, incerteza e condições relevantes ao uso pretendido.' },
      { title: 'Certificados', summary: 'Documentam relações de calibração.', detail: 'Confira identificação, pontos, incertezas e condições cobertas.' },
      { title: 'Padrões', summary: 'Fornecem referências nas comparações.', detail: 'Cada comparação relevante precisa de evidência e informação de incerteza.' },
      { title: 'Adequação ao uso', summary: 'Depende do requisito e da incerteza.', detail: 'A rastreabilidade não garante por si só que qualquer instrumento seja adequado a qualquer aplicação.' }
    ]
  },
  13: {
    title: 'Distinga termos do vocabulário', intro: 'Selecione um termo para ver uma descrição curta e um exemplo de uso.',
    cards: [
      { title: 'Resolução', summary: 'Menor variação de indicação distinguível.', detail: 'A resolução descreve propriedades da indicação; não equivale à incerteza do resultado.' },
      { title: 'Erro', summary: 'Diferença entre valor medido e referência.', detail: 'Erro é definido em relação a um valor de referência e ao modelo adotado.' },
      { title: 'Correção', summary: 'Compensação aplicada ao resultado.', detail: 'Em um modelo simples, a correção tem sinal oposto ao erro estimado.' },
      { title: 'Incerteza', summary: 'Parâmetro associado à dispersão de valores atribuíveis.', detail: 'A incerteza acompanha o resultado e expressa a qualidade do conhecimento disponível.' }
    ]
  },
  25: {
    title: 'Aspectos de competência em laboratório', intro: 'Explore dimensões diferentes da competência e das evidências; esta galeria não é uma lista de liberação.',
    cards: [
      { title: 'Pessoal', summary: 'Competência para tarefas atribuídas.', detail: 'A competência precisa ser demonstrada para as atividades executadas.' },
      { title: 'Equipamentos', summary: 'Adequação, manutenção e registros.', detail: 'Condição e faixa do equipamento devem ser pertinentes ao método e ao uso.' },
      { title: 'Métodos e dados', summary: 'Execução apropriada e validade dos resultados.', detail: 'Métodos, cálculos e dados precisam de controles que apoiem resultados tecnicamente válidos.' },
      { title: 'Registros', summary: 'Evidências que permitem revisão.', detail: 'Dados brutos e decisões registradas ajudam a reconstruir e revisar resultados.' }
    ]
  },
  26: {
    title: 'Recursos de um sistema de melhoria', intro: 'Selecione um recurso para entender sua função; estes cartões não indicam uma sequência obrigatória.',
    cards: [
      { title: 'Controle de versão', summary: 'Evita o uso inadvertido de documentos obsoletos.', detail: 'Identificação de versão e acesso controlado ajudam a equipe a consultar o documento aplicável.' },
      { title: 'Registros', summary: 'Mostram o que ocorreu.', detail: 'Um registro pode fornecer a evidência para reconstruir uma análise ou auditoria.' },
      { title: 'Análise de causa', summary: 'Investiga condições que contribuíram para um desvio.', detail: 'A investigação deve usar evidências do caso, em vez de se limitar a corrigir o arquivo ou resultado aparente.' },
      { title: 'Eficácia', summary: 'Avalia se a ação tratou a causa.', detail: 'Uma ação corretiva precisa ser acompanhada por evidência compatível com o risco de recorrência.' }
    ]
  },
  27: {
    title: 'Diferencie instituições do sistema brasileiro', intro: 'Os nomes representam funções distintas, não níveis de um fluxo operacional.',
    cards: [
      { title: 'Sinmetro', summary: 'Sistema nacional de metrologia, normalização e qualidade.', detail: 'É a estrutura sistêmica em que atuam organizações com responsabilidades distintas.' },
      { title: 'Conmetro', summary: 'Conselho normativo do sistema.', detail: 'Exerce funções normativas e de orientação no âmbito do Sinmetro.' },
      { title: 'Inmetro', summary: 'Instituição executiva e técnica.', detail: 'Desempenha funções executivas e técnicas previstas no sistema brasileiro.' },
      { title: 'Serviços e laboratórios', summary: 'Atuam em áreas e competências específicas.', detail: 'Serviços de metrologia e avaliação da conformidade atendem necessidades definidas em seus escopos.' }
    ]
  },
  30: {
    title: 'Escolha um caminho de aprofundamento', intro: 'Selecione uma área para encontrar o tipo de estudo que pode ajudar em uma aplicação real.',
    cards: [
      { title: 'Grandeza', summary: 'Massa, temperatura, pressão, dimensão ou som.', detail: 'Procure fundamentos, unidades e comportamento da grandeza que deseja medir.' },
      { title: 'Método', summary: 'Procedimentos e requisitos específicos.', detail: 'Consulte documentos técnicos e normas oficiais pertinentes à aplicação.' },
      { title: 'Dados e análise', summary: 'Estatística, correções e incerteza.', detail: 'Aprofunde ferramentas para tratar dados coerentemente com o modelo de medição.' },
      { title: 'Automação', summary: 'Python e integração de instrumentos.', detail: 'Pratique leitura, análise, visualização e comunicação com instrumentos em ambientes controlados.' }
    ]
  },
  31: {
    title: 'Fontes que apoiam esta edição', intro: 'As referências abaixo são materiais de estudo; consulte fontes oficiais atuais para requisitos normativos.',
    cards: [
      { title: 'Ementa e plano', summary: 'Definem os temas de estudo.', detail: 'Plano de Aulas_Ementa_Metrologia_2016.pdf' },
      { title: 'Apostilas', summary: 'Contextualizam fundamentos metrológicos.', detail: 'Metrologia_Apostila_Mestrado.pdf e materiais de Fundamentos de Metrologia usados na disciplina.' },
      { title: 'Exemplos autorais', summary: 'Dados sintéticos para explorar conceitos.', detail: 'Os exemplos interativos desta edição foram construídos para aprendizagem; não são certificados nem resultados reais.' },
      { title: 'Fontes oficiais', summary: 'Devem ser consultadas para uso profissional.', detail: 'Confirme versões vigentes de normas, leis, vocabulários e requisitos nas fontes oficiais correspondentes.' }
    ]
  }
};

for (const [indexText, gallery] of Object.entries(conceptGalleries)) {
  const lesson = lessons[Number(indexText)];
  if (!lesson) continue;
  lesson.visual = 'concepts';
  lesson.concepts = gallery.cards;
  lesson.labTitle = gallery.title;
  lesson.labIntro = gallery.intro;
}
