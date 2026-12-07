const STORAGE_KEY = "flowmoney.transactions.v1";

function readLocal() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}

let transactions = readLocal();
const listeners = new Set();

function notify() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  listeners.forEach((listener) => listener([...transactions]));
}

export const transactionStore = {
  getAll() { return [...transactions].sort((a, b) => b.date.localeCompare(a.date)); },
  subscribe(listener) {
    listeners.add(listener);
    listener(this.getAll());
    return () => listeners.delete(listener);
  },
  add(data) {
    const item = { id: crypto.randomUUID(), ...data, amount: Number(data.amount), createdAt: new Date().toISOString() };
    transactions = [item, ...transactions];
    notify();
    return item;
  },
  remove(id) {
    transactions = transactions.filter((item) => item.id !== id);
    notify();
  }
};