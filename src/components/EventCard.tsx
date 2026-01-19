import Link from "next/link";

type Props = {
  id: string;
  name: string;
  date: string;
};

export default function EventCard({ id, name, date }: Props) {
  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="text-gray-500">{date}</p>

      <Link href={`/events/${id}`}>View Details →</Link>
    </div>
  );
}
