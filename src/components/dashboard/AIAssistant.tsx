export default function AIAssistant() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

      <h2 className="text-xl font-semibold mb-4">
        AI Business Assistant
      </h2>

      <div className="space-y-4">

        <div className="rounded-lg bg-blue-50 p-4 border border-blue-100">
          <p className="font-semibold text-blue-700">
            Revenue Insight
          </p>

          <p className="text-slate-600 mt-2">
            Your sales have increased by <strong>18%</strong> compared to last month.
            Keep promoting your top-performing products.
          </p>
        </div>

        <div className="rounded-lg bg-green-50 p-4 border border-green-100">
          <p className="font-semibold text-green-700">
            Inventory Alert
          </p>

          <p className="text-slate-600 mt-2">
            Three products are running low on stock.
            Consider creating a purchase order today.
          </p>
        </div>

        <div className="rounded-lg bg-yellow-50 p-4 border border-yellow-100">
          <p className="font-semibold text-yellow-700">
            Suggested Action
          </p>

          <p className="text-slate-600 mt-2">
            Contact customers with pending quotations older than
            seven days to improve conversion.
          </p>
        </div>

      </div>
    </div>
  );
}