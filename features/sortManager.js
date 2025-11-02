// sortManager.js
// Handles sorting transactions by category or amount.
export function sortTransactions(transactions, sortOption) {
    // Sort transactions by the selected option (category or amount)
    // Hint: Use the sort() method, and consider comparing category strings alphabetically or amount numerically.
    if (sortOption === 'category') {
        return [...transactions].sort((a, b) => 
            a.category.localeCompare(b.category)
        );
    }

    if (sortOption === 'amount') {
        return [...transactions].sort((a, b) => a.amount - b.amount);
    }

    return transactions;
}

/* The section "Sorting Tasks by Priority" in "Building Modular Apps with ES6" 
   offers an example that can help you understand how to implement sorting. 
   This logic can be adapted for sorting transactions by category or amount in the Budget Tracker app. */
