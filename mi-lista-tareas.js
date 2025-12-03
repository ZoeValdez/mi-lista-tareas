import React, { useState } from 'react';
import { PlusCircle, Trash2, ListChecks } from 'lucide-react';
const App = () => {

    const initialTasks = [
        { id: 1, text: 'Estudiar Lógica Cableada', completed: false },
        { id: 2, text: 'Revisar documentación', completed: true },
        { id: 3, text: 'Preparar presentación', completed: false },
    ];

    const [tasks, setTasks] = useState(initialTasks);
    const [newTask, setNewTask] = useState('');
    const [error, setError] = useState('');
    const handleInputChange = (e) => {
        setNewTask(e.target.value);
        if (error) setError('');
    };

    const handleAddTask = (e) => {
        e.preventDefault(); 

        const trimmedTask = newTask.trim();
        if (trimmedTask === '') {
            setError('La tarea no puede estar vacía.');
            return;
        }

        
        const task = {
            id: Date.now(),
            text: trimmedTask,
            completed: false,
        };

       
        setTasks([...tasks, task]);
        setNewTask('');
        setError('');
    };

   
    const handleToggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    
    const handleDeleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-8 flex items-start justify-center">
            <div className="w-full max-w-md bg-white shadow-xl rounded-lg p-6 sm:p-7">
                
               
                <div className="flex items-center space-x-2 mb-6 border-b pb-3">
                    <ListChecks className="w-7 h-7 text-indigo-500" />
                    <h1 className="text-2xl font-bold text-gray-800">Lista de tareas</h1>
                </div>

                
                <form onSubmit={handleAddTask} className="flex space-x-2 mb-4">
                    <input
                        type="text"
                        value={newTask}
                        onChange={handleInputChange}
                        placeholder="Nueva tarea..."
                        className="flex-grow p-2 border border-gray-300 rounded-lg focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 text-sm shadow-inner" />
                    <button
                        type="submit"
                        className="flex items-center justify-center p-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition duration-150 disabled:bg-indigo-300"
                        disabled={!newTask.trim()}
                    >
                        <PlusCircle className="w-5 h-5" />
                    </button>
                </form>

                
                {error && (
                    <div className="mb-4 p-2 bg-red-100 border border-red-400 text-red-700 rounded-lg font-medium text-xs">
                        {error}
                    </div>
                )}

                
                <div className="space-y-2">
                    {tasks.length === 0 ? (
                        <p className="text-center text-gray-500 italic p-3 bg-gray-50 rounded-lg text-sm">
                            No hay tareas pendientes ni completadas
                        </p>
                    ) : (
                        tasks.map(task => (
                            <div
                                key={task.id}
                                className={`flex items-center justify-between p-3 rounded-lg shadow-sm transition duration-200 ${task.completed ? 'bg-green-100/70' : 'bg-white hover:bg-gray-50'}`}>
                                
                                <span
                                    className={`flex-1 text-gray-700 cursor-pointer text-sm select-none ${task.completed ? 'line-through text-gray-500' : 'font-medium'}`}
                                    onClick={() => handleToggleComplete(task.id)}>
                                    {task.text}
                                </span>

                                
                                <button
                                    onClick={() => handleDeleteTask(task.id)}
                                    className="p-1 ml-3 text-red-500 hover:text-red-700 rounded-full transition duration-150"
                                    title="Eliminar tarea">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default App;
