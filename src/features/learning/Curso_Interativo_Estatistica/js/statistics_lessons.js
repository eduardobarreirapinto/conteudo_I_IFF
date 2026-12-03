const slide = (eyebrow, title, html) => ({ eyebrow, title, html });

export const statisticsLessons = {
  "estatistica-inicio": { title: "O que é Estatística?", pages: [
    slide("IDEIA 1 · APRENDER COM INFORMAÇÕES", "Dados são pistas sobre o mundo", `
      <p>Para escolher um jogo, cada pessoa da turma dá um voto. Cada resposta é um <strong>dado</strong> que podemos contar.</p>
      <p>A Estatística ajuda a <strong>formular perguntas, coletar, organizar, resumir e interpretar dados</strong>.</p><p>Usamos essas ideias na escola, no esporte, na saúde e na previsão do tempo.</p>
      <div class="stat-example"><strong>História pequena:</strong> três pessoas escolheram maçã, duas escolheram banana e uma escolheu manga. Contando os votos, maçã foi a mais escolhida neste grupo.</div>
      <p>Repare: contamos o que aconteceu. Ainda não sabemos o que todas as pessoas da cidade escolheriam.</p>`),
    slide("IDEIA 2 · DUAS TAREFAS DIFERENTES", "Descrever e estimar", `
      <p><strong>Estatística descritiva</strong> organiza o grupo que observamos. Uma tabela com seis votos descreve exatamente aquelas seis respostas.</p>
      <p>A <strong>Estatística inferencial</strong> usa uma amostra para estimar algo sobre um grupo maior. Algumas peças sorteadas dão pistas sobre as cores no saco.</p>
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
      <details class="stat-answer"><summary>Ver um exemplo melhor</summary><p>“Quanto você gosta de ler?” mede preferência. As opções podem ir de “nada” a “muito”.</p><p>“Quantos livros você leu em maio?” pede uma contagem. Quem gosta muito de ler pode ter pouco tempo ou acesso aos livros.</p></details>
      <p>Não existe uma única pergunta perfeita. Ela precisa combinar com a decisão que queremos tomar.</p>`)
  ]},

  "populacao-amostra": { title: "População, amostra e estimativa", pages: [
    slide("QUEM QUEREMOS CONHECER?", "População é o grupo inteiro", `
      <p><strong>População</strong> é o conjunto completo sobre o qual queremos aprender. Pode ser uma multidão, uma turma, todos os parafusos de uma caixa ou todas as lâmpadas de um lote.</p>
      <div class="stat-example"><strong>Pergunta:</strong> qual é o tempo de viagem dos estudantes desta turma?<br><strong>População:</strong> todos os estudantes desta turma.</div>
      <p>Definir o grupo primeiro impede que a pergunta mude de tamanho sem percebermos.</p>`),
    slide("OBSERVAR UMA PARTE", "Amostra é uma parte do grupo", `
      <p>A <strong>amostra</strong> é a parte da população que observamos. Um <strong>censo</strong> inclui toda a população.</p><p>Podemos usar uma amostra quando medir tudo custa muito ou destrói o item testado.</p>
      <p>Para conhecer o sabor de uma panela de sopa, mexemos e provamos uma colher. A colher é uma amostra: pode ser útil se a sopa foi misturada.</p>
      <div class="stat-note">Uma amostra ajuda a estimar o grupo. Ela não transforma algumas respostas em certeza sobre cada pessoa.</div>`),
    slide("ESCOLHA COM CUIDADO", "Uma amostra precisa representar", `
      <p>Se perguntamos só aos amigos do time de basquete qual é o esporte favorito da escola, talvez tenhamos muitos fãs de basquete. Isso é um possível <strong>viés</strong>.</p>
      <p>Um sorteio entre a lista de estudantes pode dar a cada pessoa uma chance de ser escolhida. Se há séries diferentes, podemos sortear em cada série.</p>
      <p>Mesmo com cem respostas, ouvir sempre o mesmo grupo pode deixar outras pessoas de fora. <strong>O modo de seleção importa.</strong></p>`),
    slide("ESTIMAR COM HONESTIDADE", "Toda amostra deixa alguma dúvida", `
      <p>Se perguntamos a 30 estudantes, talvez as respostas mudem um pouco se sortearmos outros 30. Essa diferença é normal na amostragem.</p>
      <p>Conte quantas pessoas responderam, como foram escolhidas e quem não conseguiu participar. Uma estimativa deve vir acompanhada desses detalhes.</p>
      <p><strong>Desafio:</strong> queremos estimar o tempo de tela da escola. Por que cinco amigos talvez não bastem? Pense em quem mais deveria ter chance de participar.</p>
      <details class="stat-answer"><summary>Conferir uma resposta possível</summary><p>Amigos podem ter hábitos parecidos. Sorteie estudantes em diferentes turmas e informe quantos responderam. Alguns sorteados podem preferir não participar.</p></details>
      <div class="stat-interactive" data-stat-widget="sampling"></div>`),
    slide("PESQUISA OU EXPERIMENTO?", "Escolher pessoas não é o mesmo que sortear tratamentos", `
      <p>Em um <strong>estudo observacional</strong>, registramos o que acontece em condições existentes.</p><p>Num <strong>experimento</strong>, quem pesquisa atribui condições aos grupos para comparar os efeitos.</p>
      <div class="stat-example"><strong>Pesquisa:</strong> perguntar quanto tempo as pessoas dormiram.<br><strong>Experimento:</strong> distribuir um método de estudo entre grupos e comparar os resultados, com cuidado e consentimento.</div>
      <p>O sorteio de participantes ajuda a escolher a amostra. Num experimento, um segundo sorteio pode definir qual tratamento cada participante recebe.</p>`)
  ]},

  "tipos-dados": { title: "Tipos de dados", pages: [
    slide("PRIMEIRO: QUE TIPO DE RESPOSTA?", "Categorias e números", `
      <p>Algumas respostas são <strong>categorias</strong>: cor favorita, meio de transporte ou tipo de material. Outras são <strong>quantidades</strong>: número de livros, altura ou tempo.</p>
      <table class="stat-table"><caption>Olhe para a resposta</caption><thead><tr><th>Resposta</th><th>Tipo</th><th>Exemplo</th></tr></thead><tbody><tr><th>Cor favorita</th><td>Categoria</td><td>azul</td></tr><tr><th>Tamanho de camisa</th><td>Categoria em ordem</td><td>P, M, G</td></tr><tr><th>Livros lidos</th><td>Contagem</td><td>3 livros</td></tr><tr><th>Altura</th><td>Medida</td><td>1,42 m</td></tr></tbody></table>
      <p>Mesmo que uma categoria use números, como o número de uma camisa, isso não quer dizer que possamos somá-la como uma quantidade.</p>`),
    slide("CONTAR OU MEDIR?", "Contagens e medidas", `
      <p>Uma <strong>contagem</strong> responde “quantos?” Podemos contar 0, 1 ou 2 livros.</p><p>Uma <strong>medida</strong> responde “quanto?” Um tempo de 2,5 minutos expressa uma duração.</p>
      <p>Uma medida não fica automaticamente exata só porque escrevemos muitos dígitos. Se o relógio mostra segundos inteiros, não sabemos o décimo de segundo.</p>
      <div class="stat-example">“3 estudantes” é uma contagem. “3,2 minutos” é uma medida de tempo. A unidade faz parte do dado.</div>`),
    slide("COMBINE TIPO E PERGUNTA", "A conta precisa fazer sentido", `
      <p>Para frutas, conte as escolhas e calcule suas porcentagens. Em cores codificadas como 1, 2 e 3, os números apenas identificam as categorias.</p>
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
      <p>Anote a pergunta, o grupo, o local e o período da coleta. Combine também como registrar as respostas, para que os observadores sigam o mesmo método.</p>
      <p>Se medimos altura, usamos a mesma unidade e a mesma posição. Se contamos atrasos, definimos o que conta como atraso.</p>
      <div class="stat-example"><strong>Variável:</strong> tempo de espera no refeitório.<br><strong>Registro:</strong> minutos, arredondados ao minuto.<br><strong>Momento:</strong> três dias, no mesmo horário.</div>`),
    slide("PERGUNTE SEM EMPURRAR", "A pergunta não deve sugerir resposta", `
      <p>“Você também acha que o recreio devia ser maior?” sugere concordância.</p><p>“Quantos minutos de recreio você gostaria de ter?” permite escolher livremente. Ofereça opções claras se usar faixas de tempo.</p>
      <p>Evite juntar duas perguntas. “Você gostou da aula e do material?” pode receber um “sim” mesmo quando a pessoa gostou de apenas uma parte.</p>
      <ul class="stat-list"><li>Use palavras simples.</li><li>Ofereça opções que não se sobreponham.</li><li>Teste a pergunta com uma pessoa.</li></ul>`),
    slide("CUIDADO COM AS PESSOAS", "Privacidade faz parte do método", `
      <p>Peça apenas as informações necessárias. Se nomes não ajudam a responder à pergunta, não os colete. Explique para que a pesquisa serve e quem verá os resultados.</p>
      <p>Proteja informações pessoais, como endereço e dados de saúde. Para divulgar os resultados, prefira totais que preservem a identidade das pessoas.</p>
      <div class="stat-note">Uma pesquisa bem feita respeita as pessoas. Guardar menos dados pessoais também reduz o risco de exposição.</div>`),
    slide("PARE E REVISE", "Quem ficou de fora?", `
      <p>Uma pesquisa pergunta “qual lanche você comprou hoje?” apenas a quem está na fila da cantina. Quem pode estar faltando?</p>
      <details class="stat-answer"><summary>Ver uma análise</summary><p>Quem levou lanche de casa ou estava em outro local pode ficar de fora. A fila representa melhor os compradores da cantina.</p></details>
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
      <p>Um gráfico de linhas conecta observações em ordem. Use-o para acompanhar a temperatura ao longo do dia ou a altura de uma planta ao longo das semanas.</p>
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
      <p>Leia o título para identificar o assunto. Depois, confira os eixos e suas unidades, como pessoas, reais, metros ou minutos.</p>
      <ul class="stat-list"><li>Qual grupo foi medido?</li><li>Em que período?</li><li>Qual é a unidade?</li><li>Quantas observações existem?</li></ul>
      <p>Procure também de onde vieram os dados e se alguma resposta ficou faltando.</p>`),
    slide("O EIXO PODE MUDAR A IMPRESSÃO", "Confira onde a escala começa", `
      <p>Compare 98 e 100 a partir do zero. A segunda barra é cerca de 2% maior.</p><p>Se as barras começarem em 97, seus comprimentos visíveis serão 1 e 3. A diferença parecerá muito maior.</p>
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
      <p>Nove pessoas recebem R$ 2 mil e uma recebe R$ 20 mil. O total de R$ 38 mil dividido por dez dá uma média de R$ 3,8 mil.</p><p>Os dois salários centrais são de R$ 2 mil. Essa é a mediana.</p>
      <p>Se a pergunta for “quanto a equipe paga ao todo por pessoa, em média?”, a média continua importante, pois usa todos os valores.</p>
      <div class="stat-note">Não existe medida boa em qualquer situação. Explique por que escolheu uma.</div>`),
    slide("ESCOLHA E JUSTIFIQUE", "Diga o que o número responde", `
      <p>Para a fruta mais escolhida, procure a moda. Para repartir o total de pontos, calcule a média. Para localizar o meio da lista ordenada, use a mediana.</p>
      <details class="stat-answer"><summary>Confira as escolhas</summary><p>Conte votos por fruta para achar a moda. Divida o total de livros pelo total de estudantes para obter a média.</p><p>Para as esperas, informe a mediana e uma medida de variação.</p></details>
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
      <p>Ordene os valores. Para achar Q1 e Q3, calcule a mediana de cada metade. Se a lista tiver tamanho ímpar, retire a mediana geral antes de separar as metades.</p>
      <ol class="stat-steps"><li>Metade de baixo: 2, 3, 4, 5. Q1 = (3 + 4) ÷ 2 = 3,5.</li><li>Metade de cima: 7, 8, 9, 10. Q3 = (8 + 9) ÷ 2 = 8,5.</li><li>Intervalo interquartil: Q3 − Q1 = 8,5 − 3,5 = 5.</li></ol>
      <p>O intervalo <strong>[Q1, Q3]</strong> vai do primeiro ao terceiro quartil e resume a metade central. Sua largura é a <strong>amplitude interquartil</strong>: Q3 − Q1.</p>
      <div class="stat-example">Na lista ímpar 1, 2, 3, 4, 20, a mediana 3 fica de fora: Q1 = 1,5 e Q3 = 12.</div>`),
    slide("UMA OBSERVAÇÃO IMPORTANTE", "Programas podem usar regras diferentes", `
      <p>Alguns programas interpolam posições entre valores. Aqui usamos a mediana de cada metade.</p><p>Com poucos registros, é mais fácil perceber a diferença entre as regras.</p>
      <p>Não significa necessariamente que alguém errou. Ao comparar resultados, confira o método e a lista original.</p>
      <p><strong>Exercício:</strong> para 1, 2, 3, 4 e 20, encontre amplitude e amplitude interquartil.</p>
      <details class="stat-answer"><summary>Conferir</summary><p>A amplitude é 20 − 1 = 19. A mediana é 3; Q1 = 1,5 e Q3 = 12. A amplitude interquartil é 12 − 1,5 = 10,5.</p></details>`)
  ]},

  "desvio-padrao": { title: "Desvio padrão sem mistério", pages: [
    slide("O ESPALHAMENTO EM TORNO DA MÉDIA", "Desvio padrão mede distância típica", `
      <p>O desvio padrão resume o afastamento dos valores em relação à média. Valores mais dispersos costumam produzir um desvio padrão maior.</p>
      <p>É como olhar para um grupo em torno de um ponto de encontro: estão quase todos perto ou há gente longe?</p>
      <div class="stat-note">“Distância típica” é uma ajuda para entender. O desvio padrão não é simplesmente a média das distâncias comuns.</div>`),
    slide("UM CÁLCULO COM PASSOS", "Exemplo: a média é 5", `
      <p>Considere 2, 4, 4, 4, 5, 5, 7 e 9. A média é 5. Para este grupo completo, cada afastamento é o valor menos 5:</p>
      <table class="stat-table"><caption>Afastamentos em relação à média 5</caption><thead><tr><th>Valor</th><th>Afastamento (valor − 5)</th><th>Afastamento ao quadrado</th></tr></thead><tbody><tr><td>2</td><td>−3</td><td>9</td></tr><tr><td>4</td><td>−1</td><td>1</td></tr><tr><td>4</td><td>−1</td><td>1</td></tr><tr><td>4</td><td>−1</td><td>1</td></tr><tr><td>5</td><td>0</td><td>0</td></tr><tr><td>5</td><td>0</td><td>0</td></tr><tr><td>7</td><td>2</td><td>4</td></tr><tr><td>9</td><td>4</td><td>16</td></tr></tbody></table>
      <ol class="stat-steps"><li>Some os quadrados: 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32.</li><li>Divida pelo total de 8 valores: variância = 32 ÷ 8 = 4 unidades².</li><li>Tire a raiz quadrada: desvio padrão = √4 = 2 unidades.</li></ol>
      <p>Os afastamentos negativos e positivos se cancelariam se fossem somados sem elevar ao quadrado. A raiz devolve a unidade original.</p>`),
    slide("POPULAÇÃO OU AMOSTRA?", "A divisão depende do que temos", `
      <p>Para descrever os oito valores como grupo inteiro, dividimos a soma dos quadrados por 8.</p><p>Para estimar a variância de uma população com uma amostra de tamanho <em>n ≥ 2</em>, divida essa soma por <em>n − 1</em>. A raiz da variância amostral é o desvio padrão amostral.</p>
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
      <p>Nos exemplos deste livro, cada resultado listado tem chance positiva.</p><p>Um evento impossível tem probabilidade zero. Um evento certo tem probabilidade 1, ou 100%.</p>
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
      <p>Em 10 lançamentos de uma moeda justa podem sair 7 caras, ou 70%. Com 1.000 lançamentos independentes, a proporção costuma ficar mais perto de 50%.</p>
      <p>Mesmo com muitas tentativas, a proporção observada pode diferir da esperada.</p>
      <div class="stat-note">A lei dos grandes números descreve um padrão em muitas repetições. Ela não prevê o próximo resultado.</div>`),
    slide("SIMULE COM PAPÉIS", "Observe a variação", `
      <p>Faça 10 lançamentos de uma moeda e anote quantas caras saíram. Repita três vezes. Os resultados podem ser diferentes mesmo com a mesma moeda.</p>
      <p>Compare a proporção de caras de cada rodada. Um novo lote pode afastar o resultado de 50%, mesmo quando o número total de lançamentos cresce.</p>
      <div class="stat-interactive" data-stat-widget="coin"></div>`)
  ]},

  "associacao-causalidade": { title: "Associação não prova causa", pages: [
    slide("DUAS COISAS PODEM ANDAR JUNTAS", "Isso se chama associação", `
      <p>Há associação quando os valores de duas variáveis apresentam um padrão conjunto. Num gráfico de pontos, cada ponto representa um par observado.</p>
      <p>Entre crianças pequenas, a altura tende a crescer com a idade. Essa associação é positiva. Quando uma medida tende a diminuir enquanto a outra aumenta, é negativa.</p>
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
      <p>Quando a lista cresce, Python ajuda a somar, ordenar e repetir contas. Quem analisa escolhe a pergunta e interpreta a resposta.</p>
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
      <p>Para planejar o lanche coletivo, pergunte a cada participante “Qual fruta você escolheria entre maçã, banana, manga ou outra?”</p>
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
      <details class="stat-answer"><summary>Ver uma análise possível</summary><p>No grupo A, a mediana é 6 min e a amplitude é 8 − 4 = 4 min. No B, a mediana é 8 min e a amplitude é 13 − 1 = 12 min.</p><p>A espera central foi maior em B e seus tempos variaram mais. Para investigar a razão, precisamos conhecer as condições da coleta.</p></details>`),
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
      <p>Escolha um gráfico para cada situação.</p><ol><li>Meios de transporte usados.</li><li>Distribuição de alturas.</li><li>Temperatura durante a semana.</li><li>Altura e idade por criança.</li></ol><p>Considere barras, histograma, linhas e pontos.</p>
      <details class="stat-answer"><summary>Conferir</summary><p>(a) Barras; (b) histograma; (c) linhas; (d) pontos. A escolha depende do tipo de dado e da pergunta.</p></details>`),
    slide("DESAFIO 4 · DISPERSÃO", "Mesma média, grupos diferentes", `
      <p>Os grupos A (4, 5, 6, 7) e B (1, 2, 8, 11) têm a mesma média. Qual tem maior amplitude?</p>
      <details class="stat-answer"><summary>Conferir</summary><p>A amplitude de A é 7 − 4 = 3; a de B é 11 − 1 = 10. O grupo B é mais espalhado segundo essa medida.</p></details>`),
    slide("DESAFIO 5 · AMOSTRAGEM", "Quem ficou de fora?", `
      <p>Queremos conhecer o lanche favorito de toda a escola, mas perguntamos apenas às pessoas na fila da cantina. Qual limite essa pesquisa pode ter?</p>
      <details class="stat-answer"><summary>Conferir</summary><p>Quem trouxe lanche de casa ou estava em outro local pode ter ficado de fora. A conclusão descreve quem estava na fila.</p></details>`),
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

const workedExamples = {
  "estatistica-inicio": [["Uma votação", "Na sala, 6 dos 10 votos foram para o xadrez. O xadrez recebeu 60% dos votos dessa sala."], ["Um registro de chuva", "Choveu em 2 dos 5 dias observados. A fração 2/5 descreve esses dias. Uma previsão para a próxima semana exige mais informações."]],
  "perguntas-dados": [["Defina a medida", "Para investigar a fila, conte os minutos entre entrar na fila e receber o almoço. Duas pessoas podem repetir essa medição."], ["Defina o período", "Para estudar leitura, pergunte quantos livros cada estudante terminou em abril. Uma resposta de 2 significa dois livros completos naquele mês."]],
  "populacao-amostra": [["Sorteio de mudas", "Há 80 mudas. Em 10 mudas sorteadas, 2 perderam folhas. A estimativa para o viveiro é 2/10 = 20%, com dúvida de amostragem."], ["Contagem completa", "As 12 mudas de um canteiro foram examinadas e 3 perderam folhas. Conhecemos a fração desse canteiro inteiro, 3/12 = 25%."]],
  "tipos-dados": [["Camisas", "O número 9 numa camisa identifica um jogador. Contar quantos jogadores usam cada número é possível. A média dos números das camisas depende da numeração escolhida."], ["Volumes", "Uma garrafa com 550 mL e outra com 650 mL têm volume médio de 600 mL. Aqui os números representam uma quantidade na mesma unidade."]],
  "coleta-etica": [["Uma pergunta por vez", "Se alguém gostou da peça, mas achou o som ruim, uma única nota para peça e som é ambígua. Duas perguntas registram as duas opiniões."], ["Dados necessários", "Para escolher o recheio de 20 sanduíches, conte as escolhas em uma tabela. Nomes e endereços são desnecessários para obter os totais."]],
  "frequencias-percentuais": [["Do grupo para a porcentagem", "Num clube de 16 pessoas, 4 jogam xadrez. A fração é 4/16 = 1/4, ou 25%."], ["Da porcentagem para o grupo", "Em outro clube, são 20 pessoas e 25% jogam xadrez. Um quarto de 20 são 5 pessoas."]],
  "graficos": [["Categorias", "Pincéis vermelhos, azuis e verdes têm contagens 3, 6 e 2. Um gráfico de barras que parte de zero mostra que há o dobro de azuis em relação aos vermelhos."], ["Tempo em ordem", "Os tempos da fila na segunda, terça e quarta foram 8, 5 e 7 min. Uma linha em ordem de data mostra a queda de 3 min e a subida de 2 min."]],
  "interpretar-graficos": [["Escala", "Duas marcas seguidas do eixo são 20 e 25. Um ponto na marca imediatamente seguinte vale 30, se o espaçamento continuar igual."], ["Base da comparação", "Uma turma tem 6 ciclistas em 12 estudantes. Outra tem 8 em 32. A maior contagem é 8, mas as proporções são 50% e 25%."]],
  "media": [["Reparta os pontos", "Bia marcou 2 e Rui marcou 8. São 10 pontos em duas partidas. A média de 5 representa a divisão igual do total."], ["Recupere o total", "Três caixas têm em média 4 kg. A massa total é 3 × 4 = 12 kg, mesmo que as caixas tenham massas diferentes."]],
  "mediana-moda": [["Ordene os tempos", "Para 9, 2 e 4 min, a ordem é 2, 4 e 9. O valor do meio é 4 min."], ["Procure empates", "Os pedidos foram uva, maçã, uva, maçã e pera. Uva e maçã aparecem duas vezes cada. As duas são modas."]],
  "escolher-resumo": [["Planeje o estoque", "Os tamanhos pedidos foram P, M, M e G. A moda M responde qual tamanho teve mais pedidos."], ["Planeje o tempo", "As esperas foram 2, 3, 4, 5 e 36 min. A mediana é 4 min. Para calcular o tempo total, use a média de 10 min vezes as cinco esperas."]],
  "variabilidade": [["Distância entre extremos", "As alturas de quatro plantas são 8, 9, 11 e 14 cm. A amplitude é 14 − 8 = 6 cm."], ["Metade central", "Nessa lista, Q1 = (8 + 9)/2 = 8,5 cm e Q3 = (11 + 14)/2 = 12,5 cm pela regra das metades. A amplitude interquartil é 4 cm."]],
  "desvio-padrao": [["Grupo completo", "Os tempos 4 e 8 min têm média 6 min. Os desvios são −2 e 2. A média dos quadrados é 4 min². A raiz é 2 min."], ["Amostra para estimar dispersão", "Se 4 e 8 min são uma amostra, a soma dos quadrados é 8 min². Divida por 2 − 1 e tire a raiz. O desvio padrão amostral é cerca de 2,83 min."]],
  "probabilidade": [["Sorteie uma ficha", "Há 2 fichas com estrela entre 8 fichas igualmente prováveis. A chance é 2/8 = 25%."], ["Use o complemento", "Se 25% das fichas têm estrela, as demais somam 100% − 25% = 75%. As duas alternativas cobrem todas as fichas."]],
  "acaso": [["Uma rodada", "Numa sequência possível de 10 lançamentos independentes de moeda justa saíram 6 caras. A proporção observada foi 60%."], ["Duas rodadas", "Se outra rodada de 20 lançamentos deu 9 caras, o conjunto tem 15 caras em 30 lançamentos. A proporção conjunta é 50%."]],
  "associacao-causalidade": [["Ordem no tempo", "As vendas de guarda-chuvas sobem depois do aviso de tempestade. O horário do aviso é uma pista para investigar a direção da relação."], ["Grupos diferentes", "Um clube de corrida relata mais treino e melhores tempos que um grupo iniciante. A experiência anterior também pode explicar a diferença."]],
  "python-estatistica": [["Conte antes de calcular", "Para dados = [1, 2, 6], len(dados) vale 3 e sum(dados) vale 9. A divisão 9/3 dá média 3."], ["Confira uma alteração", "Trocando o 6 por 12, a soma passa para 15 e a média para 5. A mediana continua em 2 porque a posição central foi preservada."]],
  "projeto-final": [["Uma coleta pequena", "Oito estudantes votaram e três preferiram banana. Na tabela, a linha banana leva 3 votos e 3/8 = 37,5% dos votos válidos."], ["Uma conclusão delimitada", "Se os oito participantes estavam no turno da manhã, escreva ‘Entre os oito participantes da manhã, três escolheram banana’. Perguntar ao turno da tarde ampliaria a cobertura."]],
  "revisao": [["Leia centro e dispersão", "Os valores 1, 3 e 5 têm média 3 e amplitude 4. Os valores 3, 3 e 3 têm a mesma média e amplitude zero."], ["Leia números e método", "Uma enquete online recebeu 18 votos favoráveis entre 24 respostas. O resultado é 75% entre respondentes. A seleção voluntária limita o uso desse número para a cidade."]]
};

export const statisticsExercises = {
  "estatistica-inicio": [
    ["Numa urna, um voto diz “teatro”. Que dado foi registrado?","A escolha de uma pessoa. Uma resposta é uma observação."],
    ["Conte os votos para teatro em teatro, dança, teatro, coral.","Teatro aparece duas vezes, uma na primeira posição e outra na terceira."],
    ["Quatro votos foram para coral e dois para dança. Quantas pessoas votaram uma vez?","4 + 2 = 6 pessoas. O total pode ser recuperado somando as contagens."],
    ["Qual grupo teve mais escolhas, com 4 votos para coral e 3 para dança?","Coral recebeu um voto a mais. A diferença é 4 − 3 = 1."],
    ["Seis dos oito votos foram para o parque. Qual parte dos votos foi essa?","6/8 = 3/4. Em cada grupo equivalente de quatro votos, três seriam para o parque."],
    ["O pluviômetro marcou 3 mm ontem. Isso é registro ou previsão?","É um registro de uma medição passada. Uma previsão estimaria a chuva de outro momento."],
    ["“Quatro das sete pessoas da fila chegaram a pé.” O que essa frase descreve?","Descreve as sete pessoas observadas. A fila delimita o grupo do registro."],
    ["Cinco amigos preferiram vôlei. Isso basta para comprar material só de vôlei para a escola?","Falta ouvir outros grupos. Amigos podem praticar o mesmo esporte e ter preferências parecidas."],
    ["Duas pessoas deixaram uma cédula vazia em dez entregues. Sete das oito válidas escolheram teatro. Como divulgar?","Informe 7 dos 8 votos válidos e 2 cédulas vazias. Assim fica claro de onde veio o denominador."],
    ["Em 12 ônibus observados na segunda de manhã, 9 chegaram no horário. Escreva uma conclusão e proponha o próximo passo.","Nessa manhã, 9/12 = 75% chegaram no horário. Para conhecer a linha durante a semana, registre outros dias e horários pelo mesmo critério."],
  ],
  "perguntas-dados": [
    ["“Como é a cantina?” indica o que medir?","Ainda cabem muitas respostas. Você pode escolher, por exemplo, o tempo na fila."],
    ["Transforme a curiosidade sobre mochilas em uma pergunta de contagem.","“Quantos cadernos há hoje na mochila de cada estudante desta turma?” Cada pessoa informa um número inteiro."],
    ["Que unidade permite comparar o tempo de duas viagens até a escola?","Minutos servem para ambas. Usar a mesma unidade deixa as durações comparáveis."],
    ["Em “Quantos livros cada visitante retirou?”, qual detalhe falta para contar os empréstimos deste mês?","Defina o mês e consulte apenas as retiradas nesse período. O mesmo visitante pode fazer empréstimos em outros meses."],
    ["Como registrar um trajeto feito de bicicleta e depois de ônibus sem forçar uma única resposta?","Peça para marcar todos os meios usados ou combine antes uma regra para o meio principal. Cada opção responde a uma pergunta diferente."],
    ["A turma quer comparar duas filas. Onde o relógio deve começar e parar?","Em ambas, comece ao entrar na fila e pare ao iniciar o atendimento. Assim o tempo medido representa a espera nas duas."],
    ["“Você gosta da aula e da sala?” recebeu “não”. O que ficou ambíguo?","A resposta pode tratar só da aula, só da sala ou de ambas. Faça duas perguntas para distinguir as opiniões."],
    ["O objetivo é saber em qual hora faltam lugares no ônibus. Perguntar pela cor favorita do ônibus ajuda?","Registre horário, lotação e capacidade por viagem. Esses dados permitem observar quando todos os lugares estão ocupados."],
    ["Uma pesquisa usa “muito tempo de tela”. Como tornar as respostas comparáveis?","Pergunte quantos minutos foram usados ontem para uma atividade definida. “Muito” pode significar coisas diferentes para cada pessoa."],
    ["Escreva uma pergunta que ajude a decidir se a biblioteca precisa ficar aberta depois das 17 h.","Uma possibilidade é perguntar a todos os turnos em quais dias da última semana precisaram usar a biblioteca após as 17 h. A resposta conta necessidades em um período comum."],
  ],
  "populacao-amostra": [
    ["Uma caixa contém 40 lâmpadas. Queremos conhecer a duração das 40. Qual é a população?","São as 40 lâmpadas da caixa. O grupo depende da pergunta feita."],
    ["Oito dessas 40 lâmpadas foram escolhidas para medir. Qual é a amostra?","As oito lâmpadas escolhidas. Elas fornecem os valores efetivamente observados."],
    ["A biblioteca contou todos os 150 exemplares da sala. Para essa sala, foi censo ou amostra?","Foi censo. Cada exemplar da população definida entrou na contagem."],
    ["Por que testar a duração até a falha de todos os itens pode ser uma má escolha?","Após o teste de duração, os itens falharam e já não podem ser usados. Uma amostra poupa parte do lote."],
    ["Num sorteio de 20 estudantes, 5 vieram a pé. Qual a fração observada?","5/20 = 1/4 = 25% da amostra. Para a escola inteira, 25% seria uma estimativa."],
    ["Se estimamos 25% de 200 estudantes, quantos isso sugere?","0,25 × 200 = 50 estudantes. A projeção depende de os sorteados representarem a escola."],
    ["Uma escola tem três turnos, e a enquete ocorreu só de manhã. Quem perdeu a chance de participar?","Estudantes da tarde e da noite. Incluir horários de todos os turnos melhora a cobertura."],
    ["Duas amostras sorteadas deram 40% e 46%. Isso prova que alguém contou errado?","A composição muda de um sorteio para outro. Essa variação pode ocorrer mesmo com contagens corretas."],
    ["Sortear 30 participantes e sortear qual técnica cada um usará cumprem a mesma função?","O primeiro sorteio seleciona quem participa. O segundo distribui técnicas para permitir uma comparação experimental."],
    ["Entre 100 convidados sorteados, responderam 12. Que cuidado exige a conclusão?","Informe uma taxa de resposta de 12/100 = 12%. Se quem respondeu difere dos ausentes, a estimativa pode favorecer certos hábitos."],
  ],
  "tipos-dados": [
    ["“Azul” é medida, contagem ou categoria?","É categoria. A palavra identifica uma cor."],
    ["Três irmãos representam medida ou contagem?","Contagem. Podemos enumerar as três pessoas."],
    ["Uma viagem de 12,5 minutos é qual tipo de dado?","Uma medida de duração. A unidade é minuto."],
    ["Qual variável possui ordem natural, meio de transporte ou tamanho P/M/G?","Tamanho P/M/G. É possível ordenar os tamanhos, embora não saibamos a distância entre eles."],
    ["A camisa número 20 vale o dobro da camisa número 10 em desempenho?","Os números identificam camisas. O dobro numérico não expressa a habilidade dos jogadores."],
    ["Uma linha contém “planta B, 12 cm, terça”. Se há uma linha por planta por dia, o que é observado?","Uma planta em um dia. A planta pode aparecer de novo numa linha de outro dia."],
    ["Um zero e uma célula vazia em “livros lidos” dizem a mesma coisa?","Zero registra que nenhum livro foi lido. Na célula vazia, a quantidade é desconhecida."],
    ["O cronômetro arredonda para segundos. Isso transforma tempo em uma contagem de pessoas ou coisas?","A grandeza continua sendo duração medida. O arredondamento limita os valores que aparecem no registro."],
    ["É sensato somar os códigos postais de três regiões para descrever o bairro típico?","Esses códigos são rótulos. Conte endereços por região para responder sobre a distribuição."],
    ["Uma tabela informa estudante, cor da bicicleta, viagens na semana e distância em km. Proponha um resumo para cada uma das três variáveis de bicicleta.","Conte bicicletas por cor. Some os números de viagens. Para a distância, calcule uma medida de centro em quilômetros, explicando se ela se refere a uma viagem ou à semana."],
  ],
  "coleta-etica": [
    ["Para contar votos de sabores, é necessário perguntar o endereço de casa?","O sabor escolhido basta para contar. Endereços acrescentam informação pessoal sem ajudar nessa decisão."],
    ["“Você também prefere a incrível opção A?” pode influenciar a resposta?","Sim. “Incrível” elogia uma opção. Use “Qual opção você prefere?” e ofereça as alternativas igualmente."],
    ["A pergunta pede o tempo da viagem. Como comparar quem responde em horas e quem responde em minutos?","Registre a unidade original e converta tudo para minutos. Meia hora vira 30 minutos."],
    ["Os intervalos “0 a 10” e “10 a 20” incluem 10. Como tirar a ambiguidade?","Use “de 0 até menos de 10” e “de 10 até menos de 20”. O valor 10 só cabe no segundo."],
    ["Que opção ajuda quem não encontra o próprio meio de transporte na lista?","Inclua “outro”. Isso permite registrar respostas que as opções previstas deixariam de fora."],
    ["Como identificar se “ida regular” é uma expressão confusa antes da pesquisa?","Faça um piloto com algumas pessoas. Peça que expliquem o que entenderam e ajuste a pergunta conforme as respostas."],
    ["Uma comparação mede alturas com sapato em uma turma e sem sapato na outra. Qual mudança faria?","Aplique o mesmo protocolo nas duas turmas. Parte da diferença poderia vir dos sapatos."],
    ["Vale registrar como zero a espera de quem não quis responder?","Marque como dado ausente. Zero significaria que houve registro de atendimento imediato."],
    ["Uma tabela com turma, horário e cargo revela a única monitora de uma classe. Tirar o nome basta?","A combinação dos campos ainda pode identificá-la. Divulgue totais mais agrupados e elimine detalhes desnecessários."],
    ["Uma pesquisa online sobre acesso à internet convida só usuários de uma rede social. Como melhorar o plano?","Ofereça também uma forma presencial ou em papel e alcance diferentes turmas. Registre quem teve oportunidade de responder e quem ficou de fora."],
  ],
  "frequencias-percentuais": [
    ["Em A, B, A, A, qual é a frequência absoluta de A?","Há três ocorrências de A. A frequência absoluta é 3."],
    ["Uma urna tem 3 votos para sol, 5 para lua e 2 para estrela. Qual é o total?","3 + 5 + 2 = 10 votos. Cada voto entrou em uma categoria."],
    ["Cinco dos dez votos foram para lua. Qual é a frequência relativa?","Divida a contagem pelo total. 5/10 = 0,5, ou metade dos votos."],
    ["Três entre doze visitantes vieram de bicicleta. Qual é a porcentagem?","3/12 = 0,25. Multiplicando por 100, obtemos 25%."],
    ["Se 20% dos 35 participantes levaram um livro, quantos o fizeram?","Um quinto de 35 é 7. O resultado é uma contagem de participantes."],
    ["Nove respostas são 30% dos votos. Quantos votos válidos houve?","Se 0,30 × total = 9, então total = 9/0,30 = 30."],
    ["Uma taxa passou de 20% a 30%. Qual o aumento em pontos percentuais?","30 − 20 = 10 pontos percentuais. Em relação ao valor inicial, a alta foi de 10/20 = 50%."],
    ["Quatro dos 10 estudantes da turma A e seis dos 30 da B usam óculos. Qual turma tem a maior proporção?","A tem 4/10 = 40%. B tem 6/30 = 20%. A proporção maior está na turma A."],
    ["Juntando essas turmas de 10 e 30 estudantes, qual proporção usa óculos se há 4 e 6 casos?","Some as pessoas e os casos. (4 + 6)/(10 + 30) = 10/40 = 25%. Os tamanhos das turmas são diferentes."],
    ["Vinte pessoas puderam marcar vários esportes. Futebol teve 14 marcações e vôlei 10. Há erro porque as porcentagens somam 120%?","Futebol teve 70% e vôlei 50% dos participantes. Como uma pessoa podia escolher os dois esportes, as porcentagens podem ultrapassar 100% quando somadas."],
  ],
  "graficos": [
    ["Qual gráfico compara as contagens de três frutas?","Um gráfico de barras. Uma barra para cada fruta permite comparar os comprimentos a partir de zero."],
    ["Qual gráfico mostra a temperatura medida ao meio-dia durante sete dias?","Um gráfico de linhas com os dias em ordem e a temperatura em °C. Ele ajuda a ver a mudança entre os dias."],
    ["Se cada barra representa uma cor, faz sentido ligar azul a verde com uma linha?","As cores são categorias sem sequência temporal. Barras separadas comunicam melhor a comparação."],
    ["Para mostrar os tempos de 100 corridas em faixas, qual desenho você escolheria?","Um histograma. Divida o eixo do tempo em intervalos e conte os tempos em cada faixa."],
    ["Na faixa [5, 10) entra um tempo de 5 minutos? E um de 10?","O 5 entra porque o limite esquerdo está incluído. O 10 fica para o intervalo seguinte."],
    ["Tempos de 2, 5, 5 e 9 min entram em [0, 5) e [5, 10). Quais serão as contagens?","A primeira faixa recebe só o 2, total 1. Na segunda entram 5, 5 e 9, total 3."],
    ["Queremos ver se alunos que moram mais longe demoram mais a chegar. Quais eixos usar?","Use um gráfico de pontos, com km de distância e minutos de viagem. Cada ponto deve manter as duas medidas de um mesmo trajeto."],
    ["Na segunda houve 4 visitas, na terça 7 e na quarta 5. O que a linha mostra entre terça e quarta?","Caiu de 7 para 5, uma queda de 2 visitas. A ordem dos dias determina o trecho lido."],
    ["Um gráfico mostra alturas e outro mostra quantas pessoas há em cada intervalo de altura. Qual eixo vertical do histograma de frequências deve ser identificado?","Identifique o eixo vertical como quantidade de pessoas por faixa. No eixo horizontal ficam os intervalos em centímetros."],
    ["Duas turmas de 10 e 40 alunos são comparadas por meio de transporte. Que gráfico facilitaria comparar preferências?","Use barras com porcentagens calculadas dentro de cada turma e indique seus tamanhos. Assim cada barra representa uma parcela do respectivo grupo."],
  ],
  "interpretar-graficos": [
    ["O eixo vertical diz “tempo (s)”. O que significa um ponto na marca 12?","São 12 segundos. O rótulo do eixo fornece a unidade."],
    ["Marcas igualmente espaçadas indicam 0, 5, 10. Quanto vale a marca seguinte?","O passo é 5. A próxima marca vale 15."],
    ["Uma barra marca 12 votos e outra 9. Qual é a diferença?","Subtraia as contagens. 12 − 9 = 3 votos."],
    ["Um eixo vertical de barras começa em 98. Totais de 99 e 100 parecem ter comprimentos de 1 e 2. O segundo total é o dobro?","100/99 é aproximadamente 1,01. O início truncado exagera visualmente a diferença de uma unidade."],
    ["O gráfico diz “Aumentou 50%” sem dizer a quantidade inicial. Pode ter passado de 2 para 3?","Sim. A diferença de 1 dividida por 2 é 50%. A base define o significado do percentual."],
    ["Um gráfico de linhas pula de janeiro para abril. É possível ler nele a medição real de março?","Se março não foi medido, o segmento só conecta os pontos disponíveis. Falta uma observação real de março."],
    ["A categoria “outros” reúne metade das respostas. Podemos saber quantas pessoas escolheram patinete?","A barra totalizou várias respostas. Precisaríamos de uma tabela que separasse patinete."],
    ["Um gráfico mede chuva em milímetros e o outro em centímetros. As duas alturas numéricas valem 3. São iguais?","Converta para a mesma unidade. 3 cm = 30 mm, dez vezes 3 mm."],
    ["Um pictograma dobra a largura e a altura de um quadrado para representar quantidade dobrada. Como o leitor pode se enganar?","A área se multiplica por 2 × 2 = 4. Use comprimento de barras com escala comum ou área proporcional ao valor."],
    ["Uma notícia diz “a preferência dobrou”. Antes eram 2 de 20 respostas, agora 4 de 100. O que a notícia precisa distinguir?","A contagem dobrou de 2 para 4, mas a proporção caiu de 10% para 4%. Os totais das pesquisas também mudaram."],
  ],
  "media": [
    ["Duas caixas têm 2 e 4 lápis. Quantos lápis haveria em cada caixa se fossem repartidos igualmente?","Há 6 lápis em 2 caixas. Cada uma ficaria com 3."],
    ["Qual a média de 3, 6 e 9 pontos?","(3 + 6 + 9)/3 = 18/3 = 6 pontos."],
    ["Em quatro dias, as vendas foram 2, 0, 2 e 4. Qual a média diária?","Some 8 e divida pelos quatro dias. O dia com zero foi observado e entra na conta. A média é 2."],
    ["A média de 3 medições é 7 cm. Qual a soma das medições?","Multiplique a média pelo número de registros. 7 × 3 = 21 cm."],
    ["As notas 6 e 8 receberam um terceiro valor. A média das três ficou em 8. Qual foi o terceiro?","A soma precisa ser 3 × 8 = 24. Já há 14, então falta 10."],
    ["Por que a média de filhos, 1,5 por família, pode ser válida?","Duas famílias com 1 e 2 filhos somam 3 filhos. Dividir 3 por 2 dá 1,5, um resumo do grupo."],
    ["Três tempos têm média 10 min. Um quarto tempo vale 18 min. Qual a nova média?","O total anterior era 30 min. O novo total é 48 min em quatro tempos. A média passa a 12 min."],
    ["As medidas foram 50 cm e 1 m. Como calcular a média em centímetros?","Converta 1 m em 100 cm. A média é (50 + 100)/2 = 75 cm."],
    ["Uma turma de 10 tem média 6 e outra de 30 tem média 8. Qual a média das 40 notas?","As somas são 60 e 240. Juntas dão 300, e 300/40 = 7,5. A turma maior contribui com mais notas."],
    ["A média de cinco tempos era 12 min. Descobriram que uma espera de 8 foi digitada como 18. Qual é a média corrigida?","O total publicado era 60. A correção tira 10 min, chegando a 50. A média correta é 50/5 = 10 min."],
  ],
  "mediana-moda": [
    ["Ordene 8, 3 e 5. Qual número fica no meio?","A ordem é 3, 5, 8. A mediana é 5."],
    ["Qual é a moda em azul, verde, azul e roxo?","Azul aparece duas vezes. Cada outra cor aparece uma vez."],
    ["Qual a mediana de 2, 4, 7, 9 e 10?","Há cinco números em ordem. O terceiro, 7, ocupa a posição central."],
    ["Qual a mediana de 2, 4, 6 e 12?","As duas posições centrais são 4 e 6. A média entre elas é 5."],
    ["Qual a moda em 2, 2, 3, 4, 4?","Tanto 2 quanto 4 aparecem duas vezes. Os dois compartilham a maior frequência."],
    ["De 20 camisetas, 3 são P, 12 são M e 5 são G. Qual o tamanho modal?","É M. Basta comparar as contagens das três categorias."],
    ["Para 1, 4, 4, 5 e 8, o 8 foi corrigido para 80. Qual é o efeito na mediana?","A posição central continua ocupada por 4. O último valor cresceu, mas continua em último lugar."],
    ["Um colega somou os tempos 1, 10 e 4 e dividiu por 3 para achar a mediana. Qual é a mediana correta?","Coloque os tempos em ordem, 1, 4 e 10. A posição central é 4. A divisão que o colega fez calcula a média."],
    ["Numa pesquisa, 2 esperas duraram 3 min, 3 duraram 5 min e 1 durou 20 min. Qual a mediana?","Em ordem são 3, 3, 5, 5, 5 e 20. As posições 3 e 4 valem 5. A mediana é 5 min."],
    ["Os tempos são 1, 1, 4 e 10 min. Mostre como moda, mediana e média respondem a perguntas diferentes.","A espera mais frequente é 1 min. O meio fica entre 1 e 4, dando mediana 2,5 min. A soma 16 repartida em quatro dá média 4 min."],
  ],
  "escolher-resumo": [
    ["Que medida resume o sabor mais pedido em uma sorveteria?","A moda. Compare a contagem de pedidos de cada sabor."],
    ["Qual medida responde quantos pontos cada jogador teria numa divisão igual do total?","A média. Ela reparte a soma dos pontos pelo número de jogadores."],
    ["Qual medida identifica o valor central de alturas ordenadas?","A mediana. Com duas posições centrais, use a média entre seus valores."],
    ["A cor favorita foi codificada como azul = 1 e verde = 2. Como mostrar a preferência?","Use frequências, porcentagens ou a moda. Trocar os códigos mudaria uma média numérica das cores."],
    ["Os tempos são 2, 3, 4, 5 e 46 min. O que é mais útil para indicar o meio da fila observada?","A mediana de 4 min localiza o meio. A espera de 46 min torna a média de 12 min bem maior."],
    ["Numa oficina, quatro participantes consumiram 2, 2, 2 e 10 folhas. Que medida permite recuperar o consumo total?","A média é 16/4 = 4 folhas. Multiplicando por 4, recuperamos 16 folhas usadas, inclusive pela pessoa que usou 10."],
    ["Amostras A = [4, 5, 6] e B = [1, 5, 9] têm a mesma mediana. O que acrescentar para mostrar a diferença?","As amplitudes são 6 − 4 = 2 e 9 − 1 = 8. Elas revelam maior variação em B."],
    ["Em 5 respostas “ruim, regular, boa, boa, ótima”, qual categoria ocupa o meio nessa ordem?","A terceira é “boa”. Como as categorias têm ordem, essa posição é interpretável sem atribuir distâncias entre opiniões."],
    ["A média de um grupo com esperas de 1, 1, 1 e 17 min é 5 min. Que dois números dariam uma visão mais útil a quem vai esperar?","A mediana de 1 min descreve o centro e o máximo de 17 min deixa visível a espera longa registrada. Nenhum deles garante a próxima espera."],
    ["Um relatório dá apenas a média 8 para cada turma. Dá para afirmar que ambas precisam do mesmo apoio?","Não se sabe como as notas se distribuem. [8, 8] e [6, 10] têm a mesma média. Examine a distribuição e o tamanho de cada grupo antes da decisão."],
  ],
  "variabilidade": [
    ["Qual é a amplitude dos tempos 4, 7 e 9 min?","Subtraia o menor do maior. 9 − 4 = 5 min."],
    ["Cinco peças medem exatamente 8 cm nos registros. Qual é a amplitude observada?","Máximo e mínimo valem 8. A amplitude observada é zero."],
    ["Os valores 4, 5 e 6 ganharam 10 unidades cada. Como ficou a amplitude?","A lista vira 14, 15 e 16. A diferença entre as pontas continua 2."],
    ["Os valores A = [4, 5, 6] e B = [0, 5, 10] têm a mesma média. Qual grupo tem maior amplitude?","Em A, 6 − 4 = 2. Em B, 10 − 0 = 10. O grupo B cobre uma faixa maior."],
    ["Pela regra da mediana das metades, qual é Q1 de 2, 4, 6 e 8?","A metade inferior contém 2 e 4. Sua mediana é (2 + 4)/2 = 3."],
    ["Pela mesma regra, calcule Q3 e a amplitude interquartil de 2, 4, 6 e 8.","A metade superior é 6 e 8. Q3 = 7. Com Q1 = 3, a largura central é 7 − 3 = 4."],
    ["Ache Q1 e Q3 de 1, 3, 5, 7 e 9, excluindo a mediana ao separar as metades.","A mediana é 5. Restam 1 e 3 de um lado, 7 e 9 do outro. Q1 = 2 e Q3 = 8."],
    ["Em 2, 3, 4, 5, 6, 7, 8 e 9, troque apenas 9 por 90. O que acontece com amplitude e largura interquartil pela regra das metades?","A amplitude cresce de 7 para 88. Os pares centrais das metades continuam 3 e 4, e 7 e 8. A largura continua 7,5 − 3,5 = 4."],
    ["Uma turma informou Q1 = 12 min e Q3 = 18 min. Como reportar a faixa central e sua largura?","Informe o intervalo de 12 a 18 min. Sua amplitude interquartil é 18 − 12 = 6 min."],
    ["Dois programas deram quartis diferentes para a mesma lista pequena. Como investigar a diferença?","Confira a lista em ordem e a regra usada por cada programa. Alguns métodos interpolam posições e outros usam as medianas das metades. Registre a convenção na comparação."],
  ],
  "desvio-padrao": [
    ["Qual grupo parece mais concentrado, [5, 5, 5] ou [2, 5, 8]?","O primeiro. Todos os seus valores coincidem com a média, portanto seu desvio padrão vale zero."],
    ["Os tempos foram medidos em segundos. Qual é a unidade do desvio padrão?","Segundos. A raiz quadrada usada no final devolve a unidade original."],
    ["Para os valores 4 e 8, calcule a média e os afastamentos de cada valor.","A média é 6. Os afastamentos são 4 − 6 = −2 e 8 − 6 = 2."],
    ["Por que a soma simples dos afastamentos −2 e 2 esconde variação?","A soma dá zero porque os sinais se cancelam. Os quadrados 4 e 4 conservam o efeito das distâncias."],
    ["Os tempos de um grupo inteiro são 1 e 3 min. Qual é a variância populacional?","A média é 2. Os afastamentos ao quadrado são 1 e 1. A média desses quadrados é 1 min²."],
    ["Considerando todo o grupo [2, 2, 6, 6], quanto vale o desvio padrão?","A média é 4. Os quatro quadrados dos desvios valem 4. A variância é 4 e sua raiz é 2."],
    ["Se os tempos de todos aumentarem exatamente 5 s, o que acontece com o desvio padrão?","A média também aumenta 5 s. Cada distância até a nova média fica igual e o desvio padrão permanece o mesmo."],
    ["Um grupo tem desvio padrão de 0,2 m. Quanto isso dá em centímetros?","0,2 × 100 = 20 cm. O desvio padrão acompanha a conversão de unidade dos dados."],
    ["Em uma amostra de três valores, a soma dos quadrados dos afastamentos é 18 cm². Qual o desvio padrão amostral?","Divida por 3 − 1 = 2. A variância amostral é 9 cm² e a raiz é 3 cm."],
    ["Uma única leitura de 25 °C permite estimar o desvio padrão amostral? E três leituras iguais garantem um termômetro exato?","Com uma leitura, n − 1 = 0 e o desvio amostral é indefinido. Três leituras iguais têm dispersão observada zero, mas todas podem ter o mesmo erro ou ser arredondadas pelo visor."],
  ],
  "probabilidade": [
    ["Uma ficha é sorteada entre quatro fichas iguais. Só uma tem estrela. Qual é a chance de estrela?","Uma das quatro fichas é favorável. 1/4 = 25%."],
    ["Num dado justo comum, pode sair 7?","As faces possíveis vão de 1 a 6. Nenhuma tem 7, então a probabilidade é zero."],
    ["Que probabilidade tem sair um número de 1 a 6 nesse dado?","Todas as seis faces atendem à regra. 6/6 = 1, ou 100%."],
    ["Qual a chance de sair maior que 4 num dado justo de seis faces?","As faces favoráveis são 5 e 6. 2/6 = 1/3."],
    ["Há 3 bolas vermelhas, 2 azuis e 5 verdes numa sacola. Todas têm a mesma chance. Qual a probabilidade de azul?","O total é 10. Duas são azuis, então 2/10 = 20%."],
    ["Um sorteio dá prêmio com chance de 15%. Qual a chance de ficar sem prêmio?","As duas possibilidades somam 100%. O complemento é 100% − 15% = 85%."],
    ["Uma roleta tem dois rótulos. Azul ocupa três quartos do disco. Em uma roleta uniforme em ângulo, as chances são metade para cada cor?","A chance acompanha o ângulo de cada região. Azul tem 3/4, ou 75%, embora existam só dois rótulos."],
    ["Duas moedas justas são lançadas de forma independente. Qual a chance de duas caras?","Cada cara tem chance 1/2. Para ocorrerem as duas, multiplique 1/2 × 1/2 = 1/4."],
    ["Há 2 fichas azuis e 1 branca. Se uma azul sai e fica fora, qual a chance de a próxima ser azul?","Restam uma azul e uma branca. Num sorteio uniforme, a chance agora é 1/2."],
    ["Em dois lançamentos independentes de dado justo, qual a chance de aparecer pelo menos um 6?","O complemento é nenhum 6. A chance disso é (5/6) × (5/6) = 25/36. Assim, pelo menos um 6 tem chance 1 − 25/36 = 11/36."],
  ],
  "acaso": [
    ["Uma moeda justa deu cara. Se as jogadas são independentes, qual a chance de cara na próxima?","Continua 1/2. A face observada não muda as condições da próxima jogada."],
    ["Numa rodada possível de 8 lançamentos, saíram 6 caras. Qual a proporção observada?","6/8 = 0,75, ou 75%. Esse número descreve a rodada."],
    ["Duas rodadas de dez lançamentos deram 4 e 7 caras. Quantas caras apareceram no conjunto?","Foram 4 + 7 = 11 caras em 20 lançamentos. A proporção conjunta é 55%."],
    ["Qual rodada ficou mais próxima de 50%, com 6 caras em 10 ou com 54 caras em 100?","A primeira ficou a 10 pontos percentuais de 50%. A segunda, a 4. A segunda ficou mais perto pela proporção."],
    ["Para 100 lançamentos independentes de moeda justa, a expectativa de 50 caras obriga a contagem a terminar em 50?","Não. Cinquenta é o valor esperado para o total. Uma realização pode ficar acima ou abaixo."],
    ["Após 5 caras seguidas, a chance de coroa sobe para compensar?","Em lançamentos independentes de moeda justa continua 50%. Uma sequência rara não muda a chance da jogada seguinte."],
    ["Uma primeira jogada deu cara e a segunda coroa. A proporção é 50%. Se na terceira sair cara, ela ficará mais próxima de 50%?","Passa a 2/3, cerca de 66,7%. A aproximação em muitas repetições pode incluir passos que se afastam de 50%."],
    ["Uma moeda deu 2 caras em 5 lançamentos e 60 em outros 100. Calcule a proporção reunida.","Some antes de dividir. São 62 caras em 105 lançamentos, cerca de 59,0%. As rodadas têm tamanhos diferentes."],
    ["Foi anunciada chance de 10% em cada rodada independente. Após nove perdas, a décima rodada vira ganho certo?","Continua com 10%. Independência significa que a sequência anterior não altera a regra da próxima rodada."],
    ["Uma simulação deu 500 caras em 1.000 lançamentos. Esse resultado prova que a moeda real é justa?","Ele descreve a simulação e é compatível com o modelo de moeda justa. Para estudar a moeda real, faça lançamentos reais com método definido e examine a variação dos resultados."],
  ],
  "associacao-causalidade": [
    ["Cada ponto de um gráfico reúne altura e idade da mesma criança. O que representa um ponto?","Uma criança com suas duas medidas. Manter o par permite estudar a relação."],
    ["A tendência dos pontos sobe da esquerda para a direita. Que sinal de associação isso sugere?","Uma associação positiva. Valores maiores no eixo horizontal tendem a acompanhar valores maiores no vertical."],
    ["Em uma viagem, quanto mais tempo se passa dirigindo, menor a distância que falta percorrer até o destino. Que associação se espera?","Negativa enquanto o carro progride no percurso. Uma variável aumenta enquanto a outra tende a diminuir."],
    ["Dias quentes têm mais venda de água e mais chapéus na rua. Que terceira variável pode influenciar ambos?","A temperatura. Ela pode influenciar tanto a sede quanto a escolha de proteção para o sol."],
    ["Muitas pessoas usam guarda-chuva depois que começa a chover. Qual ordem temporal combina com essa observação?","Primeiro chove, depois abrem o guarda-chuva. A ordem ajuda a investigar qual evento poderia causar o outro."],
    ["Alunos que optaram por uma oficina já tinham notas mais altas antes dela. Por que comparar só as notas finais seria frágil?","Os grupos já diferiam antes da oficina. Parte da diferença final pode refletir a seleção de quem participou."],
    ["Um treinador mede tempo e distância de cada corrida. Pode embaralhar só a coluna de tempos antes do gráfico de pontos?","Isso desfaz os pares de cada corrida. Cada ponto combinaria informações potencialmente de corridas diferentes."],
    ["Dois grupos de plantas recebem adubos diferentes, mas só um grupo recebe sol. É possível isolar o efeito do adubo?","A luz varia junto com o adubo. Mantenha luz e demais condições comparáveis para interpretar diferenças de crescimento."],
    ["Como usar sorteio para comparar dois jogos didáticos disponíveis a todos os participantes voluntários?","Sorteie qual jogo cada participante usará. Combine o mesmo tempo e a mesma avaliação. O sorteio ajuda a distribuir diferenças anteriores entre os grupos."],
    ["Uma pesquisa observacional mostrou que quem lê mais tem notas maiores. Escreva uma conclusão compatível com os dados e uma pergunta para investigar.","No grupo observado, mais leitura acompanhou notas maiores. Investigue se o tempo disponível para estudar influencia as duas medidas antes de atribuir o efeito à leitura."],
  ],
  "python-estatistica": [
    ["Qual saída produz len([4, 7, 9]) e o que ela conta?","A saída é 3. len conta registros, incluindo valores repetidos se houver."],
    ["Qual média resulta de sum([1, 3, 8]) / 3?","Python mostra 4.0. O total 12 foi dividido pelas três observações."],
    ["Por que sorted([7, 2, 4]) ajuda a achar a mediana?","A saída é [2, 4, 7]. O valor 4 agora aparece claramente na posição central."],
    ["O que statistics.median([2, 8, 10, 20]) calcula?","A média dos valores centrais é (8 + 10)/2 = 9. A saída é 9.0."],
    ["Qual lista retorna statistics.multimode([2, 3, 3, 2, 7])?","O retorno é [2, 3]. Ambos ocorrem duas vezes, e 2 apareceu primeiro no conjunto original."],
    ["Como obter a amplitude de [12, 9, 21] usando funções prontas?","Use max(dados) - min(dados) depois de guardar a lista em dados. O resultado é 21 − 9 = 12."],
    ["Qual a diferença estatística entre statistics.pstdev([2, 6]) e statistics.stdev([2, 6])?","O primeiro usa os dois valores como população e dá 2. O segundo divide a soma dos quadrados por n − 1 e dá aproximadamente 2,83."],
    ["Qual o valor de statistics.mean([0, 3, 6])? Por que o zero precisa ficar?","A média é 9/3 = 3. O zero é uma observação válida. Removê-lo mudaria o grupo resumido."],
    ["Os dados são [2, None, 4], com None significando ausência. Como calcular a média das respostas válidas?","Use validos = [x for x in dados if x is not None] e statistics.mean(validos). A média válida é 3 e o relatório deve mencionar uma ausência."],
    ["Para uma lista possivelmente vazia, como evitar anunciar uma média inventada?","Após filtrar ausentes, use if validos para decidir se chama statistics.mean(validos). Se a lista estiver vazia, informe “Sem observações válidas”. A média de uma lista vazia é indefinida."],
  ],
  "projeto-final": [
    ["O projeto é investigar a fila do refeitório. Qual pergunta cabe em uma coleta de segunda-feira?","Uma possibilidade é “Quanto tempo durou a espera de cada pessoa observada no almoço de segunda?”. Indique dia, local e medida."],
    ["O tempo vai do início da fila até qual instante? Proponha uma regra que os observadores possam repetir.","Uma regra é parar no início do atendimento. Treine os observadores para usar os mesmos dois instantes."],
    ["Se os horários de entrada e atendimento são 12h10 e 12h17, qual valor colocar na coluna “espera em minutos”?","Subtraia os horários. A espera registrada é de 7 minutos."],
    ["Que colunas bastariam para uma tabela com uma linha por atendimento e sem nomes?","Um código do atendimento, o horário de entrada e o de início do atendimento já permitem calcular o tempo. Registre também o dia se houver mais de uma data."],
    ["O mesmo código aparece duas vezes. Você deve apagar uma linha imediatamente?","Confira os registros originais. Pode haver duplicação ou dois atendimentos reais com um código repetido. Guarde o original e documente a decisão."],
    ["Das 8 esperas registradas, 2 passaram de 10 min. Que porcentagem isso representa?","2/8 = 0,25 = 25%. Indique o critério “mais de 10” e o total de oito atendimentos."],
    ["Os tempos foram 2, 3, 4 e 15 min. Calcule um centro e uma medida de variação para descrever a fila.","A mediana é (3 + 4)/2 = 3,5 min. A amplitude é 15 − 2 = 13 min. A espera longa aparece na medida de variação."],
    ["Queremos mostrar como a espera mediana muda a cada dia. Que gráfico e rótulos usaria?","Use dias no eixo horizontal e mediana da espera, em minutos, no vertical. Marque um ponto por dia e informe quantas observações entraram em cada resumo."],
    ["Uma coleta foi feita só no começo do almoço. Como redigir a conclusão?","Explicite o intervalo observado, por exemplo “Nos oito atendimentos entre 12h e 12h15, duas esperas passaram de 10 min”. Para outras faixas, colete em outros horários."],
    ["Pretendemos comparar a fila antes e depois de reorganizar o balcão. Que plano e limite você registraria?","Use os mesmos horários, dias da semana e regra de medição nos dois períodos. Registre o movimento de clientes. Mudanças na demanda também podem explicar parte da diferença."],
  ],
  "revisao": [
    ["Em 12 votos, 3 escolheram teatro. Qual a porcentagem?","3/12 = 1/4 = 25%. O denominador é o total de votos."],
    ["Há quatro notas 2, 4, 4 e 10. Qual a média?","A soma é 20. Dividindo por 4, a média é 5."],
    ["Em 2, 4, 4 e 10, quais são mediana e moda?","Os dois lugares centrais têm 4. A mediana é 4, e o mesmo número é a moda por aparecer duas vezes."],
    ["Uma turma registra a temperatura diária. Qual gráfico ajuda a ler a mudança ao longo do mês?","Um gráfico de linhas com dias em ordem e temperatura em °C permite acompanhar a evolução."],
    ["Uma caixa tem 3 fichas verdes e 2 brancas. Num sorteio uniforme, qual a chance de não retirar verde?","As 2 brancas são as opções favoráveis entre 5 fichas. A chance é 2/5 = 40%."],
    ["Dois conjuntos A = [2, 3, 4] e B = [1, 3, 5] têm média 3. Como comparar a variação por amplitude?","Em A, a amplitude é 4 − 2 = 2. Em B é 5 − 1 = 4. B cobre o dobro da faixa observada em A."],
    ["Em uma turma, 8 de 10 usam ônibus. Na outra, 6 de 30. Qual a proporção conjunta?","São 14 usuários em 40 alunos, ou 35%. Somar os casos e as bases respeita os tamanhos diferentes das turmas."],
    ["Uma pesquisa ouviu só quem usa a biblioteca e concluiu que toda a escola lê muito. Qual problema existe e como corrigir a coleta?","Usuários da biblioteca podem ler mais que os demais. Sorteie alunos em diferentes turmas, inclusive quem não frequenta a biblioteca."],
    ["Uma rede de escolas observou associação entre tamanho da biblioteca e notas. Pode anunciar efeito causal?","O estudo descreve associação. O tamanho e os recursos de cada escola podem influenciar as duas variáveis. Investigue os grupos e o desenho da comparação."],
    ["Em 20 convites, houve 12 respostas e 9 votos favoráveis. Redija um resultado curto que respeite as ausências.","Entre os 12 respondentes, 9 foram favoráveis, ou 75%. Oito convidados não responderam. A opinião deles continua desconhecida, portanto 75% se refere aos respondentes."],
  ],
};

for (const [topic, lesson] of Object.entries(statisticsLessons)) {
  const examples = workedExamples[topic];
  lesson.pages.push(slide("EXEMPLOS RESOLVIDOS", "Aplique a ideia em duas situações", examples.map(([title, explanation]) =>
    `<div class="stat-example"><strong>${title}</strong><p>${explanation}</p></div>`
  ).join("")));
  lesson.pages = lesson.pages.map((page, index) => ({
    ...page,
    number: index + 1,
    total: lesson.pages.length,
  }));
}
