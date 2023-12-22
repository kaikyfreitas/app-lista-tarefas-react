import React, { useState, useEffect } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';

function App() {
  // --- ESTADO ---
  // Carrega as tarefas do localStorage ou usa um array padrão
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [
        { id: 1, text: "Bem-vindo! Adicione uma tarefa.", completed: false },
        { id: 2, text: "Clique em uma tarefa para completá-la.", completed: false },
        { id: 3, text: "Use os filtros abaixo.", completed: false },
      ];
    }
  });

  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // --- PERSISTÊNCIA ---
  // Salva as tarefas no localStorage toda vez que o estado 'tasks' muda
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- FUNÇÕES ---
  const addTask = (text) => {
    const newTask = {
      id: Date.now(), // ID único baseado no timestamp
      text,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const clearCompleted = () => {
    const newTasks = tasks.filter(task => !task.completed);
    setTasks(newTasks);
  };

  // --- LÓGICA DE FILTRAGEM ---
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  const tasksRemaining = tasks.filter(task => !task.completed).length;
  const hasCompletedTasks = tasks.some(task => task.completed);

  return (
    <div className="app">
      <div className="header">
        <h1>TAREFAS</h1>
        <div className="theme-toggle"></div>
      </div>
      <TodoForm addTask={addTask} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <div className="todo-list-container">
        <TodoList tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} />
      </div>
      <div className="footer">
        <span>{tasksRemaining} tarefas restantes</span>
        {hasCompletedTasks && (
          <button onClick={clearCompleted} className="clear-button">
            Limpar Concluídas
          </button>
        )}
      </div>
    </div>
  );
}

export default App;