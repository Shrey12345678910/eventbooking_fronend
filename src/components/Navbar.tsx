import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <Link href="/" className="text-xl font-bold">
          🎫 Event Booking
        </Link>
      </div>
    </nav>
  );
}
