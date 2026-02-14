/* ============================================
   HMS_HOME.JS - Dashboard Logic
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  window.HMSAuth.checkLogin();
  window.HMSAuth.displayUser();
  loadDashboard();
});

function loadDashboard() {
  const stats = window.HMSStorage.getFinancialStats();
  
  updateCard('val-today', `₹${stats.todayIncome}`);
  updateCard('val-month', `₹${stats.monthlyIncome}`);
  updateCard('val-total-p', stats.totalPatients);
  
  // Load recent patients table
  loadRecentPatients();
}

function updateCard(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function loadRecentPatients() {
  const patients = window.HMSStorage.getPatients();
  // Sort by date desc
  const recent = patients.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate)).slice(0, 5);
  
  const tbody = document.getElementById('recent-table-body');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  recent.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.visitDate}</td>
      <td>${p.name}</td>
      <td>${p.diagnosis}</td>
      <td class="text-right">₹${p.fees}</td>
    `;
    tbody.appendChild(tr);
  });
}