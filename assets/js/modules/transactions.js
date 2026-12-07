import { transactionStore } from "../data/store.js";

const money = (value) => new Intl.NumberFormat("th-TH", { style:"currency", currency:"THB", maximumFractionDigits:2 }).format(value);
const dateLabel = (value) => new Intl.DateTimeFormat("th-TH", { day:"2-digit", month:"short", year:"numeric" }).format(new Date(value + "T00:00:00"));

export function initTransactions({ toast }) {
  const modal = document.querySelector("#transaction-modal");
  const form = document.querySelector("#transaction-form");
  const search = document.querySelector("#transaction-search");
  const filter = document.querySelector("#transaction-filter");
  let editingId = null;

  function render(items = transactionStore.getAll()) {
    const query = (search?.value || "").trim().toLowerCase();
    const type = filter?.value || "all";
    const visible = items.filter((item) => (type === "all" || item.type === type) && [item.description, item.category].join(" ").toLowerCase().includes(query));
    const tbody = document.querySelector("#transaction-rows");
    tbody.innerHTML = "";
    if (!visible.length) {
      const row = document.createElement("tr");
      row.innerHTML = '<td colspan="6" class="table-empty">No matching transactions found.</td>';
      tbody.append(row);
    }
    visible.forEach((item) => {
      const row = document.createElement("tr");
      const sign = item.type === "income" ? "+" : "−";
      row.innerHTML = `<td></td><td></td><td></td><td><span class="type-pill ${item.type}">${item.type === "income" ? "Income" : "Expense"}</span></td><td class="align-right ${item.type === "income" ? "amount-income" : "amount-expense"}">${sign}${money(item.amount)}</td><td><button class="row-action" data-delete="${item.id}" aria-label="Delete transaction">×</button></td>`;
      row.children[0].textContent = item.description;
      row.children[1].textContent = item.category || "Uncategorized";
      row.children[2].textContent = dateLabel(item.date);
      tbody.append(row);
    });
    renderSummary(items);
    renderRecent(items.slice(0, 4));
  }
  function renderSummary(items) {
    const month = new Date().toISOString().slice(0, 7);
    const monthly = items.filter((item) => item.date.startsWith(month));
    const income = monthly.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
    const expense = monthly.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
    document.querySelector("#total-income").textContent = money(income);
    document.querySelector("#total-expense").textContent = money(expense);
    document.querySelector("#total-balance").textContent = money(income - expense);
    document.querySelector("#savings-rate").textContent = income ? Math.round((income - expense) / income * 100) + "%" : "0%";
  }
  function renderRecent(items) {
    const list = document.querySelector("#recent-transactions");
    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = '<div class="empty-state">No transactions yet.<br><span>Add your first transaction to get started.</span></div>';
      return;
    }
    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "recent-item";
      const icon = document.createElement("span"); icon.className = "recent-icon"; icon.textContent = item.type === "income" ? "↙" : "↗";
      const copy = document.createElement("div"); copy.className = "recent-copy";
      const title = document.createElement("strong"); title.textContent = item.description;
      const meta = document.createElement("span"); meta.textContent = item.category || "Uncategorized";
      copy.append(title, meta);
      const amount = document.createElement("span"); amount.className = "recent-amount " + (item.type === "income" ? "amount-income" : "amount-expense"); amount.textContent = (item.type === "income" ? "+" : "−") + money(item.amount);
      row.append(icon, copy, amount); list.append(row);
    });
  }
  function openModal() {
    editingId = null;
    form.reset();
    form.elements.date.value = new Date().toISOString().slice(0, 10);
    document.querySelector("#transaction-modal-title").textContent = "Add transaction";
    modal.showModal();
  }
  document.querySelector("#quick-add")?.addEventListener("click", openModal);
  document.querySelector("#add-transaction")?.addEventListener("click", openModal);
  ["#close-modal", "#cancel-modal"].forEach((selector) => document.querySelector(selector)?.addEventListener("click", () => modal.close()));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.description.trim() || !(Number(data.amount) > 0)) return;
    transactionStore.add({ ...data, description: data.description.trim(), category: data.category.trim() || "Uncategorized" });
    modal.close();
    toast("Transaction saved in this browser.");
  });
  document.querySelector("#transaction-rows").addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete]");
    if (!button) return;
    transactionStore.remove(button.dataset.delete);
    toast("Transaction deleted.");
  });
  search?.addEventListener("input", () => render());
  filter?.addEventListener("change", () => render());
  transactionStore.subscribe(render);
}