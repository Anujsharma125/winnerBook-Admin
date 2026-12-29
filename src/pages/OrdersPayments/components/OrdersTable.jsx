import { OrderRow } from "./OrderRow";
function OrdersTable({ orders, onViewOrder }) {
  return <section
    aria-label="Orders and payments table"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] sm:p-5"
  >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th
    scope="col"
    className="rounded-l-[10px] py-3 pl-4 pr-3 font-semibold"
  >
                Order ID
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Student
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Course / Test Series
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Amount
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Date
              </th>
              <th scope="col" className="px-3.5 py-3 text-center font-semibold">
                Status
              </th>
              <th
    scope="col"
    className="rounded-r-[10px] py-3 pl-3.5 pr-4 text-right font-semibold"
  >
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef2f8] bg-white">
            {orders.length === 0 ? <tr>
                <td
    colSpan={7}
    className="px-4 py-10 text-center text-[13.5px] font-medium text-[#64748b]"
  >
                  No orders match the selected search or date range.
                </td>
              </tr> : orders.map((order) => <OrderRow
    key={order.id}
    order={order}
    onViewOrder={onViewOrder}
  />)}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  OrdersTable
};
