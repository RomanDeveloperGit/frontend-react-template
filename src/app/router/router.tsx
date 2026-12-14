import { createBrowserRouter } from 'react-router';

import { HomePage } from '@/pages/home-page';

import { ROUTES } from '@/shared/router';

import { NotFoundPage } from './ui/not-found';

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    element: <HomePage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
