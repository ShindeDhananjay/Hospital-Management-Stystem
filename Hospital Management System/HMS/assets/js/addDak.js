/* ============================================
   HMS_ADMISSION.JS - Add Patient
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  window.HMSAuth.checkLogin();
  window.HMSAuth.displayUser();
  
  // Set today's date
  const dateEl = document.getElementById('visitDate');
  if(dateEl) dateEl.valueAsDate = new Date();
  
  document.getElementById('admissionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const data = {
      name: document.getElementById('pName').value,
      age: document.getElementById('pAge').value,
      gender: document.getElementById('pGender').value,
      contact: document.getElementById('pContact').value,
      diagnosis: document.getElementById('pDiagnosis').value,
      treatment: document.getElementById('pTreatment').value,
      fees: document.getElementById('pFees').value,
      visitDate: document.getElementById('visitDate').value
    };
    
    try {
      window.HMSStorage.addPatient(data);
      alert('Patient Entry Saved Successfully!');
      window.location.href = 'dashboard.html';
    } catch (err) {
      alert('Error saving data');
    }
  });
});