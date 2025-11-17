(() => {
  const HOME_PAGE = 'home.html';
  const STORAGE_KEY = 'smartstayUser';

  const redirectToHome = (name, email) => {
    if (name || email) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, email }));
    }
    window.location.href = HOME_PAGE;
  };

  const handleLogin = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements['email']?.value || '';
    redirectToHome('', email);
  };

  const handleSignup = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements['fullName']?.value || '';
    const email = form.elements['email']?.value || '';
    redirectToHome(name, email);
  };

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }

  const userBadge = document.getElementById('user-greeting');
  if (userBadge) {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const { name, email } = JSON.parse(stored);
        userBadge.textContent = name || email || 'Guest';
      } catch {
        userBadge.textContent = 'Guest';
      }
    }
  }
})();

