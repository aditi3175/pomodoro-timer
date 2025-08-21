import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Timer() {
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
    const [isRunning, setIsRunning] = useState(false);
    const [isBreak, setIsBreak] = useState(false);
    const [sessionCount, setSessionCount] = useState(0);
    const [currentTask, setCurrentTask] = useState(null);
    const [showCompletion, setShowCompletion] = useState(false);
    const [motivationalQuote, setMotivationalQuote] = useState('');
    
    const navigate = useNavigate();
    const location = useLocation();
    const intervalRef = useRef(null);

    // Motivational quotes
    const quotes = [
        "Great job! You're making amazing progress! 🎉",
        "Focus is your superpower! Keep going! 💪",
        "Every completed session brings you closer to your goals! ✨",
        "You're building incredible habits! 🌟",
        "Small steps, big results! Keep it up! 🚀",
        "Your future self will thank you for this focus! 🙏",
        "You've got this! One session at a time! 💎",
        "Productivity is a journey, and you're crushing it! 🏆"
    ];

    useEffect(() => {
        // Get task from navigation state
        if (location.state?.selectedTask) {
            setCurrentTask(location.state.selectedTask);
            setTimeLeft(location.state.selectedTask.time * 60);
        }
    }, [location]);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        handleSessionComplete();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning]);

    const handleSessionComplete = () => {
        setIsRunning(false);
        setSessionCount(prev => prev + 1);
        setShowCompletion(true);
        setMotivationalQuote(quotes[Math.floor(Math.random() * quotes.length)]);
        
        // Play notification sound (if supported)
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Pomodoro Session Complete!', {
                body: 'Great job! Time for a break.',
                icon: '🍅'
            });
        }
    };

    const startTimer = () => {
        setIsRunning(true);
    };

    const pauseTimer = () => {
        setIsRunning(false);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(currentTask ? currentTask.time * 60 : 25 * 60);
        setIsBreak(false);
    };

    const startBreak = () => {
        setShowCompletion(false);
        setIsBreak(true);
        setTimeLeft(5 * 60); // 5 minute break
        setIsRunning(true);
    };

    const startLongBreak = () => {
        setShowCompletion(false);
        setIsBreak(true);
        setTimeLeft(15 * 60); // 15 minute break
        setIsRunning(true);
    };

    const continueSession = () => {
        setShowCompletion(false);
        setIsBreak(false);
        setTimeLeft(currentTask ? currentTask.time * 60 : 25 * 60);
        setIsRunning(true);
    };

    const finishSession = () => {
        navigate('/tasks');
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getProgressPercentage = () => {
        const totalTime = currentTask ? currentTask.time * 60 : 25 * 60;
        return ((totalTime - timeLeft) / totalTime) * 100;
    };

    return (
        <>
            <style>
                {`
                    @keyframes pulse {
                        0%, 100% {
                            transform: scale(1);
                        }
                        50% {
                            transform: scale(1.02);
                        }
                    }
                    
                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    ll̥l̥l̥l̥
                    @keyframes slideInUp {
                        from {
                            opacity: 0;
                            transform: translateY(40px);
                        }
                        to {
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
                    
                    @keyframes scaleIn {
                        from {
                            opacity: 0;
                            transform: scale(0.9);
                        }
                        to {
                            opacity: 1;
                            transform: scale(1);
                        }
                    }
                    
                    .timer-pulse {
                        animation: pulse 2s ease-in-out infinite;
                    }
                    
                    .fade-in {
                        animation: fadeIn 0.6s ease-out;
                    }
                    
                    .slide-in-up {
                        animation: slideInUp 0.5s ease-out;
                    }
                    
                    .animate-float {
                        animation: gentleFloat 4s ease-in-out infinite;
                    }
                    
                    .scale-in {
                        animation: scaleIn 0.4s ease-out;
                    }
                    
                    .progress-ring {
                        transition: stroke-dashoffset 0.35s cubic-bezier(0.4, 0, 0.2, 1);
                        transform: rotate(-90deg);
                        transform-origin: 50% 50%;
                    }
                    
                    .animate-delay-1 {
                        animation-delay: 0.1s;
                    }
                    
                    .animate-delay-2 {
                        animation-delay: 0.2s;
                    }
                    
                    .animate-delay-3 {
                        animation-delay: 0.3s;
                    }
                `}
            </style>
            
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-100 to-purple-100 flex flex-col items-center justify-center p-8">
                <div className="max-w-2xl w-full">
                    {/* Header */}
                    <div className="text-center mb-8 fade-in">
                        <h1 
                            className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            {isBreak ? '☕ Break Time' : '🍅 Pomodoro Timer'}
                        </h1>
                        {currentTask && (
                            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg mb-4">
                                <h2 
                                    className="text-xl font-semibold text-slate-800 mb-2"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    Current Task: {currentTask.title}
                                </h2>
                                {currentTask.description && (
                                    <p 
                                        className="text-slate-600 text-sm"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        {currentTask.description}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Timer Display */}
                    <div className="text-center mb-8 slide-in-up animate-delay-1">
                        <div className="relative inline-block">
                            {/* Circular Progress */}
                            <svg className="w-64 h-64" viewBox="0 0 120 120">
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="54"
                                    fill="none"
                                    stroke="#e5e7eb"
                                    strokeWidth="4"
                                />
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="54"
                                    fill="none"
                                    stroke="url(#gradient)"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    className="progress-ring"
                                    strokeDasharray={339.292}
                                    strokeDashoffset={339.292 - (339.292 * getProgressPercentage()) / 100}
                                />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#ec4899" />
                                        <stop offset="100%" stopColor="#9333ea" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            
                            {/* Time Display */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <div 
                                    className={`text-6xl font-bold text-slate-800 mb-2 ${isRunning ? 'timer-pulse' : ''}`}
                                    style={{ fontFamily: "'Orbitron', monospace" }}
                                >
                                    {formatTime(timeLeft)}
                                </div>
                                <div 
                                    className="text-lg text-slate-600"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    {isBreak ? 'Break Time' : 'Focus Time'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Session Info */}
                    <div className="text-center mb-6">
                        <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 inline-block">
                            <p 
                                className="text-slate-700 font-semibold"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Session {sessionCount + 1} • {isBreak ? 'Break' : 'Work'}
                            </p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center gap-4 mb-8 slide-in-up animate-delay-2">
                        {!isRunning ? (
                            <button
                                onClick={startTimer}
                                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                {isBreak ? 'Start Break' : 'Start Focus'}
                            </button>
                        ) : (
                            <button
                                onClick={pauseTimer}
                                className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Pause
                            </button>
                        )}
                        
                        <button
                            onClick={resetTimer}
                            className="bg-gradient-to-r from-slate-500 to-gray-600 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Reset
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="text-center">
                        <button
                            onClick={() => navigate('/tasks')}
                            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            ← Back to Tasks
                        </button>
                    </div>
                </div>

                {/* Session Completion Modal */}
                {showCompletion && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full mx-4 fade-in">
                            <div className="text-center">
                                {/* Celebration Animation */}
                                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                                
                                <h2 
                                    className="text-2xl font-bold text-slate-800 mb-4"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    Session Complete!
                                </h2>
                                
                                <p 
                                    className="text-lg text-slate-600 mb-6 leading-relaxed"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    {motivationalQuote}
                                </p>
                                
                                <div className="space-y-3">
                                    <button
                                        onClick={startBreak}
                                        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        Take 5-Min Break ☕
                                    </button>
                                    
                                    {sessionCount >= 3 && (
                                        <button
                                            onClick={startLongBreak}
                                            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                                            style={{ fontFamily: "'Poppins', sans-serif" }}
                                        >
                                            Take 15-Min Break 🌟
                                        </button>
                                    )}
                                    
                                    <button
                                        onClick={continueSession}
                                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        Continue Working 🚀
                                    </button>
                                    
                                    <button
                                        onClick={finishSession}
                                        className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all duration-200"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        Finish Session ✅
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Timer;
