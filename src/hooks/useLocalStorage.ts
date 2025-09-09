import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Estado para armazenar o valor
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Buscar o item do localStorage
      const item = window.localStorage.getItem(key);
      // Parse do JSON ou retorna o valor inicial
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // Se erro, retorna o valor inicial
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Função para atualizar o estado e o localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Permite que o valor seja uma função para atualização baseada no estado anterior
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Salva no estado
      setStoredValue(valueToStore);
      
      // Salva no localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue] as const;
}

// Hook específico para favoritos
export function useFavorites() {
  return useLocalStorage<string[]>('book-favorites', []);
}

// Hook específico para anotações
export function useNotes() {
  return useLocalStorage<Record<string, string>>('book-notes', {});
}

// Hook específico para progresso de leitura
export function useReadingProgress() {
  return useLocalStorage<Record<string, number>>('reading-progress', {});
}

// Hook específico para configurações
export function useSettings() {
  return useLocalStorage('app-settings', {
    fontSize: 'medium',
    theme: 'system',
    autoBookmark: true,
  });
}