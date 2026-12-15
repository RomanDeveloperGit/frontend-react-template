import { createBrowserRouter } from 'react-router';

import { HomePage } from '@/pages/home-page';
import { NotFoundPage } from '@/pages/not-found-page';

import { ROUTES } from '@/shared/router';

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
