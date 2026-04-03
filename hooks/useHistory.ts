import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Base, HistoryEntry } from "../types/calculator";
import { parseValue } from "../utils/baseConversion";

const STORAGE_KEY = "calculator_history";

export interface UseHistoryReturn {
  history: HistoryEntry[];
  addEntry: (expression: string, result: string, base: Base) => void;
  clearHistory: () => void;
  isLoaded: boolean;
}

export function useHistory(): UseHistoryReturn {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      if (data) {
        try {
          setHistory(JSON.parse(data) as HistoryEntry[]);
        } catch {
          // corrupted data, reset
        }
      }
      setIsLoaded(true);
    });
  }, []);

  const persist = useCallback((entries: HistoryEntry[]) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, []);

  const addEntry = useCallback(
    (expression: string, result: string, base: Base) => {
      const entry: HistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        expression,
        result,
        resultNumeric: parseValue(result, base),
        base,
        timestamp: Date.now(),
      };
      setHistory((prev) => {
        const updated = [entry, ...prev].slice(0, 100);
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
    AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  return { history, addEntry, clearHistory, isLoaded };
}
