// main.js (updated)
// Import the filter, sort, and search managers here
import { addTransaction, getTransactions } from './data/dataManager.js';
import { renderTransactions } from './ui/uiManager.js';
import { filterTransactionsByType } from './features/filterManager.js';
import { searchTransactions } from './features/searchManager.js';
import { sortTransactions } from './features/sortManager.js';

document.getElementById('transaction-form').addEventListener('submit', event => {
    event.preventDefault();

    const amountInput = document.getElementById('amount-input');
    const categoryInput = document.getElementById('category-input');
    const typeInput = document.querySelector('input[name="transaction-type"]:checked');

    const amount = parseFloat(amountInput.value.trim());
    const category = categoryInput.value.trim();
    const type = typeInput ? typeInput.value : '';

    if (amount && category && type) {
        addTransaction({ amount, category, type });
        renderTransactionsWithFilters();

        // Reset form fields
        amountInput.value = '';
        categoryInput.value = '';
        typeInput.checked = false;
        amountInput.focus();
    }
});

// Add event listeners for search input, filter select, and sort select
document.getElementById('search-input').addEventListener('input', renderTransactionsWithFilters);
document.getElementById('filter-select').addEventListener('change', renderTransactionsWithFilters);
document.getElementById('sort-select').addEventListener('change', renderTransactionsWithFilters);

// Implement renderTransactionsWithFilters function
function renderTransactionsWithFilters() {
    const searchKeyword = document.getElementById('search-input').value.trim();
    const filterType = document.getElementById('filter-select').value;
    const sortOption = document.getElementById('sort-select').value;

    // Apply filters
    let filteredTransactions = filterTransactionsByType(filterType);

    // Apply search
    if (searchKeyword) {
        filteredTransactions = searchTransactions(filteredTransactions, searchKeyword);
    }

    // Apply sorting
    filteredTransactions = sortTransactions(filteredTransactions, sortOption);

    renderTransactions(filteredTransactions);
}

renderTransactions(); // Initial render
