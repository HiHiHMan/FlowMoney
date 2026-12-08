const TITLES = { dashboard: "Overview", transactions: "Transactions", priority: "Priority", assistant: "AI Assistant" };

export function createWindowManager() {
  const workspace = document.querySelector("#workspace");
  const taskbar = document.querySelector("#taskbar-windows");
  const windows = new Map([...document.querySelectorAll("[data-window]")].map((el) => [el.dataset.window, el]));
  let topZ = 10;
  let active = "dashboard";

  function focus(id) {
    const win = windows.get(id);
    if (!win || win.hidden || win.classList.contains("minimized")) return;
    active = id;
    win.style.zIndex = String(++topZ);
    renderTaskbar();
  }
  function renderTaskbar() {
    taskbar.innerHTML = "";
    windows.forEach((win, id) => {
      if (win.dataset.closed === "true") return;
      const button = document.createElement("button");
      button.className = "taskbar-item" + (id === active ? " active" : "");
      button.dataset.restore = id;
      button.textContent = ({dashboard:"◫ ",transactions:"⇄ ",priority:"↟ ",assistant:"✳ "}[id] || "◈ ") + (TITLES[id] || win.querySelector(".window-title strong")?.textContent || id);
      taskbar.append(button);
    });
  }
  function open(id) {
    const win = windows.get(id);
    if (!win) return false;
    win.hidden = false;
    win.dataset.closed = "false";
    win.classList.remove("minimized");
    focus(id);
    renderTaskbar();
    return true;
  }
  function minimize(id) {
    const win = windows.get(id);
    if (!win) return;
    win.classList.add("minimized");
    win.hidden = true;
    if (active === id) active = [...windows.keys()].find((key) => {
      const candidate = windows.get(key);
      return !candidate.hidden && !candidate.classList.contains("minimized");
    }) || "";
    renderTaskbar();
  }
  function close(id) {
    const win = windows.get(id);
    if (!win) return;
    win.hidden = true;
    win.dataset.closed = "true";
    win.classList.remove("minimized");
    if (active === id) active = "";
    renderTaskbar();
  }
  function maximize(id) {
    const win = windows.get(id);
    if (!win) return;
    const wasMax = win.classList.toggle("maximized");
    if (wasMax) {
      win.dataset.restoreStyle = JSON.stringify({ left: win.style.left, top: win.style.top, width: win.style.width, height: win.style.height, transform: win.style.transform });
      win.style.left = "10px"; win.style.top = "10px"; win.style.width = "calc(100% - 20px)"; win.style.height = "calc(100% - 20px)"; win.style.transform = "none";
    } else {
      const old = JSON.parse(win.dataset.restoreStyle || "{}");
      Object.assign(win.style, old);
    }
    focus(id);
  }
  function arrange() {
    const visible = [...windows.entries()].filter(([, win]) => !win.hidden && !win.classList.contains("minimized"));
    if (!visible.length) return;
    const cols = visible.length > 2 ? 2 : visible.length;
    const rows = Math.ceil(visible.length / cols);
    const gap = 12, pad = 18;
    const width = (workspace.clientWidth - pad * 2 - gap * (cols - 1)) / cols;
    const height = (workspace.clientHeight - pad * 2 - gap * (rows - 1)) / rows;
    visible.forEach(([id, win], index) => {
      win.classList.remove("maximized");
      win.style.transform = "none";
      win.style.left = (pad + (index % cols) * (width + gap)) + "px";
      win.style.top = (pad + Math.floor(index / cols) * (height + gap)) + "px";
      win.style.width = Math.max(320, width) + "px";
      win.style.height = Math.max(260, height) + "px";
      win.style.zIndex = String(++topZ);
    });
    if (visible.length) active = visible.at(-1)[0];
    renderTaskbar();
  }

  windows.forEach((win, id) => {
    win.addEventListener("pointerdown", () => focus(id));
    win.querySelector("[data-minimize]")?.addEventListener("click", () => minimize(id));
    win.querySelector("[data-close]")?.addEventListener("click", () => close(id));
    win.querySelector("[data-maximize]")?.addEventListener("click", () => maximize(id));
    const bar = win.querySelector(".window-titlebar");
    bar?.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".window-controls") || win.classList.contains("maximized")) return;
      const rect = win.getBoundingClientRect();
      const parent = workspace.getBoundingClientRect();
      const startX = event.clientX, startY = event.clientY;
      const startLeft = rect.left - parent.left, startTop = rect.top - parent.top;
      bar.setPointerCapture(event.pointerId);
      const move = (e) => {
        win.style.left = Math.max(0, Math.min(workspace.clientWidth - 120, startLeft + e.clientX - startX)) + "px";
        win.style.top = Math.max(0, Math.min(workspace.clientHeight - 60, startTop + e.clientY - startY)) + "px";
        win.style.transform = "none";
      };
      const end = () => {
        bar.removeEventListener("pointermove", move);
        bar.removeEventListener("pointerup", end);
        bar.removeEventListener("pointercancel", end);
      };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", end);
      bar.addEventListener("pointercancel", end);
    });
  });

  document.addEventListener("click", (event) => {
    const openTarget = event.target.closest("[data-open]");
    const restoreTarget = event.target.closest("[data-restore]");
    if (openTarget) open(openTarget.dataset.open);
    if (restoreTarget) open(restoreTarget.dataset.restore);
  });
  document.querySelector("#arrange-windows")?.addEventListener("click", arrange);
  document.querySelector("#dismiss-hint")?.addEventListener("click", () => document.querySelector("#workspace-hint")?.remove());
  renderTaskbar();
  return { open, close, minimize, arrange, focus };
}