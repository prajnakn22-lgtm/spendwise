import { useMemo } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import { useExpenses } from "../context/ExpenseContext";

const COLORS = [
  "#6366f1",
  "#0ea5e9",
  "#a855f7",
  "#f59e0b"
];

function AnalyticsPage() {

  const {
    expenses,
    budget,
    totalSpent,
    remaining
  } = useExpenses();

  // Calculate category-wise expenses
  const categoryData = useMemo(() => {

    const categories = ["Food", "Travel", "Books", "Other"];

    return categories.map((category) => {

      const amount = expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0);

      return {
        category,
        amount
      };

    });

  }, [expenses]);

  const budgetPercentage = budget > 0
    ? Math.min((totalSpent / budget) * 100, 100)
    : 0;

  return (

    <div className="space-y-6">

      {/* Heading */}

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Analytics
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Understand where your money goes.
        </p>
      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-sm text-gray-500">
            Total Spent
          </p>

          <h2 className="text-2xl font-bold text-indigo-600 mt-2">
            ₹{totalSpent.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-sm text-gray-500">
            Remaining Budget
          </p>

          <h2 className="text-2xl font-bold text-green-600 mt-2">
            ₹{remaining.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-sm text-gray-500">
            Budget Used
          </p>

          <h2 className="text-2xl font-bold text-purple-600 mt-2">
            {budgetPercentage.toFixed(1)}%
          </h2>
        </div>

      </div>

      {/* Budget Progress */}

      <div className="bg-white p-5 rounded-xl border">

        <div className="flex justify-between mb-3">

          <h2 className="font-semibold">
            Budget Progress
          </h2>

          <span className="text-sm text-gray-500">
            ₹{totalSpent} / ₹{budget}
          </span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">

          <div
            className={`h-3 rounded-full transition-all ${
              budgetPercentage >= 80
                ? "bg-red-500"
                : "bg-indigo-600"
            }`}
            style={{ width: `${budgetPercentage}%` }}
          />

        </div>

        <p className={`text-sm mt-3 ${
          budgetPercentage >= 80
            ? "text-red-600"
            : "text-gray-500"
        }`}>
          {budgetPercentage >= 100
            ? "You have exceeded your budget!"
            : budgetPercentage >= 80
            ? "Warning: You have used at least 80% of your budget."
            : "You are within your monthly budget."}
        </p>

      </div>

      {/* Bar Chart */}

      <div className="bg-white p-5 rounded-xl border">

        <h2 className="font-semibold mb-5">
          Category-wise Spending
        </h2>

        <div className="h-72">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={categoryData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="category" />

              <YAxis />

              <Tooltip
                formatter={(value) => [`₹${value}`, "Spent"]}
              />

              <Bar
                dataKey="amount"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Pie Chart */}

      <div className="bg-white p-5 rounded-xl border">

        <h2 className="font-semibold mb-5">
          Expense Distribution
        </h2>

        {totalSpent === 0 ? (

          <p className="text-center text-gray-500 py-10">
            No expenses available to display.
          </p>

        ) : (

          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={categoryData.filter(
                    (item) => item.amount > 0
                  )}
                  dataKey="amount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >

                  {categoryData
                    .filter((item) => item.amount > 0)
                    .map((entry) => (

                      <Cell
                        key={entry.category}
                        fill={COLORS[
                          ["Food", "Travel", "Books", "Other"]
                            .indexOf(entry.category)
                        ]}
                      />

                    ))}

                </Pie>

                <Tooltip
                  formatter={(value) => [`₹${value}`, "Spent"]}
                />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        )}

      </div>

    </div>
  );
}

export default AnalyticsPage;