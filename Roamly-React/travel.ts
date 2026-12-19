export const places = [
  "Bali",
  "Paris",
  "Dubai",
  "Kyoto",
  "Cinque Terre",
  "Dolomites",
];
export const countries = [
  "Indonesia",
  "France",
  "United Arab Emirates",
  "Japan",
  "Italy",
  "Italy",
];
export const photos = [2, 3, 4, 5, 6, 1];
export const hotels = [
  "Sora Palm Retreat",
  "Maison Lumière",
  "Azure Bay Resort",
  "The Gion House",
  "Casa del Sole",
  "Alpine Terrace",
  "Ubud Garden Villas",
  "Hôtel Jardin",
  "The Marina Club",
  "Kamo River Inn",
  "Villa Miramare",
  "Cima Lodge",
].map((name, id) => ({
  name,
  id,
  city: places[id % 6],
  pic: [16, 12, 9, 10, 15, 14, 8, 13, 7, 12, 13, 10][id],
  rate: [
    28500, 44500, 38800, 32500, 55200, 49800, 19800, 35500, 60500, 24500, 38200,
    31500,
  ][id],
  rating: [4.9, 4.8, 4.7, 4.9, 4.8, 4.9, 4.6, 4.7, 4.9, 4.5, 4.7, 4.6][id],
  pool: [0, 2, 4, 6, 8].includes(id),
  breakfast: id % 3 !== 1,
}));
export function date(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export type Search = {
  city: string;
  start: string;
  end: string;
  guests: number;
};
export function quote(id: number, s: Search, suite: boolean) {
  const nights = (Date.parse(s.end) - Date.parse(s.start)) / 86400000;
  if (
    !Number.isInteger(nights) ||
    nights < 1 ||
    nights > 30 ||
    s.start < date() ||
    s.guests < 1 ||
    s.guests > 8
  )
    throw Error("Choose a future stay of 1–30 nights for 1–8 guests.");
  const rooms = Math.ceil(s.guests / (suite ? 4 : 2)),
    base = rooms * nights * (hotels[id].rate + (suite ? 13500 : 0)),
    tax = Math.round(base * 0.1);
  return { nights, rooms, base, tax, total: base + tax };
}
