import React, { useState, useEffect } from 'react';
import { Lock, Key, Sparkles } from 'lucide-react';

interface UnlockPageProps {
    onUnlock: () => void;
}

const UnlockPage: React.FC<UnlockPageProps> = ({ onUnlock }) => {
    const [codes, setCodes] = useState(['', '', '', '']);
    const [shakeIndex, setShakeIndex] = useState<number | null>(null);
    const [isValidating, setIsValidating] = useState(false);

    // The secret codes to unlock the spring page
    const correctCodes = ['BLOOM', 'PETAL', 'SUNNY', 'FLORA'];

    const handleCodeChange = (index: number, value: string) => {
        const newCodes = [...codes];
        newCodes[index] = value.toUpperCase();
        setCodes(newCodes);
    };

    const validateCodes = () => {
        setIsValidating(true);

        setTimeout(() => {
            const isCorrect = codes.every((code, index) => code === correctCodes[index]);

            if (isCorrect) {
                onUnlock();
            } else {
                // Find incorrect codes and shake them
                codes.forEach((code, index) => {
                    if (code !== correctCodes[index]) {
                        setShakeIndex(index);
                        setTimeout(() => setShakeIndex(null), 600);
                    }
                });
            }
            setIsValidating(false);
        }, 1000);
    };

    const allCodesFilled = codes.every(code => code.length > 0);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 w-full max-w-md border border-white/20">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-4 shadow-lg">
                        <Lock className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Secret Garden</h1>
                    <p className="text-white/70">Ingresa los 4 código secretos para entrar al jardín de la primavera</p>
                </div>

                <div className="space-y-4 mb-6">
                    {codes.map((code, index) => (
                        <div key={index} className="relative">
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full shadow-lg">
                                    <Key className="w-5 h-5 text-white" />
                                </div>
                                <input
                                    type="text"
                                    value={code}
                                    onChange={(e) => handleCodeChange(index, e.target.value)}
                                    placeholder={`Code ${index + 1}`}
                                    className={`flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/50 transition-all duration-200 ${
                                        shakeIndex === index ? 'animate-pulse border-red-400' : ''
                                    }`}
                                    maxLength={10}
                                />
                            </div>
                            {shakeIndex === index && (
                                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 text-red-400 text-sm animate-bounce">
                                    Incorrect!
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <button
                    onClick={validateCodes}
                    disabled={!allCodesFilled || isValidating}
                    className="w-full py-3 px-6 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-semibold rounded-xl hover:from-yellow-500 hover:to-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                    {isValidating ? (
                        <div className="flex items-center justify-center space-x-2">
                            <Sparkles className="w-5 h-5 animate-spin" />
                            <span>Unlocking...</span>
                        </div>
                    ) : (
                        'Unlock Garden'
                    )}
                </button>

                <div className="mt-6 text-center">
                    <p className="text-white/60 text-sm">
                        Pista: Revisen sus flores amarillas
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UnlockPage;