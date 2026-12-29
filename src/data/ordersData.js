const ORDER_DATE_RANGES = [
  {
    id: "nov-01-30",
    label: "01 Nov 2025 \u2013 30 Nov 2025",
    startIso: "2025-11-01",
    endIso: "2025-11-30"
  },
  {
    id: "nov-10-30",
    label: "10 Nov 2025 \u2013 30 Nov 2025",
    startIso: "2025-11-10",
    endIso: "2025-11-30"
  },
  {
    id: "nov-01-09",
    label: "01 Nov 2025 \u2013 09 Nov 2025",
    startIso: "2025-11-01",
    endIso: "2025-11-09"
  },
  {
    id: "all",
    label: "All Dates"
  }
];
const INITIAL_ORDERS = [
  {
    id: "ord-1",
    orderId: "#TB10234",
    studentName: "Rahul Verma",
    studentEmail: "rahul@gmail.com",
    courseOrSeries: "SSC CGL Test Series",
    amount: "\u20B9499",
    date: "12 Nov 2025",
    isoDate: "2025-11-12",
    status: "Success",
    paymentMethod: "UPI (GPay)"
  },
  {
    id: "ord-2",
    orderId: "#TB10233",
    studentName: "Priya Singh",
    studentEmail: "priya@gmail.com",
    courseOrSeries: "Railway NTPC Course",
    amount: "\u20B9299",
    date: "10 Nov 2025",
    isoDate: "2025-11-10",
    status: "Success",
    paymentMethod: "Debit Card"
  },
  {
    id: "ord-3",
    orderId: "#TB10232",
    studentName: "Aman Gupta",
    studentEmail: "aman@gmail.com",
    courseOrSeries: "UPSC Prelims Series",
    amount: "\u20B9799",
    date: "08 Nov 2025",
    isoDate: "2025-11-08",
    status: "Failed",
    paymentMethod: "Net Banking"
  }
];
export {
  INITIAL_ORDERS,
  ORDER_DATE_RANGES
};
