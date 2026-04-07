const themes = {
  branco: {
    "--bg-color": "#f8f9fb",
    "--box-color": "#ffffff",
    "--text-color": "#1c1c1e",
    "--button-color": "#3b82f6"
  },

  preto: {
    "--bg-color": "#121212",
    "--box-color": "#1e1e1e",
    "--text-color": "#f5f5f5",
    "--button-color": "#808080"
  },

  rosa: {
    "--bg-color": "#ffe4ec",
    "--box-color": "#ffb6c1",
    "--text-color": "#4a0033",
    "--button-color": "#ff4fa3"
  },

  azul: {
    "--bg-color": "#eef4ff",
    "--box-color": "#90caf9",
    "--text-color": "#0d1b2a",
    "--button-color": "#2196f3"
  }
};


function setTheme(themeName, el = null) {
  const root = document.documentElement;
  const theme = themes[themeName];

  if (!theme) return;

  for (let key in theme) {
    root.style.setProperty(key, theme[key]);
  }

  localStorage.setItem("selectedTheme", themeName);

  document.querySelectorAll(".theme-buttons button")
    .forEach(btn => btn.classList.remove("active"));

  if (el) el.classList.add("active");
}



function loadTheme() {
  const savedTheme = localStorage.getItem("selectedTheme");
  if (!savedTheme || !themes[savedTheme]) return;
  setTheme(savedTheme);
}


function irPara(pagina) {
  document.body.classList.remove("loaded");

  setTimeout(() => {
    window.location.href = pagina;
  }, 400);
}



function trocar(tipo) {
  const container = document.querySelector(".container");
  if (!container) return;

  if (tipo === "registro") {
    container.classList.add("active");
  } else {
    container.classList.remove("active");
  }
}



window.addEventListener("DOMContentLoaded", () => {
  loadTheme();


  document.body.classList.add("loaded");
});


if (themeName === "branco") {
  document.body.classList.add("light");
} else {
  document.body.classList.remove("light");
}