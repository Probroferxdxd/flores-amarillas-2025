import React, { useState } from 'react';
import WelcomePage from './components/WelcomePage';
import UnlockPage from './components/UnlockPage';
import SpringGarden from './components/SpringGarden';

function App() {
    const [currentPage, setCurrentPage] = useState<'welcome' | 'unlock' | 'garden'>('welcome');

    const handleSecretAccess = () => {
        setCurrentPage('unlock');
    };

    const handleUnlock = () => {
        setCurrentPage('garden');
    };

    const handleReset = () => {
        setCurrentPage('welcome');
    };

    return (
        <div>
            {currentPage === 'garden' ? (
                <SpringGarden onReset={handleReset} />
            ) : currentPage === 'unlock' ? (
                <UnlockPage onUnlock={handleUnlock} />
            ) : (
                <WelcomePage onSecretAccess={handleSecretAccess} />
            )}
        </div>
    );
}

export default App;
