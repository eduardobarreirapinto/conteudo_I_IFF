export default [
  {
    id: "decisoes_exercicios",
    section: "Decisões com if",
    title: "Exercícios resolvidos: decisões com if",
    explanation: "Das comparações simples às regras com várias condições. São 10 desafios em ordem de dificuldade. Tente resolver e abra o sinal de mais para ler a solução comentada.",
    exercises: [
      {
        title: "Confira o placar",
        prompt: "Duda fez 14 pontos. Mostre se ela fez pelo menos 10.",
        code: "pontos = 14\nprint(pontos >= 10)",
        output: "True",
        comment: "O sinal >= inclui o limite. Uma pontuação de 10 também daria True."
      },
      {
        title: "Compare dois nomes",
        prompt: "Mostre se os textos “Lia” e “lia” são iguais. Depois mostre se são diferentes.",
        code: "nome = \"Lia\"\nresposta = \"lia\"\nprint(nome == resposta)\nprint(nome != resposta)",
        output: "False\nTrue",
        comment: "Python distingue letras maiúsculas de minúsculas. == compara igualdade e != compara diferença."
      },
      {
        title: "Acenda o aviso",
        prompt: "Uma garrafa tem 150 mL. Mostre “Hora de encher” se restarem menos de 200 mL.",
        code: "volume_ml = 150\nif volume_ml < 200:\n    print(\"Hora de encher\")",
        output: "Hora de encher",
        comment: "Os dois-pontos abrem o bloco. O recuo indica que a mensagem só aparece quando a comparação dá True."
      },
      {
        title: "Escolha a passagem",
        prompt: "A passagem é gratuita para quem tem até 6 anos. Mostre “Gratuita” ou “Paga” para uma criança de 6 anos.",
        code: "idade = 6\nif idade <= 6:\n    print(\"Gratuita\")\nelse:\n    print(\"Paga\")",
        output: "Gratuita",
        comment: "Como <= inclui 6, o primeiro bloco é executado. O else cobre idades acima de 6."
      },
      {
        title: "Classifique uma leitura",
        prompt: "Uma bateria com pelo menos 80% está “Alta”. Com pelo menos 30%, está “Média”. Abaixo disso, está “Baixa”. Use 50%.",
        code: "bateria = 50\nif bateria >= 80:\n    print(\"Alta\")\nelif bateria >= 30:\n    print(\"Média\")\nelse:\n    print(\"Baixa\")",
        output: "Média",
        comment: "O elif só é avaliado se a primeira regra falhar. Colocar o maior limite primeiro evita classificar 80% como carga média."
      },
      {
        title: "Confira as chaves da missão",
        prompt: "Um jogo libera a fase apenas quando há mapa e lanterna. Use mapa presente e lanterna ausente.",
        code: "tem_mapa = True\ntem_lanterna = False\nprint(tem_mapa and tem_lanterna)",
        output: "False",
        comment: "O and só dá True quando as duas condições dão True."
      },
      {
        title: "Ofereça dois caminhos",
        prompt: "Uma oficina aceita inscrição por convite ou por cadastro. Use uma pessoa cadastrada e sem convite. Mostre se pode entrar.",
        code: "tem_convite = False\ntem_cadastro = True\nif tem_convite or tem_cadastro:\n    print(\"Entrada liberada\")\nelse:\n    print(\"Faça o cadastro\")",
        output: "Entrada liberada",
        comment: "O or precisa de pelo menos uma condição verdadeira. O cadastro já basta."
      },
      {
        title: "Mostre o que ainda falta",
        prompt: "A lista de tarefas guarda se a mochila está pronta. Para uma mochila ainda não pronta, mostre “Arrume a mochila”.",
        code: "mochila_pronta = False\nif not mochila_pronta:\n    print(\"Arrume a mochila\")",
        output: "Arrume a mochila",
        comment: "not inverte o valor de mochila_pronta. A condição do if fica verdadeira quando a mochila ainda precisa ser arrumada."
      },
      {
        title: "Decida pelo intervalo",
        prompt: "Um armário aceita caixas de 20 a 35 cm de altura, incluindo os dois limites. Confira uma caixa de 35 cm.",
        code: "altura_cm = 35\nif altura_cm >= 20 and altura_cm <= 35:\n    print(\"Cabe no armário\")\nelse:\n    print(\"Escolha outra caixa\")",
        output: "Cabe no armário",
        comment: "O and exige as duas comparações. A caixa passa no limite mínimo e também no limite máximo."
      },
      {
        title: "Combine as regras da feira",
        prompt: "Na feira da escola, um projeto pode ser apresentado se estiver pronto e tiver cartaz ou vídeo. Se nenhum material estiver pronto, mostre “Prepare um material”. Se o projeto estiver incompleto, mostre “Termine o projeto”. Use projeto pronto, vídeo pronto e cartaz ausente.",
        code: "projeto_pronto = True\ntem_cartaz = False\ntem_video = True\n\nif projeto_pronto and (tem_cartaz or tem_video):\n    print(\"Pode apresentar\")\nelif projeto_pronto:\n    print(\"Prepare um material\")\nelse:\n    print(\"Termine o projeto\")",
        output: "Pode apresentar",
        comment: "Os parênteses juntam as duas opções de material. Depois, and combina o resultado com a exigência de ter o projeto pronto."
      }
    ]
  },
  {
    id: "repeticao_exercicios",
    section: "Repetições",
    title: "Exercícios resolvidos: repetições",
    explanation: "Conte, percorra sequências e acompanhe mudanças a cada volta. São 10 desafios em ordem de dificuldade. Tente resolver e abra o sinal de mais para ler a solução comentada.",
    exercises: [
      {
        title: "Faça três anúncios",
        prompt: "Use for e range para mostrar “Aula aberta!” três vezes.",
        code: "for vez in range(3):\n    print(\"Aula aberta!\")",
        output: "Aula aberta!\nAula aberta!\nAula aberta!",
        comment: "range(3) fornece 0, 1 e 2. O valor de vez muda, mesmo que a mensagem continue igual."
      },
      {
        title: "Numere as mesas",
        prompt: "Use um laço para mostrar “Mesa 1” até “Mesa 4”.",
        code: "for mesa in range(1, 5):\n    print(\"Mesa\", mesa)",
        output: "Mesa 1\nMesa 2\nMesa 3\nMesa 4",
        comment: "range(1, 5) começa em 1 e para antes de 5. A variável mesa recebe um valor por volta."
      },
      {
        title: "Conte de dois em dois",
        prompt: "Mostre os múltiplos de 2 de 2 até 10, incluindo 10.",
        code: "for numero in range(2, 11, 2):\n    print(numero)",
        output: "2\n4\n6\n8\n10",
        comment: "O terceiro valor do range é o passo. Aqui, cada volta avança duas posições."
      },
      {
        title: "Faça uma contagem regressiva",
        prompt: "Use while para mostrar 3, 2 e 1. Depois escreva “Valendo!”.",
        code: "segundos = 3\nwhile segundos > 0:\n    print(segundos)\n    segundos -= 1\nprint(\"Valendo!\")",
        output: "3\n2\n1\nValendo!",
        comment: "Diminuir segundos aproxima o laço do fim. O print sem recuo roda uma vez, depois que a condição falha."
      },
      {
        title: "Apresente as atividades",
        prompt: "Percorra a lista com “Desenho”, “Música” e “Xadrez”. Mostre cada atividade precedida de “Oficina:”.",
        code: "atividades = [\"Desenho\", \"Música\", \"Xadrez\"]\nfor atividade in atividades:\n    print(\"Oficina:\", atividade)",
        output: "Oficina: Desenho\nOficina: Música\nOficina: Xadrez",
        comment: "Quando o for recebe uma lista, a variável atividade recebe seus elementos na ordem."
      },
      {
        title: "Some os minutos",
        prompt: "As três músicas de um ensaio duram 3, 4 e 2 minutos. Use um laço para somar os tempos e mostre o total uma vez.",
        code: "musicas = [3, 4, 2]\nminutos = 0\nfor duracao in musicas:\n    minutos += duracao\nprint(\"Total:\", minutos)",
        output: "Total: 9",
        comment: "minutos guarda a soma parcial. Depois de visitar todas as durações, o programa mostra o resultado final."
      },
      {
        title: "Conte só os dias quentes",
        prompt: "As temperaturas foram 26, 31, 30 e 28 °C. Conte quantas chegaram a pelo menos 30 °C.",
        code: "temperaturas = [26, 31, 30, 28]\ndias_quentes = 0\nfor temperatura in temperaturas:\n    if temperatura >= 30:\n        dias_quentes += 1\nprint(dias_quentes)",
        output: "2",
        comment: "O for visita todas as temperaturas. O if aumenta o contador apenas quando a temperatura alcança o limite."
      },
      {
        title: "Acompanhe uma meta",
        prompt: "Comece com 0 pontos e ganhe 4 por rodada. Use while até alcançar pelo menos 10. Mostre o total depois de cada rodada.",
        code: "pontos = 0\nwhile pontos < 10:\n    pontos += 4\n    print(pontos)",
        output: "4\n8\n12",
        comment: "O laço para assim que pontos chega ou passa de 10. Como ele avança de 4 em 4, termina com 12."
      },
      {
        title: "Monte uma tabuada",
        prompt: "Mostre a tabuada do 7 de 1 a 4. Cada linha deve ter o formato “7 × 1 = 7”.",
        code: "for fator in range(1, 5):\n    produto = 7 * fator\n    print(f\"7 × {fator} = {produto}\")",
        output: "7 × 1 = 7\n7 × 2 = 14\n7 × 3 = 21\n7 × 4 = 28",
        comment: "Cada volta calcula um produto novo. A f-string coloca o fator e o resultado na mesma linha."
      },
      {
        title: "Faça o resumo da campanha",
        prompt: "Quatro turmas doaram 12, 7, 15 e 9 livros. Mostre quantos livros chegaram no total e quantas turmas atingiram a meta de 10 livros.",
        code: "doacoes = [12, 7, 15, 9]\ntotal_livros = 0\nturmas_na_meta = 0\nfor quantidade in doacoes:\n    total_livros += quantidade\n    if quantidade >= 10:\n        turmas_na_meta += 1\nprint(\"Livros:\", total_livros)\nprint(\"Turmas na meta:\", turmas_na_meta)",
        output: "Livros: 43\nTurmas na meta: 2",
        comment: "total_livros recebe cada valor. turmas_na_meta sobe de um em um apenas quando a condição dá True."
      }
    ]
  },
  {
    id: "colecoes_exercicios",
    section: "Coleções de dados",
    title: "Exercícios resolvidos: coleções de dados",
    explanation: "Pratique com listas, tuplas, dicionários e conjuntos. São 10 desafios em ordem de dificuldade. Tente resolver e abra o sinal de mais para ler a solução comentada.",
    exercises: [
      {
        title: "Monte a mochila",
        prompt: "Guarde “caderno”, “caneta” e “régua” numa lista. Mostre quantos itens você guardou.",
        code: "mochila = [\"caderno\", \"caneta\", \"régua\"]\nprint(len(mochila))",
        output: "3",
        comment: "Os colchetes criam a lista. len conta os elementos separados pelas vírgulas."
      },
      {
        title: "Leia as pontas da fila",
        prompt: "Use a lista “Lia”, “Ivo”, “Bia” e “Caio”. Mostre quem está no começo e no fim, em duas linhas.",
        code: "fila = [\"Lia\", \"Ivo\", \"Bia\", \"Caio\"]\nprint(fila[0])\nprint(fila[-1])",
        output: "Lia\nCaio",
        comment: "O índice 0 aponta para o primeiro item. O índice -1 aponta para o último, mesmo se o tamanho mudar."
      },
      {
        title: "Atualize o cardápio",
        prompt: "Comece com “suco” e “pão”. Troque “pão” por “bolo” e acrescente “fruta” no fim. Mostre a lista pronta.",
        code: "cardapio = [\"suco\", \"pão\"]\ncardapio[1] = \"bolo\"\ncardapio.append(\"fruta\")\nprint(cardapio)",
        output: "['suco', 'bolo', 'fruta']",
        comment: "A posição 1 corresponde ao segundo item. A atribuição troca esse item e append acrescenta outro no fim."
      },
      {
        title: "Separe uma parte da lista",
        prompt: "De “segunda”, “terça”, “quarta” e “quinta”, mostre apenas terça e quarta em uma lista.",
        code: "dias = [\"segunda\", \"terça\", \"quarta\", \"quinta\"]\nprint(dias[1:3])",
        output: "['terça', 'quarta']",
        comment: "A fatia começa no índice 1 e termina antes do índice 3, que é a posição de quinta."
      },
      {
        title: "Guarde o ponto no mapa",
        prompt: "Represente o ponto (4, 2) em uma tupla. Separe em x e y e mostre os valores com seus nomes.",
        code: "ponto = (4, 2)\nx, y = ponto\nprint(\"x:\", x)\nprint(\"y:\", y)",
        output: "x: 4\ny: 2",
        comment: "O desempacotamento coloca o primeiro valor em x e o segundo em y. A ordem da tupla importa."
      },
      {
        title: "Monte a ficha de um livro",
        prompt: "Crie um dicionário para “Mistério no Parque”, com 120 páginas. Mostre o título e a quantidade em linhas separadas.",
        code: "livro = {\"titulo\": \"Mistério no Parque\", \"paginas\": 120}\nprint(livro[\"titulo\"])\nprint(livro[\"paginas\"])",
        output: "Mistério no Parque\n120",
        comment: "O dicionário liga cada chave ao seu valor. A chave “paginas” traz a quantidade sem depender da posição."
      },
      {
        title: "Atualize a reserva",
        prompt: "Uma ficha de oficina começa com 6 vagas. Diminua uma vaga e use get para mostrar “Sala a definir” se a sala estiver ausente.",
        code: "oficina = {\"vagas\": 6}\noficina[\"vagas\"] = oficina[\"vagas\"] - 1\nprint(oficina[\"vagas\"])\nprint(oficina.get(\"sala\", \"Sala a definir\"))",
        output: "5\nSala a definir",
        comment: "A nova quantidade substitui o valor da chave “vagas”. get entrega o texto padrão porque “sala” não foi cadastrada."
      },
      {
        title: "Descubra sabores diferentes",
        prompt: "Os pedidos foram uva, manga, uva e limão. Use um conjunto para mostrar quantos sabores diferentes existem e se morango foi pedido.",
        code: "pedidos = [\"uva\", \"manga\", \"uva\", \"limão\"]\nsabores = set(pedidos)\nprint(len(sabores))\nprint(\"morango\" in sabores)",
        output: "3\nFalse",
        comment: "set transforma a lista em uma coleção de itens únicos. O operador in confere se um sabor está presente."
      },
      {
        title: "Encontre o interesse em comum",
        prompt: "Um grupo escolheu cinema e música. Outro escolheu música e dança. Mostre o conjunto com o que os dois grupos escolheram.",
        code: "grupo_a = {\"cinema\", \"música\"}\ngrupo_b = {\"música\", \"dança\"}\nem_comum = grupo_a & grupo_b\nprint(em_comum)",
        output: "{'música'}",
        comment: "O operador & mantém somente os elementos presentes nos dois conjuntos. Aqui sobra apenas “música”."
      },
      {
        title: "Resuma o total do estoque",
        prompt: "Guarde dois materiais em uma lista de dicionários. O lápis tem 3 unidades e a borracha tem 2. Mostre o nome e a quantidade de cada um, depois o total.",
        code: "estoque = [\n    {\"nome\": \"Lápis\", \"quantidade\": 3},\n    {\"nome\": \"Borracha\", \"quantidade\": 2},\n]\ntotal = 0\nfor material in estoque:\n    print(material[\"nome\"], material[\"quantidade\"])\n    total += material[\"quantidade\"]\nprint(\"Total:\", total)",
        output: "Lápis 3\nBorracha 2\nTotal: 5",
        comment: "A lista organiza as fichas em uma ordem. Em cada ficha, as chaves identificam os campos que o laço usa no resumo."
      }
    ]
  },
  {
    id: "funcoes_exercicios",
    section: "Funções",
    title: "Exercícios resolvidos: funções",
    explanation: "Use funções prontas, depois crie funções que recebem dados e devolvem resultados. São 10 desafios em ordem de dificuldade. Tente resolver e abra o sinal de mais para ler a solução comentada.",
    exercises: [
      {
        title: "Conte os cartões",
        prompt: "Uma pilha tem cartões azul, verde e amarelo. Guarde as cores em uma lista e mostre a quantidade com len.",
        code: "cartoes = [\"azul\", \"verde\", \"amarelo\"]\nprint(len(cartoes))",
        output: "3",
        comment: "A lista inteira é o argumento de len. A função devolve o número de itens."
      },
      {
        title: "Encontre os extremos",
        prompt: "As distâncias de três saltos foram 120, 135 e 128 cm. Mostre o menor e o maior salto.",
        code: "saltos_cm = [120, 135, 128]\nprint(\"Menor:\", min(saltos_cm))\nprint(\"Maior:\", max(saltos_cm))",
        output: "Menor: 120\nMaior: 135",
        comment: "min e max percorrem os valores e devolvem os extremos. A posição de cada resultado na lista pode variar."
      },
      {
        title: "Calcule uma média",
        prompt: "Calcule a média de 6, 7 e 8 usando sum e len.",
        code: "notas = [6, 7, 8]\nmedia = sum(notas) / len(notas)\nprint(media)",
        output: "7.0",
        comment: "sum devolve 21 e len devolve 3. Dividimos a soma pela quantidade."
      },
      {
        title: "Crie um aviso",
        prompt: "Crie a função avisar_inicio para mostrar “Oficina começou!”. Chame a função depois de defini-la.",
        code: "def avisar_inicio():\n    print(\"Oficina começou!\")\n\navisar_inicio()",
        output: "Oficina começou!",
        comment: "def define o que a função faz. A última linha chama a função, então o bloco é executado."
      },
      {
        title: "Personalize o convite",
        prompt: "Crie uma função que mostre “Bem-vinda, Bia!” ao receber Bia. Use a mesma função para convidar Lia.",
        code: "def convidar(nome):\n    print(f\"Bem-vinda, {nome}!\")\n\nconvidar(\"Bia\")\nconvidar(\"Lia\")",
        output: "Bem-vinda, Bia!\nBem-vinda, Lia!",
        comment: "nome é o parâmetro. Cada chamada passa um argumento diferente, usado no lugar de nome durante aquela execução."
      },
      {
        title: "Calcule a área",
        prompt: "Crie uma função que mostre a área de um retângulo a partir da largura e da altura. Use 4 e 3.",
        code: "def mostrar_area(largura, altura):\n    print(largura * altura)\n\nmostrar_area(4, 3)",
        output: "12",
        comment: "A função recebe dois argumentos. Dentro dela, multiplicamos a largura pela altura."
      },
      {
        title: "Guarde o triplo",
        prompt: "Crie triplo para devolver o triplo de um número. Guarde o retorno de triplo(4), some 2 e mostre o resultado.",
        code: "def triplo(numero):\n    return numero * 3\n\nresultado = triplo(4)\nprint(resultado + 2)",
        output: "14",
        comment: "return entrega 12 para a linha que chamou a função. O programa guarda esse valor e pode usá-lo em outra conta."
      },
      {
        title: "Mostre um subtotal reaproveitado",
        prompt: "Crie uma função que devolva o preço de várias unidades. Use 4 unidades a 7 reais e some uma taxa de 3 reais fora da função.",
        code: "def subtotal(preco, quantidade):\n    return preco * quantidade\n\nvalor = subtotal(7, 4)\nprint(\"Total:\", valor + 3)",
        output: "Total: 31",
        comment: "A função resolve a multiplicação. A chamada devolve 28 e a linha seguinte usa esse subtotal para calcular o total."
      },
      {
        title: "Dê um resultado em cada caso",
        prompt: "Crie uma função que devolva “Meta atingida” a partir de 10 pontos e “Continue” abaixo de 10. Mostre os retornos para 9 e 10.",
        code: "def avaliar(pontos):\n    if pontos >= 10:\n        return \"Meta atingida\"\n    return \"Continue\"\n\nprint(avaliar(9))\nprint(avaliar(10))",
        output: "Continue\nMeta atingida",
        comment: "return encerra aquela chamada. Se o if rodar, o segundo return nem será alcançado. Os exemplos conferem os dois lados do limite."
      },
      {
        title: "Calcule a média com segurança",
        prompt: "Crie media_segura para devolver a média de uma lista ou “Sem notas” se ela estiver vazia. Mostre os resultados para [8, 10, 6] e [].",
        code: "def media_segura(notas):\n    if len(notas) == 0:\n        return \"Sem notas\"\n    return sum(notas) / len(notas)\n\nprint(media_segura([8, 10, 6]))\nprint(media_segura([]))",
        output: "8.0\nSem notas",
        comment: "A função trata a lista vazia antes da divisão, quando a quantidade seria zero. A lista com notas segue para o cálculo."
      }
    ]
  },
  {
    id: "modulos_exercicios",
    section: "Módulos",
    title: "Exercícios resolvidos: módulos",
    explanation: "Pratique importações e use ferramentas de matemática e sorteio da biblioteca padrão. São 10 desafios em ordem de dificuldade. Tente resolver e abra o sinal de mais para ler a solução comentada.",
    exercises: [
      {
        title: "Encontre o lado do quadrado",
        prompt: "Importe math e calcule o lado de um quadrado com 64 unidades quadradas de área.",
        code: "import math\n\nprint(math.sqrt(64))",
        output: "8.0",
        comment: "O prefixo math indica de onde vem sqrt. A raiz é 8, pois 8 × 8 dá 64."
      },
      {
        title: "Importe só a ferramenta",
        prompt: "Importe apenas sqrt e mostre as raízes quadradas de 25 e 121.",
        code: "from math import sqrt\n\nprint(sqrt(25))\nprint(sqrt(121))",
        output: "5.0\n11.0",
        comment: "from math import sqrt traz a ferramenta pelo nome. A chamada pode usar sqrt sem o prefixo math."
      },
      {
        title: "Conte as caixas necessárias",
        prompt: "Cada caixa cabe 5 itens. Use math.ceil para descobrir quantas caixas são necessárias para 17 itens.",
        code: "import math\n\ncaixas = math.ceil(17 / 5)\nprint(caixas)",
        output: "4",
        comment: "17 dividido por 5 dá 3,4. ceil arredonda para cima, então os itens restantes recebem uma quarta caixa."
      },
      {
        title: "Calcule uma volta na pista",
        prompt: "Uma pista circular tem raio de 10 metros. Calcule a volta com 2 × π × raio e arredonde para duas casas.",
        code: "import math\n\nraio_m = 10\nvolta_m = 2 * math.pi * raio_m\nprint(round(volta_m, 2), \"m\")",
        output: "62.83 m",
        comment: "math.pi fornece uma aproximação de π. round arredonda o resultado só na hora de exibir."
      },
      {
        title: "Confira o alcance do dado",
        prompt: "Sorteie um número com random.randint de 1 a 6. Em vez de mostrar o número, mostre se ele ficou nos limites de um dado comum.",
        code: "import random\n\nface = random.randint(1, 6)\nprint(face >= 1 and face <= 6)",
        output: "True",
        comment: "randint inclui os dois extremos. A face pode mudar, mas a resposta sobre o intervalo sempre será True."
      },
      {
        title: "Sorteie um tema da lista",
        prompt: "Sorteie um dos temas “espaço”, “oceano” ou “floresta” com random.choice. Mostre se o tema sorteado pertence à lista.",
        code: "import random\n\ntemas = [\"espaço\", \"oceano\", \"floresta\"]\ntema = random.choice(temas)\nprint(tema in temas)",
        output: "True",
        comment: "choice escolhe um item da sequência. Conferimos a regra com in, então a resposta do exercício é a mesma para qualquer sorteio."
      },
      {
        title: "Separe grupos e o resto",
        prompt: "Há 23 estudantes. Cada grupo completo tem 5 pessoas. Use math.floor na divisão para mostrar o número de grupos completos. Depois mostre quantos estudantes sobram.",
        code: "import math\n\nestudantes = 23\npor_grupo = 5\ngrupos = math.floor(estudantes / por_grupo)\nsobram = estudantes - grupos * por_grupo\nprint(\"Grupos:\", grupos)\nprint(\"Sobram:\", sobram)",
        output: "Grupos: 4\nSobram: 3",
        comment: "floor arredonda para baixo. Quatro grupos ocupam 20 vagas, por isso sobram 3 pessoas."
      },
      {
        title: "Compare volume disponível e volume de uso",
        prompt: "Um recipiente cilíndrico tem raio de 3 cm e altura de 10 cm. Calcule o volume com π × raio² × altura e mostre se ele comporta 250 cm³.",
        code: "import math\n\nraio_cm = 3\naltura_cm = 10\nvolume = math.pi * raio_cm ** 2 * altura_cm\nprint(round(volume, 2), \"cm³\")\nprint(\"Comporta 250 cm³:\", volume >= 250)",
        output: "282.74 cm³\nComporta 250 cm³: True",
        comment: "A potência representa o raio ao quadrado. A comparação usa o volume antes do arredondamento que aplicamos só para mostrar."
      },
      {
        title: "Confira cinco sorteios",
        prompt: "Sorteie 5 números de 1 a 20. Conte quantos pertencem ao intervalo de 1 a 20 e mostre a contagem.",
        code: "import random\n\nvalidos = 0\nfor vez in range(5):\n    numero = random.randint(1, 20)\n    if numero >= 1 and numero <= 20:\n        validos += 1\nprint(\"Sorteios dentro do intervalo:\", validos)",
        output: "Sorteios dentro do intervalo: 5",
        comment: "O for faz cinco sorteios, que podem incluir números repetidos. Como randint respeita o intervalo, os cinco entram na contagem."
      },
      {
        title: "Repita a sequência de uma partida",
        prompt: "Crie dois sorteadores com random.Random(7). Em cada um, tire três números de 1 a 6. Mostre se as duas listas são iguais.",
        code: "import random\n\nprimeiro = random.Random(7)\nsegundo = random.Random(7)\nsequencia_a = []\nsequencia_b = []\n\nfor vez in range(3):\n    sequencia_a.append(primeiro.randint(1, 6))\n    sequencia_b.append(segundo.randint(1, 6))\n\nprint(sequencia_a == sequencia_b)",
        output: "True",
        comment: "7 é a semente, o ponto de partida do sorteador. Com o mesmo ponto de partida e as mesmas chamadas, os dois sorteadores avançam pela mesma sequência."
      }
    ]
  },
  {
    id: "projeto_exercicios",
    section: "Projeto integrador: calculadora",
    title: "Exercícios resolvidos: projeto da calculadora",
    explanation: "Monte as partes da calculadora em etapas e confira o comportamento em casos comuns e de erro. São 10 desafios em ordem de dificuldade. Tente resolver e abra o sinal de mais para ler a solução comentada.",
    exercises: [
      {
        title: "Escreva o plano",
        prompt: "Guarde as etapas “Ler valores”, “Escolher operação”, “Calcular” e “Mostrar resultado”. Mostre cada etapa em uma linha.",
        code: "etapas = [\"Ler valores\", \"Escolher operação\", \"Calcular\", \"Mostrar resultado\"]\nfor etapa in etapas:\n    print(etapa)",
        output: "Ler valores\nEscolher operação\nCalcular\nMostrar resultado",
        comment: "A lista guarda a ordem do plano. O for mostra uma etapa por vez para você conferir o caminho antes de programar cada parte."
      },
      {
        title: "Converta os números digitados",
        prompt: "Imagine que a calculadora leu os textos “9” e “4”. Converta os dois para inteiros, faça a soma e mostre o resultado.",
        code: "texto_a = \"9\"\ntexto_b = \"4\"\na = int(texto_a)\nb = int(texto_b)\nprint(a + b)",
        output: "13",
        comment: "Uma resposta de input chega como texto. int converte os exemplos em números para que + faça a soma em vez de juntar os textos."
      },
      {
        title: "Mostre três resultados",
        prompt: "Use 12 e 3. Mostre a soma, a diferença e o produto, com o nome de cada operação.",
        code: "a = 12\nb = 3\nprint(\"Soma:\", a + b)\nprint(\"Diferença:\", a - b)\nprint(\"Produto:\", a * b)",
        output: "Soma: 15\nDiferença: 9\nProduto: 36",
        comment: "Usar os mesmos valores nas três contas ajuda a conferir o significado de cada operador."
      },
      {
        title: "Escolha a conta pelo símbolo",
        prompt: "Com os números 12 e 4, faça a soma se o símbolo for + e a subtração se for -. Para outros símbolos, mostre “Operação desconhecida”. Use o símbolo -.",
        code: "a = 12\nb = 4\noperacao = \"-\"\n\nif operacao == \"+\":\n    print(a + b)\nelif operacao == \"-\":\n    print(a - b)\nelse:\n    print(\"Operação desconhecida\")",
        output: "8",
        comment: "A comparação com == diferencia os símbolos. O elif seleciona a subtração quando o primeiro caso falha."
      },
      {
        title: "Guarde o retorno da soma",
        prompt: "Crie uma função somar que devolva a soma de dois valores. Use 7 e 5. Guarde o resultado e mostre “Resultado: 12”.",
        code: "def somar(a, b):\n    return a + b\n\nresultado = somar(7, 5)\nprint(\"Resultado:\", resultado)",
        output: "Resultado: 12",
        comment: "A função entrega um valor com return. Quem chama pode decidir como vai mostrar o resultado."
      },
      {
        title: "Proteja a divisão",
        prompt: "Crie uma função dividir que devolva a divisão de dois valores. Se o divisor for zero, devolva “Não dá para dividir por zero”. Confira com 12 e 3, depois com 12 e 0.",
        code: "def dividir(a, b):\n    if b == 0:\n        return \"Não dá para dividir por zero\"\n    return a / b\n\nprint(dividir(12, 3))\nprint(dividir(12, 0))",
        output: "4.0\nNão dá para dividir por zero",
        comment: "A função olha para o divisor antes do cálculo. Quando ele é zero, o primeiro return encerra a chamada sem tentar dividir."
      },
      {
        title: "Separe duas mensagens de erro",
        prompt: "Crie calcular para aceitar + e /. Use mensagens diferentes para divisão por zero e símbolo desconhecido. Confira os casos 8 + 2, 8 / 0 e 8 ? 2.",
        code: "def calcular(a, b, operacao):\n    if operacao == \"+\":\n        return a + b\n    if operacao == \"/\":\n        if b == 0:\n            return \"Não dá para dividir por zero\"\n        return a / b\n    return \"Operação desconhecida\"\n\nprint(calcular(8, 2, \"+\"))\nprint(calcular(8, 0, \"/\"))\nprint(calcular(8, 2, \"?\"))",
        output: "10\nNão dá para dividir por zero\nOperação desconhecida",
        comment: "Só verificamos o divisor dentro do caso da divisão. Um símbolo sem regra chega ao último return e recebe a mensagem correspondente."
      },
      {
        title: "Reaproveite a função para várias contas",
        prompt: "Crie calcular para aceitar + e *. Guarde as contas 3 + 4, 5 * 2 e 8 + 1 em uma lista de tuplas. Percorra a lista e mostre cada conta com seu resultado.",
        code: "def calcular(a, b, operacao):\n    if operacao == \"+\":\n        return a + b\n    if operacao == \"*\":\n        return a * b\n    return \"Operação desconhecida\"\n\ncontas = [(3, 4, \"+\"), (5, 2, \"*\"), (8, 1, \"+\")]\nfor a, b, operacao in contas:\n    resultado = calcular(a, b, operacao)\n    print(f\"{a} {operacao} {b} = {resultado}\")",
        output: "3 + 4 = 7\n5 * 2 = 10\n8 + 1 = 9",
        comment: "Cada volta separa os três valores da tupla e chama a mesma função. A f-string ajuda a ligar cada resposta à conta correspondente."
      },
      {
        title: "Confira o valor esperado",
        prompt: "Crie calcular para aceitar - e *. Guarde cada conta junto do seu resultado esperado: 8 − 3 dá 5 e 6 × 4 dá 24. Mostre se cada cálculo bate com o valor esperado.",
        code: "def calcular(a, b, operacao):\n    if operacao == \"-\":\n        return a - b\n    if operacao == \"*\":\n        return a * b\n    return \"Operação desconhecida\"\n\ncasos = [(8, 3, \"-\", 5), (6, 4, \"*\", 24)]\nfor a, b, operacao, esperado in casos:\n    obtido = calcular(a, b, operacao)\n    print(f\"{a} {operacao} {b}:\", obtido == esperado)",
        output: "8 - 3: True\n6 * 4: True",
        comment: "Cada tupla guarda os dados e o resultado previsto. == responde se a função chegou ao valor que você calculou antes."
      },
      {
        title: "Complete a calculadora",
        prompt: "Faça calcular aceitar +, -, *, / e **. Rode 7 + 0, 8 - 11, 4 * 3, 9 / 2 e 2 ** 3. Confira também 9 / 0 e um símbolo desconhecido.",
        code: "def calcular(a, b, operacao):\n    if operacao == \"+\":\n        return a + b\n    if operacao == \"-\":\n        return a - b\n    if operacao == \"*\":\n        return a * b\n    if operacao == \"/\":\n        if b == 0:\n            return \"Não dá para dividir por zero\"\n        return a / b\n    if operacao == \"**\":\n        return a ** b\n    return \"Operação desconhecida\"\n\ncontas = [\n    (7, 0, \"+\"),\n    (8, 11, \"-\"),\n    (4, 3, \"*\"),\n    (9, 2, \"/\"),\n    (2, 3, \"**\"),\n    (9, 0, \"/\"),\n    (9, 2, \"?\"),\n]\nfor a, b, operacao in contas:\n    resultado = calcular(a, b, operacao)\n    print(f\"{a} {operacao} {b} → {resultado}\")",
        output: "7 + 0 → 7\n8 - 11 → -3\n4 * 3 → 12\n9 / 2 → 4.5\n2 ** 3 → 8\n9 / 0 → Não dá para dividir por zero\n9 ? 2 → Operação desconhecida",
        comment: "A função decide e devolve. O laço percorre os casos e mostra os resultados. Somar zero funciona normalmente porque a regra do zero só aparece na divisão."
      }
    ]
  }
];
