# Arquitetura e navegação

## Estrutura canônica

O site é uma aplicação estática multipágina (MPA), compilada com Vite. A entrada convencional fica na raiz em `index.html`; módulos e páginas de conteúdo vivem em `src/`. A cena inicial apresenta três entradas: Salão de Jogos à esquerda, Biblioteca no centro e Laboratórios à direita.

- `index.html`: entrada pública inicial.
- `src/pages/`: páginas institucionais e os ambientes Salão de Jogos, Biblioteca e Laboratórios.
- `src/features/salao_jogos/`: módulo da cena Babylon.js, jogos e recursos 3D.
- `src/features/learning/`: livros e aulas, agrupados em uma única feature de aprendizagem.
- `src/assets/site/`: identidade visual e ícones do site.
- `src/assets/shared/`: modelos e texturas 3D compartilhados entre áreas.
- `src/navigation/routes.js`: mapa de caminhos públicos.
- `src/navigation/bookReturn.js`: contrato para retorno da aula ao livro.
- `src/scenes/`: cena inicial, layout único do campus e prévias internas reutilizadas.
- `src/styles/`: estilos compartilhados da página inicial.
- `scripts/build-inventory.mjs`: fonte única de páginas e recursos que entram no build.

Os diretórios antigos na raiz contêm apenas páginas leves de redirecionamento. Eles preservam URLs previamente compartilhadas, mas não são mais a fonte dos conteúdos. Novas páginas devem entrar na árvore canônica de `src/` e ser ligadas pelo mapa de rotas quando atravessarem áreas.

`src/pages/salao_jogos.html` apresenta o Salão de Jogos e seus acessos aos desafios. A Biblioteca e os Laboratórios usam páginas próprias para seus interiores. As três casas da cena inicial compartilham a mesma fachada e as mesmas interações de porta, mas cada uma abre seu ambiente correspondente.

## Navegação e retorno ao livro

A navegação entre páginas usa URLs reais, compatíveis com histórico, favoritos e hospedagem estática. `src/navigation/routes.js` centraliza os caminhos institucionais e aplica a base pública configurada no Vite.

`src/navigation/bookReturn.js` define o contrato versionado entre livro e aula. Ao abrir uma aula, salva na sessão da aba o nível, a folha e a posição vertical. O link de retorno consome esse estado e o livro restaura a leitura. O contexto é validado, expira após oito horas e não entra na URL. Se o armazenamento estiver indisponível, o link estático ainda abre o livro.

## Build de produção

O inventário compartilhado inclui `index.html`, as páginas em `src/pages/` e `src/features/` e os quatro diretórios de aliases registrados no README. Novos diretórios não passam a fazer parte do build por acidente: precisam ser incluídos explicitamente no inventário. Isso preserva links públicos sem empacotar ferramentas ou arquivos gerados.

`npm run build` executa `scripts/verify-production-output.mjs`, que confere páginas, rotas canônicas e recursos runtime essenciais.

O plugin publica arquivos carregados por caminhos em runtime, como modelos e texturas Babylon.js. O verificador e o plugin usam o mesmo inventário, evitando que uma página ou recurso seja verificado com uma lista diferente daquela usada pelo build.

As casas compartilham uma configuração de posições e rotações (`src/scenes/campusLayout.js`). A geometria das prévias internas também é comum (`src/scenes/InteriorPreview.js`); cada ambiente fornece apenas seus próprios retratos.

## Laboratórios 3D de metrologia

Cada laboratório futuro deve ser uma feature independente, por exemplo `src/features/metrology-labs/<lab-id>/`. Separe:

1. **Domínio puro:** instrumentos, padrões, pontos de calibração, leituras, desvios, tolerâncias, incerteza e critérios de aceitação, sem dependência de DOM ou motor 3D.
2. **Casos de uso:** sequência de calibração e validação das medições, testáveis sem renderizador.
3. **Adaptador gráfico:** sincroniza o estado do domínio com Babylon.js, Three.js ou outro motor. A cena apresenta os resultados; não calcula a metrologia.
4. **Interface da feature:** página e controles próprios, com descarte de cena, listeners, animação e recursos ao sair (`dispose`).
5. **Recursos isolados:** modelos e texturas carregados sob demanda para o laboratório correspondente.

Carregue o motor e os recursos 3D apenas ao entrar no laboratório. Mantenha unidades, cálculos e regras de aceitação em serviços independentes do renderizador para permitir evolução do motor e testes confiáveis.

## Pendências para a publicação

- Inspecionar o artefato no host final, incluindo hospedagem em subcaminho.
- Substituir ou fixar os scripts Babylon.js atualmente carregados de CDN e definir integridade e política de segurança de conteúdo.
- Validar navegação por teclado, leitor de tela e controles 3D.
- Configurar HTTPS, cache e cabeçalhos do provedor.
- Adicionar verificações automatizadas para navegação, livros e interações das cenas; hoje a checagem de produção cobre estrutura e recursos publicados.
