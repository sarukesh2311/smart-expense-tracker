let expenses = [];


// Load saved expenses when page opens
loadExpenses();


// Add Expense
function addExpense() {

    const name =
        document.getElementById("expenseName").value;

    const amount =
        document.getElementById("expenseAmount").value;

    const date =
        document.getElementById("expenseDate").value;

    const category =
        document.getElementById("expenseCategory").value;


    // Check required fields
    if (name === "" || amount === "" || date === "") {

        alert("Please enter expense name, amount and date");

        return;
    }


    // Create expense object
    const expense = {

        name: name,

        amount: Number(amount),

        date: date,

        category: category

    };


    // Add expense to array
    expenses.push(expense);


    // Save data
    saveExpenses();


    // Clear input fields
    document.getElementById("expenseName").value = "";

    document.getElementById("expenseAmount").value = "";

    document.getElementById("expenseDate").value = "";


    // Update page
    filterExpenses();

    updateDashboard();
}



// Display Expenses
function displayExpenses(expensesToDisplay = expenses) {

    const expenseList =
        document.getElementById("expenseList");


    expenseList.innerHTML = "";


    // No expenses
    if (expensesToDisplay.length === 0) {

        expenseList.innerHTML = `
            <p class="empty-message">
                No expenses found.
            </p>
        `;

        return;
    }


    // Display expenses
    expensesToDisplay.forEach(function(expense) {

        const index =
            expenses.indexOf(expense);


        const expenseItem =
            document.createElement("div");


        expenseItem.classList.add("expense-item");


        // Format date
        let displayDate = "No date";


        if (expense.date) {

            const dateObject =
                new Date(expense.date + "T00:00:00");


            displayDate =
                dateObject.toLocaleDateString("en-IN", {

                    day: "2-digit",

                    month: "short",

                    year: "numeric"

                });
        }


        expenseItem.innerHTML = `

            <h3>${expense.name}</h3>

            <p>
                Amount: ₹${expense.amount}
            </p>

            <p>
                Category: ${expense.category}
            </p>

            <p>
                Date: ${displayDate}
            </p>

            <button
                class="delete-btn"
                onclick="deleteExpense(${index})"
            >
                Delete
            </button>

        `;


        expenseList.appendChild(expenseItem);

    });
}



// Delete Expense
function deleteExpense(index) {

    expenses.splice(index, 1);

    saveExpenses();

    filterExpenses();

    updateDashboard();
}



// Filter + Sort Expenses
function filterExpenses() {
  const selectedCategory = document.getElementById("filterCategory").value;
  const selectedSort = document.getElementById("sortDate").value;

  // Save filter settings to localStorage
  localStorage.setItem("filterCategory", selectedCategory);
  localStorage.setItem("sortDate", selectedSort);

  let filteredExpenses = [...expenses];

  // Filter by category
  if (selectedCategory !== "All") {
    filteredExpenses = filteredExpenses.filter(function(expense) {
      return expense.category === selectedCategory;
    });
  }

  // Sort by date
  filteredExpenses.sort(function(a, b) {
    const dateA = new Date(a.date + "T00:00:00");
    const dateB = new Date(b.date + "T00:00:00");

    if (selectedSort === "newest") {
      return dateB - dateA;
    } else {
      return dateA - dateB;
    }
  });

  displayExpenses(filteredExpenses);
}
 



// Update Dashboard
function updateDashboard() {

    let total = 0;


    expenses.forEach(function(expense) {

        total = total + expense.amount;

    });


    document.getElementById("totalExpense").textContent =
        `₹${total}`;


    document.getElementById("transactionCount").textContent =
        expenses.length;
}



// Save Expenses
function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}

// Load Expenses
function loadExpenses() {
  // Load expenses
  const savedExpenses = localStorage.getItem("expenses");

  if (savedExpenses !== null) {
    expenses = JSON.parse(savedExpenses);
  }

  // Load saved filter settings
  const savedCategory = localStorage.getItem("filterCategory");
  const savedSort = localStorage.getItem("sortDate");

  // Restore category filter
  if (savedCategory !== null) {
    document.getElementById("filterCategory").value = savedCategory;
  }

  // Restore date sort
  if (savedSort !== null) {
    document.getElementById("sortDate").value = savedSort;
  }

  // Apply restored settings
  filterExpenses();
  updateDashboard();
}