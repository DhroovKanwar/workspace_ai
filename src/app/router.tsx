import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/app/layouts/app-layout';
import { HomePage } from '@/features/home/home-page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
]);
