import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Layout from './components/01_Layout';
import ErrorBoundary from './components/16_ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Router>
          <div className="App">
            <Layout />
          </div>
        </Router>
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
