import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <>
             <style>
         {`
                       @keyframes slowFadeInUp {
              from {
                opacity: 0;
                transform: translateY(80px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
           
           @keyframes slowScaleIn {
             from {
               opacity: 0;
               transform: scale(0.8);
             }
             to {
               opacity: 1;
               transform: scale(1);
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
           
           @keyframes glowPulse {
             0%, 100% {
               box-shadow: 0 0 20px rgba(236, 72, 153, 0.3), 0 0 40px rgba(147, 51, 234, 0.2);
             }
             50% {
               box-shadow: 0 0 30px rgba(236, 72, 153, 0.5), 0 0 60px rgba(147, 51, 234, 0.3);
             }
           }
           
                       @keyframes backgroundGlow {
              0%, 100% {
                background: linear-gradient(135deg, rgba(248, 250, 252, 0.9) 0%, rgba(254, 242, 242, 1) 50%, rgba(243, 232, 255, 0.9) 100%);
                box-shadow: inset 0 0 100px rgba(236, 72, 153, 0.1), inset 0 0 200px rgba(147, 51, 234, 0.05);
              }
              50% {
                background: linear-gradient(135deg, rgba(248, 250, 252, 1) 0%, rgba(254, 242, 242, 1.1) 50%, rgba(243, 232, 255, 1) 100%);
                box-shadow: inset 0 0 150px rgba(236, 72, 153, 0.2), inset 0 0 300px rgba(147, 51, 234, 0.1);
              }
            }
           
                       .animate-slow-fade-in-up {
              animation: slowFadeInUp 2s ease-out;
            }
           
           .animate-slow-scale-in {
             animation: slowScaleIn 1s ease-out;
           }
           
           .animate-gentle-float {
             animation: gentleFloat 5s ease-in-out infinite;
           }
           
           .animate-glow-pulse {
             animation: glowPulse 3s ease-in-out infinite;
           }
           
           .animate-background-glow {
             animation: backgroundGlow 4s ease-in-out infinite;
           }
           
                       .animate-delay-1 {
              animation-delay: 2.2s;
            }
            
            .animate-delay-2 {
              animation-delay: 3.2s;
            }
           
           .animate-delay-3 {
             animation-delay: 1.6s;
           }
           
           .animate-delay-4 {
             animation-delay: 2s;
           }
         `}
       </style>
             <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-100 to-purple-100 flex flex-col items-center justify-center p-8 animate-background-glow">
      <div className="text-center space-y-6">
                                   <h1 
            className="text-6xl font-black tracking-wider animate-slow-fade-in-up"
            style={{
              fontFamily: "'Orbitron', monospace",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 20px rgba(236, 72, 153, 0.7), 0 0 40px rgba(236, 72, 153, 0.5), 0 0 60px rgba(147, 51, 234, 0.4)"
            }}
          >
            POMODORO TIMER
          </h1>
                 <div className="space-y-3 animate-slow-fade-in-up animate-delay-1">
           <p 
             className="text-xl font-medium text-slate-700 tracking-wide animate-gentle-float"
             style={{ fontFamily: "'Poppins', sans-serif" }}
           >
             Welcome to our Pomodoro App
           </p>
           <p 
             className="text-lg font-light text-slate-600 leading-relaxed animate-gentle-float"
             style={{ fontFamily: "'Poppins', sans-serif" }}
           >
             It is a timer that helps you focus on your work
           </p>
                                           <button 
              onClick={() => navigate("/continue")} 
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 animate-slow-scale-in animate-delay-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Continue
            </button>
        </div>
              </div>
      </div>
      </>
    );
  }

export default Home;
