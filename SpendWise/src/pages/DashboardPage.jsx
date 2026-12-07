import { useState } from "react";

import { useExpenses } from "../context/ExpenseContext";

import StatCard from "../components/StatCard";
import Badge from "../components/Badge";
import ExpenseForm from "../components/ExpenseForm";
import EmptyState from "../components/EmptyState";

const categories = ["All", "Food", "Travel", "Books", "Other"];

function DashboardPage() {

  const {
    expenses,
    budget,
    setBudget,
    totalSpent,
    remaining,
    budgetPercentage,
    updateExpense,
    deleteExpense
  } = useExpenses();

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [newBudget, setNewBudget] = useState(String(budget));
  const [budgetMessage, setBudgetMessage] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    amount: "",
    category: "Food"
  });

  // Search and filter
  const visibleExpenses = expenses.filter((expense) => {

    const matchesCategory =
      filter === "All" || expense.category === filter;

    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    const matchesDate =
      !dateFilter || expense.date === dateFilter;

    return matchesCategory && matchesSearch && matchesDate;
  });

  // Update budget
  const handleBudgetUpdate = (e) => {

    e.preventDefault();

    const value = Number(newBudget);

    if (!Number.isFinite(value) || value <= 0) {
      setBudgetMessage("Enter a valid budget.");
      return;
    }

    setBudget(value);
    setBudgetMessage("Budget updated successfully!");
  };

  // Edit expense
  const handleEdit = (expense) => {

    setEditingId(expense.id);

    setEditForm({
      title: expense.title,
      amount: String(expense.amount),
      category: expense.category
    });
  };

  // Save edited expense
  const handleSaveEdit = (e) => {

    e.preventDefault();

    const title = editForm.title.trim();
    const amount = Number(editForm.amount);

    if (title.length < 2) {
      alert("Enter a valid expense name.");
      return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Enter a valid amount.");
      return;
    }

    updateExpense(editingId, {
      title,
      amount,
      category: editForm.category
    });

    setEditingId(null);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
  };

  // Delete expense
  const handleDelete = (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (confirmed) {
      deleteExpense(id);
    }
  };

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setFilter("All");
    setDateFilter("");
  };

  // Export expenses to CSV
  const exportCSV = () => {

    if (expenses.length === 0) {
      alert("There are no expenses to export.");
      return;
    }

    const headers = [
      "Expense Name",
      "Amount",
      "Category",
      "Date"
    ];

    const rows = expenses.map((expense) => [
      expense.title,
      expense.amount,
      expense.category,
      expense.date
    ]);

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) =>
        row.map(escapeCSV).join(",")
      )
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "SpendWise_Expenses.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (

    <div className="space-y-6 w-full">

      {/* Heading */}

      <div className="flex flex-wrap justify-between items-center gap-3">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Track and manage your daily expenses.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCSV}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium"
        >
          Export CSV
        </button>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Monthly Budget"
          value={`₹${budget.toLocaleString("en-IN")}`}
        />

        <StatCard
          title="Total Spent"
          value={`₹${totalSpent.toLocaleString("en-IN")}`}
          color="text-indigo-600"
        />

        <StatCard
          title="Remaining"
          value={`₹${remaining.toLocaleString("en-IN")}`}
          color={remaining < 0 ? "text-red-600" : "text-green-600"}
        />

        <StatCard
          title="Total Entries"
          value={expenses.length}
        />

      </div>

      {/* Budget Warning */}

      {budgetPercentage >= 80 && (

        <div className={`p-4 rounded-xl border ${
          budgetPercentage >= 100
            ? "bg-red-50 border-red-200 text-red-700"
            : "bg-amber-50 border-amber-200 text-amber-800"
        }`}>

          <h2 className="font-semibold">
            {budgetPercentage >= 100
              ? "Budget Exceeded!"
              : "Budget Warning!"}
          </h2>

          <p className="text-sm mt-1">
            You have used {budgetPercentage.toFixed(1)}% of your budget.
          </p>

        </div>

      )}

      {/* Budget Progress */}

      <div className="bg-white p-5 rounded-xl border">

        <div className="flex justify-between mb-3">

          <h2 className="font-semibold">
            Budget Progress
          </h2>

          <span className="text-sm text-gray-500">
            {budgetPercentage.toFixed(1)}% used
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">

          <div
            className={`h-full rounded-full ${
              budgetPercentage >= 100
                ? "bg-red-500"
                : budgetPercentage >= 80
                ? "bg-amber-500"
                : "bg-indigo-600"
            }`}
            style={{
              width: `${Math.min(budgetPercentage, 100)}%`
            }}
          />

        </div>

        <p className="text-xs text-gray-500 mt-2">
          ₹{totalSpent.toLocaleString("en-IN")} spent out of ₹{budget.toLocaleString("en-IN")}
        </p>

      </div>

      {/* Budget Update */}

      <form
        onSubmit={handleBudgetUpdate}
        className="bg-white p-5 rounded-xl border space-y-3"
      >

        <h2 className="font-semibold">
          Set Monthly Budget
        </h2>

        <div className="flex flex-col sm:flex-row gap-3">

          <input
            type="number"
            min="1"
            step="0.01"
            value={newBudget}
            onChange={(e) => {
              setNewBudget(e.target.value);
              setBudgetMessage("");
            }}
            className="flex-1 min-w-0 px-3 py-2 border rounded-lg"
            placeholder="Enter budget"
          />

          <button
            type="submit"
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Update Budget
          </button>

        </div>

        {budgetMessage && (
          <p className="text-sm text-indigo-600">
            {budgetMessage}
          </p>
        )}

      </form>

      {/* Add Expense */}

      <ExpenseForm />

      {/* Search */}

      <div className="space-y-3">

        <h2 className="font-semibold">
          Search Expenses
        </h2>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search expenses..."
          className="w-full px-4 py-3 border rounded-lg bg-white"
        />

      </div>

      {/* Date Filter */}

      <div className="flex flex-wrap items-center gap-3">

        <label className="text-sm font-medium">
          Filter by date:
        </label>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-3 py-2 border rounded-lg bg-white"
        />

      </div>

      {/* Category Filter */}

      <div className="space-y-3">

        <h2 className="font-semibold">
          Filter by Category
        </h2>

        <div className="flex flex-wrap gap-2">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full text-sm ${
                filter === category
                  ? "bg-indigo-600 text-white"
                  : "bg-white border text-gray-600"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

      </div>

      {/* Expense List */}

      <div className="space-y-3">

        <div className="flex flex-wrap justify-between items-center gap-2">

          <h2 className="font-semibold">
            Recent Expenses ({visibleExpenses.length})
          </h2>

          <button
            type="button"
            onClick={clearFilters}
            className="text-sm text-indigo-600 hover:underline"
          >
            Clear All Filters
          </button>

        </div>

        {visibleExpenses.length === 0 ? (

          <EmptyState
            title="No expenses found"
            message="Try changing your search or filters."
          />

        ) : (

          <div className="bg-white rounded-xl border divide-y">

            {visibleExpenses.map((expense) => (

              <div
                key={expense.id}
                className="p-4 flex flex-wrap items-center justify-between gap-3"
              >

                {editingId === expense.id ? (

                  <form
                    onSubmit={handleSaveEdit}
                    className="w-full space-y-3"
                  >

                    <input
                      type="text"
                      value={editForm.title}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          title: e.target.value
                        })
                      }
                      className="w-full px-3 py-2 border rounded-lg"
                      placeholder="Expense name"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={editForm.amount}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            amount: e.target.value
                          })
                        }
                        className="px-3 py-2 border rounded-lg"
                      />

                      <select
                        value={editForm.category}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            category: e.target.value
                          })
                        }
                        className="px-3 py-2 border rounded-lg bg-white"
                      >
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Books">Books</option>
                        <option value="Other">Other</option>
                      </select>

                      <div className="flex gap-2">

                        <button
                          type="submit"
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
                        >
                          Save
                        </button>

                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          className="px-4 py-2 bg-gray-200 rounded-lg"
                        >
                          Cancel
                        </button>

                      </div>

                    </div>

                  </form>

                ) : (

                  <>

                    <div className="flex-1 min-w-0">

                      <p className="font-medium text-gray-900 break-words">
                        {expense.title}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {expense.date}
                      </p>

                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                      <Badge label={expense.category} />

                      <span className="font-semibold">
                        ₹{Number(expense.amount).toLocaleString("en-IN")}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleEdit(expense)}
                        className="px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(expense.id)}
                        className="px-3 py-2 text-sm bg-red-50 text-red-700 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>

                  </>

                )}

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default DashboardPage;