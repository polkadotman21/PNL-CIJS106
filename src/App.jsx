import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [currentTab, setCurrentTab] = useState('All');
  const [newTask, setNewTask] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (newTask.trim() === '') return;
    const task = {
      id: Date.now(),
      text: newTask,
      active: true
    };
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, active: !task.active } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const deleteAllCompleted = () => {
    setTasks(tasks.filter(task => task.active));
  };

  const filteredTasks = () => {
    if (currentTab === 'All') return tasks;
    if (currentTab === 'Active') return tasks.filter(task => task.active);
    if (currentTab === 'Completed') return tasks.filter(task => !task.active);
    return [];
  };

  const showAddForm = currentTab === 'All' || currentTab === 'Active';
  const showDeleteAll = currentTab === 'Completed' && tasks.some(task => !task.active);

  return (
    <div className="App">
      <h1>#todo</h1>
      <div className="tabs">
        <button onClick={() => setCurrentTab('All')} className={currentTab === 'All' ? 'active' : ''}>All</button>
        <button onClick={() => setCurrentTab('Active')} className={currentTab === 'Active' ? 'active' : ''}>Active</button>
        <button onClick={() => setCurrentTab('Completed')} className={currentTab === 'Completed' ? 'active' : ''}>Completed</button>
      </div>
      {showAddForm && (
        <form onSubmit={addTask}>
          <input 
            type="text" 
            value={newTask} 
            onChange={(e) => setNewTask(e.target.value)} 
            placeholder="add details" 
          />
          <button type="submit">Add</button>
        </form>
      )}
      <ul>
        {filteredTasks().map(task => (
          <li key={task.id} className={!task.active ? 'completed' : ''}>
            <input 
              type="checkbox" 
              checked={!task.active} 
              onChange={() => toggleTask(task.id)} 
            />
            <span>{task.text}</span>
            {currentTab === 'Completed' && !task.active && (
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
      {showDeleteAll && (
        <button onClick={deleteAllCompleted}>Delete all</button>
      )}
    </div>
  );
}

export default App;