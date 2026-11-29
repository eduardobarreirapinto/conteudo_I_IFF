# Arquitetura e navegação

## Estrutura canônica

O site é uma aplicação estática multipágina (MPA), compilada com Vite. A entrada convencional fica na raiz em `index.html`; módulos e páginas de conteúdo vivem em `src/`. Essa organização deixa explícito o fluxo principal: entrada → página do corredor → feature de aprendizagem ou jogo.

- `index.html`: entrada pública inicial.
- `src/pages/`: páginas institucionais, o corredor inicial e a sala `biblioteca.html`.
- `src/features/corridor/`: módulo da cena Babylon.js, jogos e recursos 3D.
- `src/features/learning/`: livros e aulas, agrupados em uma única feature de aprendizagem.
- `src/assets/site/`: identidade visual e ícones do site.
- `src/assets/shared/`: modelos e texturas 3D compartilhados entre áreas.
- `src/navigation/routes.js`: mapa de caminhos públicos.
- `src/navigation/bookReturn.js`: contrato para retorno da aula ao livro.
- `src/scenes/` e `src/styles/`: cena e estilos compartilhados da página inicial.

Os diretórios antigos na raiz contêm apenas páginas leves de redirecionamento. Eles preservam URLs previamente compartilhadas, mas não são mais a fonte dos conteúdos. Novas páginas devem entrar na árvore canônica de `src/` e ser ligadas pelo mapa de rotas quando atravessarem áreas.

O corredor inicial reutiliza a cena Babylon.js para compor a sala Biblioteca. A porta Biblioteca abre `src/pages/biblioteca.html`; nessa sala, a porta lateral “Programação em Python” abre o livro de Python e a porta “Saída”, na parede oposta aos quadros, retorna ao corredor. As duas páginas compartilham geometria, controles e script; somente a configuração de portas, letreiro, retratos e objetos da sala muda.

## Navegação e retorno ao livro

A navegação entre páginas usa URLs reais, compatíveis com histórico, favoritos e hospedagem estática. `src/navigation/routes.js` centraliza os caminhos institucionais e aplica a base pública configurada no Vite.

`src/navigation/bookReturn.js` define o contrato versionado entre livro e aula. Ao abrir uma aula, salva na sessão da aba o nível, a folha e a posição vertical. O link de retorno consome esse estado e o livro restaura a leitura. O contexto é validado, expira após oito horas e não entra na URL. Se o armazenamento estiver indisponível, o link estático ainda abre o livro.

## Build de produção

O Vite inclui todas as páginas HTML canônicas e os aliases, excluindo ferramentas, dependências e saída do build. Isso mantém as páginas diretas disponíveis no artefato final. `runtimeAssetsPlugin` publica arquivos carregados por nome durante o runtime, como modelos Babylon.js; sua lista explícita precisa ser atualizada ao acrescentar esses recursos.


pm run build` executa `scripts/verify-production-output.mjs`, que confere páginas, rotas canônicas e recursos runtime essenciais.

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
- Fixar e revisar scripts de terceiros e política de segurança de conteúdo.
- Validar navegação por teclado, leitor de tela e controles 3D.
- Configurar HTTPS, cache e cabeçalhos do provedor.
