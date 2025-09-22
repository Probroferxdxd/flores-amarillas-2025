import React, { useEffect, useState } from 'react';
import { Sun, Flower, Sparkles, RotateCcw } from 'lucide-react';

interface SpringGardenProps {
    onReset: () => void;
}

const SpringGarden: React.FC<SpringGardenProps> = ({ onReset }) => {
    const [animate, setAnimate] = useState(false);
    const [floatingElements, setFloatingElements] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

    useEffect(() => {
        setAnimate(true);

        // Generate floating flower elements
        const elements = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            delay: Math.random() * 2
        }));
        setFloatingElements(elements);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-green-100 to-blue-200 relative overflow-hidden">
            {/* Floating flower petals */}
            {floatingElements.map((element) => (
                <div
                    key={element.id}
                    className="absolute animate-bounce"
                    style={{
                        left: `${element.x}%`,
                        top: `${element.y}%`,
                        animationDelay: `${element.delay}s`,
                        animationDuration: '3s'
                    }}
                >
                    <Flower className="w-4 h-4 text-yellow-500 opacity-60" />
                </div>
            ))}

            {/* Sun */}
            <div className="absolute top-10 right-10 animate-pulse">
                <Sun className="w-16 h-16 text-yellow-500" />
            </div>

            {/* Main content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
                <div className={`text-center transform transition-all duration-2000 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full shadow-2xl mb-6 animate-spin-slow">
                            <Sparkles className="w-12 h-12 text-white" />
                        </div>
                        <h1 className="text-6xl font-bold text-green-800 mb-4 drop-shadow-lg">
                            Bienvenidos a la primavera
                        </h1>
                        <p className="text-2xl text-green-700 mb-8 max-w-2xl mx-auto">
                            Conoce los tipos de flores y disfruta de este cálido espacio
                        </p>
                    </div>

                    {/* Flower garden */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className={`transform transition-all duration-1000 hover:scale-110 ${animate ? 'scale-100 rotate-0' : 'scale-0 rotate-180'}`}
                                style={{ transitionDelay: `${i * 200}ms` }}
                            >
                                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 shadow-xl">
                                    <Flower className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
                                    <h3 className="text-lg font-semibold text-green-800">
                                        {['Daffodil', 'Sunflower', 'Tulip', 'Marigold', 'Daffodil', 'Sunflower', 'Tulip', 'Marigold'][i]}
                                    </h3>
                                    <p className="text-green-600 text-sm mt-2">
                                        Blooming beautifully
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Inspirational message */}
                    <div className="bg-white/30 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/40 mb-8 max-w-2xl mx-auto">
                        <Flower className="w-8 h-8 text-yellow-600 mx-auto mb-4" />
                        <blockquote className="text-xl text-green-800 font-medium italic">
                            "In every walk with nature, one receives far more than they seek.
                            Spring shows us that growth and beauty come after the darkest winters."
                        </blockquote>
                        <cite className="text-green-600 text-sm mt-4 block">- Inspired by John Muir</cite>
                    </div>

                    <button
                        onClick={onReset}
                        className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-400/50 transition-all duration-200 transform hover:scale-105 shadow-lg"
                    >
                        <RotateCcw className="w-5 h-5" />
                        <span>Lock Garden Again</span>
                    </button>
                </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-green-300/50 to-transparent"></div>
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-yellow-200/50 to-transparent"></div>
        </div>
    );
};

export default SpringGarden;