
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Continue() {
    const [username, setUsername] = useState('');
    const [showNamePopup, setShowNamePopup] = useState(false);
    const [isFirstTime, setIsFirstTime] = useState(true);
    const [showWelcome, setShowWelcome] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if username exists in localStorage
        const savedUsername = localStorage.getItem('pomodoro-username');
        if (savedUsername) {
            setUsername(savedUsername);
            setIsFirstTime(false);
            // Show welcome animation after a short delay
            setTimeout(() => setShowWelcome(true), 500);
        } else {
            setShowNamePopup(true);
        }
    }, []);

    const handleNameSubmit = (e) => {
        e.preventDefault();
        if (username.trim()) {
            localStorage.setItem('pomodoro-username', username.trim());
            setShowNamePopup(false);
            setIsFirstTime(false);
            // Show welcome animation after name is submitted
            setTimeout(() => setShowWelcome(true), 500);
        }
    };

    const handleNextClick = () => {
        setShowWelcome(false);
        setTimeout(() => setShowInstructions(true), 300);
    };

    const handleGetStarted = () => {
        navigate('/tasks');
    };

    return (
        <>
            <style>
                {`
                    @keyframes bounceIn {
                        0% {
                            opacity: 0;
                            transform: scale(0.8) translateY(-50px);
                        }
                        100% {
                            opacity: 1;
                            transform: scale(1) translateY(0);
                        }
                    }
                    
                    @keyframes fadeIn {
                        0% {
                            opacity: 0;
                            transform: translateY(30px);
                        }
                        100% {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    
                    @keyframes slideInUp {
                        0% {
                            opacity: 0;
                            transform: translateY(40px);
                        }
                        100% {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    
                    @keyframes gentleFloat {
                        0%, 100% {
                            transform: translateY(0px);
                        }
                        50% {
                            transform: translateY(-6px);
                        }
                    }
                    
                    @keyframes pulse {
                        0%, 100% {
                            transform: scale(1);
                        }
                        50% {
                            transform: scale(1.02);
                        }
                    }
                    
                    .animate-bounce-in {
                        animation: bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                    }
                    
                    .animate-fade-in {
                        animation: fadeIn 0.8s ease-out;
                    }
                    
                    .animate-slide-in-up {
                        animation: slideInUp 0.6s ease-out;
                    }
                    
                    .animate-gentle-float {
                        animation: gentleFloat 4s ease-in-out infinite;
                    }
                    
                    .animate-pulse {
                        animation: pulse 2s ease-in-out infinite;
                    }
                    
                    .animate-delay-1 {
                        animation-delay: 0.2s;
                    }
                    
                    .animate-delay-2 {
                        animation-delay: 0.4s;
                    }
                    
                    .animate-delay-3 {
                        animation-delay: 0.6s;
                    }
                `}
            </style>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-100 to-purple-100 flex flex-col items-center justify-center p-8">
            {/* Welcome Transition Animation */}
            {showWelcome && !showInstructions && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-40">
                    <div 
                        className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full mx-4 transform"
                        style={{
                            animation: 'bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                            fontFamily: "'Poppins', sans-serif"
                        }}
                    >
                        {/* Cute Cartoon Character */}
                        <div className="text-center mb-6">
                            <div className="w-32 h-32 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center shadow-lg mx-auto mb-4 animate-gentle-float">
                                <div className="text-5xl">😊</div>
                            </div>
                        </div>
                        
                        {/* Welcome Message */}
                        <h2 
                            className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Hey! {username && `Welcome, ${username}!`}👋
                        </h2>
                        <p 
                            className="text-lg text-center text-slate-700 mb-6 leading-relaxed"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            It's good to see you!✨
                        </p>
                        
                        {/* Next Button */}
                        <button 
                            onClick={handleNextClick}
                            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Next ➡️
                        </button>
                    </div>
                </div>
            )}

            {/* Instructions Page */}
            {showInstructions && (
                <div 
                    className="text-center space-y-6 max-w-2xl"
                                            style={{
                            animation: 'fadeIn 0.8s ease-out',
                            fontFamily: "'Poppins', sans-serif"
                        }}
                >
                    {/* Instructions */}
                    <div className="space-y-4 text-left bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                        <h2 
                            className="text-2xl font-semibold text-slate-800 mb-4"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            What is Pomodoro Timer? 🍅
                        </h2>
                        
                        <div className="space-y-3">
                            <p className="text-slate-700 leading-relaxed">
                                <span className="font-semibold text-pink-600">Pomodoro Technique</span> is a time management method that uses focused work sessions (usually 25 minutes) followed by short breaks.
                            </p>
                            
                            <p className="text-slate-700 leading-relaxed">
                                <span className="font-semibold text-purple-600">How to use:</span>
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
                                <li>Choose a task to work on</li>
                                <li>Set a 25-minute timer</li>
                                <li>Work without distractions</li>
                                <li>Take a 5-minute break</li>
                                <li>After 4 sessions, take a longer break</li>
                            </ul>

                            <div className="mt-4 p-3 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg">
                                <p className="text-sm text-slate-600 italic">
                                    💡 <span className="font-semibold">Pro tip:</span> Use this technique to boost your productivity and maintain focus throughout the day!
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Continue Button */}
                    <button onClick={handleGetStarted}
                        className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Let's Get Started! 🚀
                    </button>
                </div>
            )}

            {/* Name Input Popup */}
            {showNamePopup && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl p-6 shadow-2xl max-w-md w-full">
                        <h3 
                            className="text-xl font-semibold text-slate-800 mb-4 text-center"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            What should I call you? 😊
                        </h3>
                        <form onSubmit={handleNameSubmit} className="space-y-4">
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your name..."
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                                autoFocus
                            />
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Confirm
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
        </>
    );
}

export default Continue;