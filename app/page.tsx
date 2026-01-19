import EventCard from "@/src/components/EventCard";
import { getEvents } from "@/src/services/api";

export default async function HomePage() {
  const events = await getEvents();

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Upcoming Events</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event: any) => (
          <EventCard
            key={event._id}
            id={event._id}
            name={event.name}
            date={event.date}
          />
        ))}
      </div>
    </>
  );
}
