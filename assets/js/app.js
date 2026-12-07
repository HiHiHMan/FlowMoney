import { createWindowManager } from "./workspace/window-manager.js";
import { initTransactions } from "./modules/transactions.js";
import { initAssistant } from "./modules/assistant.js";
import { firebaseReady } from "./firebase.js";

const toast = (message) => {
  const region = document.querySelector("#toast-region");
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  region.append(item);
  window.setTimeout(() => item.remove(), 2600);
};

createWindowManager();
initTransactions({ toast });
initAssistant();

document.querySelector("#sync-status").innerHTML = firebaseReady
  ? "<i></i> Firebase configured"
  : "<i></i> Demo mode";

document.querySelector("#current-date").textContent = new Intl.DateTimeFormat("th-TH", {
  day: "2-digit", month: "short", year: "numeric"
}).format(new Date());

document.querySelector("#mobile-menu")?.addEventListener("click", () => {
  document.querySelector("#sidebar").classList.toggle("open");
});
document.querySelectorAll(".sidebar [data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".sidebar .nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#sidebar").classList.remove("open");
  });
});
document.querySelector("#add-priority")?.addEventListener("click", () => toast("Priority editor is planned for the next iteration."));
