import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const ExpenseContext = createContext(null);

const initialExpenses = [
  { id: 1, title: "Canteen Masala Dosa", amount: 60, category: "Food", date: "2026-12-01" },
  { id: 2, title: "BMTC Bus Pass", amount: 350, category: "Travel", date: "2026-12-01" },
  { id: 3, title: "React Reference Book", amount: 450, category: "Books", date: "2026-12-02" },
  { id: 4, title: "Coffee with Friends", amount: 120, category: "Food", date: "2026-12-02" },
  { id: 5, title: "Auto to College", amount: 90, category: "Travel", date: "2026-12-03" },
  { id: 6, title: "Notebook and Pens", amount: 180, category: "Books", date: "2026-12-03" },
  { id: 7, title: "Mobile Recharge", amount: 299, category: "Other", date: "2026-12-04" },
  { id: 8, title: "Lunch", amount: 150, category: "Food", date: "2026-12-05" }
];

function loadExpenses() {
  try {
    const saved = localStorage.getItem("spendwise_expenses");
    return saved ? JSON.parse(saved) : initialExpenses;
  } catch {
    return initialExpenses;
  }
}

function loadBudget() {
  try {
    const saved = localStorage.getItem("spendwise_budget");
    if (saved === null) return 5000;

    const value = Number(saved);
    return Number.isFinite(value) && value > 0 ? value : 5000;
  } catch {
    return 5000;
  }
}

export function ExpenseProvider({ children }) {

  const [expenses, setExpenses] = useState(loadExpenses);
  const [budget, setBudget] = useState(loadBudget);

  useEffect(() => {
    localStorage.setItem(
      "spendwise_expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(
      "spendwise_budget",
      String(budget)
    );
  }, [budget]);

  const addExpense = (expense) => {
    setExpenses((previous) => [
      {
        ...expense,
        id: Date.now()
      },
      ...previous
    ]);
  };

  const updateExpense = (id, updatedData) => {
    setExpenses((previous) =>
      previous.map((expense) =>
        expense.id === id
          ? { ...expense, ...updatedData }
          : expense
      )
    );
  };

  const deleteExpense = (id) => {
    setExpenses((previous) =>
      previous.filter((expense) => expense.id !== id)
    );
  };

  const totalSpent = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const remaining = budget - totalSpent;

  const budgetPercentage = budget > 0
    ? (totalSpent / budget) * 100
    : 0;

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        budget,
        setBudget,
        totalSpent,
        remaining,
        budgetPercentage,
        addExpense,
        updateExpense,
        deleteExpense
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);

  if (!context) {
    throw new Error(
      "useExpenses must be used inside ExpenseProvider"
    );
  }

  return context;
}
