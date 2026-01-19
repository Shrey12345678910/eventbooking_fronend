import BookingForm from "@/src/components/BookingForm";
import { getAvailability } from "@/src/services/api";

type Props = {
  params: { id: string };
};

export default async function EventDetailPage({
  params: paramsPromise,
}: Props) {
  const params = await paramsPromise; // unwrap the promise
  const data = await getAvailability(params.id);
  console.log("Data", data);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Seat Availability</h1>

      <div className="bg-white p-5 rounded shadow">
        {data.sections.map((section: any) => (
          <div key={section.name} className="mb-4">
            <h2 className="font-semibold">{section.name}</h2>

            {section.rows.map((row: any) => (
              <p key={row.name}>
                {row.name} – Available: {row.availableSeats}
              </p>
            ))}
          </div>
        ))}
      </div>

      <BookingForm eventId={params.id} />
    </div>
  );
}
