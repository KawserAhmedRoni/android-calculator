import AsyncStorage from "@react-native-async-storage/async-storage";

type HistoryItem = {
	id: string;
	expression: string;
	result: string;
	timestamp: number;
};

type Listener = (history: HistoryItem[]) => void;

const HISTORY_STORAGE_KEY = "@calculator_history";

class HistoryStore {
	private history: HistoryItem[] = [];
	private listeners: Listener[] = [];

	constructor() {
		this.loadHistory();
	}

	async addEntry(expression: string, result: string) {
		const newEntry: HistoryItem = {
			id: Date.now().toString(),
			expression,
			result,
			timestamp: Date.now(),
		};
		this.history = [newEntry, ...this.history].slice(0, 50); // Keep last 50
		this.notify();
		await this.saveHistory();
	}

	getHistory() {
		return this.history;
	}

	async clearHistory() {
		this.history = [];
		this.notify();
		await this.saveHistory();
	}

	subscribe(listener: Listener) {
		this.listeners.push(listener);
		// Return current history immediately to the new listener
		listener(this.history);
		return () => {
			this.listeners = this.listeners.filter((l) => l !== listener);
		};
	}

	private async loadHistory() {
		try {
			const savedHistory = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
			if (savedHistory) {
				this.history = JSON.parse(savedHistory);
				this.notify();
			}
		} catch (error) {
			console.error("Failed to load history:", error);
		}
	}

	private async saveHistory() {
		try {
			await AsyncStorage.setItem(
				HISTORY_STORAGE_KEY,
				JSON.stringify(this.history),
			);
		} catch (error) {
			console.error("Failed to save history:", error);
		}
	}

	private notify() {
		this.listeners.forEach((l) => l(this.history));
	}
}

export const historyStore = new HistoryStore();
