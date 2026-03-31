document.getElementById("btn").addEventListener("click", () => {
  const el = document.getElementById("msg");
  el.textContent = "JavaScript OK — " + new Date().toLocaleString("es");
});

