import { useExpenses } from "../context/useExpenses";

function BudgetAlert() {
  const { totalSpent, budget } = useExpenses();

  if (budget <= 0 || totalSpent <= budget * 0.8) {
    return null;
  }

  const overBudget = totalSpent > budget;

  return (
    <div
      className={`p-4 rounded-xl border ${
        overBudget
          ? "bg-red-50 border-red-200 text-red-700"
          : "bg-amber-50 border-amber-200 text-amber-800"
      }`}
    >
      <h3 className="font-semibold">
        {overBudget ? "Budget Exceeded!" : "Budget Warning!"}
      </h3>

      <p className="text-sm mt-1">
        {overBudget
          ? "You have spent more than your monthly budget."
          : "You have used more than 80% of your monthly budget."}
      </p>
    </div>
  );
}

export default BudgetAlert;