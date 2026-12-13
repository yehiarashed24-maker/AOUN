import React from 'react';
import { AounProvider } from './context/AounContext';
import { AppRouter } from './routes/AppRouter';

export const App: React.FC = () => {
  return (
    <AounProvider>
      <AppRouter />
    </AounProvider>
  );
};

export default App;
