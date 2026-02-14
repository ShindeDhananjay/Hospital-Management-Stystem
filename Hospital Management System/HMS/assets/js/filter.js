/* ============================================
   FILTER.JS - Advanced Filtering Logic
   Dak Management System (Government Application)
   
   This file provides utility functions to filter
   and sort Dak records based on various criteria.
   ============================================ */

(function() {
  
  const DakFilter = {
    
    /**
     * Filter records based on a criteria object
     * @param {Array} records - Array of Dak records
     * @param {Object} criteria - Filter criteria { searchTerm, dakType, actionType, startDate, endDate }
     * @returns {Array} Filtered records
     */
    filterRecords: function(records, criteria) {
      if (!records || !Array.isArray(records)) return [];
      if (!criteria) return records;
      
      return records.filter(record => {
        let match = true;
        
        // 1. Text Search (Search Term)
        if (criteria.searchTerm) {
          const term = criteria.searchTerm.toLowerCase();
          // Create a combined string of searchable fields
          const searchableText = [
            record.subject || '',
            record.senderReceiver || '',
            record.remarks || '',
            record.id.toString()
          ].join(' ').toLowerCase();
          
          if (!searchableText.includes(term)) {
            match = false;
          }
        }
        
        // 2. Dak Type Filter
        if (match && criteria.dakType && criteria.dakType !== 'All') {
          if (record.dakType !== criteria.dakType) {
            match = false;
          }
        }
        
        // 3. Action Type Filter
        if (match && criteria.actionType && criteria.actionType !== 'All') {
          if (record.actionType !== criteria.actionType) {
            match = false;
          }
        }
        
        // 4. Date Range Filter (Optional)
        if (match && (criteria.startDate || criteria.endDate)) {
          const recordDate = new Date(record.date);
          recordDate.setHours(0, 0, 0, 0); // Normalize time
          
          if (criteria.startDate) {
            const start = new Date(criteria.startDate);
            start.setHours(0, 0, 0, 0);
            if (recordDate < start) match = false;
          }
          
          if (match && criteria.endDate) {
            const end = new Date(criteria.endDate);
            end.setHours(0, 0, 0, 0);
            if (recordDate > end) match = false;
          }
        }
        
        return match;
      });
    },
    
    /**
     * Sort records
     * @param {Array} records - Records to sort
     * @param {string} sortBy - Field to sort by (date, id, subject)
     * @param {string} order - 'asc' or 'desc'
     */
    sortRecords: function(records, sortBy = 'date', order = 'desc') {
      return [...records].sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];
        
        // Handle dates
        if (sortBy === 'date') {
          valA = new Date(valA);
          valB = new Date(valB);
        }
        
        if (valA < valB) return order === 'asc' ? -1 : 1;
        if (valA > valB) return order === 'asc' ? 1 : -1;
        return 0;
      });
    }
  };
  
  // Expose to window
  window.DakFilter = DakFilter;
  console.log('✅ DakFilter initialized');
  
})();