const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const formTitle = document.getElementById('form-title');

const authContainer = document.getElementById('auth-container');
const welcomeContainer = document.getElementById('welcome-container');
const userNameDisplay = document.getElementById('user-name');

// Switch form
document.getElementById('show-register').addEventListener('click', () => {
  loginForm.classList.remove('active');
  registerForm.classList.add('active');
  formTitle.textContent = "Créer un compte";
});

document.getElementById('show-login').addEventListener('click', () => {
  registerForm.classList.remove('active');
  loginForm.classList.add('active');
  formTitle.textContent = "Connexion";
});

// Sauvegarder un compte
registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;

  let users = JSON.parse(localStorage.getItem('users')) || [];

  if (users.find(user => user.email === email)) {
    alert("Un compte avec cet email existe déjà !");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem('users', JSON.stringify(users));

  alert("Compte créé avec succès !");
  registerForm.reset();
  document.getElementById('show-login').click();
});

// Connexion
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  let users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(user => user.email === email && user.password === password);

  if (!user) {
    alert("Email ou mot de passe incorrect");
    return;
  }

  localStorage.setItem('loggedInUser', JSON.stringify(user));
  showWelcome(user.name);
});

// Afficher page bienvenue
function showWelcome(name) {
  authContainer.style.display = 'none';
  welcomeContainer.style.display = 'block';
  userNameDisplay.textContent = name;
}

// Déconnexion
document.getElementById('logout-btn').addEventListener('click', () => {
  localStorage.removeItem('loggedInUser');
  welcomeContainer.style.display = 'none';
  authContainer.style.display = 'block';
});

// Vérifier si déjà connecté
window.onload = () => {
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  if (user) {
    showWelcome(user.name);
  }
};
