/*
 * Notas curtas para os exemplos HTML do livro básico.
 * As chaves identificam o arquivo e a posição do bloco .codigo na página.
 * Cada nota é exibida como uma linha Python iniciada por # antes do exemplo.
 */
const BASIC_CODE_COMMENTS = Object.freeze({
    'boolean.html': {
        1: 'True e False são valores booleanos; uma comparação também produz um desses dois valores.',
        2: '!= pergunta se os valores são diferentes; observe que número e texto são tipos distintos.',
        3: '>= inclui igualdade; > só é verdadeiro quando o valor da esquerda é maior.',
        4: 'and exige que as duas condições sejam verdadeiras ao mesmo tempo.',
        5: 'or é verdadeiro quando pelo menos uma das condições é verdadeira.',
        6: 'not inverte um valor lógico; os parênteses mostram o que será avaliado primeiro.',
        7: 'and é avaliado antes de or; use parênteses quando quiser tornar a intenção explícita.'
    },
    'built_in.html': {
        1: 'len conta itens, sum soma números e sorted devolve uma sequência em ordem.',
        2: 'help abre a documentação; str é o tipo usado para representar textos.',
        3: 'sum calcula o total e len conta as notas; dividir um pelo outro produz a média.'
    },
    'comentarios.html': {
        1: 'Em Python, # inicia um comentário: o interpretador ignora o texto até o fim da linha.',
        2: 'Um comentário ao lado do código explica a intenção sem alterar o valor calculado.',
        3: 'Para comentar várias linhas, cada linha precisa começar com #.',
        4: 'Aspas triplas criam uma string de várias linhas; fora de uma função, isso não é comentário.',
        5: 'A documentação entre aspas triplas dentro de uma função é uma docstring, acessível pela documentação.',
        6: 'A docstring descreve a função; comentários comuns explicam trechos específicos da implementação.'
    },
    'condicional.html': {
        1: 'if executa o bloco indentado somente quando a condição resulta em True.',
        3: 'A comparação é feita antes da decisão; o bloco só roda se o valor passar pelo limite.',
        5: 'else cobre todos os casos em que o if anterior não foi verdadeiro.',
        7: 'Condições podem ser aninhadas, mas cada nível precisa de indentação consistente.',
        9: 'elif testa outra condição quando as anteriores falharam; a primeira condição verdadeira vence.'
    },
    'conjuntos.html': {
        1: 'Chaves criam um conjunto; ele remove repetições e não promete uma ordem de exibição.',
        2: '| calcula a união: reúne elementos dos dois conjuntos sem duplicá-los.',
        3: '& calcula a interseção: mantém somente os elementos presentes nos dois conjuntos.',
        4: 'set converte a lista em conjunto e elimina valores repetidos.',
        5: '- calcula a diferença: elementos do primeiro conjunto que não estão no segundo.',
        6: 'for percorre cada elemento; conjuntos não garantem uma ordem, então ordene antes de exibir se isso importar.'
    },
    'criando_funcoes.html': {
        1: 'def cria uma função; o bloco indentado só é executado quando chamamos seu nome.',
        2: 'A função precisa ser definida antes da chamada; Python executa o arquivo de cima para baixo.',
        3: 'arg é um parâmetro: recebe o valor enviado entre parênteses na chamada.',
        4: 'Cada argumento é associado ao parâmetro na mesma posição; aqui a função recebe dois números.',
        5: 'x existe apenas dentro da função porque foi criada no escopo local dela.',
        6: 'return encerra a função e devolve o valor ao ponto em que ela foi chamada.',
        7: 'return devolve um resultado; diferente de print, não mostra nada por conta própria.',
        8: 'Funções podem ser compostas: o resultado de somar é passado diretamente para dobrar.'
    },
    'dicionarios.html': {
        1: 'Um dicionário associa chaves a valores; neste exemplo, cada chave descreve um campo da pessoa.',
        2: 'A chave entre colchetes localiza o valor correspondente; nomes de chaves são sensíveis a maiúsculas.',
        3: 'Dicionários são mutáveis: atribuir a uma chave existente atualiza seu valor.',
        4: 'A função monta e devolve um dicionário; return permite guardar o resultado em dados.',
        5: 'Cada variável guarda um dicionário independente, mesmo quando os campos têm nomes iguais.',
        6: 'items fornece pares chave e valor para percorrer os campos do dicionário.'
    },
    'entrada_e_saida.html': {
        1: 'print mostra valores; a sequência especial \\n inicia uma nova linha dentro do texto.',
        2: 'A pergunta é exibida com print; a resposta abaixo é uma entrada simulada, pois este exemplo não chama input().',
        3: 'Aspas fazem 4 e 2 serem textos; o operador + junta strings em vez de somar números.',
        4: 'int converte cada texto em inteiro para somar; str converte a soma de volta em texto.'
    },
    'for.html': {
        1: 'for visita cada item da lista; i recebe um item por repetição.',
        3: 'end=" " troca a quebra de linha por um espaço, então todos os itens aparecem na mesma linha.',
        5: 'range(3) produz os valores 0, 1 e 2; o limite final não faz parte do intervalo.',
        7: 'Quando range é usado sozinho no for, a variável de repetição indica a posição atual.',
        9: 'O primeiro índice é zero; em uma fatia, o limite final fica de fora.',
        11: 'Strings também são sequências: índices e fatias selecionam caracteres do texto.',
        13: 'O for percorre cada caractere da string; end="" impede que print quebre a linha.'
    },
    'listas.html': {
        1: 'Listas mantêm ordem e podem ser alteradas; índices começam em zero.',
        3: 'Uma lista pode reunir tipos diferentes e conter outra lista; cada par de colchetes acessa um nível.',
        5: 'in verifica se o item inteiro está na lista; não procura automaticamente dentro de listas internas.',
        7: 'append acrescenta um único item ao final da lista original.',
        9: 'insert(posição, valor) coloca um item antes da posição informada.',
        11: 'index devolve a posição da primeira ocorrência; a contagem começa em zero.',
        13: 'len conta quantos elementos há; cuidado para definir y antes de consultá-la.',
        15: 'extend e a soma concatenam elementos; append adiciona a lista inteira como um único item.',
        17: 'pop remove e devolve um elemento; sem índice, remove o último, e com índice remove aquela posição.',
        19: 'remove procura pelo valor e apaga sua primeira ocorrência.',
        21: 'Multiplicar uma lista por um inteiro repete a sequência; aqui os elementos aparecem várias vezes na mesma ordem.',
        23: 'list transforma o intervalo range em uma lista que pode ser exibida e alterada.',
        25: 'range descreve um intervalo de números; sozinho, não é uma lista pronta.',
        27: 'Com início e fim, range inclui o início e para antes do fim.',
        29: 'O terceiro argumento de range é o passo; aqui cada valor aumenta de dois em dois.'
    },
    'modulos.html': {
        1: 'Definir a função antes de usá-la evita NameError; a ordem das instruções importa.',
        2: 'NameError significa que o nome ainda não existe no ponto em que foi chamado.',
        3: 'import carrega outro arquivo Python como módulo; use módulo.função para indicar de onde vem a função.',
        4: 'A docstring documenta a finalidade; a anotação de parâmetro não substitui a chamada da função.'
    },
    'operacoes_basicas.html': {
        1: 'Python segue a ordem matemática das operações; parênteses deixam a ordem desejada explícita.',
        2: 'Dividir por zero não é permitido e gera ZeroDivisionError.',
        3: '/ faz divisão real; // descarta a parte fracionária e devolve a divisão inteira.',
        4: '** calcula potência; elevar a 1/2 calcula a raiz quadrada neste exemplo.',
        5: '% devolve o resto da divisão, útil para verificar sobras e ciclos.'
    },
    'preparar_ambiente.html': {
        1: 'Em uma célula interativa, Python mostra o resultado da expressão mesmo sem chamar print.'
    },
    'primeiro_programa.html': {
        1: 'print exibe na saída o texto colocado entre aspas.',
        2: 'Cada chamada de print termina a linha; por isso as mensagens aparecem uma abaixo da outra.',
        3: 'Uma instrução por linha facilita a leitura; as aspas delimitam o texto, não aparecem no resultado.'
    },
    'projeto_final_python_basico.html': {
        1: 'A função recebe dois valores e uma operação; if e elif escolhem qual cálculo realizar.',
        2: 'Validar a divisão por zero evita erro; return devolve o resultado para quem chamou calcular.'
    },
    'strings.html': {
        1: 'Aspas simples e duplas criam strings; o tipo aceita texto, não realiza soma numérica.',
        2: 'O apóstrofo fecha a string antes da hora; a barra invertida pode protegê-lo dentro do texto.',
        3: 'A barra invertida escapa o apóstrofo para que ele seja interpretado como caractere do texto.',
        4: 'Aspas triplas permitem uma string em várias linhas; a quebra de linha também faz parte do valor.',
        5: 'Strings podem ser concatenadas com +; int e str precisam ser convertidos antes de misturar tipos.',
        6: 'Uma string pode ser repetida por um inteiro; multiplicar duas strings gera TypeError.'
    },
    'tuplas.html': {
        1: 'Parênteses agrupam valores ordenados; tuplas representam uma sequência que não será alterada.',
        2: 'Índices de tupla começam em zero, como nas listas.',
        3: 'A fatia inclui o início e exclui o limite final; por isso o índice 4 não aparece.',
        4: 'A função devolve dois valores em uma tupla; x, y desempacota cada posição em uma variável.',
        5: 'Tuplas podem guardar dimensões e cores; f-strings inserem valores dentro de um texto.',
        6: 'for percorre cada elemento da tupla sem alterar a sequência.'
    },
    'variaveis.html': {
        1: 'Atribuição guarda um valor em x; a variável conserva esse valor até receber outra atribuição.',
        2: 'Nomes de variáveis não podem começar com número nem conter espaços; use nomes claros com _.',
        3: 'Aspas criam texto; sem elas, Python procura uma variável já definida. del remove o nome do espaço atual.\ninput() sempre devolve texto: para calcular com 998.98, converta o valor para float.',
        4: 'int, float, str e bool são tipos básicos; type mostra o tipo guardado em cada variável.'
    },
    'while.html': {
        1: 'while repete enquanto a condição for verdadeira; i += 1 aproxima o contador do fim.',
        3: 'Uma condição sempre verdadeira cria um laço infinito; não execute sem um plano para interrompê-lo.',
        5: 'while True só termina com break; coloque a saída em uma condição que possa ser alcançada.',
        6: 'continue pula o restante da repetição atual; break encerra o laço por completo.'
    }
});

export function insertBasicCodeComments(pageName) {
    const comments = BASIC_CODE_COMMENTS[pageName];
    if (!comments) return;

    document.querySelectorAll('#conteudo-container .codigo').forEach((block, index) => {
        const note = comments[index + 1];
        if (!note) return;

        const commentLines = note.split('\n').map((line) => {
            const commentLine = document.createElement('div');
            commentLine.className = 'linha-codigo comentario-codigo';
            commentLine.textContent = `# ${line}`;
            return commentLine;
        });
        block.prepend(...commentLines);
    });
}
