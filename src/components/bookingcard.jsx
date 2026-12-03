export default function BookingCard({ booking }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border flex flex-col md:flex-row justify-between gap-4">
      <div>
        <h3 className="font-bold text-lg">{booking.destination}</h3>
        <p className="text-gray-500 mt-1">{booking.date}</p>
        <p className="text-gray-500">Booking ID: {booking.id}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-semibold">₹{booking.amount}</span>
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          {booking.status}
        </span>
      </div>
    </div>
  );
}
