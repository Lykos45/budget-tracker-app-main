// searchManager.js
// Implement the function to search transactions based on a keyword
export function searchTransactions(transactions, searchKeyword) {
    // Return transactions that match the keyword in either category or amount
    // Hint: Convert searchKeyword to lowercase for more consistent searches
    // Hint: Use the filter() method and check if the category or amount includes the search keyword.
    const keyword = searchKeyword.toLowerCase();

    return transactions.filter(transaction => 
        transaction.category.toLowerCase().includes(keyword) ||
        transaction.amount.toString().includes(keyword)
    );
}

/* Refer to the article "Expanding Functionality with Modular Code" under the section 
   "Adding a Keyword Search Feature" for an example of how to implement search within a modular app. */
