import type { HistoryItem } from "../types/history";

const KEY = "currency_conversion_history";
const MAX_HISTORY = 100;

export function getHistory(): HistoryItem[] {
  const history = localStorage.getItem(KEY);

  if (!history) return [];

  try {
    return JSON.parse(history);
  } catch {
    return [];
  }
}

export function saveHistory(item: HistoryItem) {
  const history = getHistory();

  history.unshift(item);

  if (history.length > MAX_HISTORY) {
    history.pop();
  }

  localStorage.setItem(KEY, JSON.stringify(history));
}

export function clearHistory() {
  localStorage.removeItem(KEY);
}

export function deleteHistory(id: string) {
  const history = getHistory().filter(
    (item) => item.id !== id
  );

  localStorage.setItem(KEY, JSON.stringify(history));
}

export function overwriteHistory(history: HistoryItem[]) {
  localStorage.setItem(KEY, JSON.stringify(history));
}