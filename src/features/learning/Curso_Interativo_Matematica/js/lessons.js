const topics = [
  {
    id: 'mat_unidades',
    title: 'Grandezas, medidas e unidades',
    intro: 'Uma medida junta um número e uma unidade. Dizer “a mesa mede 2” não basta: pode ser 2 metros, 2 centímetros ou outra unidade.\n\nPara converter, use equivalências conhecidas e acompanhe a unidade em cada etapa. Converter unidade muda a forma de escrever a medida, não o objeto medido.',
    examples: [
      ['Exemplo 1 · metro para centímetro', '1 m = 100 cm.\n\nEntão, 2,4 m = 2,4 × 100 cm = 240 cm.'],
      ['Exemplo 2 · minuto para segundo', '1 min = 60 s.\n\n3 min = 3 × 60 s = 180 s.']
    ],
    exercises: [
      ['Escreva a medida completa', 'Uma fita tem 7 centímetros. Registre número e unidade.', '7 cm.', 'O número sozinho não informa qual grandeza foi medida.'],
      ['Converta metro em centímetro', 'Converta 2 m para centímetros.', '1 m = 100 cm. Então 2 m = 2 × 100 = 200 cm.', 'Multiplique por 100 porque cada metro contém 100 centímetros.'],
      ['Converta centímetros em metro', 'Converta 350 cm para metros.', '100 cm = 1 m. Então 350 ÷ 100 = 3,5 m.', 'Divida quando passar de unidade menor para maior.'],
      ['Converta quilogramas em gramas', 'Converta 1,8 kg para gramas.', '1 kg = 1.000 g. Então 1,8 × 1.000 = 1.800 g.', 'A equivalência define o fator da conversão.'],
      ['Converta mililitros em litros', 'Converta 750 mL para litros.', '1.000 mL = 1 L. Então 750 ÷ 1.000 = 0,75 L.', 'A unidade maior recebe um número menor para a mesma quantidade.'],
      ['Compare medidas na mesma unidade', 'Qual é maior: 1,2 m ou 115 cm?', '1,2 m = 120 cm. Como 120 cm > 115 cm, 1,2 m é maior.', 'Converta antes de comparar números com unidades diferentes.'],
      ['Some comprimentos', 'Some 1,25 m e 80 cm. Dê a resposta em metros.', '80 cm = 0,80 m. Então 1,25 + 0,80 = 2,05 m.', 'A soma só faz sentido depois de igualar as unidades.'],
      ['Converta velocidade', 'Um carrinho percorre 120 m em 10 s. Qual é sua velocidade média em m/s?', 'Velocidade = distância ÷ tempo = 120 m ÷ 10 s = 12 m/s.', 'A unidade também é dividida: metros por segundo.'],
      ['Leia uma escala de massa', 'Uma balança indica 2,35 kg. Registre a mesma medida em gramas.', '2,35 kg × 1.000 g/kg = 2.350 g.', 'Escrever o fator com unidades ajuda a verificar o cancelamento.'],
      ['Confira coerência dimensional', 'Uma fórmula diz comprimento = velocidade × tempo. Se velocidade é m/s e tempo é s, qual unidade resulta?', '(m/s) × s = m. A unidade de tempo se cancela, então o resultado é comprimento.', 'As unidades podem revelar uma fórmula incompatível antes da conta.']
    ]
  },
  {
    id: 'mat_decimais',
    title: 'Frações, decimais e arredondamento',
    intro: 'Frações e números decimais são duas maneiras de representar partes de uma unidade. Por exemplo, 1/2 e 0,5 representam a mesma quantidade.\n\nArredondar facilita a leitura, mas descarta detalhes. Guarde os valores necessários durante o cálculo e arredonde no fim, indicando a precisão usada.',
    examples: [
      ['Exemplo 1 · fração para decimal', '3/4 significa 3 ÷ 4.\n\n3 ÷ 4 = 0,75. Portanto, 3/4 = 0,75.'],
      ['Exemplo 2 · arredondar aos centésimos', 'O número 8,376 tem 7 na casa dos milésimos.\n\nComo 7 é maior que 5, aumentamos o centésimo: 8,376 ≈ 8,38.']
    ],
    exercises: [
      ['Transforme metade em decimal', 'Escreva 1/2 como número decimal.', '1 ÷ 2 = 0,5.', 'Dividir o numerador pelo denominador converte a fração.'],
      ['Some decimais', 'Calcule 1,2 + 0,35.', '1,20 + 0,35 = 1,55.', 'Alinhe as casas decimais para somar.'],
      ['Subtraia decimais', 'Calcule 5,00 − 2,75.', '5,00 − 2,75 = 2,25.', 'Complete com zero para enxergar as casas correspondentes.'],
      ['Multiplique por dez', 'Calcule 0,48 × 10.', '0,48 × 10 = 4,8.', 'Multiplicar por 10 move a vírgula uma casa para a direita.'],
      ['Divida por cem', 'Calcule 36 ÷ 100.', '36 ÷ 100 = 0,36.', 'Dividir por 100 move a vírgula duas casas para a esquerda.'],
      ['Compare frações', 'Qual é maior: 2/3 ou 3/5?', '2/3 ≈ 0,667 e 3/5 = 0,6. Logo, 2/3 é maior.', 'Uma comparação decimal é útil quando as frações têm denominadores diferentes.'],
      ['Calcule uma fração de uma medida', 'Quanto é 3/4 de 20 cm?', '20 ÷ 4 = 5 cm por quarto. 3 × 5 = 15 cm.', 'Divida pelo denominador e multiplique pelo numerador.'],
      ['Arredonde aos décimos', 'Arredonde 12,46 aos décimos.', 'A casa dos centésimos é 6, então 12,46 ≈ 12,5.', 'Observe a casa seguinte à precisão desejada.'],
      ['Arredonde aos centésimos', 'Arredonde 7,234 aos centésimos.', 'A casa dos milésimos é 4, então 7,234 ≈ 7,23.', 'Como a casa seguinte é menor que 5, a última casa mantida não muda.'],
      ['Some antes de arredondar', 'Some 1,236 e 2,237 e arredonde o resultado aos centésimos.', '1,236 + 2,237 = 3,473. Aos centésimos: 3,47.', 'Arredondar só no final evita acumular diferenças desnecessárias.']
    ]
  },
  {
    id: 'mat_razoes',
    title: 'Razões, proporções e taxas',
    intro: 'Uma razão compara duas quantidades. A taxa “60 quilômetros por hora” compara distância com tempo.\n\nUma proporção afirma que duas razões são iguais. Ela ajuda a calcular um valor desconhecido quando a relação permanece constante.',
    examples: [
      ['Exemplo 1 · receita em proporção', 'Uma receita usa 2 copos para 4 pessoas.\n\nPara 8 pessoas, dobre as porções: 2 × 2 = 4 copos.'],
      ['Exemplo 2 · taxa por unidade', '12 páginas foram lidas em 3 minutos.\n\n12 ÷ 3 = 4 páginas por minuto.']
    ],
    exercises: [
      ['Escreva uma razão', 'Há 2 bolas azuis e 3 vermelhas. Escreva a razão azuis para vermelhas.', '2 para 3, ou 2:3.', 'A ordem dos nomes precisa acompanhar a ordem dos números.'],
      ['Simplifique uma razão', 'Simplifique 6:9.', 'Divida os dois números por 3: 6:9 = 2:3.', 'A razão mantém o mesmo valor ao dividir ambos pelo mesmo número.'],
      ['Calcule uma taxa unitária', 'Um pacote de 4 lápis custa R$ 12. Qual é o preço por lápis?', '12 ÷ 4 = R$ 3 por lápis.', 'A taxa unitária corresponde a uma unidade do item.'],
      ['Amplie uma proporção', 'Se 3 cadernos custam R$ 24, quanto custam 6 pelo mesmo preço unitário?', '6 é o dobro de 3. O preço também dobra: 24 × 2 = R$ 48.', 'A proporcionalidade direta preserva o preço por caderno.'],
      ['Encontre o valor faltante', '4 metros de tecido custam R$ 30. Quanto custam 10 metros na mesma taxa?', 'Preço por metro = 30 ÷ 4 = R$ 7,50. Para 10 m: 7,50 × 10 = R$ 75.', 'Calcular a taxa unitária deixa claro o passo intermediário.'],
      ['Compare velocidades', 'Quem é mais rápido: 150 m em 30 s ou 200 m em 50 s?', '150 ÷ 30 = 5 m/s. 200 ÷ 50 = 4 m/s. O primeiro é mais rápido.', 'Compare taxas com a mesma unidade.'],
      ['Ajuste uma mistura', 'Uma mistura usa 2 partes de água para 1 parte de concentrado. Quantas partes de água para 4 de concentrado?', 'A razão é 2:1. Multiplicando ambas as partes por 4, água = 8 partes.', 'Multiplique os dois termos para manter a proporção.'],
      ['Use uma escala', 'No mapa, 1 cm representa 5 km. Que distância real representa 3,2 cm?', '3,2 × 5 = 16 km.', 'A escala é uma taxa entre distância no desenho e distância real.'],
      ['Resolva uma proporção', 'Se 5 peças são produzidas em 2 horas, quantas em 8 horas no mesmo ritmo?', '8 horas são 4 vezes 2 horas. Então 5 × 4 = 20 peças.', 'A relação só vale se o ritmo permanecer constante.'],
      ['Verifique se a relação é proporcional', 'Uma tabela mostra 2 itens por R$ 10 e 5 itens por R$ 25. O preço é proporcional?', '10 ÷ 2 = 5 reais por item e 25 ÷ 5 = 5 reais por item. Sim, os dados mantêm a mesma taxa.', 'Confira a razão unitária em mais de um par.']
    ]
  },
  {
    id: 'mat_porcentagem',
    title: 'Porcentagens e escalas',
    intro: 'Porcentagem significa “por cem”. 25% é 25 de cada 100, ou um quarto.\n\nEscalas usam uma razão para diminuir ou ampliar uma representação. Confira as unidades dos dois lados antes de multiplicar.',
    examples: [
      ['Exemplo 1 · calcular 20%', '10% de 80 é 8. Então 20% é o dobro: 16.\n\nLogo, 20% de 80 = 16.'],
      ['Exemplo 2 · escala de desenho', 'Uma escala 1:100 diz que 1 unidade no desenho representa 100 unidades reais.\n\n2 cm no desenho representam 200 cm = 2 m.']
    ],
    exercises: [
      ['Leia 1%', 'Quanto é 1% de 200?', '1% = 1/100. Então 200 ÷ 100 = 2.', 'Um por cento é dividir a quantidade em cem partes iguais.'],
      ['Calcule 10%', 'Quanto é 10% de 90?', '90 ÷ 10 = 9.', 'Dez por cento pode ser calculado dividindo por 10.'],
      ['Calcule 25%', 'Quanto é 25% de 80?', '25% = 1/4. 80 ÷ 4 = 20.', 'Conhecer frações equivalentes facilita o cálculo.'],
      ['Calcule 15%', 'Quanto é 15% de 200?', '10% de 200 = 20; 5% = 10. Total: 30.', 'Separe 15% em parcelas fáceis de calcular.'],
      ['Encontre a porcentagem', '18 respostas positivas em 24 correspondem a qual porcentagem?', '18 ÷ 24 = 0,75. 0,75 × 100% = 75%.', 'Divida a parte pelo total antes de converter para porcentagem.'],
      ['Aplique um desconto', 'Um caderno custa R$ 40 e recebe desconto de 10%. Qual é o novo preço?', '10% de 40 = 4. Novo preço = 40 − 4 = R$ 36.', 'Desconto é uma parte retirada do preço inicial.'],
      ['Calcule um aumento', 'Uma quantidade de 50 aumenta 20%. Qual é o novo valor?', '20% de 50 = 10. Novo valor = 50 + 10 = 60.', 'Aumentar 20% significa somar 20% do valor inicial.'],
      ['Interprete uma escala', 'Em escala 1:50, um desenho mede 4 cm. Qual é o comprimento real em centímetros?', '4 × 50 = 200 cm.', 'Multiplique pela escala mantendo a mesma unidade.'],
      ['Converta a escala para metros', 'Na escala 1:200, 3,5 cm no desenho representam quantos metros?', '3,5 × 200 = 700 cm. 700 cm ÷ 100 = 7 m.', 'Converta a unidade depois de aplicar a escala.'],
      ['Compare percentuais', 'Um método teve 42 acertos em 60; outro, 35 em 50. Qual percentual cada um teve?', '42/60 = 0,70 = 70%. 35/50 = 0,70 = 70%. Os percentuais são iguais.', 'Compare percentuais usando cada total como denominador.']
    ]
  },
  {
    id: 'mat_potencias',
    title: 'Potências e notação científica',
    intro: 'Uma potência representa uma multiplicação repetida. 10³ significa 10 × 10 × 10.\n\nA notação científica escreve números muito grandes ou pequenos como um número entre 1 e 10 multiplicado por uma potência de 10.',
    examples: [
      ['Exemplo 1 · potência', '2⁴ = 2 × 2 × 2 × 2 = 16.'],
      ['Exemplo 2 · notação científica', '45.000 = 4,5 × 10⁴.\n\nA vírgula foi deslocada quatro casas para a esquerda, então o expoente é 4.']
    ],
    exercises: [
      ['Calcule um quadrado', 'Calcule 3².', '3² = 3 × 3 = 9.', 'O expoente 2 indica dois fatores iguais a 3.'],
      ['Calcule um cubo', 'Calcule 2³.', '2³ = 2 × 2 × 2 = 8.', 'Liste os fatores para não confundir potência com multiplicação por 3.'],
      ['Multiplique potências de mesma base', 'Calcule 10² × 10³.', '10² × 10³ = 10⁵ = 100.000.', 'Ao multiplicar potências de mesma base, somam-se os expoentes.'],
      ['Divida potências de mesma base', 'Calcule 10⁶ ÷ 10².', '10⁶ ÷ 10² = 10⁴ = 10.000.', 'Ao dividir potências de mesma base, subtraem-se os expoentes.'],
      ['Escreva um número grande', 'Escreva 3.200.000 em notação científica.', '3.200.000 = 3,2 × 10⁶.', 'A vírgula fica depois do primeiro algarismo diferente de zero.'],
      ['Escreva um número pequeno', 'Escreva 0,00045 em notação científica.', '0,00045 = 4,5 × 10⁻⁴.', 'O expoente negativo registra quantas casas a vírgula foi deslocada para a direita.'],
      ['Compare ordens de grandeza', 'Qual é maior: 6 × 10³ ou 2 × 10⁴?', '6 × 10³ = 6.000; 2 × 10⁴ = 20.000. O segundo é maior.', 'Compare expoentes e, se necessário, transforme em número decimal.'],
      ['Multiplique notação científica', 'Calcule (2 × 10³)(3 × 10²).', '2 × 3 = 6 e 10³ × 10² = 10⁵. Resultado: 6 × 10⁵.', 'Multiplique os coeficientes e some os expoentes.'],
      ['Divida notação científica', 'Calcule (8 × 10⁶) ÷ (2 × 10²).', '8 ÷ 2 = 4 e 10⁶ ÷ 10² = 10⁴. Resultado: 4 × 10⁴.', 'Divida os coeficientes e subtraia os expoentes.'],
      ['Escolha uma ordem de grandeza', 'Uma peça mede 0,000003 m. Escreva a medida em notação científica.', '0,000003 m = 3 × 10⁻⁶ m.', 'Escrever a ordem de grandeza ajuda a comparar escalas muito diferentes.']
    ]
  },
  {
    id: 'mat_equacoes',
    title: 'Álgebra, fórmulas e equações',
    intro: 'Uma letra pode representar um número que ainda não conhecemos. Uma equação diz que duas expressões têm o mesmo valor.\n\nPara manter a igualdade, faça a mesma operação nos dois lados. Depois confira a resposta substituindo o valor encontrado na equação original.',
    examples: [
      ['Exemplo 1 · equação simples', 'x + 5 = 12.\n\nSubtraia 5 dos dois lados: x = 7.\n\nConfira: 7 + 5 = 12.'],
      ['Exemplo 2 · fórmula de velocidade', 'v = d/t. Se d = 100 m e t = 20 s, então v = 100/20 = 5 m/s.']
    ],
    exercises: [
      ['Encontre o número', 'Resolva x + 3 = 10.', 'Subtraia 3 dos dois lados: x = 7.', 'A operação inversa de somar 3 é subtrair 3.'],
      ['Resolva uma subtração', 'Resolva x − 4 = 9.', 'Some 4 aos dois lados: x = 13.', 'Confira: 13 − 4 = 9.'],
      ['Desfaça uma multiplicação', 'Resolva 3x = 18.', 'Divida os dois lados por 3: x = 6.', 'Divisão desfaz a multiplicação por 3.'],
      ['Resolva uma equação em duas etapas', 'Resolva 2x + 5 = 17.', 'Subtraia 5: 2x = 12. Divida por 2: x = 6.', 'Isole a incógnita desfazendo as operações na ordem inversa.'],
      ['Use uma fórmula de perímetro', 'Um retângulo tem lados a e 4 cm; perímetro 18 cm. Encontre a usando P = 2a + 8.', '18 = 2a + 8. Subtraia 8: 10 = 2a. Logo, a = 5 cm.', 'Escreva unidades junto das medidas e confira a fórmula.'],
      ['Isole a distância', 'Na fórmula v = d/t, encontre d para v = 3 m/s e t = 8 s.', 'Multiplique por t: d = v × t = 3 × 8 = 24 m.', 'Multiplicar a velocidade pelo tempo recupera a distância.'],
      ['Converta temperatura', 'Use C = (F − 32) × 5/9 para calcular C quando F = 68.', 'C = (68 − 32) × 5/9 = 36 × 5/9 = 20 °C.', 'Respeite os parênteses antes de multiplicar.'],
      ['Resolva com parênteses', 'Resolva 3(x − 2) = 12.', 'Divida por 3: x − 2 = 4. Some 2: x = 6.', 'A divisão desfaz o fator que multiplica todo o parêntese.'],
      ['Confira uma solução', 'Verifique se x = 4 resolve 5x − 2 = 18.', '5 × 4 − 2 = 20 − 2 = 18. Sim, x = 4 resolve.', 'Substituir a resposta na equação é uma conferência independente.'],
      ['Modele uma situação', 'Uma taxa fixa de R$ 6 mais R$ 2 por item totaliza R$ 20. Quantos itens foram comprados?', '6 + 2n = 20. Então 2n = 14 e n = 7 itens.', 'Transformar o texto em equação torna visível o valor fixo e o valor por item.']
    ]
  },
  {
    id: 'mat_funcoes',
    title: 'Funções e modelos lineares',
    intro: 'Uma função associa uma entrada a uma saída seguindo uma regra. Se cada hora acrescenta 3 unidades a uma quantidade inicial de 2, a regra é y = 2 + 3x.\n\nUm modelo é uma descrição matemática simplificada. Ele deve ser comparado aos dados e usado apenas nas condições em que faz sentido.',
    examples: [
      ['Exemplo 1 · calcular uma função', 'Para f(x) = 2x + 1, use x = 3.\n\nf(3) = 2 × 3 + 1 = 7.'],
      ['Exemplo 2 · taxa e valor inicial', 'y = 5 + 4x começa em 5 e aumenta 4 a cada unidade de x.\n\nSe x = 2, y = 5 + 8 = 13.']
    ],
    exercises: [
      ['Calcule uma saída', 'Se f(x) = x + 2, quanto vale f(3)?', 'f(3) = 3 + 2 = 5.', 'Substitua x pelo valor dado.'],
      ['Use uma taxa', 'Se f(x) = 4x, encontre f(5).', 'f(5) = 4 × 5 = 20.', 'A taxa 4 multiplica cada entrada.'],
      ['Inclua valor inicial', 'Para y = 3 + 2x, calcule y quando x = 4.', 'y = 3 + 2 × 4 = 11.', 'O 3 é o valor de partida; 2 é o acréscimo por unidade.'],
      ['Encontre a entrada', 'Se y = 2x + 1 e y = 9, qual é x?', '9 = 2x + 1. Então 2x = 8 e x = 4.', 'Reorganize a equação para descobrir a entrada.'],
      ['Calcule uma diferença', 'Um sensor segue y = 0,5x. Quanto muda y quando x passa de 10 para 14?', 'y(10) = 5 e y(14) = 7. A diferença é 2 unidades.', 'Compare duas saídas do mesmo modelo.'],
      ['Interprete inclinação', 'Em y = 7 + 3x, o que significa o número 3?', 'A saída aumenta 3 unidades quando a entrada aumenta 1 unidade.', 'A inclinação representa a taxa de variação do modelo linear.'],
      ['Encontre valor inicial', 'Uma relação linear tem inclinação 2 e passa pelo ponto (0, 5). Escreva a regra.', 'Quando x = 0, y = 5. Portanto, y = 5 + 2x.', 'O intercepto é a saída quando a entrada vale zero.'],
      ['Ajuste uma reta simples', 'Uma linha passa por (0, 4) e (3, 10). Encontre sua inclinação.', 'Inclinação = (10 − 4)/(3 − 0) = 6/3 = 2.', 'Use mudança vertical dividida pela mudança horizontal.'],
      ['Preveja dentro da faixa', 'A regra y = 10 + 2x foi observada para x entre 0 e 5. Calcule y para x = 4.', 'y = 10 + 2 × 4 = 18.', 'A entrada está dentro da faixa observada, onde a previsão é mais justificável.'],
      ['Reconheça extrapolação', 'A mesma regra foi observada entre x = 0 e x = 5. Por que prever em x = 100 exige cuidado?', 'x = 100 está muito fora da faixa observada; a relação pode deixar de ser linear.', 'Uma fórmula calculável não garante que o modelo continue válido fora dos dados.']
    ]
  },
  {
    id: 'mat_graficos',
    title: 'Plano cartesiano e leitura de gráficos',
    intro: 'Um ponto no plano cartesiano usa dois números: primeiro a posição horizontal x, depois a vertical y. O par (2, 5) fica 2 unidades para a direita e 5 para cima.\n\nGráficos mostram relações, mas a escala e os rótulos mudam a leitura. Sempre confira origem, intervalos e unidade antes de comparar alturas ou inclinações.',
    examples: [
      ['Exemplo 1 · localizar um ponto', 'No ponto (3, 2), x = 3 e y = 2.\n\nLeia primeiro na horizontal e depois na vertical.'],
      ['Exemplo 2 · ler uma tendência', 'Uma reta passa por (0, 1) e (2, 5).\n\nA cada 2 passos em x, y sobe 4; a inclinação é 4/2 = 2.']
    ],
    exercises: [
      ['Leia a coordenada x', 'No ponto (4, 7), qual é a coordenada horizontal?', 'x = 4.', 'A primeira coordenada sempre representa a posição horizontal.'],
      ['Leia a coordenada y', 'No ponto (4, 7), qual é a coordenada vertical?', 'y = 7.', 'A segunda coordenada representa a posição vertical.'],
      ['Localize a origem', 'Quais coordenadas têm o ponto onde os eixos se cruzam?', '(0, 0).', 'A origem é o início de ambos os eixos.'],
      ['Calcule uma inclinação', 'Encontre a inclinação entre (1, 2) e (3, 6).', '(6 − 2)/(3 − 1) = 4/2 = 2.', 'Inclinação é mudança em y dividida pela mudança em x.'],
      ['Leia um intercepto', 'Uma reta cruza o eixo y em 5. Qual é y quando x = 0?', 'y = 5.', 'No eixo vertical, a coordenada horizontal vale zero.'],
      ['Compare escalas', 'Um gráfico mostra 0, 10, 20 no eixo y. Qual é a distância numérica entre marcas vizinhas?', '20 − 10 = 10; cada intervalo representa 10 unidades.', 'A distância visual não é o valor: leia os rótulos.'],
      ['Interprete uma linha', 'A linha passa por (0, 2) e (1, 5). Qual regra linear combina com esses pontos?', 'Inclinação = 3 e intercepto = 2. Regra: y = 2 + 3x.', 'Uma inclinação e um intercepto definem a reta.'],
      ['Encontre um valor no gráfico', 'Na regra y = 4x + 1, qual é y para x = 3?', 'y = 4 × 3 + 1 = 13.', 'Substitua a coordenada x na regra da linha.'],
      ['Detecte eixo truncado', 'Um gráfico de barras começa o eixo em 90 em vez de 0. O que isso pode causar?', 'Diferenças pequenas podem parecer visualmente muito grandes.', 'Verifique a escala para não exagerar comparações.'],
      ['Explique uma tendência', 'Uma linha sobe da esquerda para a direita. O que isso diz sobre x e y?', 'Nos pontos mostrados, valores maiores de x aparecem junto de valores maiores de y.', 'Tendência visual não demonstra que x causou a mudança em y.']
    ]
  },
  {
    id: 'mat_geometria',
    title: 'Geometria para medir',
    intro: 'Perímetro mede o contorno. Área mede a superfície. Volume mede o espaço ocupado. As fórmulas dependem da forma e usam unidades diferentes.\n\nComprimentos usam unidades como cm. Áreas usam unidades quadradas, como cm². Volumes usam unidades cúbicas, como cm³.',
    examples: [
      ['Exemplo 1 · área de retângulo', 'Base = 5 cm e altura = 3 cm.\n\nÁrea = base × altura = 5 × 3 = 15 cm².'],
      ['Exemplo 2 · volume de caixa', 'Comprimento 4 cm, largura 2 cm e altura 3 cm.\n\nVolume = 4 × 2 × 3 = 24 cm³.']
    ],
    exercises: [
      ['Calcule o perímetro', 'Um quadrado tem lado de 4 cm. Qual é seu perímetro?', 'P = 4 × 4 = 16 cm.', 'Perímetro soma os quatro lados e usa unidade de comprimento.'],
      ['Calcule a área', 'Um retângulo mede 6 cm por 3 cm. Qual é sua área?', 'A = 6 × 3 = 18 cm².', 'Área multiplica dois comprimentos.'],
      ['Encontre um lado', 'A área de um retângulo é 20 cm² e a base é 5 cm. Qual é a altura?', '20 ÷ 5 = 4 cm.', 'Divida a área pelo lado conhecido.'],
      ['Calcule a área de triângulo', 'Base 8 cm e altura 5 cm. Qual é a área?', 'A = (8 × 5)/2 = 20 cm².', 'O fator 1/2 diferencia triângulo de retângulo com mesma base e altura.'],
      ['Calcule o volume de um cubo', 'Um cubo tem lado 3 cm. Qual é o volume?', 'V = 3 × 3 × 3 = 27 cm³.', 'Volume usa três dimensões e unidade cúbica.'],
      ['Converta área', 'Converta 1 m² para cm².', '1 m = 100 cm; então 1 m² = 100 × 100 = 10.000 cm².', 'A conversão de área aplica o fator duas vezes.'],
      ['Converta volume', 'Converta 1 cm³ para mililitros.', '1 cm³ = 1 mL.', 'Essa equivalência é útil em recipientes e volumes pequenos.'],
      ['Encontre volume de caixa', 'Uma caixa mede 10 cm × 4 cm × 2 cm. Qual é seu volume?', '10 × 4 × 2 = 80 cm³.', 'Multiplique as três dimensões perpendiculares.'],
      ['Calcule área de círculo', 'Use π ≈ 3,14 e raio 2 cm. Qual é a área aproximada?', 'A = πr² ≈ 3,14 × 2² = 12,56 cm².', 'O raio é elevado ao quadrado; a área não é um comprimento.'],
      ['Cheque a unidade da fórmula', 'Uma fórmula para área multiplica 5 m por 2 m. Qual é a unidade do resultado?', '5 m × 2 m = 10 m².', 'Multiplicar unidades também faz parte do cálculo.']
    ]
  },
  {
    id: 'mat_trigonometria',
    title: 'Ângulos e trigonometria',
    intro: 'Um triângulo retângulo tem um ângulo de 90°. Em relação a um dos outros ângulos, os lados recebem os nomes oposto, adjacente e hipotenusa.\n\nSeno, cosseno e tangente comparam esses lados. A calculadora precisa estar no modo correto, normalmente graus quando o ângulo é informado em °.',
    examples: [
      ['Exemplo 1 · tangente como razão', 'Para um ângulo, lado oposto = 3 e adjacente = 4.\n\ntan(θ) = 3/4 = 0,75.'],
      ['Exemplo 2 · achar altura', 'Uma rampa tem 5 m de comprimento inclinado e ângulo de 30° com o chão.\n\nAltura = 5 × sen(30°) = 5 × 0,5 = 2,5 m.']
    ],
    exercises: [
      ['Some ângulos retos', 'Quanto somam os ângulos agudos de um triângulo retângulo?', '180° − 90° = 90°.', 'A soma interna dos ângulos de qualquer triângulo é 180°.'],
      ['Identifique a hipotenusa', 'Qual lado fica oposto ao ângulo de 90°?', 'A hipotenusa.', 'Ela é o maior lado do triângulo retângulo.'],
      ['Use Pitágoras', 'Catetos medem 3 cm e 4 cm. Encontre a hipotenusa.', 'c² = 3² + 4² = 9 + 16 = 25; c = 5 cm.', 'O teorema relaciona os quadrados dos três lados.'],
      ['Calcule seno como razão', 'Para um ângulo, lado oposto = 3 e hipotenusa = 5. Qual é o seno?', 'sen(θ) = 3/5 = 0,6.', 'Seno compara o lado oposto com a hipotenusa.'],
      ['Calcule cosseno como razão', 'Lado adjacente = 4 e hipotenusa = 5. Qual é o cosseno?', 'cos(θ) = 4/5 = 0,8.', 'Cosseno compara o lado adjacente com a hipotenusa.'],
      ['Calcule tangente como razão', 'Lado oposto = 6 e adjacente = 8. Qual é a tangente?', 'tan(θ) = 6/8 = 0,75.', 'Tangente compara oposto e adjacente.'],
      ['Encontre altura com seno', 'Uma escada de 10 m faz 30° com o chão. Use sen(30°)=0,5 para estimar a altura.', 'Altura = 10 × 0,5 = 5 m.', 'A escada é a hipotenusa e a altura é o lado oposto.'],
      ['Encontre distância horizontal', 'Uma rampa de 10 m faz 60° com o chão. Use cos(60°)=0,5.', 'Distância horizontal = 10 × 0,5 = 5 m.', 'O chão é o lado adjacente ao ângulo.'],
      ['Estime um ângulo', 'A tangente vale 1. Qual é o ângulo agudo correspondente?', 'tan(45°) = 1. Portanto, θ = 45°.', 'Esse valor é conhecido para o triângulo retângulo isósceles.'],
      ['Confira uma medida indireta', 'Um objeto está a 4 m horizontalmente; o ângulo de elevação é 45°. Use tan(45°)=1 para encontrar a altura.', 'tan(45°) = altura/4 = 1. Então a altura é 4 m.', 'A medição indireta depende do ângulo e da distância estarem bem definidos.']
    ]
  },
  {
    id: 'mat_sistemas',
    title: 'Sistemas lineares e matrizes',
    intro: 'Um sistema reúne equações que precisam ser verdadeiras ao mesmo tempo. A solução é o conjunto de valores que satisfaz todas elas.\n\nUma matriz organiza os coeficientes em linhas e colunas. Antes de calcular, confira se as equações representam informações independentes.',
    examples: [
      ['Exemplo 1 · substituição', 'x + y = 7 e x = 3.\n\nSubstitua: 3 + y = 7. Então y = 4.'],
      ['Exemplo 2 · duas equações', 'x + y = 10 e x − y = 2.\n\nSomando as equações: 2x = 12, então x = 6. Depois y = 4.']
    ],
    exercises: [
      ['Resolva um sistema direto', 'Resolva x + y = 8 quando x = 3.', '3 + y = 8, então y = 5.', 'Substituição usa um valor já conhecido na outra equação.'],
      ['Use duas equações', 'Resolva x + y = 9 e x = 4.', '4 + y = 9, então y = 5.', 'A solução precisa satisfazer ambas as equações.'],
      ['Some equações', 'Resolva x + y = 7 e x − y = 1.', 'Somando: 2x = 8, logo x = 4. Substituindo: y = 3.', 'A soma elimina y porque os coeficientes são opostos.'],
      ['Confira uma solução', 'Verifique se x=2 e y=3 resolve 2x+y=7 e x+y=5.', '2×2+3 = 7 e 2+3 = 5. Sim, resolve as duas.', 'Teste cada equação, não apenas uma delas.'],
      ['Modele preços', 'Dois cadernos e um lápis custam 11. Um caderno e um lápis custam 7. Encontre os preços.', '2c+l=11 e c+l=7. Subtraindo: c=4. Então l=3.', 'Escreva uma equação por compra e resolva o sistema.'],
      ['Leia coeficientes em matriz', 'Qual matriz representa x+y=5 e 2x−y=1?', 'A matriz de coeficientes é [[1,1],[2,-1]] e os resultados são [5,1].', 'Mantenha a ordem das variáveis igual em todas as linhas.'],
      ['Resolva por substituição', 'Resolva y=2x e x+y=12.', 'Substitua: x+2x=12. Então x=4 e y=8.', 'Substituir reduz o sistema a uma equação.'],
      ['Perceba equações incompatíveis', 'O sistema x+y=4 e x+y=7 tem solução?', 'Não. O mesmo lado não pode ser igual a 4 e 7 ao mesmo tempo.', 'Equações contraditórias não têm solução comum.'],
      ['Perceba várias soluções', 'As equações 2x+2y=10 e x+y=5 trazem informações diferentes?', 'Não. A primeira é o dobro da segunda; representam a mesma reta e há várias soluções.', 'Equações dependentes não determinam um único par.'],
      ['Aplique sistema a calibração simples', 'Uma relação V=aT+b passa pelos pontos (T=0,V=1) e (T=2,V=5). Encontre a e b.', 'Em T=0, b=1. Em T=2: 2a+1=5, então a=2. O modelo é V=2T+1.', 'Dois pontos independentes definem uma reta; use unidades e faixa de validade no relatório.']
    ]
  }
];

const lessons = topics.flatMap((topic) => [
  {
    id: topic.id,
    section: topic.title,
    title: topic.title,
    intro: topic.intro,
    examples: topic.examples.map(([label, content]) => ({ label, content }))
  },
  {
    id: topic.id + '_exercicios',
    section: topic.title,
    title: 'Exercícios · ' + topic.title,
    intro: 'Tente resolver cada enunciado antes de abrir a tecla azul. As respostas avançam do mais simples para aplicações com várias etapas.',
    exercises: topic.exercises.map(([title, prompt, solution, comment]) => ({ title, prompt, solution, comment }))
  }
]);

export default lessons;
