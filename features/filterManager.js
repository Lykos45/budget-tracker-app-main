// filterManager.js
// Handles filtering transactions based on the selected type (Income or Expense).
import { getTransactions } from '../data/dataManager.js';

// Implement the function to filter transactions based on the selected type
export function filterTransactionsByType(type) {
    // Return transactions filtered by type (Income or Expense)
    // Hint: Use the filter() method to filter transactions based on the selected type
    if (type === 'all') {
        return getTransactions();
    }

    return getTransactions().filter(transaction => 
        transaction.type.toLowerCase() === type.toLowerCase()
    );
}

/* Check the section "Filtering by Transaction Type" in the article "Building Modular Apps with ES6" 
   for detailed guidance on setting up filtering functionality using a modular approach. */
