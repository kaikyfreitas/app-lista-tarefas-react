import React from 'react';
import { motion } from 'framer-motion'; // Importa o motion

function TodoItem({ task, index, toggleTask, deleteTask }) {
  const itemVariants = {
    hidden: { y: -15, opacity: 0 },
    visible: { y: 0, opacity: 1 },
    exit: { x: -50, opacity: 0, transition: { duration: 0.3 } }
  };

  return (
    <motion.li
      className={`todo-item ${task.completed ? 'completed' : ''}`}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout // Anima a mudança de posição na lista
    >
      <span onClick={() => toggleTask(index)}>
        {task.text}
      </span>
      <button onClick={() => deleteTask(index)}>
        <i className="fas fa-trash"></i>
      </button>
    </motion.li>
  );
}

export default TodoItem;