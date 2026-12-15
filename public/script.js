async function loadData() {
  const response = await fetch("/api/message");
  const data = await response.json(); 

  const p = document.createElement("h1");
  p.textContent = data.text;
  document.body.appendChild(p);
}

loadData();