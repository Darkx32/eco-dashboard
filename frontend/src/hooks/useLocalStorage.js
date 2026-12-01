import { useState, useEffect } from 'react';

// Mantém um valor no estado do React e tenta preservá-lo entre visitas.
export function useLocalStorage(key, initialValue) {
  // Recupera a preferência salva ou usa o valor inicial se não estiver disponível.
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Erro ao ler localStorage para a chave ${key}:`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    // Salva cada alteração como JSON para preservar números e textos.
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Erro ao salvar localStorage para a chave ${key}:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}