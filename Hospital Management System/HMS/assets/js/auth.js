/* ============================================
   HMS_AUTH.JS - Authentication
   ============================================ */

window.HMSAuth = {
  checkLogin: () => {
    if (!window.HMSStorage.getSession()) {
      window.location.href = 'index.html';
    }
  },

  redirectIfLogged: () => {
    if (window.HMSStorage.getSession()) {
      window.location.href = 'dashboard.html';
    }
  },

  displayUser: () => {
    const user = window.HMSStorage.getSession();
    if (user) {
      const els = document.querySelectorAll('.doc-name-display');
      els.forEach(el => el.textContent = user.fullName);
      
      const quals = document.querySelectorAll('.doc-qual-display');
      quals.forEach(el => el.textContent = user.qualification);
    }
  },

  handleLogout: () => {
    if (confirm('Dr. Shinde, are you sure you want to logout?')) {
      window.HMSStorage.logout();
      window.location.href = 'index.html';
    }
  }
};