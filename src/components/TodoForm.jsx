import React, { useState, useEffect, useCallback } from 'react';

// Frases que serão digitadas no placeholder
const placeholderPhrases = [
  "O que vamos fazer hoje?",
  "Estudar TypeScript...",
  "Finalizar projeto de portfólio...",
  "Comprar café...",
  "Dominar o mundo do código!"
];

// Configurações da animação
const TYPING_SPEED = 100; // Velocidade de digitação (ms)
const DELETING_SPEED = 50; // Velocidade para apagar (ms)
const PAUSE_DURATION = 2000; // Pausa antes de começar a apagar (ms)

function TodoForm({ addTask }) {
  const [value, setValue] = useState('');

  // --- Lógica do Efeito de Digitação ---
  const [placeholder, setPlaceholder] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleTyping = useCallback(() => {
    const currentPhrase = placeholderPhrases[phraseIndex];

    if (isDeleting) {
      // Se está apagando, remove um caractere
      setPlaceholder(currentPhrase.substring(0, charIndex - 1));
      setCharIndex(charIndex - 1);
    } else {
      // Se está digitando, adiciona um caractere
      setPlaceholder(currentPhrase.substring(0, charIndex + 1));
      setCharIndex(charIndex + 1);
    }

    // Lógica de transição de estados
    if (!isDeleting && charIndex === currentPhrase.length) {
      // Terminou de digitar a frase, pausa e começa a apagar
      setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
    } else if (isDeleting && charIndex === 0) {
      // Terminou de apagar, passa para a próxima frase
      setIsDeleting(false);
      setPhraseIndex((prevIndex) => (prevIndex + 1) % placeholderPhrases.length);
    }
  }, [charIndex, isDeleting, phraseIndex]);

  useEffect(() => {
    // O useEffect gerencia o timer (setInterval)
    // O efeito só roda se o input não estiver em foco
    if (isFocused) return;

    const typingInterval = setInterval(handleTyping, isDeleting ? DELETING_SPEED : TYPING_SPEED);

    // Função de limpeza: essencial para evitar memory leaks
    // Ela é executada quando o componente "desmonta" ou antes de o efeito rodar novamente
    return () => clearInterval(typingInterval);
  }, [handleTyping, isDeleting, isFocused]);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value) return;
    addTask(value);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        // O placeholder agora é dinâmico e controlado pelo estado do React
        placeholder={isFocused ? "Adicionar nova tarefa..." : placeholder}
        // Controla a animação quando o usuário interage com o campo
        onFocus={() => setIsFocused(true)}
        onBlur={() => { if(!value) setIsFocused(false) }}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default TodoForm;