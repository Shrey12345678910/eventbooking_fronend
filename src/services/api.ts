const API_URL = process.env.NEXT_PUBLIC_API_URL!;

// GET all events
export const getEvents = async () => {
  const res = await fetch(`${API_URL}/events`, {
    cache: "no-store",
  });
  return res.json();
};

// GET availability
export const getAvailability = async (id: string) => {
  const res = await fetch(`${API_URL}/events/${id}/availability`, {
    cache: "no-store",
  });
  return res.json();
};

// POST purchase tickets
export const purchaseTickets = async (
  id: string,
  payload: {
    sectionName: string;
    rowName: string;
    quantity: number;
  },
) => {
  const res = await fetch(`${API_URL}/events/${id}/purchase`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return res.json();
};
