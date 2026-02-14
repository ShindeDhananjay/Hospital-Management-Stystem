/* ============================================
   HMS_PATIENTS.JS - View All Patients
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  window.HMSAuth.checkLogin();
  loadPatients();

  document.getElementById('searchPatient').addEventListener('input', () => loadPatients());
  document.getElementById('periodFilter').addEventListener('change', () => loadPatients());
});

function loadPatients() {
  const search = document.getElementById('searchPatient').value.toLowerCase();
  const period = document.getElementById('periodFilter').value;
  
  const patients = window.HMSStorage.getPatients();
  const tbody = document.getElementById('patient-table-body');
  tbody.innerHTML = '';

  const now = new Date();

  const filtered = patients.filter(p => {
    // Text Search
    const matchesSearch = p.name.toLowerCase().includes(search) || 
                          p.diagnosis.toLowerCase().includes(search);
    if (!matchesSearch) return false;

    // Period Filter
    const pDate = new Date(p.visitDate);
    if (period === 'this_month') {
      return pDate.getMonth() === now.getMonth() && pDate.getFullYear() === now.getFullYear();
    } else if (period === 'this_year') {
      return pDate.getFullYear() === now.getFullYear();
    }
    return true;
  });

  // Sort by date desc
  filtered.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate));

  let totalFees = 0;

  filtered.forEach(p => {
    totalFees += parseFloat(p.fees) || 0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.visitDate}</td>
      <td style="font-weight: bold;">${p.name}</td>
      <td>${p.age} / ${p.gender}</td>
      <td>${p.diagnosis}</td>
      <td><small>${p.treatment || '-'}</small></td>
      <td class="text-right">₹${p.fees}</td>
      <td class="text-right">
        <button onclick="deletePatient(${p.id})" style="color: #dc3545; cursor: pointer; font-weight: bold;">&times;</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  
  document.getElementById('total-fees-display').textContent = `₹${totalFees.toLocaleString()}`;
}

window.deletePatient = (id) => {
  if(confirm('Are you sure you want to delete this record?')) {
    window.HMSStorage.deletePatient(id);
    loadPatients(); // Refresh table
  }
};