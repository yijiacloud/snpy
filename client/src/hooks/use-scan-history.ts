import { useState, useEffect } from 'react';
import type { ScanResult } from '@shared/schema';

export interface ScanHistoryItem {
  id: string;
  originalUrl: string;
  extractedSn: string;
  convertedResult: string;
  timestamp: number;
}

const STORAGE_KEY = 'qr_scan_history';
const MAX_HISTORY_ITEMS = 50;

export function useScanHistory() {
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ScanHistoryItem[];
        setHistory(parsed);
      }
    } catch (error) {
      console.error('Failed to load scan history:', error);
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Failed to save scan history:', error);
    }
  }, [history]);

  const addToHistory = (item: Omit<ScanHistoryItem, 'id'>) => {
    const newItem: ScanHistoryItem = {
      ...item,
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };

    setHistory(prev => {
      // Remove duplicate entries (same converted result)
      const filtered = prev.filter(historyItem => 
        historyItem.convertedResult !== newItem.convertedResult
      );
      
      // Add new item at the beginning and limit total items
      const updated = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      return updated;
    });
  };

  const removeFromHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const getHistoryItem = (id: string) => {
    return history.find(item => item.id === id);
  };

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
    getHistoryItem,
    hasHistory: history.length > 0
  };
}
