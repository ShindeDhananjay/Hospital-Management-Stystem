/* ============================================
   HMS_DB.JS - LocalStorage Database
   Shinde Hospital Management System
   ============================================ */

const DB_KEYS = {
  PATIENTS: 'shinde_hms_patients',
  EXPENSES: 'shinde_hms_expenses',
  USERS: 'shinde_hms_users',
  SESSION: 'shinde_hms_session'
};

// Initialize System
(function initDB() {
  // Default Doctor Account
  const defaultUsers = [
    {
      id: 1,
      username: 'shindedr',
      password: '123456789',
      fullName: 'Dr. Manik Shinde',
      qualification: '',
      role: 'Doctor'
    }
  ];
  
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem(DB_KEYS.PATIENTS)) {
    localStorage.setItem(DB_KEYS.PATIENTS, JSON.stringify([]));
  }

  if (!localStorage.getItem(DB_KEYS.EXPENSES)) {
    localStorage.setItem(DB_KEYS.EXPENSES, JSON.stringify([]));
  }
})();

window.HMSStorage = {
  // --- Auth ---
  login: (username, password) => {
    const users = JSON.parse(localStorage.getItem(DB_KEYS.USERS));
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      const session = { ...user, loginTime: new Date().toISOString() };
      localStorage.setItem(DB_KEYS.SESSION, JSON.stringify(session));
      return session;
    }
    return null;
  },

  logout: () => {
    localStorage.removeItem(DB_KEYS.SESSION);
  },

  getSession: () => {
    return JSON.parse(localStorage.getItem(DB_KEYS.SESSION));
  },

  // --- Patient Records ---
  addPatient: (data) => {
    const patients = JSON.parse(localStorage.getItem(DB_KEYS.PATIENTS) || '[]');
    const newId = patients.length > 0 ? Math.max(...patients.map(p => p.id)) + 1 : 1001;
    
    const record = {
      id: newId,
      name: data.name,
      age: data.age,
      gender: data.gender,
      contact: data.contact,
      diagnosis: data.diagnosis,
      treatment: data.treatment,
      fees: parseFloat(data.fees) || 0,
      visitDate: data.visitDate, // YYYY-MM-DD
      timestamp: new Date().toISOString()
    };

    patients.push(record);
    localStorage.setItem(DB_KEYS.PATIENTS, JSON.stringify(patients));
    return record;
  },

  getPatients: () => {
    return JSON.parse(localStorage.getItem(DB_KEYS.PATIENTS) || '[]');
  },

  deletePatient: (id) => {
    let patients = JSON.parse(localStorage.getItem(DB_KEYS.PATIENTS) || '[]');
    patients = patients.filter(p => p.id !== id);
    localStorage.setItem(DB_KEYS.PATIENTS, JSON.stringify(patients));
  },

  // --- Expenses ---
  addExpense: (data) => {
    const expenses = JSON.parse(localStorage.getItem(DB_KEYS.EXPENSES) || '[]');
    const newId = expenses.length > 0 ? Math.max(...expenses.map(e => e.id)) + 1 : 1;
    const record = { ...data, id: newId, timestamp: new Date().toISOString() };
    expenses.push(record);
    localStorage.setItem(DB_KEYS.EXPENSES, JSON.stringify(expenses));
  },

  getExpenses: () => JSON.parse(localStorage.getItem(DB_KEYS.EXPENSES) || '[]'),

  deleteExpense: (id) => {
    let expenses = JSON.parse(localStorage.getItem(DB_KEYS.EXPENSES) || '[]');
    expenses = expenses.filter(e => e.id !== id);
    localStorage.setItem(DB_KEYS.EXPENSES, JSON.stringify(expenses));
  },

  // --- Financial Analysis ---
  getFinancialStats: () => {
    const patients = JSON.parse(localStorage.getItem(DB_KEYS.PATIENTS) || '[]');
    const expenses = JSON.parse(localStorage.getItem(DB_KEYS.EXPENSES) || '[]');
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    let totalIncome = 0;
    let monthlyIncome = 0;
    let todayIncome = 0;
    let totalExpense = 0;
    let monthlyExpense = 0;

    patients.forEach(p => {
      const pDate = new Date(p.visitDate);
      const fees = parseFloat(p.fees);
      totalIncome += fees;

      if (pDate.getMonth() === currentMonth && pDate.getFullYear() === currentYear) monthlyIncome += fees;
      if (pDate.toDateString() === today.toDateString()) todayIncome += fees;
    });

    expenses.forEach(e => {
      const eDate = new Date(e.date);
      const amount = parseFloat(e.amount);
      totalExpense += amount;
      if (eDate.getMonth() === currentMonth && eDate.getFullYear() === currentYear) monthlyExpense += amount;
    });

    return {
      totalPatients: patients.length,
      totalIncome, 
      monthlyIncome,
      todayIncome,
      totalExpense,
      monthlyExpense,
      netProfit: totalIncome - totalExpense
    };
  },

  // --- Data Management ---
  exportData: () => {
    const data = {
      patients: JSON.parse(localStorage.getItem(DB_KEYS.PATIENTS) || '[]'),
      expenses: JSON.parse(localStorage.getItem(DB_KEYS.EXPENSES) || '[]'),
      users: JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]'),
      generatedAt: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
  },

  importData: (jsonStr) => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.patients) localStorage.setItem(DB_KEYS.PATIENTS, JSON.stringify(data.patients));
      if (data.expenses) localStorage.setItem(DB_KEYS.EXPENSES, JSON.stringify(data.expenses));
      if (data.users) localStorage.setItem(DB_KEYS.USERS, JSON.stringify(data.users));
      return true;
    } catch (e) { return false; }
  },

  clearData: () => {
    // Keep users to allow login, just clear patients
    localStorage.setItem(DB_KEYS.PATIENTS, JSON.stringify([]));
    localStorage.setItem(DB_KEYS.EXPENSES, JSON.stringify([]));
    return true;
  }

};
