
import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import Button from "./Button";

function ExpenseForm() {

  const { addExpense } = useExpenses();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    const cleanTitle = title.trim();
    const numericAmount = Number(amount);

    if (cleanTitle.length < 2) {
      setError("Please enter a valid expense name.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    addExpense({
      title: cleanTitle,
      amount: numericAmount,
      category: category,
      date: new Date().toISOString().slice(0, 10)
    });

    // Clear form after adding
    setTitle("");
    setAmount("");
    setCategory("Food");
    setError("");
  };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4"
    >

      <h2 className="text-lg font-semibold text-gray-800">
        Add New Expense
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Expense name"
          className="sm:col-span-2 px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount (₹)"
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Books">Books</option>
          <option value="Other">Other</option>
        </select>

      </div>

      <div className="flex justify-between items-center gap-3">

        <p className="text-sm text-red-600">
          {error}
        </p>

        <Button type="submit">
          + Add Expense
        </Button>

      </div>

    </form>
  );
}

export default ExpenseForm;
