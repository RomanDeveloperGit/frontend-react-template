/**
 * Пути приложения. Используй их в Link/navigate/redirect вместо строковых литералов,
 * чтобы редиректы между страницами не расходились с конфигурацией роутера.
 */
export const ROUTES = {
  home: '/',
} as const;

export type RouteKey = keyof typeof ROUTES;
