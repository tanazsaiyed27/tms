
import BookingCard from "../components/BookingCard";

const bookings = [
  { id: "TG1001", destination: "Dubai", date: "15 Dec 2026", amount: "38000", status: "Confirmed" },
  { id: "TG1002", destination: "Paris", date: "22 Dec 2026", amount: "45000", status: "Confirmed" },
  { id: "TG1003", destination: "Bali", date: "05 Jan 2027", amount: "32000", status: "Pending" }
];

export default function Bookings() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-7">My Bookings</h1>
      <div className="space-y-5">
        {bookings.map(b => <BookingCard key={b.id} booking={b} />)}
      </div>
    </div>
  );
}
