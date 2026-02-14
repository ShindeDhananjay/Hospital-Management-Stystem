/* ============================================
   HMS_EXPENSES.JS - Expense Management
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  window.HMSAuth.checkLogin();
  
  // Set today's date
  document.getElementById('exDate').valueAsDate = new Date();
  
  loadExpenses();

  document.getElementById('expenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
      date: document.getElementById('exDate').value,
      category: document.getElementById('exCategory').value,
      amount: document.getElementById('exAmount').value,
      description: document.getElementById('exDesc').value
    };
    
    window.HMSStorage.addExpense(data);
    document.getElementById('expenseForm').reset();
    document.getElementById('exDate').valueAsDate = new Date();
    loadExpenses();
  });
});

function loadExpenses() {
  const expenses = window.HMSStorage.getExpenses();
  const tbody = document.getElementById('expense-table-body');
  tbody.innerHTML = '';

  // Sort desc
  expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

  expenses.forEach(e => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${e.date}</td>
      <td>${e.category}<br><small style="color:#888">${e.description}</small></td>
      <td class="text-right" style="color: #dc3545;">-₹${e.amount}</td>
      <td class="text-right"><button onclick="window.HMSStorage.deleteExpense(${e.id}); loadExpenses();" style="color: #dc3545; cursor: pointer;">&times;</button></td>
    `;
    tbody.appendChild(tr);
  });
}