export default function RecentOrders() {
  const orders = [
    {
      id: "ORD-1001",
      customer: "Rahul Sharma",
      amount: "₹24,500",
      status: "Completed",
    },
    {
      id: "ORD-1002",
      customer: "Anjali Gupta",
      amount: "₹12,800",
      status: "Pending",
    },
    {
      id: "ORD-1003",
      customer: "Vivek Kumar",
      amount: "₹37,200",
      status: "Completed",
    },
    {
      id: "ORD-1004",
      customer: "Priya Singh",
      amount: "₹18,900",
      status: "Processing",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-semibold mb-6">
        Recent Orders
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead>
            <tr className="border-b">
              <th className="pb-3">Order</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b last:border-none"
              >
                <td className="py-4">{order.id}</td>

                <td>{order.customer}</td>

                <td>{order.amount}</td>

                <td>
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}