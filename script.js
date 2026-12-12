const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');
const chatBody = document.getElementById('chatBody');
const suggestions = document.querySelectorAll('[data-prompt]');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

function addMessage(text, type) {
  const row = document.createElement('div');
  row.className = `message ${type === 'user' ? 'user-message' : 'assistant-message'}`;
  if (type !== 'user') {
    const avatar = document.createElement('span');
    avatar.className = 'avatar';
    avatar.textContent = 'C';
    row.appendChild(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  const label = document.createElement('small');
  label.textContent = type === 'user' ? 'VOUS' : 'CART3R AI · MODE DÉMO';
  const p = document.createElement('p');
  p.textContent = text;
  bubble.append(label, p);
  row.appendChild(bubble);
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
  row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function demoReply(message) {
  const lower = message.toLowerCase();
  if (lower.includes('site') || lower.includes('web')) return "Pour créer un site, commence par définir son objectif, dessiner les pages, puis construire l'interface en HTML, CSS et JavaScript. Cette page est justement un exemple de site responsive.";
  if (lower.includes('projet') || lower.includes('idée')) return "Trois idées pour commencer : un portfolio interactif, un tableau de bord pour suivre tes objectifs, ou un mini-jeu web. Choisis un projet simple et améliore-le étape par étape.";
  if (lower.includes('code') || lower.includes('python')) return "Je peux t'aider à comprendre du code, repérer une erreur et construire une petite application. En mode démo, mes réponses sont pré-écrites : connecte un service IA côté serveur pour une vraie génération.";
  if (lower.includes('bonjour') || lower.includes('salut')) return "Salut ! Prêt à transformer une idée en quelque chose de concret ?";
  return "Message reçu. Cette version est une démonstration interactive : elle ne contacte pas encore un vrai modèle d'intelligence artificielle. Le site et son interface fonctionnent localement, et une connexion côté serveur sera nécessaire pour des réponses IA réelles.";
}

function sendMessage(text) {
  const value = text.trim();
  if (!value) return;
  addMessage(value, 'user');
  input.value = '';
  window.setTimeout(() => addMessage(demoReply(value), 'assistant'), 450);
}
form.addEventListener('submit', event => { event.preventDefault(); sendMessage(input.value); });
suggestions.forEach(button => button.addEventListener('click', () => sendMessage(button.dataset.prompt)));
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
