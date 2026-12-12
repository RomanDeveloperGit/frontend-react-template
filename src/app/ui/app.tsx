import type { FC, ReactNode } from 'react';

import { ErrorBoundary } from './error-boundary';

export const App: FC<{ children: ReactNode }> = ({ children }) => {
  return <ErrorBoundary>{children}</ErrorBoundary>;
};
