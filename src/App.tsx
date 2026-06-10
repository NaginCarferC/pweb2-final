import React from 'react';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { HomePage } from './pages/HomePage';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <CategoryNav />
        <ErrorBoundary
          fallback={
            <div className="text-center py-12 text-gray-600">
              Failed to load page content. Please refresh.
            </div>
          }
        >
          <HomePage />
        </ErrorBoundary>
      </div>
    </ErrorBoundary>
  );
}

export default App;