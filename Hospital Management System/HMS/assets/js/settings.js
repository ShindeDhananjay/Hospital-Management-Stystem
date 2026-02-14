/* ============================================
   HMS_SETTINGS.JS - Data Management
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  window.HMSAuth.checkLogin();

  // Export
  document.getElementById('btnExport').addEventListener('click', () => {
    const json = window.HMSStorage.exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HMS_Backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });

  // Import
  document.getElementById('fileImport').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (confirm('This will overwrite current data. Continue?')) {
        if (window.HMSStorage.importData(event.target.result)) {
          alert('Data Restored Successfully!');
          location.reload();
        } else {
          alert('Invalid Backup File');
        }
      }
    };
    reader.readAsText(file);
  });

  // Clear
  document.getElementById('btnClear').addEventListener('click', () => {
    if (confirm('ARE YOU SURE? This will delete ALL patient records permanently!')) {
      if (confirm('Really delete everything?')) {
        window.HMSStorage.clearData();
        alert('System Reset Complete.');
        location.reload();
      }
    }
  });
});