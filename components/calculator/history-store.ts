type HistoryItem = {
	id: string;
	expression: string;
	result: string;
	timestamp: number;
};

type Listener = (history: HistoryItem[]) => void;

class HistoryStore {
	private history: HistoryItem[] = [];
	private listeners: Listener[] = [];

	addEntry(expression: string, result: string) {
		const newEntry: HistoryItem = {
			id: Date.now().toString(),
			expression,
			result,
			timestamp: Date.now(),
		};
		this.history = [newEntry, ...this.history].slice(0, 50); // Keep last 50
		this.notify();
	}

	getHistory() {
		return this.history;
	}

	clearHistory() {
		this.history = [];
		this.notify();
	}

	subscribe(listener: Listener) {
		this.listeners.push(listener);
		return () => {
			this.listeners = this.listeners.filter((l) => l !== listener);
		};
	}

	private notify() {
		this.listeners.forEach((l) => l(this.history));
	}
}

export const historyStore = new HistoryStore();
