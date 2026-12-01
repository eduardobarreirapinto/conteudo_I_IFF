const slide = (eyebrow, title, html) => ({ eyebrow, title, html });

export const statisticsLessons = {
  "estatistica-inicio": { title: "O que é Estatística?", pages: [
    slide("IDEIA 1 · APRENDER COM INFORMAÇÕES", "Dados são pistas sobre o mundo", `
      <p>Imagine que queremos escolher um jogo para a turma. Cada pessoa dá uma resposta. Essas respostas são <strong>dados</strong>: pequenas pistas que podemos organizar para entender melhor a situação.</p>
      <p>Estatística é o conjunto de ideias que nos ajuda a <strong>perguntar, coletar, organizar, resumir e interpretar dados</strong>. Ela aparece na saúde, no esporte, na escola, no clima e em muitas decisões do dia a dia.</p>
      <div class="stat-example"><strong>História pequena:</strong> três pessoas escolheram maçã, duas escolheram banana e uma escolheu manga. Contando os votos, maçã foi a mais escolhida neste grupo.</div>
      <p>Repare: contamos o que aconteceu. Ainda não sabemos o que todas as pessoas da cidade escolheriam.</p>`),
    slide("IDEIA 2 · DUAS TAREFAS DIFERENTES", "Descrever e estimar", `
      <p><strong>Estatística descritiva</strong> organiza o grupo que observamos. Uma tabela com seis votos descreve exatamente aquelas seis respostas.</p>
      <p><strong>Estatística inferencial</strong> usa uma amostra para estimar algo sobre um grupo maior. É como olhar algumas peças de um saco para ter uma ideia das cores de todas as peças.</p>
      <div class="stat-note"><strong>Uma estimativa é uma pista, não uma certeza.</strong> Ela fica melhor quando a amostra foi escolhida com cuidado e a dúvida é explicada.</div>
      <p>O computador soma rápido. Ele não consegue consertar uma pergunta confusa ou uma amostra injusta sem a nossa ajuda.</p>`),
    slide("PARE E EXPLIQUE", "O que os dados dizem?", `
      <p>Seis estudantes votaram nas frutas: maçã, banana, maçã, manga, maçã e banana.</p>
      <ol class="stat-steps"><li>Qual fruta teve mais votos?</li><li>Quantos votos foram contados?</li><li>Podemos afirmar que toda a escola prefere maçã?</li></ol>
      <details class="stat-answer"><summary>Ver uma resposta possível</summary><p>Maçã teve 3 votos e foram contadas 6 respostas. Não sabemos o que toda a escola prefere: só conhecemos as respostas desse pequeno grupo.</p></details>
      <p class="stat-takeaway">Boa Estatística explica o que foi descoberto e o limite da descoberta.</p>`)
  ]},

  "perguntas-dados": { title: "Transformar curiosidade em pergunta", pages: [
    slide("ANTES DE CONTAR", "Escolha uma pergunta clara", `
      <p>Uma pesquisa começa com uma curiosidade. “Como está a escola?” é grande demais: pode falar do prédio, das aulas, do recreio ou de outra coisa.</p>
      <p>Uma pergunta clara diz <strong>o que queremos saber</strong>, <strong>de quem</strong> e, quando faz diferença, <strong>em que período</strong>.</p>
      <div class="stat-example"><strong>Curiosidade:</strong> as filas parecem longas.<br><strong>Pergunta:</strong> quantos minutos os estudantes esperam na fila do almoço nesta terça-feira?</div>
      <p>Agora sabemos quem observar, o que medir e quando fazer a observação.</p>`),
    slide("TORNE A RESPOSTA OBSERVÁVEL", "Conte, classifique ou meça", `
      <p>A resposta precisa poder ser anotada. Podemos contar livros emprestados, classificar o transporte usado ou medir o tempo de espera.</p>
      <ul class="stat-list"><li><strong>Contar:</strong> quantos livros foram lidos?</li><li><strong>Classificar:</strong> qual meio de transporte foi usado?</li><li><strong>Medir:</strong> quantos minutos durou a viagem?</li></ul>
      <p>Se medimos tempo, combinamos a unidade, como minutos. Se perguntamos uma preferência, usamos opções que as pessoas entendam do mesmo jeito.</p>
      <div class="stat-note">Definir palavras e unidades evita comparar respostas diferentes como se fossem iguais.</div>`),
    slide("MINI MISSÃO", "Melhore a pergunta", `
      <p>Alguém pergunta: “Os alunos gostam de ler?”</p>
      <ol class="stat-steps"><li>Qual grupo de alunos?</li><li>Quais respostas mostram diferentes níveis de preferência?</li><li>Qual período está sendo considerado?</li></ol>
      <details class="stat-answer"><summary>Ver um exemplo melhor</summary><p>“Quanto você gosta de ler?” pode oferecer “nada, pouco, mais ou menos, muito”. Isso mede preferência. “Quantos livros você leu em maio?” é outra pergunta e mede uma contagem. Uma pessoa pode gostar muito de ler e ter lido poucos livros por falta de tempo ou acesso.</p></details>
      <p>Não existe uma única pergunta perfeita. Ela precisa combinar com a decisão que queremos tomar.</p>`)
  ]},

  "populacao-amostra": { title: "População, amostra e estimativa", pages: [
    slide("QUEM QUEREMOS CONHECER?", "População é o grupo inteiro", `
      <p><strong>População</strong> é o conjunto completo sobre o qual queremos aprender. Pode ser uma multidão, uma turma, todos os parafusos de uma caixa ou todas as lâmpadas de um lote.</p>
      <div class="stat-example"><strong>Pergunta:</strong> qual é o tempo de viagem dos estudantes desta turma?<br><strong>População:</strong> todos os estudantes desta turma.</div>
      <p>Definir o grupo primeiro impede que a pergunta mude de tamanho sem percebermos.</p>`),
    slide("OBSERVAR UMA PARTE", "Amostra é uma parte do grupo", `
      <p><strong>Amostra</strong> é a parte da população que conseguimos observar. Às vezes perguntamos a todo mundo; isso é um <strong>censo</strong>. Outras vezes, medir tudo custa tempo, dinheiro ou até destrói o objeto testado.</p>
      <p>Para conhecer o sabor de uma panela de sopa, mexemos e provamos uma colher. A colher é uma amostra: pode ser útil se a sopa foi misturada.</p>
      <div class="stat-note">Uma amostra ajuda a estimar o grupo. Ela não transforma algumas respostas em certeza sobre cada pessoa.</div>`),
    slide("ESCOLHA COM CUIDADO", "Uma amostra precisa representar", `
      <p>Se perguntamos só aos amigos do time de basquete qual é o esporte favorito da escola, talvez tenhamos muitos fãs de basquete. Isso é um possível <strong>viés</strong>.</p>
      <p>Um sorteio entre a lista de estudantes pode dar a cada pessoa uma chance de ser escolhida. Se há séries diferentes, podemos sortear em cada série.</p>
      <p>Uma amostra maior costuma trazer mais informação, mas <strong>ser grande não corrige uma escolha injusta</strong>. Cem respostas do mesmo grupo ainda podem deixar muita gente de fora.</p>`),
    slide("ESTIMAR COM HONESTIDADE", "Toda amostra deixa alguma dúvida", `
      <p>Se perguntamos a 30 estudantes, talvez as respostas mudem um pouco se sortearmos outros 30. Essa diferença é normal na amostragem.</p>
      <p>Conte quantas pessoas responderam, como foram escolhidas e quem não conseguiu participar. Uma estimativa deve vir acompanhada desses detalhes.</p>
      <p><strong>Desafio:</strong> queremos estimar o tempo de tela da escola. Por que cinco amigos talvez não bastem? Pense em quem mais deveria ter chance de participar.</p>
      <details class="stat-answer"><summary>Conferir uma resposta possível</summary><p>Amigos podem ter hábitos parecidos e não representar outras turmas. Uma opção melhor é sortear estudantes de diferentes turmas e informar quantas respostas foram obtidas. Mesmo assim, algumas pessoas podem não responder.</p></details>
      <div class="stat-interactive" data-stat-widget="sampling"></div>`),
    slide("PESQUISA OU EXPERIMENTO?", "Escolher pessoas não é o mesmo que sortear tratamentos", `
      <p>Numa <strong>pesquisa</strong>, observamos e perguntamos sem decidir qual condição cada pessoa receberá. Num <strong>experimento</strong>, quem pesquisa distribui condições ou tratamentos para comparar seus efeitos.</p>
      <div class="stat-example"><strong>Pesquisa:</strong> perguntar quanto tempo as pessoas dormiram.<br><strong>Experimento:</strong> distribuir um método de estudo entre grupos e comparar os resultados, com cuidado e consentimento.</div>
      <p>Sortear participantes pode ajudar a escolher uma amostra. Sortear quem recebe cada tratamento é outra etapa, usada em certos experimentos. Uma não substitui a outra.</p>`)
  ]},

  "tipos-dados": { title: "Tipos de dados", pages: [
    slide("PRIMEIRO: QUE TIPO DE RESPOSTA?", "Categorias e números", `
      <p>Algumas respostas são <strong>categorias</strong>: cor favorita, meio de transporte ou tipo de material. Outras são <strong>quantidades</strong>: número de livros, altura ou tempo.</p>
      <table class="stat-table"><caption>Olhe para a resposta</caption><thead><tr><th>Resposta</th><th>Tipo</th><th>Exemplo</th></tr></thead><tbody><tr><th>Cor favorita</th><td>Categoria</td><td>azul</td></tr><tr><th>Tamanho de camisa</th><td>Categoria em ordem</td><td>P, M, G</td></tr><tr><th>Livros lidos</th><td>Contagem</td><td>3 livros</td></tr><tr><th>Altura</th><td>Medida</td><td>1,42 m</td></tr></tbody></table>
      <p>Mesmo que uma categoria use números, como o número de uma camisa, isso não quer dizer que possamos somá-la como uma quantidade.</p>`),
    slide("CONTAR OU MEDIR?", "Contagens e medidas", `
      <p><strong>Contagem</strong> responde “quantos?”. Em geral, contamos itens inteiros: 0, 1, 2 livros. <strong>Medida</strong> responde “quanto?”. Comprimentos e tempos podem ter casas decimais, dependendo do instrumento.</p>
      <p>Uma medida não fica automaticamente exata só porque escrevemos muitos dígitos. Se o relógio mostra segundos inteiros, não sabemos o décimo de segundo.</p>
      <div class="stat-example">“3 estudantes” é uma contagem. “3,2 minutos” é uma medida de tempo. A unidade faz parte do dado.</div>`),
    slide("COMBINE TIPO E PERGUNTA", "A conta precisa fazer sentido", `
      <p>Faz sentido achar a porcentagem de pessoas que escolheram cada fruta. Não faz sentido calcular a “média” das cores codificadas como 1, 2 e 3: os códigos são etiquetas.</p>
      <p>Para comparar alturas, média ou mediana podem fazer sentido, desde que saibamos quem foi medido.</p>
      <p><strong>Pratique:</strong> classifique meio de transporte, número de irmãos, temperatura e satisfação “baixa, média, alta”.</p>
      <details class="stat-answer"><summary>Conferir</summary><p>Meio de transporte: categoria. Número de irmãos: contagem. Temperatura: medida. Satisfação “baixa, média, alta”: categoria ordenada.</p></details>`),
    slide("UMA TABELA TEM UNIDADES", "Quem ou o que representa cada linha?", `
      <p>A <strong>unidade observacional</strong> é a pessoa, o objeto ou o momento sobre o qual anotamos informações. Cada coluna guarda uma <strong>variável</strong>; cada célula contém um <strong>valor</strong>.</p>
      <table class="stat-table"><caption>Exemplo fictício: uma linha por estudante</caption><thead><tr><th>Unidade</th><th>Fruta preferida</th><th>Livros lidos em maio</th></tr></thead><tbody><tr><th>Estudante A</th><td>Maçã</td><td>0</td></tr><tr><th>Estudante B</th><td>Banana</td><td>2</td></tr><tr><th>Estudante C</th><td>Sem resposta</td><td>—</td></tr></tbody></table>
      <p>Zero é um valor: a pessoa informou que leu zero livros. O traço aqui indica que não temos resposta; não devemos trocar ausência por zero.</p>`)
  ]},

  "coleta-etica": { title: "Coleta responsável e perguntas justas", pages: [
    slide("UM PLANO ANTES DA PESQUISA", "Decida o que será anotado", `
      <p>Antes de coletar, anote a pergunta, o grupo, o lugar, o período e o jeito de registrar respostas. Assim, duas pessoas seguindo o plano fazem a tarefa do mesmo modo.</p>
      <p>Se medimos altura, usamos a mesma unidade e a mesma posição. Se contamos atrasos, definimos o que conta como atraso.</p>
      <div class="stat-example"><strong>Variável:</strong> tempo de espera no refeitório.<br><strong>Registro:</strong> minutos, arredondados ao minuto.<br><strong>Momento:</strong> três dias, no mesmo horário.</div>`),
    slide("PERGUNTE SEM EMPURRAR", "A pergunta não deve sugerir resposta", `
      <p>“Você também acha que o recreio devia ser maior?” já empurra a pessoa a concordar. “Quantos minutos de recreio você gostaria de ter?” é mais neutra, mas ainda precisa de opções claras.</p>
      <p>Evite juntar duas perguntas. “Você gostou da aula e do material?” pode receber um “sim” mesmo quando a pessoa gostou de apenas uma parte.</p>
      <ul class="stat-list"><li>Use palavras simples.</li><li>Ofereça opções que não se sobreponham.</li><li>Teste a pergunta com uma pessoa.</li></ul>`),
    slide("CUIDADO COM AS PESSOAS", "Privacidade faz parte do método", `
      <p>Peça apenas as informações necessárias. Se nomes não ajudam a responder à pergunta, não os colete. Explique para que a pesquisa serve e quem verá os resultados.</p>
      <p>Dados sobre saúde, dinheiro, endereço e vida pessoal precisam de cuidado especial. Nunca publique respostas que permitam reconhecer alguém sem autorização adequada.</p>
      <div class="stat-note">Uma pesquisa bem feita respeita as pessoas. Guardar menos dados pessoais também reduz o risco de exposição.</div>`),
    slide("PARE E REVISE", "Quem ficou de fora?", `
      <p>Uma pesquisa pergunta “qual lanche você comprou hoje?” apenas a quem está na fila da cantina. Quem pode estar faltando?</p>
      <details class="stat-answer"><summary>Ver uma análise</summary><p>Estudantes que trouxeram lanche de casa, não compram ou estão em outro local podem ficar de fora. Esse local combina melhor com quem compra na cantina do que com toda a escola.</p></details>
      <p>Antes de confiar nos resultados, pergunte: quem respondeu, quem ficou de fora e quem decidiu participar?</p>`)
  ]},

  "frequencias-percentuais": { title: "Tabelas, frequências e porcentagens", pages: [
    slide("CONTAR AS RESPOSTAS", "Frequência é quantas vezes aparece", `
      <p>Frequência absoluta é a contagem de cada resposta. Em seis votos: maçã, banana, maçã, manga, maçã, banana, organizamos assim:</p>
      <table class="stat-table"><caption>Votos de seis pessoas</caption><thead><tr><th>Fruta</th><th>Votos</th></tr></thead><tbody><tr><th>Maçã</th><td>3</td></tr><tr><th>Banana</th><td>2</td></tr><tr><th>Manga</th><td>1</td></tr><tr><th>Total</th><td>6</td></tr></tbody></table>
      <p>Somar as linhas dá 6, o número de respostas. Essa verificação simples encontra muitos erros de contagem.</p>`),
    slide("TRANSFORMAR EM PARTE DO TOTAL", "Porcentagem significa por cem", `
      <p>A <strong>frequência relativa</strong> é a parte do total escrita como fração: frequência ÷ total. Para transformá-la em porcentagem, multiplicamos por 100.</p>
      <div class="stat-formula">frequência relativa = quantidade ÷ total<br>porcentagem = frequência relativa × 100</div>
      <p>Maçã: <strong>3/6 = 0,5 = 50%</strong>. Banana: 2/6 ≈ 0,333 = <strong>33,3%</strong>. Manga: 1/6 ≈ 0,167 = <strong>16,7%</strong>.</p>
      <p>As porcentagens arredondadas somam aproximadamente 100%. Um restinho pode aparecer por causa do arredondamento.</p>`),
    slide("A BASE IMPORTA", "Porcentagem de quê?", `
      <p>Quatro “sim” entre cinco pessoas são 80%. Quatro “sim” entre vinte pessoas são 20%. A quantidade positiva é igual, mas o total mudou.</p>
      <p>A esse total chamamos <strong>denominador</strong>: é o número pelo qual dividimos. Ao mostrar uma porcentagem, diga também quantas pessoas ou objetos foram contados.</p>
      <div class="stat-note">“80% disseram sim” fica mais claro como “4 de 5 pessoas (80%) disseram sim”.</div>`),
    slide("EXERCÍCIO RESOLVIDO", "Confira a tabela", `
      <p>Uma caixa tem 12 peças: 6 vermelhas, 3 azuis e 3 amarelas. Que parte é azul?</p>
      <details class="stat-answer"><summary>Ver a resolução</summary><p>São 3 de 12: frequência relativa = 3/12 = 0,25. Em porcentagem, 0,25 × 100 = <strong>25%</strong>. Confira: 6 + 3 + 3 = 12.</p></details>
      <p>Na próxima vez que vir uma porcentagem, procure o total. Sem ele, a comparação pode parecer outra.</p>`)
  ]},

  "graficos": { title: "Gráficos: barras, histograma e linhas", pages: [
    slide("CATEGORIAS", "Gráfico de barras compara grupos", `
      <p>Uma barra representa uma categoria. A barra maior mostra uma contagem maior. As barras ficam separadas porque maçã e banana são nomes diferentes.</p>
      <figure class="stat-figure"><svg viewBox="0 0 360 190" role="img" aria-labelledby="bar-title bar-desc"><title id="bar-title">Votos de frutas</title><desc id="bar-desc">Maçã tem três votos, banana dois e manga um. O eixo de contagem começa em zero.</desc><line x1="50" y1="150" x2="345" y2="150" stroke="#56647b" stroke-width="2"/><line x1="50" y1="25" x2="50" y2="150" stroke="#56647b" stroke-width="2"/><g stroke="#d8deea"><line x1="50" y1="108" x2="345" y2="108"/><line x1="50" y1="66" x2="345" y2="66"/><line x1="50" y1="25" x2="345" y2="25"/></g><g fill="#514cc4"><rect x="80" y="25" width="48" height="125" rx="5"/><rect x="170" y="66" width="48" height="84" rx="5"/><rect x="260" y="108" width="48" height="42" rx="5"/></g><g fill="#344155" font-family="Arial" font-size="13" text-anchor="middle"><text x="104" y="170">Maçã</text><text x="194" y="170">Banana</text><text x="284" y="170">Manga</text><text x="195" y="188" font-size="11">Fruta</text></g><g fill="#344155" font-family="Arial" font-size="12" text-anchor="end"><text x="43" y="154">0</text><text x="43" y="112">1</text><text x="43" y="70">2</text><text x="43" y="29">3</text></g><text x="54" y="18" fill="#344155" font-family="Arial" font-size="11">Votos</text></svg><figcaption>Três maçãs, duas bananas e uma manga. Compare as barras a partir do zero.</figcaption></figure>
      <p>Escreva um título, identifique os eixos e informe a unidade quando existir.</p>`),
    slide("VALORES NUMÉRICOS AGRUPADOS", "Histograma mostra o espalhamento", `
      <p>Um histograma agrupa medidas em faixas. Considere estes tempos de espera, em minutos: 1, 2, 3, 4, 5, 5, 7, 8, 11 e 13.</p>
      <p>Usaremos faixas da mesma largura: <strong>[0, 5)</strong>, <strong>[5, 10)</strong> e <strong>[10, 15)</strong>. A notação [0, 5) inclui 0, mas não inclui 5; assim, o valor 5 entra apenas na faixa seguinte.</p>
      <figure class="stat-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="hist-title hist-desc"><title id="hist-title">Histograma de tempos de espera</title><desc id="hist-desc">Dez tempos em minutos: quatro entre zero e menos de cinco, quatro entre cinco e menos de dez e dois entre dez e menos de quinze. As três faixas têm a mesma largura.</desc><line x1="54" y1="160" x2="340" y2="160" stroke="#56647b" stroke-width="2"/><line x1="54" y1="25" x2="54" y2="160" stroke="#56647b" stroke-width="2"/><g stroke="#d8deea"><line x1="54" y1="92" x2="340" y2="92"/><line x1="54" y1="25" x2="340" y2="25"/></g><g fill="#514cc4" stroke="#fff" stroke-width="2"><rect x="55" y="25" width="94" height="135"/><rect x="149" y="25" width="94" height="135"/><rect x="243" y="92" width="95" height="68"/></g><g fill="#344155" font-family="Arial" font-size="12" text-anchor="middle"><text x="102" y="179">[0, 5)</text><text x="196" y="179">[5, 10)</text><text x="290" y="179">[10, 15)</text></g><g fill="#344155" font-family="Arial" font-size="12" text-anchor="end"><text x="47" y="164">0</text><text x="47" y="96">2</text><text x="47" y="29">4</text></g><text x="195" y="204" fill="#344155" font-family="Arial" font-size="12" text-anchor="middle">Tempo (minutos)</text><text x="15" y="95" fill="#344155" font-family="Arial" font-size="11" text-anchor="middle" transform="rotate(-90 15 95)">Contagem</text></svg><figcaption>Contagens: 4, 4 e 2. Como as faixas têm a mesma largura, comparamos suas alturas diretamente.</figcaption></figure>
      <p>As barras encostam porque as faixas continuam uma à outra. A altura indica a contagem em cada faixa.</p>`),
    slide("DADOS AO LONGO DO TEMPO", "Gráfico de linhas mostra mudanças", `
      <p>Um gráfico de linhas liga medidas registradas em momentos ordenados. É útil para ver como a temperatura muda durante o dia ou como uma planta cresce semana a semana.</p>
      <figure class="stat-figure"><svg viewBox="0 0 360 210" role="img" aria-labelledby="line-title line-desc"><title id="line-title">Temperatura observada em cinco dias</title><desc id="line-desc">As temperaturas foram 18, 20, 21, 19 e 23 graus nos dias de segunda a sexta. A temperatura caiu um pouco na quinta e subiu na sexta.</desc><line x1="50" y1="155" x2="340" y2="155" stroke="#56647b" stroke-width="2"/><line x1="50" y1="25" x2="50" y2="155" stroke="#56647b" stroke-width="2"/><g stroke="#d8deea"><line x1="50" y1="122" x2="340" y2="122"/><line x1="50" y1="89" x2="340" y2="89"/><line x1="50" y1="56" x2="340" y2="56"/><line x1="50" y1="25" x2="340" y2="25"/></g><polyline points="70,122 135,100 200,89 265,111 330,67" fill="none" stroke="#e59a32" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g fill="#514cc4" stroke="#fff" stroke-width="2"><circle cx="70" cy="122" r="6"/><circle cx="135" cy="100" r="6"/><circle cx="200" cy="89" r="6"/><circle cx="265" cy="111" r="6"/><circle cx="330" cy="67" r="6"/></g><g fill="#344155" font-family="Arial" font-size="11" text-anchor="middle"><text x="70" y="174">Seg</text><text x="135" y="174">Ter</text><text x="200" y="174">Qua</text><text x="265" y="174">Qui</text><text x="330" y="174">Sex</text></g><g fill="#344155" font-family="Arial" font-size="11" text-anchor="end"><text x="43" y="159">15</text><text x="43" y="126">18</text><text x="43" y="93">21</text><text x="43" y="60">24</text></g><text x="195" y="200" fill="#344155" font-family="Arial" font-size="12" text-anchor="middle">Dia</text><text x="13" y="90" fill="#344155" font-family="Arial" font-size="10" text-anchor="middle" transform="rotate(-90 13 90)">Temperatura (°C)</text></svg><figcaption>18 °C, 20 °C, 21 °C, 19 °C e 23 °C de segunda a sexta.</figcaption></figure>
      <p>A linha liga os momentos observados. Sozinha, ela não diz o que causou a mudança nem garante o que acontecerá depois.</p>
      <div class="stat-note">Barras: compare categorias. Histograma: observe números agrupados. Linha: acompanhe uma medida no tempo.</div>`),
    slide("ESCOLHA O GRÁFICO", "Desenho e pergunta precisam combinar", `
      <p>Para comparar meios de transporte, use barras. Para ver como alturas se distribuem, use um histograma. Para acompanhar chuva em cada mês, use uma linha.</p>
      <p><strong>Pratique:</strong> qual gráfico combina com esporte favorito, minutos de exercício por dia durante uma semana e pesos de frutos de uma colheita?</p>
      <details class="stat-answer"><summary>Conferir escolhas possíveis</summary><p>Esporte favorito: barras. Minutos por dia ao longo da semana: linha. Pesos dos frutos: histograma.</p></details>
      <p>Um gráfico bonito que não combina com os dados pode confundir. Escolha primeiro a pergunta e o tipo de resposta.</p>`)
  ]},

  "interpretar-graficos": { title: "Ler gráficos com cuidado", pages: [
    slide("ANTES DE OLHAR AS BARRAS", "Leia título, eixos e unidades", `
      <p>Um gráfico é como uma frase visual. O título diz o assunto; os eixos dizem o que está sendo comparado; a unidade explica se falamos de pessoas, reais, metros ou minutos.</p>
      <ul class="stat-list"><li>Qual grupo foi medido?</li><li>Em que período?</li><li>Qual é a unidade?</li><li>Quantas observações existem?</li></ul>
      <p>Procure também de onde vieram os dados e se alguma resposta ficou faltando.</p>`),
    slide("O EIXO PODE MUDAR A IMPRESSÃO", "Confira onde a escala começa", `
      <p>Imagine uma barra de valor 98 e outra de valor 100. Se o desenho começa em zero, elas parecem quase do mesmo tamanho. Se o eixo começa em 97, a diferença pode parecer enorme.</p>
      <p>Em gráficos de barras, começar o eixo numérico em zero costuma ajudar a comparar os comprimentos. Se uma escala foi cortada, isso precisa ficar muito claro.</p>
      <div class="stat-note">Não olhe só o desenho. Leia os números marcados no eixo.</div>`),
    slide("TENTE ENCONTRAR O QUE FALTA", "Um gráfico não conta tudo", `
      <p>Um gráfico de vendas pode não dizer quantas lojas participaram, se os preços mudaram ou se a estação do ano foi diferente.</p>
      <p>Isso não torna o gráfico inútil. Só significa que precisamos de mais informações antes de explicar o motivo.</p>
      <p><strong>Pratique:</strong> um time tem mais pontos no gráfico do campeonato. O que você precisa conferir antes de dizer que ele é melhor?</p>
      <details class="stat-answer"><summary>Conferir</summary><p>Confira quantas partidas cada time jogou, contra quem, se as regras foram as mesmas e se as barras cobrem o mesmo período.</p></details>`)
  ]},

  "media": { title: "Média: repartir igualmente", pages: [
    slide("UMA IDEIA DE PARTILHA", "A média divide igualmente", `
      <p>Imagine três potes com 2, 4 e 6 sementes. Se juntarmos tudo e repartirmos igualmente, cada pote fica com 4 sementes. Essa quantidade repartida é a <strong>média</strong>.</p>
      <p>Somamos os valores e dividimos pela quantidade: <strong>(2 + 4 + 6) ÷ 3 = 4</strong>.</p>
      <p>A média pode não ser um dos valores da lista. Ela é o ponto de equilíbrio da soma.</p>`),
    slide("EXEMPLO PASSO A PASSO", "Notas: 2, 3, 3, 4 e 8", `
      <ol class="stat-steps"><li>Some: 2 + 3 + 3 + 4 + 8 = 20.</li><li>Conte: há 5 notas.</li><li>Divida: 20 ÷ 5 = 4.</li></ol>
      <div class="stat-formula">média = soma dos valores ÷ quantidade de valores</div>
      <p>A média é 4. É como se o total fosse repartido igualmente por cinco estudantes.</p>`),
    slide("UM VALOR DISTANTE PODE PUXAR", "A média sente os extremos", `
      <p>Na lista 2, 3, 3, 4 e 8, a média é 4. Se trocamos 8 por 18, a soma vira 30 e a média sobe para 6.</p>
      <p>O 18 está longe dos outros e puxa a média para cima. Isso pode ser útil quando o total repartido importa, mas talvez não represente a pessoa “do meio”.</p>
      <div class="stat-note">Não apague um valor só porque é diferente. Verifique se é erro de registro ou se realmente aconteceu.</div>`),
    slide("EXERCÍCIO", "Encontre a média dos livros", `
      <p>Quatro pessoas leram 1, 2, 2 e 7 livros. Qual é a média de livros lidos?</p>
      <details class="stat-answer"><summary>Ver a resolução</summary><p>1 + 2 + 2 + 7 = 12. Há quatro pessoas: 12 ÷ 4 = <strong>3 livros por pessoa, em média</strong>.</p></details>
      <p>Isso não quer dizer que alguém leu exatamente três livros. A média resume o grupo.</p>`)
  ]},

  "mediana-moda": { title: "Mediana e moda", pages: [
    slide("O VALOR DO MEIO", "A mediana precisa de ordem", `
      <p>A <strong>mediana</strong> é o valor que fica no meio quando ordenamos os dados.</p>
      <div class="stat-example">Lista: 2, 3, 3, 4, 8. O número do meio é 3: há dois valores antes e dois depois.</div>
      <p>Se a lista tiver uma quantidade par, ficam dois números centrais. Calculamos o meio entre eles.</p>`),
    slide("QUANTIDADE PAR", "Faça o meio entre os dois centrais", `
      <p>Na lista 2, 4, 6 e 8, os dois valores centrais são 4 e 6. O meio é (4 + 6) ÷ 2 = <strong>5</strong>.</p>
      <p>A mediana é 5, mesmo sem haver um 5 na lista. Primeiro coloque os números em ordem; senão, pode escolher os valores centrais errados.</p>
      <div class="stat-note">A mediana divide a lista ordenada em duas metades, contando quantos valores há de cada lado.</div>`),
    slide("O MAIS COMUM", "Moda é o que mais aparece", `
      <p>Na lista 2, 3, 3, 4, 8, o 3 aparece mais vezes. Então a moda é 3.</p>
      <p>Uma lista pode ter duas modas empatadas. Se todos os valores aparecem a mesma quantidade de vezes, pode não haver uma moda única.</p>
      <p>A moda também serve para categorias: se azul foi a cor mais votada, azul é a moda.</p>`),
    slide("A MEDIANA E VALORES EXTREMOS", "Um valor distante muda pouco a mediana", `
      <p>Para 1, 2, 2, 3 e 100, a média é 21,6, mas a mediana continua sendo 2. O 100 puxa a média; não tira o número central do lugar.</p>
      <p>Por isso, a mediana pode descrever melhor um grupo com valores muito distantes. Ela não é sempre a melhor: escolha conforme a pergunta.</p>
      <p><strong>Exercício rápido:</strong> em 4, 4, 5, 7, 20, encontre mediana, moda e média.</p>
      <details class="stat-answer"><summary>Conferir</summary><p>A mediana é 5, a moda é 4 e a média é 8. As três resumem o mesmo grupo de jeitos diferentes.</p></details>
      <div class="stat-interactive" data-stat-widget="outlier"></div>`)
  ]},

  "escolher-resumo": { title: "Qual medida usar?", pages: [
    slide("TRÊS PERGUNTAS DIFERENTES", "Centro não é uma coisa só", `
      <p>Média, mediana e moda tentam resumir o centro, mas fazem trabalhos diferentes.</p>
      <table class="stat-table"><caption>Compare as perguntas</caption><thead><tr><th>Medida</th><th>Pense nela como</th><th>O que influencia mais?</th></tr></thead><tbody><tr><th>Média</th><td>repartição igual</td><td>cada valor</td></tr><tr><th>Mediana</th><td>valor do meio</td><td>ordem dos valores</td></tr><tr><th>Moda</th><td>resposta mais comum</td><td>frequência</td></tr></tbody></table>
      <p>A tabela não escolhe por nós. Ela ajuda a ver qual resumo combina com a pergunta.</p>`),
    slide("UM EXEMPLO DE SALÁRIOS", "A pergunta muda o resumo", `
      <p>Em uma equipe, nove salários são 2 mil reais e um é 20 mil. A média é 3,8 mil, mas ninguém recebe esse valor. A mediana é 2 mil e descreve melhor o salário central desta equipe.</p>
      <p>Se a pergunta for “quanto a equipe paga ao todo por pessoa, em média?”, a média continua importante, pois usa todos os valores.</p>
      <div class="stat-note">Não existe medida boa em qualquer situação. Explique por que escolheu uma.</div>`),
    slide("ESCOLHA E JUSTIFIQUE", "Diga o que o número responde", `
      <p>Para descobrir a fruta mais escolhida, a moda é natural. Para repartir igualmente o total de pontos, use a média. Para encontrar a resposta central numa lista ordenada, use a mediana.</p>
      <details class="stat-answer"><summary>Confira as escolhas</summary><p>Fruta mais votada: moda. Média de livros por estudante: média. Tempo central de espera com uma espera muito longa: a mediana pode representar melhor, mas informe também a variação.</p></details>
      <p>“A média é 4” fica mais útil quando explicamos o que esse 4 significa.</p>`)
  ]},

  "variabilidade": { title: "Amplitude, quartis e intervalo interquartil", pages: [
    slide("O CENTRO NÃO MOSTRA TUDO", "Os dados podem estar juntinhos ou espalhados", `
      <p>Dois grupos podem ter a mesma média e parecer diferentes.</p>
      <div class="stat-example">Grupo A: 4, 5, 6, 7. Grupo B: 1, 2, 8, 11. Ambos têm média 5,5, mas o grupo B é mais espalhado.</div>
      <p>Uma medida de centro mostra onde os dados se equilibram. Uma medida de variação mostra se ficam juntos ou distantes.</p>
      <div class="stat-interactive" data-stat-widget="spread"></div>`),
    slide("A DISTÂNCIA ENTRE AS PONTAS", "Amplitude é máximo menos mínimo", `
      <p>Na lista 2, 3, 4, 5, 7, 8, 9 e 10, o maior é 10 e o menor é 2. A amplitude é 10 − 2 = <strong>8</strong>.</p>
      <p>É fácil de calcular, mas olha só para as duas pontas. Um único valor muito diferente pode deixá-la grande.</p>
      <div class="stat-note">Se os dados são minutos, a amplitude também é em minutos.</div>`),
    slide("QUARTIS: QUATRO PARTES", "Observe o meio dos dados", `
      <p>Ordene os valores. Nesta aula, achamos Q1 e Q3 calculando a mediana de cada metade. Se a lista tem quantidade ímpar, deixamos a mediana geral de fora ao separar as duas metades:</p>
      <ol class="stat-steps"><li>Metade de baixo: 2, 3, 4, 5. Q1 = (3 + 4) ÷ 2 = 3,5.</li><li>Metade de cima: 7, 8, 9, 10. Q3 = (8 + 9) ÷ 2 = 8,5.</li><li>Intervalo interquartil: Q3 − Q1 = 8,5 − 3,5 = 5.</li></ol>
      <p>O intervalo <strong>[Q1, Q3]</strong> vai do primeiro ao terceiro quartil e resume a metade central. Sua largura é a <strong>amplitude interquartil</strong>: Q3 − Q1.</p>
      <div class="stat-example">Na lista ímpar 1, 2, 3, 4, 20, a mediana 3 fica de fora: Q1 = 1,5 e Q3 = 12.</div>`),
    slide("UMA OBSERVAÇÃO IMPORTANTE", "Programas podem usar regras diferentes", `
      <p>Há mais de uma regra para calcular quartis, especialmente quando há poucos dados. Usaremos a regra de separar as metades e, numa lista ímpar, deixar a mediana geral de fora. Um programa pode usar outro método.</p>
      <p>Não significa necessariamente que alguém errou. Ao comparar resultados, confira o método e a lista original.</p>
      <p><strong>Exercício:</strong> para 1, 2, 3, 4 e 20, encontre amplitude e amplitude interquartil.</p>
      <details class="stat-answer"><summary>Conferir</summary><p>A amplitude é 20 − 1 = 19. A mediana é 3; Q1 = 1,5 e Q3 = 12. A amplitude interquartil é 12 − 1,5 = 10,5.</p></details>`)
  ]},

  "desvio-padrao": { title: "Desvio padrão sem mistério", pages: [
    slide("O ESPALHAMENTO EM TORNO DA MÉDIA", "Desvio padrão mede distância típica", `
      <p>O desvio padrão resume quanto os valores costumam ficar afastados da média. Se é pequeno, muitos valores ficam pertinho. Se é grande, os dados tendem a se espalhar mais.</p>
      <p>É como olhar para um grupo em torno de um ponto de encontro: estão quase todos perto ou há gente longe?</p>
      <div class="stat-note">“Distância típica” é uma ajuda para entender. O desvio padrão não é simplesmente a média das distâncias comuns.</div>`),
    slide("UM CÁLCULO COM PASSOS", "Exemplo: a média é 5", `
      <p>Considere 2, 4, 4, 4, 5, 5, 7 e 9. A média é 5. Para este grupo completo, cada afastamento é o valor menos 5:</p>
      <table class="stat-table"><caption>Afastamentos em relação à média 5</caption><thead><tr><th>Valor</th><th>Afastamento (valor − 5)</th><th>Afastamento ao quadrado</th></tr></thead><tbody><tr><td>2</td><td>−3</td><td>9</td></tr><tr><td>4</td><td>−1</td><td>1</td></tr><tr><td>4</td><td>−1</td><td>1</td></tr><tr><td>4</td><td>−1</td><td>1</td></tr><tr><td>5</td><td>0</td><td>0</td></tr><tr><td>5</td><td>0</td><td>0</td></tr><tr><td>7</td><td>2</td><td>4</td></tr><tr><td>9</td><td>4</td><td>16</td></tr></tbody></table>
      <ol class="stat-steps"><li>Some os quadrados: 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32.</li><li>Divida pelo total de 8 valores: variância = 32 ÷ 8 = 4 unidades².</li><li>Tire a raiz quadrada: desvio padrão = √4 = 2 unidades.</li></ol>
      <p>Os afastamentos negativos e positivos se cancelariam se fossem somados sem elevar ao quadrado. A raiz devolve a unidade original.</p>`),
    slide("POPULAÇÃO OU AMOSTRA?", "A divisão depende do que temos", `
      <p>No exemplo, usamos os oito valores como o grupo inteiro e dividimos por 8. Se os dados são uma amostra usada para estimar a dispersão de uma população maior, calculamos a variância amostral dividindo a soma dos quadrados dos afastamentos por <em>n − 1</em>, com <em>n ≥ 2</em>; depois, tiramos a raiz para obter o desvio padrão amostral.</p>
      <p>Essa diferença muda o resultado. Diga se calculou a dispersão do grupo completo ou estimou a dispersão de uma população.</p>
      <div class="stat-note">Se temos apenas uma observação, não há como estimar o espalhamento entre várias observações. Desvio padrão descreve dispersão; não é margem de erro.</div>`),
    slide("INTERPRETE COM A UNIDADE", "O número precisa de contexto", `
      <p>Se medimos pesos em quilogramas, o desvio padrão também é em quilogramas. Se medimos tempos, será na mesma unidade de tempo.</p>
      <p>Um desvio padrão de 2 minutos pode ser pequeno para uma viagem de uma hora e grande para uma tarefa de 3 minutos.</p>
      <p><strong>Exercício de leitura:</strong> dois grupos têm média de 10 minutos. O grupo A tem desvio padrão 1 e o B tem 5. Qual parece mais espalhado?</p>
      <details class="stat-answer"><summary>Conferir</summary><p>O grupo B tem tempos mais espalhados. Isso, sozinho, não explica por que eles variam.</p></details>`)
  ]},

  "probabilidade": { title: "Probabilidade: medir uma chance", pages: [
    slide("O QUE PODE ACONTECER?", "Probabilidade é uma medida de chance", `
      <p>Uma moeda tem dois lados. Se é justa, cara e coroa têm a mesma chance. A probabilidade de cara é 1 de 2, ou <strong>1/2 = 50%</strong>.</p>
      <p>Um dado justo tem seis lados. Os pares são 2, 4 e 6: são 3 resultados entre 6. A chance de par é 3/6 = 1/2 = 50%.</p>
      <div class="stat-note">Essa conta simples funciona quando os resultados possíveis têm a mesma chance.</div>`),
    slide("DE NENHUMA CHANCE À CERTEZA", "A chance fica entre 0 e 1", `
      <p>Nos exemplos discretos deste livro, em que listamos possibilidades e cada uma tem chance positiva, probabilidade 0 indica um resultado impossível e probabilidade 1 (100%) indica um resultado certo.</p>
      <p>Entre esses extremos ficam as outras chances. 25% pode ser escrito como 0,25 ou 1/4: uma parte em quatro, se as partes tiverem a mesma chance.</p>
      <div class="stat-formula">probabilidade = resultados desejados ÷ resultados igualmente possíveis</div>`),
    slide("NEM TUDO TEM A MESMA CHANCE", "Confira as regras do jogo", `
      <p>Uma moeda torta, uma roleta com partes desiguais ou uma caixa com quantidades diferentes de bolas não dão a mesma chance a cada resultado.</p>
      <p>Se há 3 bolas vermelhas e 1 azul e pegamos uma ao acaso, há 3 vermelhas entre 4 bolas: a chance é 3/4, ou 75%.</p>
      <p>Antes de calcular, descreva exatamente como o resultado será escolhido.</p>`),
    slide("EXERCÍCIO", "Escolha um cartão", `
      <p>Há 10 cartões iguais: 4 mostram uma estrela e 6 mostram um círculo. Pegando um sem olhar, qual é a chance de sair estrela?</p>
      <details class="stat-answer"><summary>Ver a resposta</summary><p>Há 4 estrelas entre 10 cartões: 4/10 = 0,4 = <strong>40%</strong>, supondo que cada cartão tenha a mesma chance de ser escolhido.</p></details>
      <p>Uma chance de 40% não promete que, em cinco tentativas, sairão exatamente duas estrelas.</p>`)
  ]},

  "acaso": { title: "Acaso e muitas tentativas", pages: [
    slide("UMA CHANCE NÃO É UMA PROMESSA", "A próxima jogada continua aberta", `
      <p>Uma moeda justa caiu cara quatro vezes. Na quinta jogada, ainda pode sair cara ou coroa. Se são independentes, cada jogada continua com chance 1/2.</p>
      <p>O passado não obriga a moeda a “compensar” com uma coroa. Pensar que ela está devendo um resultado é uma armadilha chamada falácia do jogador.</p>
      <div class="stat-example">Cara, cara, cara, cara… O próximo lançamento não tem memória das jogadas anteriores.</div>`),
    slide("MUITAS TENTATIVAS", "A proporção costuma se aproximar", `
      <p>Em 10 lançamentos, podem sair 7 caras. Em 1.000 lançamentos de uma moeda justa, a proporção costuma ficar mais perto de 50%, embora não precise ser exatamente 50%.</p>
      <p>Mais tentativas ajudam a revelar a proporção esperada, mas cada tentativa ainda pode variar. Não há um número mágico que faça a diferença desaparecer por completo.</p>
      <div class="stat-note">A lei dos grandes números descreve um padrão em muitas repetições. Ela não prevê o próximo resultado.</div>`),
    slide("SIMULE COM PAPÉIS", "Observe a variação", `
      <p>Faça 10 lançamentos de uma moeda e anote quantas caras saíram. Repita três vezes. Os resultados podem ser diferentes mesmo com a mesma moeda.</p>
      <p><strong>Observe:</strong> compare quantidades e proporções. Mais lançamentos ajudam a mostrar o padrão geral, mas cada tentativa ainda varia; não esperamos que a proporção se aproxime em linha reta ou em cada novo lote.</p>
      <div class="stat-interactive" data-stat-widget="coin"></div>`)
  ]},

  "associacao-causalidade": { title: "Associação não prova causa", pages: [
    slide("DUAS COISAS PODEM ANDAR JUNTAS", "Isso se chama associação", `
      <p>Quando duas medidas mudam juntas de um jeito organizado, dizemos que há associação. Num gráfico de pontos, cada ponto pode representar uma pessoa, um dia ou um objeto.</p>
      <p>Se a altura e a idade de crianças pequenas tendem a aumentar juntas, vemos uma associação positiva neste grupo. Se uma cresce enquanto a outra diminui, pode haver associação negativa.</p>
      <figure class="stat-figure"><svg viewBox="0 0 360 220" role="img" aria-labelledby="scatter-title scatter-desc"><title id="scatter-title">Temperatura e vendas de sorvete</title><desc id="scatter-desc">Cinco dias mostram uma tendência crescente: com temperaturas de 20, 22, 25, 28 e 30 graus, foram vendidas 8, 10, 11, 15 e 17 unidades. Os pontos não formam uma linha perfeita.</desc><line x1="55" y1="165" x2="340" y2="165" stroke="#56647b" stroke-width="2"/><line x1="55" y1="25" x2="55" y2="165" stroke="#56647b" stroke-width="2"/><g stroke="#d8deea"><line x1="55" y1="130" x2="340" y2="130"/><line x1="55" y1="95" x2="340" y2="95"/><line x1="55" y1="60" x2="340" y2="60"/><line x1="55" y1="25" x2="340" y2="25"/></g><g fill="#514cc4" stroke="#fff" stroke-width="2"><circle cx="75" cy="109" r="7"/><circle cx="125" cy="95" r="7"/><circle cx="200" cy="88" r="7"/><circle cx="275" cy="60" r="7"/><circle cx="325" cy="46" r="7"/></g><g fill="#344155" font-family="Arial" font-size="11" text-anchor="middle"><text x="75" y="183">20</text><text x="125" y="183">22</text><text x="200" y="183">25</text><text x="275" y="183">28</text><text x="325" y="183">30</text></g><g fill="#344155" font-family="Arial" font-size="11" text-anchor="end"><text x="48" y="169">0</text><text x="48" y="134">5</text><text x="48" y="99">10</text><text x="48" y="64">15</text><text x="48" y="29">20</text></g><text x="200" y="208" fill="#344155" font-family="Arial" font-size="11" text-anchor="middle">Temperatura (°C)</text><text x="14" y="92" fill="#344155" font-family="Arial" font-size="10" text-anchor="middle" transform="rotate(-90 14 92)">Sorvetes vendidos</text></svg><figcaption>Exemplo fictício: cinco dias mais quentes também tiveram mais vendas. Isso mostra associação, não causa.</figcaption></figure>
      <p>Uma tendência ascendente é uma associação positiva. Um desenho de pontos ajuda a ver se os valores ficam próximos ou espalhados.</p>`),
    slide("PROCURE UMA TERCEIRA PISTA", "Outra coisa pode explicar as duas", `
      <p>Em dias quentes, podem aumentar as vendas de sorvete e o uso de protetor solar. Isso não quer dizer que sorvete cause o uso de protetor.</p>
      <div class="stat-diagram" role="img" aria-label="O calor pode estar relacionado ao aumento das vendas de sorvete e do uso de protetor solar"><span>Dia quente</span><i aria-hidden="true">↙</i><i aria-hidden="true">↘</i><span>Mais sorvete</span><span>Mais protetor</span></div>
      <p>O calor ajuda a explicar as duas mudanças. Essa terceira pista pode ser uma variável de confusão.</p>`),
    slide("DE ASSOCIAÇÃO A CAUSA", "Precisamos de mais evidências", `
      <p>Para dizer que uma coisa causou outra, pense na ordem do tempo, em outras explicações e em como os dados foram obtidos.</p>
      <p>Um experimento bem planejado pode ajudar: comparamos grupos parecidos e mudamos uma condição de forma controlada, respeitando segurança e ética.</p>
      <div class="stat-note">Correlação é uma medida de associação entre variáveis numéricas. Mesmo uma correlação forte, sozinha, não prova causa.</div>`),
    slide("EXERCÍCIO", "O guarda-chuva causou a chuva?", `
      <p>Uma escola percebe que há mais guarda-chuvas nos dias em que o pátio fica molhado. Os guarda-chuvas causam a chuva?</p>
      <details class="stat-answer"><summary>Ver a análise</summary><p>Não. A chuva pode causar as duas coisas: as pessoas abrem guarda-chuvas e o pátio molha. As duas medidas aparecem juntas por uma terceira causa.</p></details>`)
  ]},

  "python-estatistica": { title: "Python como calculadora opcional", pages: [
    slide("PYTHON É UMA FERRAMENTA", "A pergunta e os dados vêm primeiro", `
      <p>Podemos aprender Estatística sem programar. Quando a lista cresce, Python pode somar, ordenar e repetir contas. Ele não escolhe a pergunta nem explica o resultado sozinho.</p>
      <p>Vamos conferir os dados 2, 3, 3, 4 e 8. Primeiro, faça uma previsão: média 4, mediana 3 e moda 3.</p>
      <div class="stat-note">O módulo <code>statistics</code> já vem com Python. Não precisamos instalar uma biblioteca para essas contas.</div>`),
    slide("CALCULE COM A BIBLIOTECA", "Média, mediana e moda", `
      <pre class="stat-code"><code>import statistics as stats

dados = [2, 3, 3, 4, 8]

print(stats.mean(dados))
print(stats.median(dados))
print(stats.multimode(dados))</code></pre>
      <p><strong>Saída:</strong> 4, 3, [3].</p>
      <p><code>multimode</code> devolve uma lista porque pode haver mais de uma moda empatada. Compare a saída com sua conta à mão.</p>`),
    slide("A DISPERSÃO TAMBÉM PODE SER CALCULADA", "População e amostra no código", `
      <pre class="stat-code"><code>import statistics as stats

grupo = [2, 4, 4, 4, 5, 5, 7, 9]

print(stats.pstdev(grupo))  # grupo completo: 2
print(stats.stdev(grupo))   # regra para amostra</code></pre>
      <p><code>pstdev</code> calcula o desvio padrão do grupo completo. <code>stdev</code> usa a regra para uma amostra e, por isso, dá outro resultado.</p>
      <div class="stat-note">Escolha a função conforme o que os dados representam. Uma função correta pode responder à pergunta errada se você escolheu o tipo errado.</div>`),
    slide("EXERCÍCIO OPCIONAL", "Mude um dado e observe", `
      <p>Troque o último valor 8 por 18 e rode novamente o primeiro exemplo.</p>
      <details class="stat-answer"><summary>O que deve acontecer?</summary><p>A média sobe de 4 para 6. A mediana permanece 3. A moda continua 3. A média sente mais esse valor distante.</p></details>
      <p>Python ajudou a conferir. A interpretação veio das ideias estatísticas.</p>`)
  ]},

  "projeto-final": { title: "Projeto: uma pesquisa do começo ao fim", pages: [
    slide("PROJETO · PERGUNTA", "Investigue uma preferência da turma", `
      <p>Vamos descobrir quais frutas as pessoas da turma escolheriam para um lanche coletivo. Pergunta: “Qual destas frutas você escolheria: maçã, banana, manga ou outra?”</p>
      <p>Defina quem pode responder, quando a pergunta será feita e como anotaremos uma única resposta por pessoa.</p>
      <div class="stat-note">Não precisamos escrever nomes. Se alguém não quiser responder, respeitamos essa escolha.</div>`),
    slide("PROJETO · COLETA", "Anote sem mudar as respostas", `
      <p>Faça a mesma pergunta a todas as pessoas participantes. Use a mesma lista e inclua “outra” para não forçar uma resposta que não combina.</p>
      <p>Conte quantas pessoas responderam e anote se alguém ficou ausente. Não diga que a turma toda foi representada se apenas algumas pessoas participaram.</p>
      <ol class="stat-steps"><li>Faça a pergunta neutra.</li><li>Anote uma resposta por participante.</li><li>Confira o total de respostas.</li></ol>`),
    slide("PROJETO · ORGANIZAÇÃO", "Monte uma tabela e um gráfico", `
      <p>Conte cada opção, calcule a porcentagem e confira se as frequências somam o número de respostas.</p>
      <table class="stat-table"><caption>Exemplo fictício: 10 votos</caption><thead><tr><th>Fruta</th><th>Votos</th><th>Porcentagem</th></tr></thead><tbody><tr><th>Maçã</th><td>4</td><td>40%</td></tr><tr><th>Banana</th><td>3</td><td>30%</td></tr><tr><th>Manga</th><td>2</td><td>20%</td></tr><tr><th>Outra</th><td>1</td><td>10%</td></tr><tr><th>Total</th><td>10</td><td>100%</td></tr></tbody></table>
      <p>Um gráfico de barras permite comparar as escolhas rapidamente.</p>`),
    slide("PROJETO · EXPLICAÇÃO", "Conte a descoberta e o limite", `
      <p>Escreva quantas pessoas responderam, qual opção recebeu mais votos, quantos votos ela recebeu e quem participou.</p>
      <div class="stat-example">“Entre as 10 pessoas que responderam, maçã foi a escolha mais comum, com 4 votos. A pesquisa descreve quem respondeu; não representa quem não participou.”</div>
      <p>Se a turma inteira foi convidada, mas só 10 responderam, diga que são as respostas recebidas. Não adivinhe as que faltam.</p>`),
    slide("PROJETO EXTRA · MEDIDAS NUMÉRICAS", "Compare dois grupos de espera", `
      <p>Use estes tempos fictícios, em minutos, de duas filas observadas:</p>
      <table class="stat-table"><caption>Tempos de cinco pessoas por grupo</caption><thead><tr><th>Grupo A</th><th>Grupo B</th></tr></thead><tbody><tr><td>4, 5, 6, 7, 8</td><td>1, 2, 8, 11, 13</td></tr></tbody></table>
      <p><strong>Desafio:</strong> encontre a mediana e a amplitude de cada grupo. Qual tem espera central maior? Qual apresenta tempos mais espalhados?</p>
      <details class="stat-answer"><summary>Ver uma análise possível</summary><p>Grupo A: mediana 6 e amplitude 8 − 4 = 4 minutos. Grupo B: mediana 8 e amplitude 13 − 1 = 12 minutos. Neste pequeno exemplo, B tem espera central maior e tempos mais espalhados. Isso descreve só os dados mostrados; não explica por que as filas diferem nem representa automaticamente todas as pessoas.</p></details>`),
    slide("REVISE O TRABALHO", "Checklist de uma pesquisa cuidadosa", `
      <ul class="stat-list"><li>A pergunta foi clara e neutra?</li><li>As respostas foram contadas uma só vez?</li><li>A tabela bate com o total?</li><li>O gráfico tem título, eixos e unidade quando necessário?</li><li>A conclusão descreve quem realmente respondeu?</li><li>Os dados pessoais foram protegidos?</li></ul>
      <p>Outra pessoa deve conseguir entender de onde veio cada número.</p>`)
  ]},

  "revisao": { title: "Revisão com exercícios resolvidos", pages: [
    slide("DESAFIO 1 · PORCENTAGEM", "Parte e total", `
      <p>Em uma votação com 20 respostas, 5 pessoas escolheram bicicleta. Que porcentagem é essa?</p>
      <details class="stat-answer"><summary>Ver a resposta</summary><p>5 ÷ 20 = 0,25. Multiplicando por 100, temos <strong>25%</strong>.</p></details>
      <p>Se o total mudasse, a porcentagem poderia mudar mesmo mantendo 5 votos.</p>`),
    slide("DESAFIO 2 · CENTRO", "Média, mediana e moda", `
      <p>Use a lista 1, 2, 2, 3 e 12. Encontre média, mediana e moda.</p>
      <details class="stat-answer"><summary>Ver a resolução</summary><p>A soma é 20. Há cinco valores: média = 20 ÷ 5 = 4. O valor central é 2: mediana = 2. O número que mais aparece é 2: moda = 2.</p></details>`),
    slide("DESAFIO 3 · GRÁFICOS", "Que desenho combina com os dados?", `
      <p>Escolha entre barras, histograma, linhas ou pontos: (a) meios de transporte; (b) distribuição de alturas; (c) temperatura ao longo da semana; (d) altura e idade de cada criança.</p>
      <details class="stat-answer"><summary>Conferir</summary><p>(a) Barras; (b) histograma; (c) linhas; (d) pontos. A escolha depende do tipo de dado e da pergunta.</p></details>`),
    slide("DESAFIO 4 · DISPERSÃO", "Mesma média, grupos diferentes", `
      <p>Os grupos A (4, 5, 6, 7) e B (1, 2, 8, 11) têm a mesma média. Qual tem maior amplitude?</p>
      <details class="stat-answer"><summary>Conferir</summary><p>A amplitude de A é 7 − 4 = 3; a de B é 11 − 1 = 10. O grupo B é mais espalhado segundo essa medida.</p></details>`),
    slide("DESAFIO 5 · AMOSTRAGEM", "Quem ficou de fora?", `
      <p>Queremos conhecer o lanche favorito de toda a escola, mas perguntamos apenas às pessoas na fila da cantina. Qual limite essa pesquisa pode ter?</p>
      <details class="stat-answer"><summary>Conferir</summary><p>Quem trouxe lanche de casa, não compra na cantina ou estava em outro lugar pode não ter tido chance de responder. O resultado pode descrever melhor quem estava na fila do que toda a escola.</p></details>`),
    slide("DESAFIO 6 · CHANCE", "A moeda tem memória?", `
      <p>Uma moeda justa deu coroa cinco vezes. Na sexta jogada, cara ficou mais provável?</p>
      <details class="stat-answer"><summary>Ver a resposta</summary><p>Não. Se os lançamentos são independentes, a chance de cara continua 1/2. As jogadas anteriores não mudam essa chance.</p></details>`),
    slide("DESAFIO 7 · CONCLUSÃO", "O que ainda não sabemos?", `
      <p>Um gráfico mostra que quem toma mais sorvete também usa mais protetor solar. O sorvete causou isso?</p>
      <details class="stat-answer"><summary>Ver a análise</summary><p>Não podemos concluir isso só pelo gráfico. O tempo quente pode aumentar o consumo de sorvete e o uso de protetor. Associação não explica sozinha a causa.</p></details>
      <p class="stat-takeaway">Investigue com curiosidade, cuidado e explicações honestas.</p>`),
    slide("PARA CONTINUAR", "Leituras gratuitas", `
      <p>Este livro apresentou as primeiras ferramentas. Para ver mais exemplos e aprofundar os temas:</p>
      <ul class="stat-list"><li><a href="https://openstax.org/books/introductory-statistics-2e/pages/preface" target="_blank" rel="noopener noreferrer">Introductory Statistics 2e — OpenStax, livro gratuito</a></li><li><a href="https://itl.nist.gov/div898/handbook/eda/eda.htm" target="_blank" rel="noopener noreferrer">Exploratory Data Analysis — NIST/SEMATECH</a></li></ul>
      <p>Volte ao livro para escolher outro assunto ou explique as ideias usando um exemplo criado por você.</p>`)
  ]}
};

for (const lesson of Object.values(statisticsLessons)) {
  lesson.pages = lesson.pages.map((page, index) => ({
    ...page,
    number: index + 1,
    total: lesson.pages.length,
  }));
}
