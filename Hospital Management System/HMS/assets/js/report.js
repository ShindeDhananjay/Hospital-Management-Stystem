/* ============================================
   HMS_FINANCE.JS - Profit & Income Analysis
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  window.HMSAuth.checkLogin();
  loadFinanceReport();
  
  // Add event listener for filter
  document.getElementById('periodFilter').addEventListener('change', () => {
    loadFinanceReport();
  });
});

function loadFinanceReport() {
  const stats = window.HMSStorage.getFinancialStats();
  const patients = window.HMSStorage.getPatients();
  
  // Summary Cards
  document.getElementById('total-income').textContent = `₹${stats.totalIncome.toLocaleString()}`;
  document.getElementById('total-expense').textContent = `₹${stats.totalExpense.toLocaleString()}`;
  document.getElementById('net-profit').textContent = `₹${stats.netProfit.toLocaleString()}`;
  
  // Monthly Breakdown Table
  const filter = document.getElementById('periodFilter').value;
  let filteredPatients = patients;
  const now = new Date();
  
  if (filter === 'this_year') {
    filteredPatients = patients.filter(p => new Date(p.visitDate).getFullYear() === now.getFullYear());
  } else if (filter === 'last_year') {
    filteredPatients = patients.filter(p => new Date(p.visitDate).getFullYear() === now.getFullYear() - 1);
  }
  
  renderMonthlyTable(filteredPatients);
}

function renderMonthlyTable(patients) {
  const tbody = document.getElementById('finance-body');
  tbody.innerHTML = '';
  
  // Group by Month
  const monthlyData = {};
  
  patients.forEach(p => {
    const date = new Date(p.visitDate);
    const key = `${date.toLocaleString('default', { month: 'long' })} ${date.getFullYear()}`;
    
    if (!monthlyData[key]) {
      monthlyData[key] = { count: 0, income: 0 };
    }
    monthlyData[key].count++;
    monthlyData[key].income += parseFloat(p.fees);
  });
  
  Object.entries(monthlyData).forEach(([month, data]) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight:bold; color:#008080;">${month}</td>
      <td>${data.count} Patients</td>
      <td style="font-weight:bold;">₹${data.income.toLocaleString()}</td>
    `;
    tbody.appendChild(tr);
  });
}