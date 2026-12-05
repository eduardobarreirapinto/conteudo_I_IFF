# Educação Interativa — IFF

Ambiente educacional estático com entradas 3D para o Salão de Jogos, a Biblioteca e os Laboratórios, além de livros digitais e aulas interativas. O projeto usa uma arquitetura multipágina (MPA): cada área tem uma URL própria, com rotas centrais e recursos agrupados por feature.

## Executar localmente

Requisitos: Node.js LTS e npm.

No Windows, execute scripts/start-local.ps1 para iniciar o servidor em segundo plano e abra http://localhost:5174/. O atalho mantém a porta fixa, detecta se o projeto já está ativo e grava os registros em %TEMP%\educacao-interativa. Para encerrar o servidor iniciado pelo atalho, execute scripts/stop-local.ps1.

```bash
npm ci
npm run dev
```

O comando npm run dev usa a porta fixa 5174 e informa claramente quando ela já está ocupada, em vez de trocar silenciosamente para outra porta.

## Build e publicação

```bash
npm ci
npm run build
npm run preview
```

O build gera `dist/`. Publique o conteúdo dessa pasta em um host estático. O processo inclui páginas canônicas e endereços antigos de compatibilidade, além de verificar recursos 3D carregados durante a execução.

Para hospedar em um subcaminho (por exemplo, GitHub Pages em `/repositorio/`), defina a base antes do build:

```powershell
$env:VITE_BASE_PATH = '/repositorio/'
npm run build
```

```bash
VITE_BASE_PATH=/repositorio/ npm run build
```

Use `/` para hospedagem na raiz do domínio.

## Fluxo principal

1. `index.html` é a entrada padrão do site e abre a página inicial.
2. As entradas levam às páginas do Salão de Jogos, da Biblioteca e dos Laboratórios.
3. O Salão de Jogos abre jogos; a Biblioteca e os Laboratórios levam aos conteúdos correspondentes.
4. Os tópicos do livro abrem aulas em `src/features/learning/`.
5. “Voltar ao Livro” restaura o nível, a folha e a posição de leitura da aba atual.

Os endereços antigos (`salao_jogos/`, `sala_de_aula_com_livro/`, `Curso_Interativo/` e `Curso_Interativo_Web/`) são aliases de compatibilidade para que links já compartilhados continuem abrindo.

## Estrutura do código

- `index.html`: entrada principal do Vite.
- `src/pages/`: páginas institucionais e as páginas canônicas do Salão de Jogos, da Biblioteca e dos Laboratórios.
- `src/features/salao_jogos/`: cena 3D, jogos e seus recursos.
- `src/features/learning/`: livros e aulas agrupados como uma área de aprendizagem.
- `src/assets/site/`: identidade visual e ícones do site.
- `src/assets/shared/`: modelos e texturas usados por mais de uma área.
- `src/navigation/`: caminhos canônicos e estado de retorno entre livro e aula.
- `src/scenes/`: cena inicial, layout do campus e prévias internas reutilizadas.
- `src/styles/`: estilos compartilhados da página inicial.
- `scripts/build-inventory.mjs`: inventário compartilhado de páginas e recursos do build.
- `scripts/verify-production-output.mjs`: valida a saída de produção.
- `scripts/start-local.ps1` e `scripts/stop-local.ps1`: iniciam e encerram o servidor local do Windows.
- `ARCHITECTURE.md`: decisões de arquitetura e orientação para os futuros laboratórios.

## Dependências externas

Vite é usado no desenvolvimento e no build. Algumas páginas ainda carregam Babylon.js e fontes por CDN; antes da publicação, fixe as versões e revise integridade, política de carregamento, acessibilidade, HTTPS e cabeçalhos do host.
