import { initializeLessonNavigation } from './lesson_navigation.js';

(() => {
    const escapeHtml = (value) => value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');

    const editorLanguage = (source) => {
        if (/^(?:python -m|python --version|py --version|code --version|git |source |\.venv)/m.test(source)) return 'Terminal';
        if (/^[\w.-]+\/\n\s+[\w.-]+\.py/m.test(source)) return 'Explorador';
        if (/\.venv\/|__pycache__|\*\.py\[cod\]/.test(source)) return 'Ignore';
        if (/^(?:VS Code\s+→|Extensão\s+→|Interpretador\s+→|Python instalado|Projeto PyCharm|Interpretador e ambiente)/m.test(source)) return 'Fluxo';
        if (/^(?:Ctrl \+|Pesquisar:|Publicador:|Toolbox App|New Project|Location:|Interpreter:|Create a main\.py|Run\s+→|Debug\s+→|Settings\s+→)/m.test(source)) return 'Guia';
        return 'Python';
    };

    const highlightLine = (line) => {
        const tokenPattern = /#.*|"[^"]*"|'[^']*'|\b(?:and|as|break|class|continue|def|elif|else|except|False|finally|for|from|if|import|in|is|lambda|None|not|or|pass|raise|return|True|try|while|with|yield)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\()/g;
        let output = '';
        let lastIndex = 0;
        for (const match of line.matchAll(tokenPattern)) {
            output += escapeHtml(line.slice(lastIndex, match.index));
            const token = match[0];
            let className = 'editor-function';
            if (token.startsWith('#')) className = 'editor-comment';
            else if (token.startsWith('"') || token.startsWith("'")) className = 'editor-string';
            else if (/^(?:and|as|break|class|continue|def|elif|else|except|False|finally|for|from|if|import|in|is|lambda|None|not|or|pass|raise|return|True|try|while|with|yield)$/.test(token)) className = 'editor-keyword';
            else if (/^\d/.test(token)) className = 'editor-number';
            output += `<span class="${className}">${escapeHtml(token)}</span>`;
            lastIndex = match.index + token.length;
        }
        output += escapeHtml(line.slice(lastIndex));
        return output || '&nbsp;';
    };

    const code = (source) => {
        const language = editorLanguage(source);
        const editor = new URLSearchParams(window.location.search).get('tema') === 'pycharm' ? 'pycharm' : 'vscode';
        const fileName = language === 'Terminal' ? 'Terminal' : language === 'Explorador' ? 'projeto' : language === 'Ignore' ? '.gitignore' : language === 'Fluxo' ? 'ambiente.txt' : language === 'Guia' ? 'passos.txt' : editor === 'pycharm' ? 'main.py' : 'ex1.py';
        const pycharmLines = source.split('\n').map((line, index) => `
            <div class="pycharm-line"><span class="pycharm-line-number">${index + 1}</span><code>${language === 'Python' ? highlightLine(line) : escapeHtml(line) || '&nbsp;'}</code></div>
        `).join('');
        if (editor === 'pycharm') {
            return `<div class="codigo pycharm-frame" role="region" aria-label="Exemplo em ambiente PyCharm simulado">
                <div class="pycharm-titlebar">
                    <span class="pycharm-app-icon" aria-hidden="true">PC</span>
                    <span class="pycharm-menu-icon" aria-hidden="true">☰</span>
                    <span class="pycharm-project-name"><b aria-hidden="true">C</b> Curso_Python <span>⌄</span></span>
                    <span class="pycharm-version-control">Version control <span>⌄</span></span>
                    <span class="pycharm-window-actions" aria-hidden="true">···</span>
                </div>
                <div class="pycharm-layout">
                    <aside class="pycharm-project-panel" aria-label="Arquivos do projeto">
                        <div class="pycharm-panel-heading"><span>Project</span><span aria-hidden="true">⌄　⟳　⌃　×　−</span></div>
                        <div class="pycharm-tree">
                            <div class="pycharm-tree-row pycharm-root"><span class="tree-chevron">⌄</span><span class="tree-folder" aria-hidden="true"></span><strong>Curso_Python</strong></div>
                            <div class="pycharm-project-path">C:\\Users\\estudante\\PyCharmProjects\\Curso_Python</div>
                            <div class="pycharm-tree-row pycharm-indent"><span class="tree-chevron">›</span><span class="tree-folder" aria-hidden="true"></span><span>.venv</span></div>
                            <div class="pycharm-tree-row pycharm-indent is-selected"><span class="tree-spacer"></span><span class="tree-python">Py</span><span>${fileName}</span></div>
                            <div class="pycharm-tree-row pycharm-indent"><span class="tree-spacer"></span><span class="tree-markdown">M↓</span><span>README.md</span></div>
                            <div class="pycharm-tree-row pycharm-secondary"><span class="tree-chevron">›</span><span class="tree-library">▤</span><span>External Libraries</span></div>
                            <div class="pycharm-tree-row pycharm-secondary"><span class="tree-chevron">›</span><span class="tree-library">▤</span><span>Scratches and Consoles</span></div>
                        </div>
                    </aside>
                    <div class="pycharm-editor">
                        <div class="pycharm-tabbar"><span class="pycharm-tab"><b>Py</b><span>${fileName}</span><span class="pycharm-tab-close">×</span></span><span class="pycharm-tab-actions" aria-hidden="true">···</span></div>
                        <div class="pycharm-code">${pycharmLines}</div>
                    </div>
                </div>
                <div class="pycharm-status"><span>Curso_Python</span><span>${fileName}　·　UTF-8　·　Python</span></div>
            </div>`;
        }
        const fileIcon = language === 'Terminal' ? '&gt;_' : language === 'Python' ? 'Py' : '≡';
        const lines = source.split('\n').map((line, index) => `
            <div class="vscode-line"><span class="vscode-line-number">${index + 1}</span><code>${language === 'Python' ? highlightLine(line) : escapeHtml(line) || '&nbsp;'}</code></div>
        `).join('');
        const activityIcons = `
            <span class="vscode-activity-icon is-active" aria-label="Explorador"><svg viewBox="0 0 24 24"><path d="M4 3.5h10l5 5v12H4zM14 3.5v5h5M7.5 12h8M7.5 15.5h8"/></svg></span>
            <span class="vscode-activity-icon" aria-label="Pesquisar"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg></span>
            <span class="vscode-activity-icon" aria-label="Controle do código-fonte"><svg viewBox="0 0 24 24"><circle cx="7" cy="5" r="2"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="12" r="2"/><path d="M7 7v10M7 12h8a2 2 0 0 0 2-2V7"/></svg></span>
            <span class="vscode-activity-icon" aria-label="Executar e depurar"><svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z"/><path d="M5 3v18"/></svg></span>
            <span class="vscode-activity-icon" aria-label="Extensões"><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg></span>
        `;
        return `<div class="codigo codigo-vscode" role="region" aria-label="Exemplo em editor de código simulado">
            <div class="vscode-titlebar">
                <span class="vscode-brand" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M17.3 1.7 8.5 9.2 4.1 5.8 1 7.1v9.8l3.1 1.3 4.4-3.4 8.8 7.5 5.7-2.2V3.9zM16.5 6v12l-6.1-6zM5.2 9l2.4 3-2.4 3-1.5-1V10z"/></svg></span>
                <nav class="vscode-menus" aria-label="Menus do Visual Studio Code"><span>File</span><span>Edit</span><span>Selection</span><span>View</span><span>Go</span><span>Run</span><span>Terminal</span><span>Help</span></nav>
                <span class="vscode-window-title">Curso_Python — ${fileName}</span>
                <span class="vscode-window-controls" aria-hidden="true">‹ &nbsp; › &nbsp; ···</span>
            </div>
            <div class="vscode-restricted"><span class="vscode-shield" aria-hidden="true">◇</span><span>Restricted Mode is intended for safe code browsing. Trust this folder to enable all features.</span><span class="vscode-restricted-link">Manage</span><span class="vscode-restricted-link">Learn More</span></div>
            <div class="vscode-tabbar"><span class="vscode-tab"><b class="vscode-file-icon">${fileIcon}</b><span>${fileName}</span><span class="vscode-tab-close">×</span></span><span class="vscode-tab-actions" aria-hidden="true">···</span></div>
            <div class="vscode-breadcrumbs" aria-label="Caminho do arquivo"><span>C:</span><b>›</b><span>Users</span><b>›</b><span>estudante</span><b>›</b><span>Curso_Python</span><b>›</b><span>${fileName}</span></div>
            <div class="vscode-workbench"><aside class="vscode-activity" aria-hidden="true">${activityIcons}</aside><div class="vscode-code" role="presentation">${lines}</div></div>
            <div class="vscode-status"><span><b>◇</b> ${language}</span><span>UTF-8&nbsp; · &nbsp;Espaços: 4&nbsp; · &nbsp;Ln ${source.split('\n').length}</span></div>
        </div>`;
    };

    const lesson = (title, explanation, example, mission) => ({
        title,
        explanation,
        example,
        mission
    });

    const courses = {
        estruturas: {
            title: 'Estruturas de dados em profundidade',
            lessons: [
                lesson('Escolha a estrutura certa',
                    '<p>Uma estrutura de dados define como um grupo de valores é guardado e usado. Antes de escolher, pense: a ordem importa? Os valores podem se repetir? Você precisa localizar um item pela chave? Essas perguntas ajudam a escolher entre lista, tupla, conjunto e dicionário.</p><p>Listas mudam e preservam a ordem; tuplas representam grupos que não devem ser alterados; conjuntos guardam itens únicos; dicionários associam chaves a valores.</p>',
                    `aluno = {"nome": "Lia", "notas": [8.5, 9.0]}\ncoordenadas = (10, 20)\netiquetas = {"Python", "dados"}`,
                    'Modele uma ficha de filme: use um dicionário para título e ano, e uma lista para guardar vários gêneros.'),
                lesson('Tuplas e desempacotamento',
                    '<p>Uma tupla é uma sequência ordenada e imutável. Ela é útil para coordenadas, datas e resultados com tamanho conhecido. A imutabilidade protege o grupo contra alterações acidentais. Para criar uma tupla de um único item, a vírgula é obrigatória.</p><p>O desempacotamento distribui os valores da sequência em variáveis, deixando o código mais legível quando a quantidade de itens é conhecida.</p>',
                    `ponto = (4, 7)\nx, y = ponto\nitem_unico = ("Python",)\nprint(x, y)`,
                    'Crie uma tupla com dia, mês e ano. Desempacote os três valores e monte uma frase com eles.'),
                lesson('Conjuntos: únicos e rápidos',
                    '<p><span class="negrito">set</span> remove duplicatas e permite testar pertencimento com rapidez. Conjuntos não representam uma ordem para exibição; quando a ordem importa, converta o resultado para uma lista ordenada.</p><p>Operações de união, interseção e diferença ajudam a comparar grupos, como pessoas inscritas em duas atividades.</p>',
                    `python = {"Ana", "Caio", "Ana"}\nrobotica = {"Caio", "Bia"}\nprint(python | robotica)\nprint(python & robotica)\nprint("Ana" in python)`,
                    'Compare dois conjuntos de participantes e descubra quem está nas duas atividades e quem está em apenas uma.'),
                lesson('Estruturas aninhadas',
                    '<p>Uma lista pode conter dicionários, e cada dicionário pode conter outra lista. Isso representa coleções de registros do mundo real, como turmas, pedidos ou catálogo de produtos. Escolha nomes claros e acesse os dados em etapas: primeiro o registro, depois o campo.</p><p>Ao percorrer os dados, valide se a chave esperada existe quando o conteúdo puder estar incompleto.</p>',
                    `produtos = [\n    {"nome": "caderno", "preco": 12.5},\n    {"nome": "caneta", "preco": 3.0},\n]\nfor produto in produtos:\n    print(produto["nome"], produto["preco"])`,
                    'Acrescente uma lista de categorias a cada produto e exiba o nome junto com suas categorias.'),
                lesson('Compreensões para transformar',
                    '<p>Uma compreensão cria uma nova coleção a partir de outra em uma expressão compacta. Ela é ótima para transformações simples e claras. Se houver muitas condições ou etapas, prefira um laço tradicional para facilitar a leitura.</p><p>A compreensão não altera a lista original. Você pode transformar valores e, opcionalmente, filtrar quais entram no resultado.</p>',
                    `temperaturas = [18, 22, 27, 15]\nfahrenheit = [c * 9 / 5 + 32 for c in temperaturas]\naltas = [c for c in temperaturas if c >= 20]\nconversao = {c: c * 9 / 5 + 32 for c in temperaturas}`,
                    'A partir de uma lista de preços, gere outra com 10% de desconto apenas para itens acima de 50 reais.'),
                lesson('Ordenar, agrupar e aplicar a missão',
                    '<p><span class="negrito">sorted()</span> cria uma nova lista ordenada; o método <span class="negrito">sort()</span> altera a lista existente. O argumento <span class="negrito">key</span> informa qual parte de cada registro deve orientar a ordem. Combinar estruturas e operações permite preparar dados para relatórios.</p><p>Missão-relâmpago: transforme um pequeno catálogo, remova duplicatas por código, filtre itens ativos e ordene por preço.</p>',
                    `itens = [{"nome": "caderno", "preco": 12}, {"nome": "estojo", "preco": 25}]\npor_preco = sorted(itens, key=lambda item: item["preco"])\nprint(por_preco)`,
                    'Monte um catálogo pequeno e produza uma lista ordenada. Mostre os dados antes e depois para perceber cada transformação.')
            ]
        },
        funcoes: {
            title: 'Funções, parâmetros e geradores',
            lessons: [
                lesson('Funções como pequenos contratos',
                    '<p>Uma função reúne uma tarefa com nome, entradas e resultado esperado. Dividir um problema em funções pequenas facilita reutilizar, explicar e localizar erros. Uma função que calcula costuma <span class="negrito">retornar</span> um valor; a parte principal do programa decide como apresentar ou guardar esse valor.</p><p>Prefira uma responsabilidade por função e nomes que expressem a ação realizada.</p>',
                    `def calcular_media(notas):\n    return sum(notas) / len(notas)\n\nmedia = calcular_media([8, 9, 10])\nprint(media)`,
                    'Separe o cálculo do total de um pedido em uma função que recebe os preços e retorna a soma.'),
                lesson('Parâmetros padrão e argumentos nomeados',
                    '<p>Parâmetros padrão atendem ao caso comum sem exigir muitos argumentos em cada chamada. Argumentos nomeados tornam explícito o significado dos valores e permitem escrever a chamada em uma ordem mais fácil de ler.</p><p>Evite usar listas ou dicionários mutáveis como valor padrão: o mesmo objeto poderia ser reaproveitado em chamadas diferentes. Use <span class="negrito">None</span> e crie a coleção dentro da função.</p>',
                    `def saudacao(nome, idioma="pt"):\n    if idioma == "pt":\n        return f"Olá, {nome}!"\n    return f"Hello, {nome}!"\n\nprint(saudacao(nome="Lia"))`,
                    'Crie uma função que calcula o preço com uma taxa opcional, usando uma taxa padrão de zero.'),
                lesson('Quantidade variável: *args e **kwargs',
                    '<p><span class="negrito">*args</span> reúne argumentos posicionais extras em uma tupla. <span class="negrito">**kwargs</span> reúne argumentos nomeados extras em um dicionário. São úteis em funções genéricas e adaptadores, mas uma assinatura explícita costuma ser mais fácil de entender quando os parâmetros são conhecidos.</p><p>Desempacotar com <span class="negrito">*</span> também permite encaminhar uma sequência para outra função.</p>',
                    `def somar_todos(*valores):\n    return sum(valores)\n\nnotas = [7, 8, 10]\nprint(somar_todos(*notas))`,
                    'Crie uma função que recebe qualquer quantidade de tempos de estudo e retorna o maior tempo.'),
                lesson('Escopo, retorno e composição',
                    '<p>Variáveis criadas dentro de uma função são locais a ela. Receba dados por parâmetros e devolva resultados com <span class="negrito">return</span>; evite alterar variáveis globais, pois isso esconde os efeitos da função.</p><p>Funções podem ser compostas: o resultado de uma alimenta a próxima. Isso cria um fluxo explícito de transformação.</p>',
                    `def limpar(texto):\n    return texto.strip().lower()\n\ndef criar_slug(texto):\n    return limpar(texto).replace(" ", "-")\n\nprint(criar_slug("  Python Intermediário  "))`,
                    'Escreva uma função que recebe nome e sobrenome, normaliza espaços e devolve o nome completo formatado.'),
                lesson('Funções lambda, map e filter',
                    '<p>Uma expressão <span class="negrito">lambda</span> cria uma função curta, sem nome. É comum como chave de ordenação ou pequena transformação local. <span class="negrito">map()</span> e <span class="negrito">filter()</span> aplicam funções a itens, mas compreensões costumam ser mais fáceis de ler para iniciantes.</p><p>Use a forma mais clara para a equipe que manterá o programa; concisão não é o objetivo por si só.</p>',
                    `nomes = ["bia", "Ana", "caio"]\nordenados = sorted(nomes, key=lambda nome: nome.casefold())\nmaiores = list(filter(lambda n: n >= 7, [5, 8, 7, 4]))`,
                    'Ordene uma lista de produtos pelo nome sem diferenciar maiúsculas de minúsculas.'),
                lesson('Iteradores e geradores',
                    '<p>Um iterador entrega valores um de cada vez. Uma função geradora usa <span class="negrito">yield</span> para produzir uma sequência sob demanda, economizando memória quando a coleção pode ser grande. Cada chamada à iteração continua do ponto em que a função pausou.</p><p>Use listas quando precisa reutilizar ou acessar qualquer posição; use geradores quando quer processar um fluxo em sequência.</p>',
                    `def contagem_regressiva(inicio):\n    while inicio > 0:\n        yield inicio\n        inicio -= 1\n\nfor numero in contagem_regressiva(3):\n    print(numero)`,
                    'Crie um gerador que percorre os múltiplos de um número até um limite sem montar uma lista inteira.')
            ]
        },
        projetos: {
            title: 'Módulos, pacotes e ambiente de trabalho',
            lessons: [
                lesson('Módulos: divida por responsabilidade',
                    '<p>Um módulo é um arquivo Python que pode ser importado. Separar o programa em arquivos por responsabilidade reduz a confusão e permite reaproveitar funções. Importe apenas o que será usado ou importe o módulo pelo nome para deixar a origem mais clara.</p><p>Evite nomes de arquivos que ocultem módulos da biblioteca padrão, como <span class="negrito">random.py</span> ou <span class="negrito">json.py</span>.</p>',
                    `from pathlib import Path\n\narquivo = Path("dados") / "catalogo.json"\nprint(arquivo.name)`,
                    'Separe as funções de cálculo de desconto em um arquivo chamado precos.py e importe uma delas em app.py.'),
                lesson('Pacotes e ponto de entrada',
                    '<p>Um pacote agrupa módulos relacionados em uma pasta. Um projeto pequeno pode começar simples e crescer conforme as responsabilidades aparecem. O bloco <span class="negrito">if __name__ == "__main__"</span> permite executar um arquivo como programa sem disparar a execução quando ele é importado.</p><p>Mantenha a inicialização e a interação com o usuário em um ponto de entrada claro.</p>',
                    `projeto/\n    app.py\n    catalogo/\n        __init__.py\n        modelos.py\n        armazenamento.py`,
                    'Desenhe a estrutura de pastas para um programa de biblioteca com modelos, armazenamento e interface de terminal.'),
                lesson('Ambientes virtuais isolam projetos',
                    '<p>Um ambiente virtual mantém as bibliotecas de um projeto separadas das de outros projetos. Isso reduz conflitos de versões e deixa a instalação reproduzível. Crie o ambiente na pasta do projeto e ative-o no terminal antes de instalar dependências.</p><p>O diretório do ambiente normalmente não é enviado ao Git; registre as dependências para recriá-lo depois.</p>',
                    `python -m venv .venv\n# Windows PowerShell\n.venv\\Scripts\\Activate.ps1\n# macOS ou Linux\nsource .venv/bin/activate`,
                    'Crie um ambiente virtual para o seu projeto e confirme no terminal qual executável Python está ativo.'),
                lesson('Instalação de pacotes com pip',
                    '<p><span class="negrito">pip</span> instala pacotes Python. Prefira executar <span class="negrito">python -m pip</span> para garantir que o pip pertence ao Python ativo. Instale apenas dependências necessárias e documente-as, evitando depender de instalações feitas manualmente na máquina.</p><p>Antes de adicionar uma biblioteca, avalie se a biblioteca padrão já resolve a necessidade.</p>',
                    `python -m pip install nome-do-pacote\npython -m pip freeze > requirements.txt\npython -m pip install -r requirements.txt`,
                    'Registre as bibliotecas usadas no seu projeto e pratique recriar o ambiente a partir do arquivo de dependências.'),
                lesson('Biblioteca padrão para tarefas comuns',
                    '<p>Python já inclui ferramentas úteis: <span class="negrito">pathlib</span> para caminhos, <span class="negrito">datetime</span> para datas e horários, <span class="negrito">json</span> para dados JSON, <span class="negrito">csv</span> para tabelas e <span class="negrito">collections</span> para estruturas especializadas.</p><p>Conhecer a biblioteca padrão evita reimplementar tarefas comuns e reduz dependências externas.</p>',
                    `from pathlib import Path\n\npasta = Path("dados")\npasta.mkdir(exist_ok=True)\nprint(pasta.resolve())`,
                    'Use pathlib para montar o caminho de um arquivo de dados dentro de uma pasta criada pelo programa.'),
                lesson('Configuração e higiene do projeto',
                    '<p>Separe código, dados e configuração. Não coloque senhas ou chaves privadas no código nem em repositórios públicos. Arquivos de configuração devem ter valores documentados e seguros por padrão.</p><p>Um <span class="negrito">.gitignore</span> evita versionar ambientes virtuais, caches e arquivos locais. Um README explica como instalar e iniciar o projeto.</p>',
                    `.venv/\n__pycache__/\n*.py[cod]\n.env\n\n# Dependências declaradas\nrequirements.txt`,
                    'Escreva as instruções de instalação e execução do seu projeto em cinco passos curtos no README.')
            ]
        },
        vscode: {
            title: 'Editor VS Code: instalar e configurar',
            lessons: [
                lesson('Editor, extensão e interpretador',
                    '<p>O VS Code é o editor onde você organiza e escreve os arquivos. Para programar em Python, três peças trabalham juntas: o VS Code, a extensão Python e um interpretador Python instalado separadamente. A extensão oferece recursos de edição e depuração; ela não instala o Python por conta própria.</p><p>Essa separação ajuda a entender mensagens como “selecione um interpretador”. <a class="link-curso" href="https://code.visualstudio.com/docs/python/python-tutorial" target="_blank" rel="noopener noreferrer">Consulte o guia oficial de Python no VS Code</a>.</p>',
                    `VS Code      → editar arquivos\nExtensão     → recursos para Python\nInterpretador → executar o programa`,
                    'Abra o VS Code e localize a área de extensões. Em seguida, identifique onde o editor mostra o interpretador selecionado.'),
                lesson('Instale o VS Code no Windows',
                    '<p>Acesse a página oficial de download e escolha o instalador estável para Windows. Para uso individual, o instalador de usuário costuma ser a opção mais simples e não exige privilégios de administrador. Execute o arquivo baixado e siga as etapas apresentadas pelo instalador.</p><p>Ao terminar, abra o programa pelo menu Iniciar. O instalador adiciona o comando <span class="negrito">code</span> ao PATH; se o terminal já estava aberto, feche-o e abra outro para atualizar as variáveis.</p><p><a class="link-curso" href="https://code.visualstudio.com/docs/setup/windows" target="_blank" rel="noopener noreferrer">Instalação oficial do VS Code para Windows</a> · <a class="link-curso" href="https://code.visualstudio.com/download" target="_blank" rel="noopener noreferrer">Página oficial de download</a>.</p>',
                    `code --version\ncode .`,
                    'Instale o VS Code, abra um terminal novo e use o primeiro comando para conferir se o executável está disponível.'),
                lesson('Instale o Python separadamente',
                    '<p>Baixe uma versão compatível do Python pela página oficial. No Windows, o instalador disponibiliza o comando <span class="negrito">python</span> e o gerenciador <span class="negrito">py</span>, conforme a forma de instalação. Depois de instalar, abra um terminal novo e confirme a versão.</p><p>Não confunda a extensão Python com o interpretador: o editor precisa apontar para uma instalação concreta para executar o código.</p><p><a class="link-curso" href="https://www.python.org/downloads/" target="_blank" rel="noopener noreferrer">Baixe Python em python.org</a> · <a class="link-curso" href="https://docs.python.org/3/using/windows.html" target="_blank" rel="noopener noreferrer">Guia oficial de Python no Windows</a>.</p>',
                    `python --version\npy --version`,
                    'Confirme que pelo menos um dos comandos reconhece Python. Se nenhum funcionar, reabra o terminal e revise a instalação.'),
                lesson('Adicione a extensão Python',
                    '<p>Abra Extensions pela barra lateral ou use <span class="negrito">Ctrl+Shift+X</span>. Pesquise <span class="negrito">Python</span> e instale a extensão publicada pela Microsoft. Depois, abra um arquivo <span class="negrito">.py</span>; o VS Code pode sugerir a seleção de um interpretador.</p><p>O IntelliSense, a navegação, o depurador e outros recursos são fornecidos pela extensão e por componentes relacionados. Instale extensões somente do Marketplace oficial e confirme o publicador.</p><p><a class="link-curso" href="https://marketplace.visualstudio.com/items?itemName=ms-python.python" target="_blank" rel="noopener noreferrer">Extensão oficial Python no Visual Studio Marketplace</a>.</p>',
                    `Ctrl + Shift + X\nPesquisar: Python\nPublicador: Microsoft`,
                    'Instale a extensão Python e abra o painel de extensões para confirmar que ela está ativa.'),
                lesson('Abra uma pasta e selecione o ambiente',
                    '<p>Use <span class="negrito">File &gt; Open Folder</span> para abrir a pasta inteira do projeto. A extensão detecta ambientes comuns; se necessário, pressione <span class="negrito">Ctrl+Shift+P</span> e execute <span class="negrito">Python: Select Interpreter</span>. Escolha o Python do projeto, não apenas qualquer versão encontrada.</p><p>Para isolar dependências, crie um ambiente virtual dentro da pasta e selecione o executável dentro de <span class="negrito">.venv</span>.</p>',
                    `python -m venv .venv\n# Depois selecione o interpretador da pasta .venv`,
                    'Crie uma pasta para um projeto, abra-a no VS Code e selecione ou crie o interpretador virtual dela.'),
                lesson('Execute e depure seu primeiro arquivo',
                    '<p>Crie <span class="negrito">main.py</span> e use o botão de execução no editor ou o comando <span class="negrito">Python: Run Python File in Terminal</span>. O resultado aparece no terminal integrado. Para depurar, clique ao lado do número de uma linha para criar um breakpoint e inicie a depuração.</p><p>Se a execução usar outra instalação, repita a seleção do interpretador e observe o caminho exibido na barra de status.</p>',
                    `def apresentar(nome):\n    return f"Olá, {nome}!"\n\nprint(apresentar("Lia"))`,
                    'Execute o arquivo e depois acompanhe a variável nome com um breakpoint dentro da função.')
            ]
        },
        pycharm: {
            title: 'PyCharm: instalar e configurar',
            lessons: [
                lesson('PyCharm trabalha por projeto',
                    '<p>O PyCharm é uma IDE voltada a projetos Python. Cada projeto tem uma pasta, arquivos e um interpretador associado. Você ainda precisa instalar Python no computador; ao criar o projeto, o PyCharm pode configurar um ambiente virtual ligado a essa instalação.</p><p>Separar o ambiente por projeto evita que bibliotecas de atividades diferentes entrem em conflito.</p>',
                    `Python instalado\n        ↓\nProjeto PyCharm\n        ↓\nInterpretador e ambiente do projeto`,
                    'Antes da instalação, anote onde está a pasta do projeto e confirme que há uma instalação Python disponível.'),
                lesson('Instale pelo JetBrains Toolbox',
                    '<p>A documentação da JetBrains recomenda o Toolbox App para instalar e administrar seus produtos. Baixe o Toolbox pelo site oficial, execute o instalador e, dentro do aplicativo, localize PyCharm e escolha Install. O Toolbox também ajuda a atualizar ou remover a IDE.</p><p>Se preferir, a página de instalação documenta a alternativa de baixar o instalador standalone. Escolha o instalador correspondente ao seu sistema.</p><p><a class="link-curso" href="https://www.jetbrains.com/toolbox-app/" target="_blank" rel="noopener noreferrer">Baixe o JetBrains Toolbox</a> · <a class="link-curso" href="https://www.jetbrains.com/help/pycharm/installation-guide.html" target="_blank" rel="noopener noreferrer">Guia oficial de instalação do PyCharm</a>.</p>',
                    `Toolbox App\n  → encontrar PyCharm\n  → Install\n  → abrir pelo Toolbox ou menu Iniciar`,
                    'Instale o Toolbox e use a lista de produtos para localizar PyCharm. Se o computador for gerenciado, siga as regras de instalação da instituição.'),
                lesson('Crie o primeiro projeto e seu ambiente',
                    '<p>Na tela inicial, escolha <span class="negrito">New Project</span>. Defina a pasta e selecione um ambiente de projeto, como <span class="negrito">Project venv</span>, com um interpretador base instalado. Para uma atividade simples, marque a opção de criar um arquivo inicial <span class="negrito">main.py</span>.</p><p>O ambiente virtual é isolado para aquele projeto. O PyCharm pode escolher a opção sugerida; revise o interpretador antes de confirmar.</p><p><a class="link-curso" href="https://www.jetbrains.com/help/pycharm/creating-and-running-your-first-python-project.html" target="_blank" rel="noopener noreferrer">Passo a passo oficial: criar e executar um projeto</a>.</p>',
                    `New Project\nLocation: meu_projeto\nInterpreter: Project venv\nCreate a main.py welcome script`,
                    'Crie um projeto chamado explorador_python e observe onde o PyCharm informa o ambiente virtual.'),
                lesson('Crie, execute e acompanhe um arquivo',
                    '<p>Abra ou crie um arquivo Python no projeto. O PyCharm oferece sugestões enquanto você digita; o triângulo verde ao lado de <span class="negrito">main.py</span> permite executar o arquivo. O resultado aparece na janela Run.</p><p>Executar pelo projeto ajuda a garantir que a IDE use o interpretador associado, em vez de uma instalação global diferente.</p>',
                    `def dobro(valor):\n    return valor * 2\n\nprint(dobro(21))`,
                    'Crie main.py, execute a função e localize no painel Run qual comando e interpretador foram usados.'),
                lesson('Instale bibliotecas no ambiente correto',
                    '<p>As bibliotecas precisam ser instaladas no ambiente ativo do projeto. O PyCharm permite gerenciar pacotes na janela Python Packages; o terminal integrado também pode usar pip. Para compartilhar o projeto, registre as dependências em um arquivo de requisitos.</p><p>Se o pacote “não for encontrado” durante a execução, confira se ele foi instalado no mesmo interpretador que o projeto usa.</p>',
                    `python -m pip install requests\npython -m pip freeze > requirements.txt`,
                    'Instale um pacote de exemplo no ambiente virtual e confira se ele aparece na lista de pacotes do interpretador do projeto.'),
                lesson('Depure e ajuste o interpretador',
                    '<p>Um breakpoint pausa o programa para que você examine valores e percorra a execução. Clique na margem da linha e use Debug. Para alterar o ambiente do projeto, abra Settings e procure Python Interpreter; a lista mostra as versões e os pacotes disponíveis.</p><p>O mesmo projeto deve manter uma configuração reproduzível, com instruções de execução e dependências registradas.</p><p><a class="link-curso" href="https://www.jetbrains.com/help/pycharm/configuring-python-interpreter.html" target="_blank" rel="noopener noreferrer">Documentação oficial sobre interpretadores</a>.</p>',
                    `Run      → executa o arquivo\nDebug    → pausa em breakpoints\nSettings → Python Interpreter`,
                    'Coloque um breakpoint dentro de uma função, examine os valores e retome a execução.')
            ]
        },
        excecoes: {
            title: 'Exceções, arquivos e persistência',
            lessons: [
                lesson('Entenda as exceções',
                    '<p>Uma exceção sinaliza que uma operação não pôde ser concluída normalmente: um arquivo pode não existir, uma conversão pode falhar ou uma divisão pode receber zero. Trate somente os problemas que o programa sabe resolver e preserve mensagens úteis para diagnosticar o restante.</p><p>Capturar <span class="negrito">Exception</span> indiscriminadamente pode esconder erros de programação.</p>',
                    `try:\n    quantidade = int("12")\nexcept ValueError as erro:\n    print("A quantidade precisa ser um número inteiro.")\n    print(erro)`,
                    'Simule uma conversão inválida e mostre uma mensagem amigável sem deixar o erro passar despercebido.'),
                lesson('Validar entradas e levantar erros',
                    '<p>Validação transforma regras do domínio em condições claras. Quando um valor não atende à regra, <span class="negrito">raise</span> interrompe a operação com uma exceção apropriada. A função que chamou pode então decidir como comunicar o problema.</p><p>Mensagem específica ajuda a pessoa a corrigir a entrada sem adivinhar o que aconteceu.</p>',
                    `def definir_estoque(quantidade):\n    if quantidade < 0:\n        raise ValueError("O estoque não pode ser negativo.")\n    return quantidade`,
                    'Crie uma validação para impedir que a quantidade de páginas de um livro seja zero ou negativa.'),
                lesson('Arquivos com segurança e UTF-8',
                    '<p>O bloco <span class="negrito">with</span> fecha o arquivo mesmo quando ocorre um erro. Informe a codificação para lidar corretamente com acentos. O modo <span class="negrito">"r"</span> lê; <span class="negrito">"w"</span> substitui o conteúdo; <span class="negrito">"a"</span> acrescenta ao final.</p><p>Tenha cuidado com <span class="negrito">"w"</span>: ele apaga o conteúdo anterior do arquivo.</p>',
                    `from pathlib import Path\n\ncaminho = Path("notas.txt")\nwith caminho.open("w", encoding="utf-8") as arquivo:\n    arquivo.write("Estudando Python\\n")`,
                    'Salve uma linha de texto em um arquivo e depois abra-o em modo de leitura para exibir o conteúdo.'),
                lesson('Caminhos e arquivos ausentes',
                    '<p><span class="negrito">pathlib.Path</span> torna a construção de caminhos mais legível e funciona em diferentes sistemas. Verifique a existência quando isso fizer parte do fluxo, mas trate a exceção no ponto em que o programa pode oferecer uma alternativa.</p><p>Para dados importantes, não sobrescreva um arquivo existente sem uma decisão explícita.</p>',
                    `from pathlib import Path\n\ncaminho = Path("dados/catalogo.json")\ntry:\n    texto = caminho.read_text(encoding="utf-8")\nexcept FileNotFoundError:\n    texto = "{}"`,
                    'Defina um valor inicial quando o arquivo do catálogo ainda não tiver sido criado.'),
                lesson('CSV para dados em tabela',
                    '<p>CSV representa linhas e colunas em texto. O módulo <span class="negrito">csv</span> lida corretamente com separadores e aspas; evite dividir cada linha manualmente com <span class="negrito">split(",")</span>. Use <span class="negrito">DictReader</span> e <span class="negrito">DictWriter</span> quando cabeçalhos nomeados forem convenientes.</p><p>Valores lidos de CSV começam como texto; converta números e datas na entrada.</p>',
                    `import csv\n\nwith open("livros.csv", newline="", encoding="utf-8") as arquivo:\n    for livro in csv.DictReader(arquivo):\n        print(livro["titulo"])`,
                    'Monte um CSV com título e ano, leia as linhas e converta o ano para inteiro antes de usá-lo.'),
                lesson('JSON para salvar estruturas',
                    '<p>JSON guarda listas, dicionários, textos, números, booleanos e valores nulos em um formato amplamente usado. <span class="negrito">json.dump()</span> grava em arquivo e <span class="negrito">json.load()</span> lê. Trate arquivo ausente e JSON corrompido, e valide os campos após carregar dados externos.</p><p>Persistir significa conservar os dados entre execuções do programa.</p>',
                    `import json\nfrom pathlib import Path\n\ncaminho = Path("catalogo.json")\ndados = [{"titulo": "Python", "ano": 2025}]\ncaminho.write_text(json.dumps(dados, ensure_ascii=False, indent=2), encoding="utf-8")`,
                    'Salve uma lista de livros em JSON, encerre o programa e carregue os registros novamente na execução seguinte.')
            ]
        },
        objetos: {
            title: 'Programação orientada a objetos',
            lessons: [
                lesson('Classes descrevem; objetos existem',
                    '<p>Uma classe descreve dados e comportamentos de uma família de objetos. Cada objeto criado a partir dela é uma instância com seus próprios valores. Use classes quando dados e operações relacionados formam um conceito claro do domínio; funções e dicionários continuam adequados para tarefas menores.</p><p>Comece pelo problema real e modele somente o que ele precisa.</p>',
                    `class Livro:\n    pass\n\nprimeiro = Livro()\nsegundo = Livro()\nprint(type(primeiro).__name__)`,
                    'Identifique quais informações e ações fariam parte de um objeto Livro em um catálogo.'),
                lesson('Inicialização, atributos e métodos',
                    '<p><span class="negrito">__init__</span> prepara cada nova instância. O parâmetro <span class="negrito">self</span> representa o próprio objeto e permite acessar seus atributos. Métodos são funções da classe que trabalham com os dados daquela instância.</p><p>Valide os dados importantes ao criar o objeto para evitar estados inválidos espalhados pelo programa.</p>',
                    `class Livro:\n    def __init__(self, titulo, autor):\n        self.titulo = titulo\n        self.autor = autor\n\n    def descricao(self):\n        return f"{self.titulo}, de {self.autor}"`,
                    'Acrescente o ano de publicação e um método que devolve uma descrição completa do livro.'),
                lesson('Dataclasses para guardar dados',
                    '<p>Quando uma classe representa principalmente dados, <span class="negrito">dataclass</span> gera métodos comuns como inicialização e representação textual. Ela reduz repetição, mas não substitui regras de validação nem decisões sobre o comportamento do objeto.</p><p>Use anotações de tipo para tornar a estrutura mais explícita. Para valores mutáveis, use <span class="negrito">field(default_factory=...)</span>.</p>',
                    `from dataclasses import dataclass\n\n@dataclass\nclass Livro:\n    titulo: str\n    autor: str\n    ano: int`,
                    'Modele uma dataclass Emprestimo com pessoa, livro e data de devolução; escolha tipos claros para cada campo.'),
                lesson('Encapsulamento e invariantes',
                    '<p>Encapsular é concentrar as regras de mudança junto aos dados. Python não impõe atributos privados da mesma forma que algumas linguagens; o sublinhado inicial (<span class="negrito">_saldo</span>) comunica que o detalhe é interno. Propriedades podem oferecer leitura controlada.</p><p>Uma invariante é uma regra que deve continuar verdadeira, como estoque nunca negativo.</p>',
                    `class Estoque:\n    def __init__(self, quantidade=0):\n        self._quantidade = quantidade\n\n    @property\n    def quantidade(self):\n        return self._quantidade`,
                    'Adicione um método retirar que rejeita uma quantidade maior do que o estoque disponível.'),
                lesson('Composição antes de hierarquias',
                    '<p>Composição forma um objeto a partir de outros objetos: uma Biblioteca contém livros e um empréstimo referencia um livro e uma pessoa. Isso costuma representar relações do domínio com menos acoplamento do que uma hierarquia de subclasses.</p><p>Prefira composição quando o objeto “tem” outro objeto; herança faz sentido quando há uma relação consistente de “é um”.</p>',
                    `class Biblioteca:\n    def __init__(self):\n        self.livros = []\n\n    def adicionar(self, livro):\n        self.livros.append(livro)`,
                    'Crie uma classe Catalogo que compõe uma lista de Livro e oferece operações para adicionar e localizar.'),
                lesson('Herança e polimorfismo com propósito',
                    '<p>Herança permite especializar uma classe, enquanto polimorfismo permite chamar a mesma operação em objetos diferentes. A classe base deve expressar um comportamento compartilhado real. Hierarquias artificiais tornam alterações mais difíceis.</p><p>Métodos especiais como <span class="negrito">__str__</span> ajudam a definir uma apresentação útil para pessoas.</p>',
                    `class Midia:\n    def resumo(self):\n        raise NotImplementedError\n\nclass Livro(Midia):\n    def __init__(self, titulo):\n        self.titulo = titulo\n\n    def resumo(self):\n        return f"Livro: {self.titulo}"`,
                    'Crie dois tipos de mídia que oferecem o mesmo método resumo e percorra ambos sem testar o tipo concreto.')
            ]
        },
        qualidade: {
            title: 'Qualidade, tipos, testes e depuração',
            lessons: [
                lesson('Legibilidade é uma ferramenta',
                    '<p>Código é lido mais vezes do que escrito. Nomes específicos, funções curtas e uma organização previsível reduzem o esforço de entender cada parte. Siga uma convenção consistente de estilo, como PEP 8, e use ferramentas de formatação quando o projeto crescer.</p><p>Comentários explicam decisões e contexto; evite comentar cada linha para repetir o que o código já diz.</p>',
                    `def calcular_total(precos):\n    """Soma os preços de uma sequência de itens."""\n    return sum(precos)`,
                    'Revise um trecho seu e troque nomes genéricos como x, dados2 ou fazer por nomes que expliquem a intenção.'),
                lesson('Anotações de tipo',
                    '<p>Anotações de tipo documentam quais dados uma função espera e devolve. Elas ajudam editores e ferramentas de análise a encontrar inconsistências antes da execução, mas não validam automaticamente valores em tempo de execução.</p><p>Use tipos simples primeiro; depois considere <span class="negrito">list[str]</span>, <span class="negrito">dict[str, int]</span> e tipos opcionais quando esclarecem a interface.</p>',
                    `def calcular_media(notas: list[float]) -> float:\n    if not notas:\n        raise ValueError("Informe ao menos uma nota.")\n    return sum(notas) / len(notas)`,
                    'Adicione anotações de tipo a uma função que recebe um preço e uma taxa e devolve o valor final.'),
                lesson('Docstrings e documentação útil',
                    '<p>Uma docstring registra o propósito, os parâmetros relevantes, o retorno e as exceções esperadas de uma função pública. Documente o contrato, especialmente decisões que não são óbvias pelo nome. Um README explica instalação, uso e organização do projeto.</p><p>Documentação curta e atualizada é mais útil do que um texto longo que deixou de corresponder ao programa.</p>',
                    `def aplicar_desconto(preco: float, percentual: float) -> float:\n    """Retorna o preço após aplicar um percentual de desconto."""\n    return preco * (1 - percentual / 100)`,
                    'Documente uma função do seu projeto com objetivo, entradas, resultado e uma regra de validação.'),
                lesson('Testes automatizados com unittest',
                    '<p>Testes automatizados verificam comportamentos do software e ajudam a detectar regressões quando o código muda. O programa executa casos definidos e compara resultados esperados. Teste casos comuns, limites e entradas inválidas.</p><p>Separe a lógica das entradas de teclado para facilitar testes repetíveis.</p>',
                    `import unittest\n\ndef aplicar_desconto(preco, percentual):\n    return preco * (1 - percentual / 100)\n\nclass TestPreco(unittest.TestCase):\n    def test_desconto_dez_porcento(self):\n        self.assertEqual(aplicar_desconto(100, 10), 90)\n\nif __name__ == "__main__":\n    unittest.main()`,
                    'Escreva um teste para o caso normal e outro para a regra de validação de uma função do seu projeto.'),
                lesson('Depurar com método e registrar eventos',
                    '<p>Ao investigar um erro, reproduza-o, leia a mensagem completa e reduza o problema até a menor entrada que ainda falha. Um depurador permite pausar a execução e inspecionar valores. Para registrar eventos em aplicações, <span class="negrito">logging</span> oferece níveis como INFO e ERROR, com data e contexto.</p><p>Evite deixar dezenas de <span class="negrito">print()</span> temporários no programa final.</p>',
                    `import logging\n\nlogging.basicConfig(level=logging.INFO)\nlogging.info("Catálogo carregado")\nlogging.error("Não foi possível salvar os dados")`,
                    'Registre em nível INFO o início de uma operação e em nível ERROR uma falha tratada de leitura.'),
                lesson('Refatoração e controle de versão',
                    '<p>Refatorar é melhorar a estrutura interna sem mudar o comportamento esperado. Faça mudanças pequenas e rode os testes automatizados a cada passo. Git registra a evolução do código e permite entender quando e por que uma alteração entrou.</p><p>Commits pequenos com mensagens claras facilitam revisar, desfazer e compartilhar o trabalho.</p>',
                    `git status\ngit add Curso_Interativo/\ngit commit -m "Organiza persistência do catálogo"`,
                    'Escolha uma melhoria pequena, aplique-a e registre em uma mensagem de commit o motivo da mudança.')
            ]
        },
        projeto: {
            title: 'Projeto integrador: catálogo de biblioteca',
            lessons: [
                lesson('Missão: construir um catálogo útil',
                    '<p>Vamos criar um programa de terminal para cadastrar livros, listar o catálogo, localizar títulos e salvar os dados entre execuções. O projeto reúne coleções, funções, classes, módulos, arquivos JSON, tratamento de erros e testes.</p><p>Comece pela versão mínima que funciona. A cada etapa, acrescente uma capacidade pequena e mantenha o programa executável.</p>',
                    `catalogo-biblioteca/\n    app.py\n    modelos.py\n    armazenamento.py\n    servicos.py\n    tests/\n        test_servicos.py`,
                    'Crie a pasta do projeto, escreva o objetivo em uma frase e liste as primeiras três ações que a pessoa poderá fazer.'),
                lesson('Planeje dados e responsabilidades',
                    '<p>Um livro pode ter identificador, título, autor e ano. Separe a representação do livro, as regras do catálogo, o armazenamento e a interação no terminal. Assim, mudar o formato de persistência não exige reescrever toda a interface.</p><p>Decida quais campos são obrigatórios e quais restrições protegem a qualidade dos dados.</p>',
                    `from dataclasses import dataclass\n\n@dataclass\nclass Livro:\n    id: int\n    titulo: str\n    autor: str\n    ano: int`,
                    'Implemente o modelo Livro e defina uma validação para impedir título vazio e ano inválido.'),
                lesson('Implemente operações do catálogo',
                    '<p>Concentre operações como adicionar, listar e buscar em funções ou numa classe Catalogo. A operação não deve depender de <span class="negrito">input()</span> nem de <span class="negrito">print()</span>; ela recebe dados e devolve resultado. Essa separação permite reutilizar a lógica e testá-la sem interação manual.</p><p>Retorne coleções novas ou cópias quando precisar proteger o estado interno.</p>',
                    `class Catalogo:\n    def __init__(self):\n        self.livros = []\n\n    def buscar_por_titulo(self, trecho):\n        termo = trecho.casefold()\n        return [livro for livro in self.livros if termo in livro.titulo.casefold()]`,
                    'Acrescente adicionar e listar; depois localize livros ignorando diferenças entre maiúsculas e minúsculas.'),
                lesson('Conecte o armazenamento JSON',
                    '<p>O módulo de armazenamento converte objetos para estruturas compatíveis com JSON e reconstrói os objetos ao ler. Defina claramente como tratar arquivo inexistente, conteúdo inválido e versão futura dos dados. Não permita que uma falha silenciosa apague o catálogo.</p><p>Use um caminho configurável e codificação UTF-8 para preservar acentos.</p>',
                    `import json\nfrom pathlib import Path\n\ndef salvar(registros, caminho):\n    texto = json.dumps(registros, ensure_ascii=False, indent=2)\n    Path(caminho).write_text(texto, encoding="utf-8")`,
                    'Implemente carregar com uma lista vazia para o primeiro uso e uma mensagem clara se o JSON estiver corrompido.'),
                lesson('Monte uma interface de terminal amigável',
                    '<p>A interface apresenta opções, lê entradas e chama a lógica do catálogo. Converta tipos na fronteira do sistema, valide valores e mostre mensagens úteis. Um laço mantém o menu aberto até a pessoa escolher sair. Não misture toda a aplicação em uma única função enorme.</p><p>Comece com adicionar, listar, buscar e sair; depois amplie.</p>',
                    `while True:\n    print("1. Listar  2. Buscar  3. Sair")\n    opcao = input("Escolha: ").strip()\n    if opcao == "3":\n        break`,
                    'Implemente uma opção por vez e mantenha cada trecho da interface separado das regras de catálogo.'),
                lesson('Finalize com testes e documentação',
                    '<p>Teste as regras principais: adicionar livro, buscar sem diferenciar caixa e rejeitar dados inválidos. Simule também a leitura e gravação em um arquivo temporário. Documente como criar o ambiente, iniciar o programa e executar os testes.</p><p>Feche o ciclo com uma revisão: nomes claros, erros tratados e arquivos organizados.</p>',
                    `python -m unittest discover -s tests\npython app.py`,
                    'Complete o README com objetivo, instalação, execução e funcionalidades. Guarde uma pequena captura ou demonstração do catálogo funcionando.')
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const topic = params.get('tema') || 'estruturas';
    const course = courses[topic] || courses.estruturas;
    const container = document.querySelector('#conteudo-container');
    if (!container) return;

    document.title = `Python Intermediário - ${course.title}`;
    container.innerHTML = course.lessons.map((item, index) => `
        <div id="conteudo${index + 1}">
            <h3>${course.title}: ${item.title}</h3>
            ${item.explanation}
            ${code(item.example)}
            <div class="obs"><span class="negrito">Missão prática:</span> ${item.mission}</div>
        </div>
    `).join('');

    initializeLessonNavigation();
})();
