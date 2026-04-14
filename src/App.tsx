/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LoadingState } from './components/LoadingState';
import { Dashboard } from './components/Dashboard';

type AppState = 'hero' | 'loading' | 'dashboard';

export default function App() {
  const [appState, setAppState] = useState<AppState>('hero');

  const handleAnalyze = (url: string) => {
    console.log('Analyzing URL:', url);
    setAppState('loading');
  };

  const handleLoadingComplete = () => {
    setAppState('dashboard');
  };

  return (
    <div className="min-h-screen bg-white selection:bg-accent/20 selection:text-accent">
      <Navbar />
      
      <main>
        {appState === 'hero' && <Hero onAnalyze={handleAnalyze} />}
        {appState === 'loading' && <LoadingState onComplete={handleLoadingComplete} />}
        {appState === 'dashboard' && <Dashboard />}
      </main>
    </div>
  );
}
