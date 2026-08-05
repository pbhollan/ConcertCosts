export const EMPTY_CONCERT_FORM = {
  concert_name: "",
  artist: "",
  venue: "",
  city: "",
  state: "",
  concert_date: "",
  distance_from_home: "",
  hours_at_event: "",
  ticket_cost: "",
  ticket_fees: "",
  parking_cost: "",
  food_drink_cost: "",
  merchandise_cost: "",
  lodging_cost: "",
  travel_cost: "",
  other_cost: "",
  fun_rating: 7,
  notes: "",
};

export type ConcertFormState = typeof EMPTY_CONCERT_FORM;

export function concertToFormState(concert: {
  concert_name: string;
  artist: string;
  venue: string;
  city: string;
  state: string;
  concert_date: string;
  distance_from_home: number | null;
  hours_at_event: number;
  ticket_cost: number;
  ticket_fees: number;
  parking_cost: number;
  food_drink_cost: number;
  merchandise_cost: number;
  lodging_cost: number;
  travel_cost: number;
  other_cost: number;
  fun_rating: number;
  notes: string | null;
}): ConcertFormState {
  return {
    concert_name: concert.concert_name,
    artist: concert.artist,
    venue: concert.venue,
    city: concert.city,
    state: concert.state,
    concert_date: concert.concert_date,
    distance_from_home:
      concert.distance_from_home != null ? String(concert.distance_from_home) : "",
    hours_at_event: String(concert.hours_at_event),
    ticket_cost: String(concert.ticket_cost),
    ticket_fees: String(concert.ticket_fees),
    parking_cost: String(concert.parking_cost),
    food_drink_cost: String(concert.food_drink_cost),
    merchandise_cost: String(concert.merchandise_cost),
    lodging_cost: String(concert.lodging_cost),
    travel_cost: String(concert.travel_cost),
    other_cost: String(concert.other_cost),
    fun_rating: concert.fun_rating,
    notes: concert.notes ?? "",
  };
}

export function formStateToPayload(form: ConcertFormState) {
  return {
    concert_name: form.concert_name.trim(),
    artist: form.artist.trim(),
    venue: form.venue.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    concert_date: form.concert_date,
    distance_from_home: form.distance_from_home
      ? Number(form.distance_from_home)
      : null,
    hours_at_event: Number(form.hours_at_event),
    ticket_cost: Number(form.ticket_cost) || 0,
    ticket_fees: Number(form.ticket_fees) || 0,
    parking_cost: Number(form.parking_cost) || 0,
    food_drink_cost: Number(form.food_drink_cost) || 0,
    merchandise_cost: Number(form.merchandise_cost) || 0,
    lodging_cost: Number(form.lodging_cost) || 0,
    travel_cost: Number(form.travel_cost) || 0,
    other_cost: Number(form.other_cost) || 0,
    fun_rating: Number(form.fun_rating),
    notes: form.notes.trim() || null,
  };
}
