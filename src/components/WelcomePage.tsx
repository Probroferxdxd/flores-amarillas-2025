import React, { useState } from 'react';
import { Code, Terminal, Zap} from 'lucide-react';

interface WelcomePageProps {
    onSecretAccess: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onSecretAccess }) => {
    const [secretClicks, setSecretClicks] = useState(0);
    const [showSecretButton, setShowSecretButton] = useState(false);
    const [pulseSecret, setPulseSecret] = useState(false);

    const handleLogoClick = () => {
        setSecretClicks(prev => {
            const newCount = prev + 1;
            if (newCount >= 5) {
                setShowSecretButton(true);
                setPulseSecret(true);
                setTimeout(() => setPulseSecret(false), 1000);
                return 0; // Reset counter
            }
            return newCount;
        });
    };

    const handleSecretButtonClick = () => {
        onSecretAccess();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-12 w-full max-w-4xl border border-white/20 relative">
                {/* Secret Button - Only visible after clicking logo 5 times */}
                {showSecretButton && (
                    <button
                        onClick={handleSecretButtonClick}
                        className={`absolute top-4 right-4 w-3 h-3 bg-yellow-400 rounded-full opacity-30 hover:opacity-100 hover:scale-150 transition-all duration-300 ${
                            pulseSecret ? 'animate-pulse scale-150 opacity-100' : ''
                        }`}
                        title="Secret Garden Access"
                    />
                )}

                <div className="text-center">
                    {/* Clickable Logo */}
                    <div
                        className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mb-8 shadow-lg cursor-pointer hover:scale-110 transition-transform duration-200 active:scale-75"
                        onClick={handleLogoClick}
                    >
                        <Code className="w-10 h-10 text-white" />
                    </div>

                    <h1 className="text-5xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        Portal de Desarrollador
                    </h1>

                    <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
                        Bienvenido al entorno de programación definitivo. Crea, implementa y escala tus aplicaciones con herramientas de vanguardia y flujos de trabajo fluidos.
                    </p>

                    {/* Feature Cards */}
                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                            <Terminal className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-3">Acceso a terminales</h3>
                            <p className="text-white/70">
                                Terminal completa con todas tus herramientas y comandos favoritos a tu alcance.

                            </p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                            <Zap className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-3">Rayo rápido</h3>
                            <p className="text-white/70">

                                Rendimiento optimizado con recarga en caliente instantánea y tiempos de construcción ultrarrápidos.
                            </p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105">
                            <Code className="w-12 h-12 text-green-400 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-3">Codificación inteligente</h3>
                            <p className="text-white/70">

                                Herramientas de finalización de código inteligente, detección de errores y refactorización automatizada.
                            </p>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8 border border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-4">Listo para la codeación?</h2>
                        <p className="text-white/80 mb-6">
                            Cliquea el código
                        </p>
                        <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all duration-200 transform hover:scale-105 shadow-lg">
                            Get Started Now
                        </button>
                    </div>

                    {/* Hint for secret */}
                    <div className="mt-8 text-center">
                        <p className="text-white/40 text-sm">
                            {secretClicks > 0 && secretClicks < 5 && (
                                <span className="text-yellow-400/60">
                  {5 - secretClicks} more clicks needed...
                </span>
                            )}
                            {secretClicks === 0 && "Click around to discover hidden features"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomePage;