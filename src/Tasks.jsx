import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState({ title: '', description: '', time: '25' });
    const [showAddForm, setShowAddForm] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Load tasks from localStorage
        const savedTasks = localStorage.getItem('pomodoro-tasks');
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    const saveTasksToStorage = (updatedTasks) => {
        localStorage.setItem('pomodoro-tasks', JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
    };

    const handleAddTask = (e) => {
        e.preventDefault();
        if (newTask.title.trim()) {
            const task = {
                id: Date.now(),
                title: newTask.title.trim(),
                description: newTask.description.trim(),
                time: parseInt(newTask.time),
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            const updatedTasks = [...tasks, task];
            saveTasksToStorage(updatedTasks);
            setNewTask({ title: '', description: '', time: '25' });
            setShowAddForm(false);
        }
    };

    const toggleTaskComplete = (taskId) => {
        const updatedTasks = tasks.map(task => 
            task.id === taskId ? { ...task, completed: !task.completed } : task
        );
        saveTasksToStorage(updatedTasks);
    };

    const deleteTask = (taskId) => {
        const updatedTasks = tasks.filter(task => task.id !== taskId);
        saveTasksToStorage(updatedTasks);
    };

    const startTask = (task) => {
        // Navigate to timer with task info
        navigate('/timer', { state: { selectedTask: task } });
    };

    return (
        <>
            <style>
                {`
                    @keyframes slideIn {
                        from {
                            opacity: 0;
                            transform: translateY(30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    
                    @keyframes fadeInUp {
                        from {
                            opacity: 0;
                            transform: translateY(40px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    
                    @keyframes scaleIn {
                        from {
                            opacity: 0;
                            transform: scale(0.95);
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
                            transform: translateY(-4px);
                        }
                    }
                    
                    .task-item {
                        animation: slideIn 0.5s ease-out;
                    }
                    
                    .completed-task {
                        text-decoration: line-through;
                        opacity: 0.6;
                        transition: all 0.3s ease;
                    }
                    
                    .animate-fade-in-up {
                        animation: fadeInUp 0.6s ease-out;
                    }
                    
                    .animate-scale-in {
                        animation: scaleIn 0.4s ease-out;
                    }
                    
                    .animate-gentle-float {
                        animation: gentleFloat 3s ease-in-out infinite;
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
            
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-100 to-purple-100 p-8">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-8 animate-fade-in-up">
                        <h1 
                            className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            📝 My Tasks
                        </h1>
                        <p 
                            className="text-lg text-slate-600"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Organize your daily tasks and boost productivity!
                        </p>
                    </div>

                    {/* Add Task Button */}
                    <div className="text-center mb-6 animate-fade-in-up animate-delay-1">
                        <button
                            onClick={() => setShowAddForm(!showAddForm)}
                            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            {showAddForm ? 'Cancel' : '+ Add New Task'}
                        </button>
                    </div>

                    {/* Add Task Form */}
                    {showAddForm && (
                        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg mb-6 task-item animate-scale-in">
                            <h3 
                                className="text-xl font-semibold mb-4 text-slate-800"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Add New Task
                            </h3>
                            <form onSubmit={handleAddTask} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Task Title *
                                    </label>
                                    <input
                                        type="text"
                                        value={newTask.title}
                                        onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                                        placeholder="What do you need to do?"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={newTask.description}
                                        onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                                        placeholder="Add more details..."
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">
                                        Estimated Time (minutes)
                                    </label>
                                    <select
                                        value={newTask.time}
                                        onChange={(e) => setNewTask({...newTask, time: e.target.value})}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        <option value="15">15 minutes</option>
                                        <option value="25">25 minutes (1 Pomodoro)</option>
                                        <option value="50">50 minutes (2 Pomodoros)</option>
                                        <option value="75">75 minutes (3 Pomodoros)</option>
                                        <option value="100">100 minutes (4 Pomodoros)</option>
                                    </select>
                                </div>
                                
                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        Add Task
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowAddForm(false)}
                                        className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all duration-200"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Tasks List */}
                    <div className="space-y-4">
                        {tasks.length === 0 ? (
                            <div className="text-center py-12 bg-white/60 backdrop-blur-sm rounded-xl shadow-lg">
                                <div className="text-6xl mb-4 animate-gentle-float">📝</div>
                                <h3 
                                    className="text-xl font-semibold text-slate-700 mb-2"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    No tasks yet!
                                </h3>
                                <p 
                                    className="text-slate-600"
                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                >
                                    Add your first task to get started with Pomodoro technique.
                                </p>
                            </div>
                        ) : (
                            tasks.map((task, index) => (
                                <div 
                                    key={task.id} 
                                    className={`bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg task-item ${task.completed ? 'completed-task' : ''}`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <input
                                                    type="checkbox"
                                                    checked={task.completed}
                                                    onChange={() => toggleTaskComplete(task.id)}
                                                    className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                                                />
                                                <h3 
                                                    className={`text-lg font-semibold ${task.completed ? 'line-through' : ''}`}
                                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                                >
                                                    {task.title}
                                                </h3>
                                                <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-sm font-medium">
                                                    {task.time} min
                                                </span>
                                            </div>
                                            {task.description && (
                                                <p 
                                                    className={`text-slate-600 ml-8 ${task.completed ? 'line-through' : ''}`}
                                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                                >
                                                    {task.description}
                                                </p>
                                            )}
                                        </div>
                                        
                                        <div className="flex gap-2 ml-4">
                                            {!task.completed && (
                                                <button
                                                    onClick={() => startTask(task)}
                                                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 text-sm"
                                                    style={{ fontFamily: "'Poppins', sans-serif" }}
                                                >
                                                    Start 🍅
                                                </button>
                                            )}
                                            <button
                                                onClick={() => deleteTask(task.id)}
                                                className="bg-red-500 text-white px-3 py-2 rounded-lg font-semibold hover:bg-red-600 transition-all duration-200 text-sm"
                                                style={{ fontFamily: "'Poppins', sans-serif" }}
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="text-center mt-8">
                        <button
                            onClick={() => navigate('/')}
                            className="bg-gradient-to-r from-slate-500 to-gray-600 text-white px-6 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            ← Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Tasks;
