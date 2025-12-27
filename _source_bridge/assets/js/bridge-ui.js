document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     PANEL TOGGLES
     =============================== */
  const leftPanel = document.getElementById("left-panel");
  const rightPanel = document.getElementById("right-panel");

  document.getElementById("toggle-left")?.addEventListener("click", () => {
    leftPanel?.classList.toggle("open");
  });

  document.getElementById("toggle-right")?.addEventListener("click", () => {
    rightPanel?.classList.toggle("open");
  });


  /* ===============================
     SYSTEM CLOCK (FOOTER)
     =============================== */
  const clockEl = document.getElementById("system-clock");

  function updateSystemClock() {
    if (!clockEl) return;

    const now = new Date();
    clockEl.textContent = now.toLocaleString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  setInterval(updateSystemClock, 1000);
  updateSystemClock();


  /* ===============================
     XAVI COMM PANEL
     =============================== */
  const input = document.getElementById("xavi-comm-input");
  const log = document.getElementById("xavi-comm-log");

  if (!input || !log) {
    console.warn("Xavi Comm panel not initialized.");
    return;
  }

  const appendMessage = (text, sender = "user") => {
    const msg = document.createElement("div");
    msg.classList.add("comm-message", sender);
    msg.textContent = text;
    log.appendChild(msg);
    log.scrollTop = log.scrollHeight;
  };

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      const userText = input.value.trim();
      if (!userText) return;

      appendMessage(userText, "user");
      input.value = "";

      setTimeout(() => {
        appendMessage("Acknowledged. Processing request.", "xavi");
      }, 400);
    }
  });

});
