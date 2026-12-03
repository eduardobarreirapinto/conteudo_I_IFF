export default [
  {
    id: 'variaveis_exercicios',
    section: 'Variáveis e tipos',
    title: 'Exercícios resolvidos: variáveis e tipos',
    explanation: 'Pratique nomes, atribuição, tipos e conversões simples. São 10 desafios progressivos; abra cada tecla para ver a solução comentada.',
    exercises: [
      { title: 'Guarde um nome', prompt: 'Guarde “Lia” em uma variável chamada nome e mostre o valor.', code: 'nome = "Lia"\nprint(nome)', output: 'Lia', comment: 'O sinal = guarda o texto na variável nome. Depois, print() mostra o valor guardado.' },
      { title: 'Guarde uma idade', prompt: 'Crie a variável idade com o valor 15 e mostre uma frase.', code: 'idade = 15\nprint("Idade:", idade)', output: 'Idade: 15', comment: 'A idade é um número inteiro. A vírgula permite mostrar o texto e o valor juntos.' },
      { title: 'Atualize pontos', prompt: 'Comece com 9 pontos, ganhe 4 e mostre o total.', code: 'pontos = 9\npontos = pontos + 4\nprint(pontos)', output: '13', comment: 'A variável guarda 9 primeiro. Depois recebe o resultado de 9 + 4, que é 13.' },
      { title: 'Escolha valores de tipos diferentes', prompt: 'Guarde uma cidade, uma distância decimal e uma quantidade inteira; mostre os tipos.', code: 'cidade = "Niterói"\ndistancia = 12.5\nquantidade = 3\nprint(type(cidade).__name__)\nprint(type(distancia).__name__)\nprint(type(quantidade).__name__)', output: 'str\nfloat\nint', comment: 'Textos são str, números com parte decimal são float e inteiros são int.' },
      { title: 'Guarde uma resposta verdadeira ou falsa', prompt: 'Crie uma variável que indique que o estudante está matriculado e mostre seu tipo.', code: 'matriculado = True\nprint(type(matriculado).__name__)\nprint(matriculado)', output: 'bool\nTrue', comment: 'True e False são valores booleanos, usados para representar uma condição verdadeira ou falsa.' },
      { title: 'Converta texto em inteiro', prompt: 'Transforme o texto “24” em número e some 6.', code: 'numero_texto = "24"\nnumero = int(numero_texto)\nprint(numero + 6)', output: '30', comment: 'int() converte um texto que contém um número inteiro em um valor que pode entrar numa conta.' },
      { title: 'Converta texto em decimal', prompt: 'Converta “2.5” em número decimal e multiplique por 2.', code: 'medida_texto = "2.5"\nmedida = float(medida_texto)\nprint(medida * 2)', output: '5.0', comment: 'float() converte o texto em número decimal. O código usa ponto como separador decimal.' },
      { title: 'Converta um número em texto', prompt: 'Transforme 7 em texto e junte a palavra “dias”.', code: 'dias = 7\nfrase = str(dias) + " dias"\nprint(frase)', output: '7 dias', comment: 'str() transforma o número em texto para que ele possa ser unido a outras palavras.' },
      { title: 'Calcule uma nova idade', prompt: 'Guarde a idade 15, calcule a idade daqui a 2 anos e mostre ambas.', code: 'idade = 15\nidade_futura = idade + 2\nprint("Agora:", idade)\nprint("Depois:", idade_futura)', output: 'Agora: 15\nDepois: 17', comment: 'A variável original continua com 15; idade_futura guarda o resultado da soma.' },
      { title: 'Monte uma ficha com tipos', prompt: 'Crie nome, idade, altura e uma resposta booleana. Mostre um rótulo e o tipo de cada dado.', code: 'nome = "Ravi"\nidade = 16\naltura = 1.72\nestuda = True\nprint("nome:", type(nome).__name__)\nprint("idade:", type(idade).__name__)\nprint("altura:", type(altura).__name__)\nprint("estuda:", type(estuda).__name__)', output: 'nome: str\nidade: int\naltura: float\nestuda: bool', comment: 'A ficha mistura os quatro tipos básicos. Escolher o tipo adequado ajuda Python a entender como cada valor será usado.' }
    ]
  },
  {
    id: 'operacoes_exercicios',
    section: 'Operações matemáticas',
    title: 'Exercícios resolvidos: operações matemáticas',
    explanation: 'Pratique contas, divisões, restos, ordem das operações e valores em centavos. São 10 desafios progressivos; abra cada tecla para ver a solução comentada.',
    exercises: [
      { title: 'Some duas quantidades', prompt: 'Mostre o total de 7 figurinhas mais 5 figurinhas.', code: 'print(7 + 5)', output: '12', comment: 'O operador + soma os dois números.' },
      { title: 'Calcule uma diferença', prompt: 'Uma caixa tinha 18 lápis e 6 foram usados. Mostre quantos restam.', code: 'print(18 - 6)', output: '12', comment: 'O operador - subtrai os lápis usados da quantidade inicial.' },
      { title: 'Calcule vários itens', prompt: 'Cada ingresso custa 12 reais. Mostre o preço de 3 ingressos.', code: 'preco = 12\nquantidade = 3\nprint(preco * quantidade)', output: '36', comment: 'Multiplicamos o preço de uma unidade pela quantidade.' },
      { title: 'Divida em partes', prompt: 'Reparta 20 biscoitos por igual entre 4 pessoas.', code: 'print(20 / 4)', output: '5.0', comment: '/ faz uma divisão comum. O resultado é um número decimal, mesmo quando não há sobra.' },
      { title: 'Conte grupos completos', prompt: 'Com 23 livros, quantas caixas completas de 5 livros podem ser montadas?', code: 'print(23 // 5)', output: '4', comment: '// conta apenas grupos completos. Quatro caixas usam 20 livros.' },
      { title: 'Descubra o que sobra', prompt: 'Com 23 livros em caixas de 5, quantos livros ficam fora das caixas completas?', code: 'print(23 % 5)', output: '3', comment: '% encontra o resto da divisão. Depois de formar quatro grupos de cinco, sobram três.' },
      { title: 'Use parênteses', prompt: 'Calcule o preço de 2 cadernos de 8 reais e uma taxa de 3 reais.', code: 'print(2 * 8 + 3)', output: '19', comment: 'A multiplicação acontece antes da soma: primeiro calculamos 2 × 8 e depois adicionamos a taxa.' },
      { title: 'Compare a ordem', prompt: 'Mostre o resultado de 2 mais 3 vezes 4 e depois some primeiro usando parênteses.', code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)', output: '14\n20', comment: 'Sem parênteses, a multiplicação vem antes. Com parênteses, a soma é feita primeiro.' },
      { title: 'Arredonde uma divisão', prompt: 'Divida 10 por 3 e mostre o resultado com duas casas decimais.', code: 'resultado = 10 / 3\nprint(round(resultado, 2))', output: '3.33', comment: 'round(valor, 2) arredonda o resultado para duas casas decimais.' },
      { title: 'Some dinheiro em centavos', prompt: 'Calcule em centavos o total de 3 itens de R$ 12,00 e uma taxa de R$ 2,50.', code: 'preco_centavos = 1200\nquantidade = 3\ntaxa_centavos = 250\ntotal_centavos = preco_centavos * quantidade + taxa_centavos\nprint(total_centavos)', output: '3850', comment: 'Trabalhar com centavos inteiros evita algumas surpresas dos decimais binários. 3850 centavos correspondem a R$ 38,50.' }
    ]
  },
  {
    id: 'textos_exercicios',
    section: 'Textos e strings',
    title: 'Exercícios resolvidos: textos e strings',
    explanation: 'Pratique junção de textos, espaços, f-strings, índices e fatias. São 10 desafios progressivos; abra cada tecla para ver a solução comentada.',
    exercises: [
      { title: 'Mostre um texto', prompt: 'Guarde a palavra “Python” numa variável e mostre-a.', code: 'linguagem = "Python"\nprint(linguagem)', output: 'Python', comment: 'Uma string é um texto entre aspas. A variável linguagem guarda esse texto.' },
      { title: 'Junte duas palavras', prompt: 'Junte “bom” e “dia” com um espaço entre elas.', code: 'mensagem = "bom" + " " + "dia"\nprint(mensagem)', output: 'bom dia', comment: 'O operador + une as strings. O espaço precisa ser escrito explicitamente.' },
      { title: 'Personalize uma saudação', prompt: 'Guarde o nome “Lia” e mostre “Olá, Lia!”.', code: 'nome = "Lia"\nprint("Olá, " + nome + "!")', output: 'Olá, Lia!', comment: 'A vírgula, o espaço e a exclamação fazem parte dos textos concatenados.' },
      { title: 'Mostre vários dados', prompt: 'Mostre a frase “Cidade: Santos” usando uma variável e vírgula em print().', code: 'cidade = "Santos"\nprint("Cidade:", cidade)', output: 'Cidade: Santos', comment: 'print() coloca um espaço entre os valores separados por vírgulas.' },
      { title: 'Use uma f-string', prompt: 'Guarde o produto “caneta” e mostre “Produto: caneta” com f-string.', code: 'produto = "caneta"\nprint(f"Produto: {produto}")', output: 'Produto: caneta', comment: 'O f antes das aspas permite encaixar o valor da variável entre chaves.' },
      { title: 'Inclua uma conta na frase', prompt: 'Use uma f-string para dizer quantos pontos resultam de 8 mais 5.', code: 'print(f"Pontos: {8 + 5}")', output: 'Pontos: 13', comment: 'Python calcula a expressão dentro das chaves antes de montar a frase.' },
      { title: 'Formate um preço', prompt: 'Mostre o preço 8.5 com duas casas decimais usando uma f-string.', code: 'preco = 8.5\nprint(f"R$ {preco:.2f}")', output: 'R$ 8.50', comment: 'A parte :.2f pede que o número seja mostrado com duas casas decimais.' },
      { title: 'Acesse a primeira letra', prompt: 'Mostre a primeira letra da palavra “Python”.', code: 'palavra = "Python"\nprint(palavra[0])', output: 'P', comment: 'O índice inicial é zero, então palavra[0] acessa o primeiro caractere.' },
      { title: 'Pegue uma fatia', prompt: 'Mostre as três primeiras letras de “computador”.', code: 'palavra = "computador"\nprint(palavra[:3])', output: 'com', comment: 'A fatia começa no início e para antes do índice 3; por isso mostra as posições 0, 1 e 2.' },
      { title: 'Combine índice, fatia e tamanho', prompt: 'Para “Python básico”, mostre a última letra, a palavra “Python” e o número de caracteres.', code: 'curso = "Python básico"\nprint(curso[-1])\nprint(curso[:6])\nprint(len(curso))', output: 'o\nPython\n13', comment: 'Índice -1 acessa o último caractere; a fatia :6 pega os seis primeiros. len() conta também o espaço entre as palavras.' }
    ]
  }
];
