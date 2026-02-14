let currentAlert = 0;
let xp = 0;
let alertsData = [];

// DOM
const titleEl = document.getElementById("alert-title");
const descEl = document.getElementById("alert-description");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const xpEl = document.getElementById("xp");
const levelEl = document.getElementById("level");
const nextBtn = document.getElementById("next-btn");

// Carregar alertas do JSON
fetch("alerts.json")
  .then(res => res.json())
  .then(data => {
    alertsData = data.alerts;
    loadAlert();
  });

// Função para mostrar alerta atual
function loadAlert() {
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  optionsEl.innerHTML = "";

  if (currentAlert >= alertsData.length) {
    titleEl.textContent = "Treinamento Finalizado!";
    descEl.textContent = "Parabéns, Analista.";
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";
    return;
  }

  const alert = alertsData[currentAlert];

  // Mostrar título + descrição + detalhes
  titleEl.textContent = `[${alert.severity}] ${alert.title}`;
  descEl.innerHTML = `
    ${alert.description}<br>
    <strong>Host:</strong> ${alert.host} | <strong>User:</strong> ${alert.user}<br>
    <strong>IP:</strong> ${alert.internal_ip} | <strong>Malicious IP:</strong> ${alert.malicious_ip}<br>
    <strong>URL:</strong> ${alert.malicious_url} | <strong>Process:</strong> ${alert.process_name}<br>
    <strong>Risk Score:</strong> ${alert.risk_score} | <strong>Impact:</strong> ${alert.impact}<br>
    <strong>MITRE Techniques:</strong> ${alert.mitre_techniques.join(", ") || "-"}
  `;

  // Criar botões TP / FP
  ["TP", "FP"].forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice === "TP" ? "Verdadeiro Positivo" : "Falso Positivo";
    btn.onclick = () => checkAnswer(choice);
    optionsEl.appendChild(btn);
  });
}

// Função para checar resposta
function checkAnswer(choice) {
  const alert = alertsData[currentAlert];

  if (choice === alert.correct) {
    xp += 10;
    feedbackEl.textContent = "✅ Correto! " + alert.explanation;
  } else {
    feedbackEl.textContent = "❌ Incorreto! " + alert.explanation;
  }

  xpEl.textContent = xp;
  updateLevel();

  // Desabilitar botões
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach(btn => (btn.disabled = true));

  nextBtn.disabled = false;
}

// Atualizar nível baseado no XP
function updateLevel() {
  if (xp >= 40) levelEl.textContent = "SOC L3";
  else if (xp >= 20) levelEl.textContent = "SOC L2";
  else levelEl.textContent = "SOC L1";
}

// Próximo alerta
nextBtn.onclick = () => {
  currentAlert++;
  loadAlert();
};
