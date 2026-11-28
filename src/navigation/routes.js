/**
 * Rotas públicas da aplicação. Mantenha aqui os caminhos entre áreas,
 * para que a navegação respeite a base configurada pelo Vite em produção.
 */
export const ROUTES = Object.freeze({
  home: 'index.html',
  articles: 'src/pages/artigos.html',
  about: 'src/pages/sobre.html',
  corridor: 'src/pages/corredor.html',
  pythonBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_python.html',
  webBook: 'src/features/learning/sala_de_aula_com_livro/sala_de_aula_livro_web.html',
  games: 'src/features/corridor/jogos/jogos.html',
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
