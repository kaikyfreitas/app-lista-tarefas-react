import React from 'react';
import { AnimatePresence } from 'framer-motion';
import TodoItem from './TodoItem';

function TodoList({ tasks, toggleTask, deleteTask }) {
  return (
    <ul>
      <AnimatePresence>
        {tasks.map((task, index) => (
          <TodoItem
            key={task.id} // Usaremos um ID único agora
            index={index}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}

export default TodoList;