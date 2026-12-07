/**
 * Rotas públicas da aplicação. Mantenha aqui os caminhos entre áreas,
 * para que a navegação respeite a base configurada pelo Vite em produção.
 */
export const ROUTES = Object.freeze({
  home: 'index.html',
  articles: 'src/pages/artigos.html',
  about: 'src/pages/sobre.html',
  salaoJogos: 'src/pages/salao_jogos.html',
  library: 'src/pages/biblioteca.html',
  laboratory: 'src/pages/laboratorios.html',
  pythonBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_python.html',
  statisticsBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_estatistica.html',
  mathematicsBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_matematica.html',
  pythonCollection: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_catalogo_python.html',
  statisticsCollection: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_catalogo_estatistica.html',
  mathematicsCollection: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_catalogo_matematica.html',
  metrologyCollection: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_catalogo_metrologia.html',
  manualsCollection: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_catalogo_manuais.html',
  metrologyBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_metrologia.html',
  pythonMetrologyBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_python_metrologia.html',
  ds360Book: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_ds360.html',
  pythonSonometerBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_python_sonometros.html',
  pythonDataLessons: 'src/features/learning/Curso_Interativo_Dados/colab_dados.html',
  pythonMetrologyLessons: 'src/features/learning/Curso_Interativo_Metrologia/metrologia.html',
  webBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_web.html',
  games: 'src/features/salao_jogos/jogos/jogos.html',
});

const BASE_URL = import.meta.env.BASE_URL || '/';

export function appPath(path) {
  const normalizedPath = String(path).replace(/^\/+/, '');
  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  return `${normalizedBase}${normalizedPath}`;
}

export function routeHref(routeName) {
  const route = ROUTES[routeName];
  if (!route) throw new Error(`Rota desconhecida: ${routeName}`);
  return appPath(route);
}
