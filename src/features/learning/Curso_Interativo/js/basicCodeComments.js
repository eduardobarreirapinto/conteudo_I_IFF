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
        4: 'Um comentário pode explicar por que a função calcula essa área; 3.14 é uma aproximação de pi.',
        5: 'A docstring vem primeiro dentro da função e documenta seu propósito; ela não é um comentário comum.'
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
        4: 'get() consulta uma chave que pode faltar e permite escolher um valor alternativo sem criar um novo par.',
        5: 'A função monta e devolve um dicionário; return permite guardar o resultado em dados.',
        6: 'Cada variável guarda um dicionário independente, mesmo quando os campos têm nomes iguais.',
        7: 'items fornece pares chave e valor para percorrer os campos do dicionário.'
    },
    'entrada_e_saida.html': {
        1: 'print mostra valores; a sequência especial \\n inicia uma nova linha dentro do texto.',
        2: 'input() mostra a pergunta, espera uma resposta e guarda o texto digitado em nome.',
        3: 'A conversa mostra a entrada digitada pela pessoa e depois a saída produzida por print().',
        4: 'Aspas fazem 4 e 2 serem textos; o operador + junta strings em vez de somar números.',
        5: 'int converte cada texto em inteiro para somar; str converte a soma de volta em texto.',
        6: 'float converte texto numérico válido em número decimal; str transforma um valor em texto.'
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
        3: '/ faz divisão real; // arredonda o quociente para baixo, inclusive com números negativos.',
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
        2: 'As chamadas testam soma, divisão por zero e um operador desconhecido; print exibe o valor devolvido.',
        3: 'while mantém a calculadora disponível; break encerra o programa quando a pessoa digita sair.',
        4: 'try tenta converter a entrada; except ValueError mostra a orientação e o laço pede outro valor.',
        5: 'Use a função ler_numero no lugar de float(input()) para repetir a pergunta até receber um número válido.'
    },
    'strings.html': {
        1: 'Aspas simples e duplas criam strings; o tipo aceita texto, não realiza soma numérica.',
        2: 'As aspas duplas internas fecham a string antes da hora; use aspas simples por fora ou escape as internas.',
        3: 'A barra invertida escapa o apóstrofo para que ele seja interpretado como caractere do texto.',
        4: 'Aspas triplas permitem uma string em várias linhas; a quebra de linha também faz parte do valor.',
        5: 'Strings podem ser concatenadas com +; int e str precisam ser convertidos antes de misturar tipos.',
        6: 'Uma string pode ser repetida por um inteiro; multiplicar duas strings gera TypeError.',
        7: 'A letra f antes das aspas permite inserir o valor atual de uma variável entre chaves.'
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

function addCopyControl(container, getSource) {
    const tools = document.createElement('div');
    tools.className = 'codigo-ferramentas';
    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.className = 'codigo-copiar';
    copyButton.textContent = 'Copiar código';
    const feedback = document.createElement('span');
    feedback.className = 'codigo-copiar-retorno';
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-live', 'polite');
    tools.append(copyButton, feedback);
    container.insertAdjacentElement('afterend', tools);

    copyButton.addEventListener('click', async () => {
        const source = getSource().trimEnd();
        if (!source) {
            feedback.textContent = 'Este bloco não contém código para copiar.';
            return;
        }

        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(source);
            } else {
                const temporary = document.createElement('textarea');
                temporary.value = source;
                temporary.setAttribute('readonly', '');
                temporary.style.position = 'fixed';
                temporary.style.opacity = '0';
                document.body.append(temporary);
                temporary.select();
                const copied = document.execCommand('copy');
                temporary.remove();
                if (!copied) throw new Error('Clipboard unavailable');
            }
            feedback.textContent = 'Código copiado. Cole em uma célula do Colab ou em um arquivo Python.';
        } catch {
            feedback.textContent = 'Não foi possível copiar. Selecione o código do exemplo manualmente.';
        }
    });
}

export function insertBasicCodeComments(pageName) {
    const comments = BASIC_CODE_COMMENTS[pageName];
    const blocks = Array.from(document.querySelectorAll('#conteudo-container .codigo'));

    blocks.forEach((block, index) => {
        if (block.dataset.basicCodeReady === 'true') return;
        block.dataset.basicCodeReady = 'true';

        const note = comments?.[index + 1];
        if (note && block.querySelector('.linha-codigo:not(.resposta)')) {
            const commentLines = note.split('\n').map((line) => {
                const commentLine = document.createElement('div');
                commentLine.className = 'linha-codigo comentario-codigo';
                commentLine.textContent = `# ${line}`;
                return commentLine;
            });
            block.prepend(...commentLines);
        }

        const hasSourceCode = Boolean(block.querySelector('.linha-codigo:not(.resposta):not(.comentario-codigo)'));
        const hasOutput = Boolean(block.querySelector('.linha-codigo.resposta'));
        const hasTypedInput = Boolean(block.querySelector('.linha-codigo .resposta-1'));
        block.setAttribute('role', 'group');
        block.setAttribute('aria-label', hasSourceCode
            ? (hasOutput ? 'Código Python e saída do exemplo' : 'Código Python do exemplo')
            : (hasTypedInput ? 'Entrada digitada e saída de exemplo' : 'Saída esperada do exemplo'));

        let previousWasOutput = false;
        block.querySelectorAll('.linha-codigo').forEach((line) => {
            const isOutput = line.classList.contains('resposta');
            const isTypedInput = Boolean(line.querySelector('.resposta-1'));
            if (isOutput && (!previousWasOutput || isTypedInput)) {
                const text = line.textContent.trim();
                const label = line.querySelector('.resposta-1')
                    ? 'Entrada digitada'
                    : /(?:Syntax|Name|Type|Value|ZeroDivision)Error\b/.test(text)
                        ? 'Erro esperado'
                        : 'Saída';
                line.dataset.lineLabel = label;
                const accessibleLabel = document.createElement('span');
                accessibleLabel.className = 'lesson-sr-only';
                accessibleLabel.textContent = `${label}: `;
                line.prepend(accessibleLabel);
            }
            previousWasOutput = isOutput && !isTypedInput;
        });

        if (!hasSourceCode) return;
        addCopyControl(block, () => Array.from(block.querySelectorAll('.linha-codigo'))
                .filter((line) => !line.classList.contains('resposta') && !line.classList.contains('comentario-codigo'))
                .map((line) => line.textContent
                    .replace(/\u00a0/g, ' ')
                    .replace(/^\s*>>>\s?/, '')
                    .replace(/^\s*\.\.\.\s?/, ''))
                .join('\n')
        );
    });

    document.querySelectorAll('#conteudo-container pre.trace-code').forEach((block) => {
        if (block.dataset.copyReady === 'true') return;
        block.dataset.copyReady = 'true';
        addCopyControl(block, () => block.querySelector('code')?.textContent ?? block.textContent);
    });
}
