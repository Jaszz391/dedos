function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  if (u && p) {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("loading").classList.remove("hidden");
    setTimeout(() => {
      document.getElementById("loading").classList.add("hidden");
      document.getElementById("ddos").classList.remove("center");
      document.getElementById("ddos").classList.remove("hidden");
    }, 3000);
  } else {
    alert("Isi Username & Password dulu tolol!");
  }
}

function startDdos(method) {
  const url = document.getElementById("target").value;
  const threads = parseInt(document.getElementById("threads").value);
  const duration = parseInt(document.getElementById("duration").value);
  const terminal = document.getElementById("terminal");

  if (!url || !threads || !duration) {
    alert("Isi semua data target!");
    return;
  }

  terminal.innerHTML += `⛓️ Menyerang ${url} dengan metode ${method}...\n`;

  let i = 0;
  const interval = setInterval(() => {
    if (i >= threads * duration) {
      clearInterval(interval);
      terminal.innerHTML += `✅ DONE MEK\n`;
      return;
    }
    terminal.innerHTML += `🚀 [${method}] Fake request ke ${url}...\n`;
    terminal.scrollTop = terminal.scrollHeight;
    i++;
  }, 100);
}