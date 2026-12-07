const lessonCollection = [
    {
        title: 'Velocidade instantânea e derivadas',
        subtitle: 'Da média em um intervalo à mudança em um instante.',
        lead: 'Uma leitura de velocidade no velocímetro parece instantânea. A matemática chega a essa ideia começando por duas posições próximas e diminuindo o intervalo entre elas.',
        idea: 'A inclinação de uma secante mede a variação média. Quando o segundo ponto se aproxima do primeiro, a secante tende a uma tangente. O número que descreve essa inclinação-limite é a derivada: uma taxa local de mudança.',
        formula: 'v<sub>m</sub> = Δs / Δt &nbsp;→&nbsp; v(t) = s′(t)',
        formulaNote: 'A unidade da derivada combina a unidade de saída com a unidade de entrada: metros por segundo, reais por mês, graus por minuto.',
        example: [
            'Considere a posição s(t) = t², em metros, com t em segundos.',
            'Entre t = 2 e t = 2 + h, a velocidade média é [(2 + h)² − 2²] / h = 4 + h.',
            'Ao fazer h tender a zero, a velocidade instantânea em t = 2 é 4 m/s. A posição não “anda 4 metros”; sua taxa naquele instante é 4 metros por segundo.'
        ],
        caution: 'Não confunda valor da função, variação da função e taxa de variação. s(2) = 4 m é posição; s′(2) = 4 m/s é velocidade.',
        visual: 'secant',
        slider: { label: 'Intervalo h', min: 0.04, max: 1.8, step: 0.01, value: 1.2, unit: 's' },
        animation: 'approach-min',
        labTitle: 'A secante se aproxima da tangente',
        labIntro: 'O gráfico usa s(t) = t². Arraste h para reduzir o intervalo. Os pontos continuam distintos, mas a inclinação da secante se aproxima da inclinação da tangente em t = 1.',
        labMeaning: 'A derivada nasce de um processo de aproximação: não é uma “variação em tempo zero”, e sim o limite das taxas médias em intervalos cada vez menores.',
        challenge: 'Antes de abrir: o que acontece com a inclinação quando h diminui?',
        answer: 'A inclinação da secante é 2 + h. Quando h tende a zero, ela tende a 2, que é s′(1). A altura do segundo ponto também se aproxima da altura do primeiro.'
    },
    {
        title: 'A derivada como limite e reta tangente',
        subtitle: 'Uma fórmula que reúne comportamento local e geometria.',
        lead: 'A derivada de f no ponto a compara f(a) com f(a + h). A diferença no resultado é dividida pela diferença na entrada; depois investigamos o que essa razão faz quando h fica muito pequeno.',
        idea: 'O quociente incremental é a inclinação da secante que passa por (a, f(a)) e (a + h, f(a + h)). Seu limite, quando existe e é finito, define f′(a). Geometricamente, essa inclinação determina a reta tangente local.',
        formula: 'f′(a) = lim<sub>h→0</sub> [f(a + h) − f(a)] / h',
        formulaNote: 'A equação da tangente é y − f(a) = f′(a)(x − a). A reta aproxima a curva perto de a; longe dali, pode deixar de ser uma boa aproximação.',
        example: [
            'Para f(x) = x², no ponto a = 3, o quociente é [(3 + h)² − 9] / h.',
            'Expandindo e simplificando: (9 + 6h + h² − 9) / h = 6 + h.',
            'O limite é 6. Portanto, a tangente em (3, 9) tem inclinação 6 e equação y − 9 = 6(x − 3), ou y = 6x − 9.'
        ],
        caution: 'Uma função pode ser contínua e não ter derivada em um ponto, como |x| em x = 0: as inclinações laterais chegam a valores diferentes.',
        visual: 'tangent',
        slider: { label: 'Ponto a', min: -1.5, max: 2.2, step: 0.01, value: 1, unit: '' },
        labTitle: 'A tangente muda com o ponto escolhido',
        labIntro: 'Mova o ponto a no gráfico de f(x) = x². A reta laranja acompanha a curva, mas sua inclinação depende da posição: f′(a) = 2a.',
        labMeaning: 'Em a = 0, a tangente é horizontal e a derivada vale zero. Para a positivo, a curva sobe; para a negativo, desce.',
        challenge: 'Em que ponto a tangente fica horizontal? E em qual ponto sua inclinação é 4?',
        answer: 'A tangente fica horizontal em a = 0, pois f′(0) = 0. Sua inclinação vale 4 em a = 2, pois f′(2) = 2·2 = 4.'
    },
    {
        title: 'Regras de derivação, cadeia e derivação implícita',
        subtitle: 'Transforme funções complexas em passos menores.',
        lead: 'As regras de derivação condensam limites já compreendidos. Elas permitem derivar somas, produtos, quocientes e composições sem reconstruir o limite do zero a cada exercício.',
        idea: 'Na regra da cadeia, derivamos a camada de fora e multiplicamos pela derivada da camada de dentro. Na derivação implícita, derivamos os dois lados de uma relação e lembramos que y depende de x.',
        formula: '(f∘g)′(x) = f′(g(x)) · g′(x) &nbsp; | &nbsp; (uv)′ = u′v + uv′',
        formulaNote: 'Produto: preserve a ordem dos fatores. Quociente: use a regra completa. Implícita: ao derivar y² em relação a x, surge 2y·y′.',
        example: [
            'Se F(x) = (x² + 1)³, a camada externa é u³ e a interna é u = x² + 1.',
            'A derivada externa é 3u²; a derivada interna é 2x. Multiplicando: F′(x) = 6x(x² + 1)².',
            'Para x² + y² = 25, derivar implicitamente dá 2x + 2y·y′ = 0; portanto, y′ = −x/y quando y ≠ 0.'
        ],
        caution: 'Na regra da cadeia, esquecer a derivada da parte interna é um erro comum: d/dx[sin(x²)] = cos(x²)·2x, não apenas cos(x²).',
        visual: 'chain',
        slider: { label: 'Entrada x', min: -1.5, max: 1.5, step: 0.01, value: 0.8, unit: '' },
        labTitle: 'A cadeia acompanha as camadas',
        labIntro: 'Observe F(x) = (x² + 1)². O controle move o ponto x. O gráfico mostra F e F′, enquanto a leitura calcula 4x(x² + 1), preservando a contribuição das duas camadas.',
        labMeaning: 'Uma composição é uma sequência de transformações. A derivada mede o efeito total multiplicando as taxas locais de cada etapa.',
        challenge: 'Em x = 1, calcule a derivada de F(x) = (x² + 1)².',
        answer: 'F′(x) = 4x(x² + 1). Em x = 1, F′(1) = 4·1·2 = 8.'
    },
    {
        title: 'Limites: enxergar o que acontece perto',
        subtitle: 'O comportamento próximo pode existir mesmo quando o valor no ponto não existe.',
        lead: 'Um limite pergunta para onde os valores de uma função se aproximam quando a entrada se aproxima de um ponto. Não pergunta necessariamente o valor da função naquele ponto.',
        idea: 'Para estudar o limite, compare valores à esquerda e à direita, teste aproximações numéricas e simplifique expressões quando isso preserva o comportamento próximo. A continuidade reúne três condições: f(a) existe, o limite existe e os dois são iguais.',
        formula: 'lim<sub>x→a</sub> f(x) = L &nbsp; significa que f(x) fica perto de L quando x fica perto de a.',
        formulaNote: 'O ponto a pode estar fora do domínio. Um “buraco” no gráfico não impede que exista um limite finito.',
        example: [
            'Para x ≠ 1, (x² − 1)/(x − 1) = [(x − 1)(x + 1)]/(x − 1) = x + 1.',
            'Quando x se aproxima de 1, x + 1 se aproxima de 2.',
            'A expressão original não está definida em x = 1, mas seu limite é 2. Definir f(1) = 2 preencheria o buraco e tornaria a função contínua ali.'
        ],
        caution: 'Substituir diretamente x = a só resolve o limite quando a expressão está definida e a substituição é compatível com a continuidade.',
        visual: 'limit',
        slider: { label: 'Entrada x', min: 0.45, max: 1.55, step: 0.001, value: 1.35, unit: '' },
        animation: 'approach-one',
        labTitle: 'Aproxime-se do buraco pelos dois lados',
        labIntro: 'A curva representa (x² − 1)/(x − 1), para x ≠ 1. O ponto aberto marca a entrada ausente. Arraste x para perto de 1 e veja a saída se aproximar de 2.',
        labMeaning: 'O gráfico diferencia “valor da função” de “limite”. O limite descreve uma tendência; preencher o ponto é uma decisão separada.',
        challenge: 'Se definirmos g(1) = 5, o limite muda? A função fica contínua em 1?',
        answer: 'O limite continua sendo 2, pois os valores próximos não mudaram. A função não é contínua em 1: o valor g(1) = 5 não coincide com o limite.'
    },
    {
        title: 'Limites laterais e limites infinitos',
        subtitle: 'A esquerda e a direita podem contar histórias diferentes.',
        lead: 'Quando o domínio ou o gráfico se comporta de maneira distinta em cada lado, os limites laterais precisam ser calculados separadamente. Eles também revelam assíntotas verticais.',
        idea: 'O limite bilateral existe e é finito somente quando os limites pela esquerda e pela direita existem e coincidem. Se uma ramificação cresce sem limite, escrevemos que o limite é infinito; isso descreve crescimento, não um número real atingido.',
        formula: 'lim<sub>x→a</sub> f(x)=L &nbsp; ⇔ &nbsp; lim<sub>x→a−</sub> f(x)=lim<sub>x→a+</sub> f(x)=L',
        formulaNote: 'Em f(x)=1/x, perto de zero pela esquerda os valores tendem a −∞; pela direita, a +∞. Logo, o limite bilateral não existe.',
        example: [
            'Para f(x) = 1/x, escolha valores −0,1 e 0,1.',
            'f(−0,1) = −10, enquanto f(0,1) = 10. Diminuindo a distância a zero, os módulos crescem.',
            'Há uma assíntota vertical x = 0. Quando |x| cresce muito, 1/x se aproxima de zero: y = 0 é uma assíntota horizontal.'
        ],
        caution: 'Uma assíntota pode ser cruzada em outros pontos. Ela descreve um comportamento-limite, não uma barreira física para o gráfico.',
        visual: 'onesided',
        slider: { label: 'Distância d', min: 0.04, max: 1.2, step: 0.01, value: 0.3, unit: '' },
        animation: 'approach-min',
        labTitle: 'Duas aproximações, dois resultados',
        labIntro: 'Use o seletor para escolher um lado e reduza a distância d. O ponto de leitura está em x = −d ou x = +d, e a função é f(x) = 1/x.',
        labMeaning: 'As duas tendências divergem em sinais opostos. Por isso não há um limite bilateral em x = 0, embora cada limite lateral tenha significado preciso.',
        challenge: 'Qual é lim x→0+ 1/x? E lim x→0− 1/x?',
        answer: 'Pela direita, 1/x cresce para +∞. Pela esquerda, decresce sem limite para −∞. Como os comportamentos diferem, o limite bilateral não existe.'
    },
    {
        title: 'Esboçando gráficos com derivadas',
        subtitle: 'A derivada fornece um mapa de subida, descida e curvatura.',
        lead: 'Uma derivada não serve apenas para calcular inclinações pontuais. Seu sinal descreve intervalos inteiros de crescimento e decrescimento; sua variação ajuda a compreender a concavidade.',
        idea: 'Se f′(x) > 0, a função cresce; se f′(x) < 0, decresce. Em pontos críticos, f′ pode ser zero ou não existir. A segunda derivada positiva indica concavidade voltada para cima; negativa, para baixo.',
        formula: 'f′ > 0: cresce &nbsp; · &nbsp; f′ < 0: decresce &nbsp; · &nbsp; f″ muda de sinal: possível inflexão',
        formulaNote: 'Para esboçar, combine domínio, interceptos, limites, assíntotas, pontos críticos e concavidade. Nenhuma pista sozinha determina o gráfico completo.',
        example: [
            'Considere f(x) = x³ − 3x. Então f′(x) = 3x² − 3 = 3(x − 1)(x + 1).',
            'A derivada zera em −1 e 1. Seu sinal é positivo fora do intervalo (−1, 1) e negativo dentro dele.',
            'Assim, f cresce até x = −1, decresce entre −1 e 1 e volta a crescer depois de 1. A segunda derivada 6x muda de sinal em zero.'
        ],
        caution: 'f′(a)=0 indica um ponto crítico, não garante máximo ou mínimo: a função x³ tem derivada zero em zero, mas continua crescendo.',
        visual: 'curve-study',
        slider: { label: 'Ponto x', min: -2.2, max: 2.2, step: 0.01, value: 0.7, unit: '' },
        labTitle: 'Leia a curva e sua taxa ao mesmo tempo',
        labIntro: 'O gráfico principal mostra x³ − 3x; a linha tracejada mostra f′(x). Mova x para verificar altura, inclinação e concavidade no mesmo lugar.',
        labMeaning: 'Onde a curva sobe, a derivada fica positiva; onde desce, fica negativa. Os zeros da derivada aparecem nos pontos em que a tangente é horizontal.',
        challenge: 'O ponto x = 0 é máximo, mínimo ou inflexão para f(x)=x³−3x?',
        answer: 'É um ponto de inflexão: f′(0)=−3, então não há tangente horizontal; f″(x)=6x muda de sinal em zero e a concavidade se inverte.'
    },
    {
        title: 'Zeros do denominador e assíntotas',
        subtitle: 'Simplificar uma fração pode revelar um buraco — ou esconder uma assíntota.',
        lead: 'Funções racionais podem ter pontos fora do domínio onde o gráfico desaparece, explode ou se aproxima de uma reta. A álgebra ajuda a distinguir esses casos.',
        idea: 'Se um fator comum do numerador e do denominador cancela, pode haver um buraco. Se o denominador zera sem cancelamento completo, investigue o limite lateral para identificar uma assíntota vertical. O comportamento para |x| grande revela assíntotas horizontais ou oblíquas.',
        formula: 'f(x) = (2x + 1)/(x − 1) &nbsp;→&nbsp; assíntota vertical x = 1; horizontal y = 2',
        formulaNote: 'Para graus iguais, a assíntota horizontal é a razão dos coeficientes líderes. Para grau do numerador exatamente um acima, faça divisão polinomial.',
        example: [
            'Em (x² − 1)/(x − 1), o fator x − 1 cancela para x ≠ 1: o resultado é x + 1, com um buraco em (1, 2).',
            'Em (2x + 1)/(x − 1), não há fator que cancele o denominador. Perto de x = 1, os valores crescem ou decrescem sem limite.',
            'Para |x| grande, os termos líderes dão (2x)/(x) ≈ 2. O gráfico se aproxima da reta y = 2.'
        ],
        caution: 'Depois de cancelar fatores, registre os pontos excluídos do domínio original. A expressão simplificada pode não representar o mesmo valor nesses pontos.',
        visual: 'rational',
        slider: { label: 'Entrada x', min: -3, max: 4.5, step: 0.01, value: 2.5, unit: '' },
        labTitle: 'Acompanhe uma função racional',
        labIntro: 'No gráfico de (2x + 1)/(x − 1), a reta roxa marca y = 2 e a linha vertical marca x = 1. Mova x sem atravessar o ponto proibido.',
        labMeaning: 'A curva se aproxima das duas assíntotas quando x chega perto de 1 ou quando |x| cresce. Nenhuma assíntota é “parte do gráfico” da função.',
        challenge: 'A função (x² − 1)/(x − 1) tem assíntota vertical em x = 1?',
        answer: 'Não. Para x ≠ 1, ela coincide com x + 1 e permanece próxima de 2 quando x se aproxima de 1. Há um buraco, não uma explosão vertical.'
    },
    {
        title: 'Máximos, mínimos e otimização',
        subtitle: 'Use a derivada para localizar candidatos e compare os limites do problema.',
        lead: 'Problemas de otimização perguntam como escolher uma variável para maximizar ou minimizar uma quantidade: área, custo, tempo, distância ou consumo.',
        idea: 'Em um extremo interior suave, a derivada é zero. Mas a solução global também pode ocorrer nas extremidades do intervalo ou onde a derivada não existe. O domínio e as restrições fazem parte do problema.',
        formula: 'A′(x)=0 identifica candidatos interiores; compare A(x) em todos os candidatos e extremos permitidos.',
        formulaNote: 'Um máximo local vence apenas os valores próximos. Um máximo absoluto vence todos os valores do domínio considerado.',
        example: [
            'Um retângulo tem perímetro 20. Se um lado mede x, o outro mede 10 − x, com 0 ≤ x ≤ 10.',
            'A área é A(x)=x(10−x)=10x−x². Sua derivada é A′(x)=10−2x.',
            'O ponto crítico x=5 dá área 25. Nas extremidades, a área é zero; portanto, o quadrado é a solução global.'
        ],
        caution: 'Antes de derivar, escreva a restrição e o domínio possível. Um resultado fora do intervalo físico não é uma resposta válida.',
        visual: 'optimization',
        slider: { label: 'Lado x', min: 0, max: 10, step: 0.05, value: 5.8, unit: '' },
        labTitle: 'Qual retângulo usa melhor o perímetro?',
        labIntro: 'O controle escolhe um lado x; o outro fica determinado pelo perímetro 20. O gráfico mostra como a área muda e marca o maior valor possível.',
        labMeaning: 'A curva é uma parábola voltada para baixo. A derivada se anula no vértice, mas comparar com as extremidades confirma que esse candidato é o máximo global.',
        challenge: 'Se o perímetro for fixo, qual retângulo tem maior área?',
        answer: 'O quadrado. Com perímetro 20, seus lados medem 5 e sua área é 25. A derivada zera em x=5 e as extremidades degeneradas têm área zero.'
    },
    {
        title: 'Exponenciais, logaritmos e o número e',
        subtitle: 'Crescimento contínuo e sua função inversa.',
        lead: 'Modelos exponenciais descrevem processos em que a taxa de variação é proporcional à quantidade atual. Logaritmos desfazem exponenciais e permitem descobrir quanto tempo é necessário para atingir um valor.',
        idea: 'A base e é especial porque a inclinação de eˣ em cada ponto coincide com o valor da própria função. O logaritmo natural ln(x) é a inversa de eˣ para x positivo.',
        formula: 'e = lim<sub>n→∞</sub>(1 + 1/n)<sup>n</sup> ≈ 2,71828 &nbsp; | &nbsp; ln(eˣ)=x',
        formulaNote: 'Em P(t)=P₀e<sup>kt</sup>, k>0 representa crescimento e k<0 decaimento. O parâmetro k tem unidade inversa à unidade de tempo.',
        example: [
            'Um valor inicial P₀ cresce de forma contínua com taxa proporcional k: P(t)=P₀eᵏᵗ.',
            'Para resolver P(t)=2P₀, divida por P₀: eᵏᵗ=2.',
            'Aplicando ln aos dois lados, kt=ln 2; portanto, t=(ln 2)/k. O log transforma uma incógnita no expoente em uma equação simples.'
        ],
        caution: 'A propriedade ln(a+b)=ln(a)+ln(b) é falsa. Logaritmos transformam produtos em somas, não somas em somas.',
        visual: 'exponential',
        slider: { label: 'Etapas n', min: 1, max: 40, step: 1, value: 5, unit: '' },
        animation: 'refine-max',
        labTitle: 'Uma aproximação numérica de e',
        labIntro: 'Aumente n e compare (1 + 1/n)ⁿ com a linha horizontal em e. O processo visualiza a aproximação que define a constante.',
        labMeaning: 'A aproximação melhora à medida que n cresce, mas cada valor finito ainda fica abaixo de e. É um exemplo de limite como descrição de uma sequência.',
        challenge: 'O que muda no valor de (1 + 1/n)ⁿ quando n passa de 5 para 40?',
        answer: 'O valor se aproxima de 2,71828. Para n=5 é aproximadamente 2,488; para n=40, aproximadamente 2,685. O limite é e.'
    },
    {
        title: 'Derivadas de exponenciais e logaritmos',
        subtitle: 'A base e transforma a função em sua própria taxa de mudança.',
        lead: 'Derivar exponenciais e logaritmos é essencial para modelos de crescimento, decaimento, escala logarítmica e problemas em que a incógnita aparece no expoente.',
        idea: 'A taxa de eˣ é eˣ. Para uma base a positiva, a≠1, a taxa é aˣ ln(a). A derivada de ln(x) é 1/x no domínio x>0; a regra da cadeia acrescenta o fator da função interna.',
        formula: '(eˣ)′=eˣ &nbsp; · &nbsp; (aˣ)′=aˣln(a) &nbsp; · &nbsp; (ln x)′=1/x',
        formulaNote: 'Para ln(g(x)), use g′(x)/g(x), desde que g(x)>0. O domínio pode limitar o intervalo em que a expressão faz sentido.',
        example: [
            'Se f(x)=ln(3x²+1), a função interna é g(x)=3x²+1, com g′(x)=6x.',
            'Pela regra da cadeia, f′(x)=g′(x)/g(x)=6x/(3x²+1).',
            'Em x=1, a inclinação vale 6/4=1,5. A fórmula combina a taxa da parte interna com a taxa do logaritmo.'
        ],
        caution: 'Em (aˣ)′, o fator ln(a) desaparece somente quando a=e. Não use (aˣ)′=aˣ para qualquer base.',
        visual: 'exp-derivative',
        slider: { label: 'Ponto x', min: -1.5, max: 1.3, step: 0.01, value: 0.4, unit: '' },
        labTitle: 'Compare altura e inclinação de eˣ',
        labIntro: 'Mova o ponto x. Em todo ponto, o valor da função eˣ coincide com o coeficiente angular da tangente. A curva cresce, e sua inclinação cresce junto.',
        labMeaning: 'A derivada é outra função. Para eˣ, função e derivada têm a mesma regra; para aˣ, a taxa também depende de ln(a).',
        challenge: 'Qual é a derivada de 2ˣ? E de e²ˣ?',
        answer: '(2ˣ)′=2ˣln 2. Para e²ˣ, a regra da cadeia dá 2e²ˣ.'
    },
    {
        title: 'Trigonometria e o primeiro limite fundamental',
        subtitle: 'Radianos tornam simples a relação entre arco e seno.',
        lead: 'O cálculo trigonométrico depende de medir ângulos em radianos. Nessa unidade, o comprimento do arco na circunferência unitária coincide com a medida do ângulo.',
        idea: 'Quando x se aproxima de zero, sen(x) e x ficam quase iguais em radianos. Essa comparação geométrica conduz ao limite fundamental e sustenta a derivada do seno.',
        formula: 'lim<sub>x→0</sub> sen(x)/x = 1 &nbsp; (x em radianos)',
        formulaNote: 'A forma sen(x)/x não está definida em zero, mas seus valores se aproximam de 1. O limite não depende de substituir x=0.',
        example: [
            'Para ângulos pequenos, o arco x, a corda 2sen(x/2) e a projeção sen(x) têm comprimentos próximos.',
            'Uma comparação de áreas no círculo unitário coloca sen(x)/x entre quantidades que tendem a 1.',
            'Por isso, para x pequeno em radianos, sen(x) ≈ x. Em graus, a aproximação precisaria de um fator de conversão.'
        ],
        caution: 'Se x estiver em graus, o limite de sen(x)/x não é 1. A unidade do ângulo faz parte da fórmula.',
        visual: 'sine-limit',
        slider: { label: 'Ângulo x', min: 0.04, max: 1.6, step: 0.01, value: 1.1, unit: 'rad' },
        animation: 'approach-min',
        labTitle: 'Seno e ângulo ficam próximos perto de zero',
        labIntro: 'A curva roxa mostra sen(x)/x; a linha verde marca 1. Aproxime x de zero e compare a razão com seu limite.',
        labMeaning: 'A aproximação melhora perto de zero. O gráfico ajuda a ver uma tendência, enquanto a demonstração geométrica garante o limite.',
        challenge: 'Aproximadamente, quanto vale sen(0,1) em radianos?',
        answer: 'Como sen(x)≈x para x próximo de zero, sen(0,1)≈0,1. O valor exato é um pouco menor, cerca de 0,09983.'
    },
    {
        title: 'Derivadas das funções trigonométricas',
        subtitle: 'Seno e cosseno trocam de papel ao derivar.',
        lead: 'A derivada do seno é o cosseno; a do cosseno é o oposto do seno. Essas relações explicam a mudança contínua das ondas e aparecem em movimento harmônico, eletricidade e sinais periódicos.',
        idea: 'O primeiro limite fundamental e as identidades trigonométricas sustentam as fórmulas. Se o argumento for uma função, aplique também a regra da cadeia.',
        formula: '(sen x)′=cos x &nbsp; · &nbsp; (cos x)′=−sen x &nbsp; · &nbsp; (tan x)′=sec² x',
        formulaNote: 'Exemplo de cadeia: d/dx[sen(3x)] = 3 cos(3x). A frequência dentro do seno multiplica a taxa de mudança.',
        example: [
            'Considere y(t)=A sen(ωt + φ), um sinal periódico.',
            'Sua taxa é y′(t)=Aω cos(ωt + φ). A amplitude A escala a altura; ω escala a rapidez das oscilações.',
            'A taxa é máxima quando o cosseno vale 1 ou −1, e zero nos extremos do seno.'
        ],
        caution: 'As identidades dependem de radianos na variável do cálculo. Não derive uma função em graus como se o argumento estivesse em radianos.',
        visual: 'trig-derivative',
        slider: { label: 'Fase x', min: -3.1, max: 3.1, step: 0.01, value: 0.8, unit: 'rad' },
        labTitle: 'A inclinação da onda é outra onda',
        labIntro: 'As curvas mostram sen(x) e cos(x). Mova o ponto: o valor de cos(x) é a inclinação da tangente ao gráfico de sen(x).',
        labMeaning: 'Nos máximos e mínimos do seno, cos(x)=0 e a tangente fica horizontal. Onde o seno cruza o eixo, a inclinação tem módulo 1.',
        challenge: 'Derive y=sen(2x)+cos(x).',
        answer: 'y′=2cos(2x)−sen(x). O fator 2 aparece pela regra da cadeia no argumento 2x.'
    },
    {
        title: 'Limites indeterminados e regra de L’Hôpital',
        subtitle: 'Uma forma 0/0 pede mais análise, não uma resposta automática.',
        lead: 'Substituições diretas podem produzir 0/0 ou ∞/∞. Essas formas não indicam o valor do limite: mostram que numerador e denominador se aproximam de maneira que ainda precisa ser comparada.',
        idea: 'Sob as hipóteses da regra, derive separadamente numerador e denominador e recalcule o limite. L’Hôpital compara as taxas de aproximação; não é a regra do quociente e não se aplica sem verificar a forma indeterminada.',
        formula: 'Se surgir 0/0 ou ∞/∞, então lim f/g = lim f′/g′ quando as hipóteses são satisfeitas.',
        formulaNote: 'Se a nova razão continuar indeterminada, a regra pode ser aplicada novamente. Outras formas precisam ser transformadas antes.',
        example: [
            'Para x→0, (eˣ−1)/x produz 0/0 por substituição direta.',
            'Derive numerador e denominador: (eˣ−1)′=eˣ e (x)′=1.',
            'O limite da nova razão é e⁰/1=1. A curva original se aproxima de 1, embora sua expressão não esteja definida em zero.'
        ],
        caution: 'Não derive f/g como (f′)/(g′) para encontrar a derivada do quociente. L’Hôpital é uma regra de limites com condições próprias.',
        visual: 'lhopital',
        slider: { label: 'Entrada x', min: -1.5, max: 1.5, step: 0.01, value: 0.65, unit: '' },
        animation: 'approach-zero',
        labTitle: 'Compare a razão original e as derivadas',
        labIntro: 'A curva mostra (eˣ−1)/x, preenchida visualmente no ponto 0 pelo valor-limite. A leitura compara seu valor com eˣ, a razão obtida após derivar numerador e denominador.',
        labMeaning: 'Perto de zero, as duas razões se aproximam de 1. A regra permite calcular o limite usando a razão das taxas de mudança.',
        challenge: 'Por que não podemos usar L’Hôpital em lim x→0 (x²+1)/x?',
        answer: 'A substituição produz 1/0, não 0/0 nem ∞/∞. O comportamento é de divergência; a hipótese inicial da regra não se aplica.'
    },
    {
        title: 'Taxas relacionadas e diferenciais',
        subtitle: 'Quando uma grandeza muda, outra pode acompanhar essa mudança.',
        lead: 'Em muitos problemas, as variáveis estão ligadas por uma equação. Se todas dependem do tempo, derivar a relação em relação a t revela como suas taxas se conectam.',
        idea: 'Em taxas relacionadas, diferencie implicitamente e só então substitua os valores do instante pedido. Diferenciais usam a derivada para aproximar pequenas mudanças: Δy ≈ dy = f′(x)Δx.',
        formula: 'A=πr² &nbsp;→&nbsp; dA/dt = 2πr · dr/dt',
        formulaNote: 'A taxa de área depende do raio atual e da velocidade com que o raio varia; não é constante mesmo quando dr/dt é constante.',
        example: [
            'Um círculo cresce com dr/dt=0,2 m/min. Em certo instante, r=3 m.',
            'Derive A=πr² em relação ao tempo: dA/dt=2πr·dr/dt.',
            'Substituindo os valores: dA/dt=2π·3·0,2=1,2π m²/min. A área cresce cerca de 3,77 m² por minuto naquele instante.'
        ],
        caution: 'Não substitua números antes de derivar se eles mudam com o tempo. Um raio fixo no papel pode esconder uma taxa variável no processo.',
        visual: 'related',
        slider: { label: 'Raio r', min: 0.4, max: 4, step: 0.01, value: 2.4, unit: 'm' },
        labTitle: 'A taxa da área cresce com o raio',
        labIntro: 'Mova o raio do círculo. O painel calcula A=πr² e a inclinação dA/dr=2πr. Mantendo dr/dt constante, a taxa de área aumenta com r.',
        labMeaning: 'Pequeno incremento de raio: ΔA≈2πr·Δr. A aproximação fica melhor quando Δr diminui.',
        challenge: 'Se r=2 m e dr/dt=0,5 m/s, qual é dA/dt?',
        answer: 'dA/dt=2π·2·0,5=2π m²/s. A unidade confirma que estamos medindo a variação de área por tempo.'
    },
    {
        title: 'Antiderivadas e integrais indefinidas',
        subtitle: 'Integrar desfaz a derivação, mas deixa uma constante em aberto.',
        lead: 'Se F′=f, então F é uma antiderivada de f. Como a derivada de uma constante é zero, a família completa de antiderivadas inclui uma constante arbitrária.',
        idea: 'A integral indefinida representa essa família. Regras de potência, soma e constante ajudam a integrar; a regra de potência não vale para expoente −1, que conduz ao logaritmo natural.',
        formula: '∫ f(x) dx = F(x) + C, quando F′(x)=f(x)',
        formulaNote: '∫xⁿdx=xⁿ⁺¹/(n+1)+C para n≠−1; ∫1/x dx=ln|x|+C em intervalos que não atravessam zero.',
        example: [
            'Integre 3x²−4x+2 termo a termo.',
            '∫3x²dx=x³; ∫−4xdx=−2x²; ∫2dx=2x.',
            'Logo, F(x)=x³−2x²+2x+C. Derivar o resultado recupera 3x²−4x+2.'
        ],
        caution: 'Não esqueça +C. Sem condições adicionais, há infinitas antiderivadas que diferem por constantes.',
        visual: 'antiderivative',
        slider: { label: 'Constante C', min: -3, max: 3, step: 0.05, value: 1, unit: '' },
        labTitle: 'Uma derivada, muitas antiderivadas',
        labIntro: 'O controle desloca F(x)=x³/3+C para cima ou para baixo. A inclinação em cada x não muda, porque somar C não altera a derivada.',
        labMeaning: 'Conhecer f′ permite recuperar f apenas até uma constante. Um valor inicial, como F(0)=2, determina qual curva da família escolher.',
        challenge: 'Qual membro da família F(x)=x²+C satisfaz F(3)=10?',
        answer: '9+C=10, então C=1. A função procurada é F(x)=x²+1.'
    },
    {
        title: 'Integração por partes',
        subtitle: 'Uma regra do produto reorganizada para integrar.',
        lead: 'A regra do produto diz como derivar duas funções multiplicadas. Integração por partes rearranja essa regra para transferir parte do trabalho de uma função para outra.',
        idea: 'A escolha de u e dv é estratégica: escolha u para ficar mais simples ao derivar e dv para ter uma antiderivada fácil. Em certos produtos, repetir o método ou resolver uma equação algébrica conclui o cálculo.',
        formula: '∫u dv = uv − ∫v du',
        formulaNote: 'Uma heurística útil é escolher como u a parte que simplifica ao derivar: polinômio, logaritmo, inversa trigonométrica, trigonométrica, exponencial — avalie o caso concreto.',
        example: [
            'Calcule ∫x eˣ dx. Escolha u=x e dv=eˣdx; assim, du=dx e v=eˣ.',
            'A fórmula fornece xeˣ−∫eˣdx.',
            'Portanto, ∫xeˣdx=eˣ(x−1)+C. Derivar eˣ(x−1) confirma o resultado.'
        ],
        caution: 'Se a escolha deixa a integral restante mais difícil, tente outra decomposição. A fórmula é correta; a estratégia determina se ela ajuda.',
        visual: 'by-parts',
        slider: { label: 'Extremo b', min: 0.15, max: 2.5, step: 0.01, value: 1.2, unit: '' },
        labTitle: 'Veja a integral acumulada de xeˣ',
        labIntro: 'A área sombreada vai de 0 até b sob y=xeˣ. A integração por partes dá uma expressão exata para essa acumulação.',
        labMeaning: 'O valor cresce rapidamente porque a exponencial domina o produto. A fórmula exata é eᵇ(b−1)+1.',
        challenge: 'Calcule ∫x cos(x) dx.',
        answer: 'Com u=x e dv=cos(x)dx, temos du=dx e v=sen(x). Logo, a integral é x sen(x)+cos(x)+C.'
    },
    {
        title: 'Integral definida e somas de Riemann',
        subtitle: 'Uma área pode ser construída como limite de retângulos.',
        lead: 'Divida um intervalo em partes, aproxime a área sob o gráfico por retângulos e some suas áreas. Refinar a partição conduz à integral definida quando a função é integrável.',
        idea: 'A integral definida mede acumulação com sinal: regiões abaixo do eixo contribuem negativamente. Para obter área geométrica total, some áreas positivas ou integre o valor absoluto.',
        formula: '∫<sub>a</sub><sup>b</sup> f(x)dx = lim<sub>n→∞</sub> Σ f(xᵢ*) Δx',
        formulaNote: 'A escolha dos pontos xᵢ* produz aproximações diferentes; com partições cada vez mais finas, elas convergem para o mesmo valor em funções integráveis.',
        example: [
            'Para f(x)=x² em [0,2], use n retângulos de mesma largura Δx=2/n.',
            'Com pontos à esquerda, some xᵢ²Δx. Cada retângulo representa uma contribuição aproximada.',
            'Quando n cresce, a soma converge para ∫₀²x²dx=8/3. A aproximação melhora, mas não precisa ser exata para ser útil.'
        ],
        caution: 'Integral definida não é automaticamente “área entre a curva e o eixo”. É área líquida orientada; a geometria e o sinal importam.',
        visual: 'riemann',
        slider: { label: 'Retângulos n', min: 2, max: 40, step: 1, value: 6, unit: '' },
        animation: 'refine-max',
        labTitle: 'Refine a soma de retângulos',
        labIntro: 'A função é x² no intervalo [0,2]. A soma usa extremos esquerdos. Aumente n para observar a área aproximada se aproximar de 8/3.',
        labMeaning: 'A discrepância inicial vem da curvatura: os retângulos esquerdos ficam abaixo da curva crescente. O erro diminui quando Δx fica menor.',
        challenge: 'A soma pela esquerda superestima ou subestima ∫₀²x²dx?',
        answer: 'Subestima. A função cresce em [0,2], então cada retângulo com altura no extremo esquerdo fica abaixo da curva, exceto no ponto inicial.'
    },
    {
        title: 'Teorema Fundamental do Cálculo',
        subtitle: 'Derivação e acumulação são operações inversas sob condições adequadas.',
        lead: 'O teorema liga dois temas que parecem distintos: somar contribuições infinitesimais e medir taxas instantâneas. Ele transforma uma integral em uma diferença de antiderivadas.',
        idea: 'Se A(x)=∫ₐˣ f(t)dt e f é contínua, então A′(x)=f(x). Se F′=f, então ∫ₐᵇ f(x)dx=F(b)−F(a). A primeira parte descreve a taxa de acumulação; a segunda oferece um método de cálculo.',
        formula: 'd/dx [∫<sub>a</sub><sup>x</sup> f(t)dt] = f(x) &nbsp; | &nbsp; ∫<sub>a</sub><sup>b</sup>f = F(b)−F(a)',
        formulaNote: 'O limite superior variável é x. Se o integrando também depender de x em outra forma, a regra pode exigir a cadeia ou uma versão mais geral.',
        example: [
            'Defina A(x)=∫₀ˣ t²dt. Uma antiderivada de t² é t³/3.',
            'Pelo teorema, A(x)=x³/3−0=x³/3.',
            'Derivar A recupera x², a taxa local de acumulação. Em x=2, A(2)=8/3 e A′(2)=4.'
        ],
        caution: 'O valor acumulado A(x) e sua taxa A′(x) são grandezas diferentes. Uma tem unidade de f vezes x; a outra tem unidade de f.',
        visual: 'ftc',
        slider: { label: 'Limite x', min: 0.1, max: 2, step: 0.01, value: 1.3, unit: '' },
        labTitle: 'Compare acumulação e taxa instantânea',
        labIntro: 'A área sob t² entre 0 e x é A(x)=x³/3. O marcador também mostra f(x)=x², a inclinação de A naquele mesmo ponto.',
        labMeaning: 'A integral acumula; a derivada recupera a taxa instantânea. Alterar x move a fronteira da área e atualiza a inclinação correspondente.',
        challenge: 'Se A(x)=∫₁ˣ cos(t)dt, quanto vale A′(x)?',
        answer: 'A′(x)=cos(x), pelo Teorema Fundamental do Cálculo. O ponto inicial 1 determina A(1)=0, mas não altera a derivada.'
    },
    {
        title: 'Técnicas de integração e completar quadrados',
        subtitle: 'Escolha uma mudança de variável que revele a estrutura.',
        lead: 'Integrais não têm uma única receita. Substituição, identidades e completar quadrados ajudam a transformar a expressão em uma forma cuja antiderivada já conhecemos.',
        idea: 'A substituição u=g(x) é a regra da cadeia ao contrário: procure um fator g′(x) junto com uma expressão em g(x). Completar quadrados reorganiza quadráticas e pode revelar logaritmos ou funções trigonométricas inversas.',
        formula: '∫ F(g(x))g′(x) dx = ∫F(u)du',
        formulaNote: 'Antes de aplicar uma técnica, pergunte: qual parte parece derivada de outra? Posso simplificar, fatorar, dividir ou completar quadrados?',
        example: [
            'Calcule ∫₀ˣ cos(t²)·2t dt. O fator 2t é a derivada de t².',
            'Use u=t²; então du=2t dt. Os limites mudam: t=0 dá u=0 e t=x dá u=x².',
            'A integral vira ∫₀ˣ² cos(u)du=sen(x²). O resultado pode ser conferido derivando.'
        ],
        caution: 'Em integrais definidas, não troque a variável e mantenha os limites antigos sem justificativa. Atualize os limites ou retorne à variável original.',
        visual: 'substitution',
        slider: { label: 'Extremo b', min: 0.1, max: 1.75, step: 0.01, value: 1.1, unit: '' },
        labTitle: 'A substituição transforma a escala horizontal',
        labIntro: 'A área sob 2x cos(x²) entre 0 e b é calculada diretamente com u=x². Mova b e compare a área acumulada com sen(b²).',
        labMeaning: 'A substituição troca uma composição por uma variável que torna visível a antiderivada. A função original pode oscilar, mas a mudança de variável organiza a soma.',
        challenge: 'Qual substituição simplifica ∫ 2x/(x²+1) dx?',
        answer: 'Use u=x²+1 e du=2x dx. A integral fica ∫du/u=ln|u|+C=ln(x²+1)+C, pois x²+1 é sempre positivo.'
    },
    {
        title: 'Substituições trigonométricas e funções racionais',
        subtitle: 'Triângulos e frações parciais ajudam a integrar formas específicas.',
        lead: 'Radicais quadráticos podem se simplificar com identidades trigonométricas. Funções racionais podem ser decompostas em parcelas mais simples cuja antiderivada conhecemos.',
        idea: 'Para √(a²−x²), tente x=a sen θ; para √(a²+x²), x=a tan θ; para √(x²−a²), x=a sec θ. Em frações racionais, divisão polinomial e frações parciais podem reduzir a expressão.',
        formula: '∫ dx/(x²+a²) = (1/a) arctan(x/a) + C &nbsp; (a>0)',
        formulaNote: 'As substituições trigonométricas mudam a variável e o diferencial. Desenhar um triângulo pode ajudar a converter θ de volta para x.',
        example: [
            'Para ∫ dx/(x²+1), use a identidade padrão associada à derivada de arctan(x).',
            'Como d/dx[arctan(x)]=1/(1+x²), a integral é arctan(x)+C.',
            'Para ∫√(9−x²)dx, a substituição x=3sen θ transforma o radical em 3cos θ no intervalo adequado.'
        ],
        caution: 'Substituição trigonométrica não é um fim em si. Use-a quando simplifica o radical e acompanhe o domínio e os sinais das raízes.',
        visual: 'rational-integral',
        slider: { label: 'Extremo b', min: 0.1, max: 4, step: 0.01, value: 1.5, unit: '' },
        labTitle: 'A área de 1/(1+x²) é uma arctangente',
        labIntro: 'Mova b para alterar a área sob y=1/(1+x²) de 0 até b. O valor exato acumulado é arctan(b); sua derivada é a curva original.',
        labMeaning: 'Funções trigonométricas inversas surgem naturalmente em integrais racionais. O gráfico liga a forma da curva à antiderivada.',
        challenge: 'Qual é ∫ dx/(4+x²)?',
        answer: 'Use a=2 na fórmula: (1/2) arctan(x/2)+C.'
    },
    {
        title: 'Aplicações: áreas, volumes, superfícies e centro de massa',
        subtitle: 'A integral reúne fatias; a escolha das fatias depende da pergunta.',
        lead: 'A integral definida mede áreas e acumulações. Com ela também calculamos volumes e áreas de superfícies geradas por rotação, além de centros de massa. Cada pergunta pede uma fatia geométrica própria.',
        idea: 'Área entre curvas: integre superior menos inferior. Discos e arruelas somam seções circulares; cascas cilíndricas somam paredes finas. O comprimento do arco soma pequenos trechos √(1+[f′(x)]²)dx. Ao girar y=f(x) em torno do eixo x, cada trecho percorre uma circunferência e gera S=2π∫f(x)√(1+[f′(x)]²)dx. O centroide resulta dos primeiros momentos divididos pela área.',
        formula: 'A=∫(superior-inferior)dx &nbsp; · &nbsp; V=π∫(R²-r²)dx<br>L=∫√(1+(y&prime;)²)dx &nbsp; · &nbsp; S=2π∫y√(1+(y&prime;)²)dx &nbsp; · &nbsp; x̄=M<sub>y</sub>/A',
        formulaNote: 'Desenhe a região e marque o eixo de rotação. Distinga raio, altura, comprimento de arco e fatia de integração; eles geram fórmulas diferentes.',
        example: [
            'Entre y=x e y=x² em [0,1], a área é ∫₀¹(x−x²)dx=1/2−1/3=1/6.',
            'Ao girar a região em torno do eixo x, R=x e r=x². O volume é π∫₀¹(x²−x⁴)dx=2π/15.',
            'Para y=x em [0,1], L=∫₀¹√(1+1)dx=√2 unidades.',
            'Ao girar y=x em torno do eixo x, o comprimento de arco é √2 dx e o raio é x: S=2π∫₀¹x√2 dx=π√2.',
            'Para a lâmina sob y=x² em [0,1], com densidade uniforme, o centroide é (x̄,ȳ)=(3/4,3/10).'
        ],
        caution: 'Uma área, um volume e um centroide têm unidades diferentes. Verifique se a dimensão final combina com a grandeza pedida.',
        visual: 'applications',
        slider: { label: 'Limite b', min: 0.1, max: 1, step: 0.01, value: 0.72, unit: '' },
        labTitle: 'Troque a pergunta; a região permanece visível',
        labIntro: 'Use as abas para explorar a área entre y=x e y=x², o volume de revolução, o comprimento do arco y=x, a superfície cônica e o centroide de uma lâmina sob y=x².',
        labMeaning: 'O mesmo gráfico pode responder perguntas diferentes. Tiras, discos, cascas, comprimentos de arco, superfícies e momentos representam elementos de soma distintos.',
        challenge: 'Qual é a área entre y=x e y=x² de 0 a 1?',
        answer: 'Como x≥x² nesse intervalo, A=∫₀¹(x−x²)dx=[x²/2−x³/3]₀¹=1/6 unidade².'
    }
];

// Apresente limites antes de formalizar a derivada e suas regras.
export const lessons = [
    ...lessonCollection.slice(3, 5),
    ...lessonCollection.slice(0, 3),
    ...lessonCollection.slice(5)
];
