// Starting data for seed.js: 12 stays and 8 reviews.
// The places are invented for this project. Prices are in EGP per night.

const photo = (file) => "assets/images/stays/" + file + ".jpg";

const stays = [
  {
    name: "Coral Bay Resort", location: "Sharm El Sheikh", category: "Resort",
    pricePerNight: 4200, rating: 4.8, imageUrl: photo("coral-bay-resort"), featured: true,
    description: "A hillside resort above the Red Sea, with a long curved pool, shaded loungers and a private path down to the reef. Snorkelling gear can be borrowed from the beach desk.",
    amenities: ["Free Wi-Fi", "Pool", "Private beach", "Breakfast", "Air conditioning"]
  },
  {
    name: "Nile Crown Hotel", location: "Cairo", category: "Hotel",
    pricePerNight: 3100, rating: 4.6, imageUrl: photo("nile-crown-hotel"), featured: true,
    description: "Classic suites with a separate sitting area in the centre of Cairo, ten minutes from the museum. Quiet at night, with a small library and a rooftop breakfast room.",
    amenities: ["Free Wi-Fi", "Breakfast", "Gym", "Parking", "Air conditioning"]
  },
  {
    name: "Dahab Palm Garden", location: "Dahab", category: "Resort",
    pricePerNight: 2300, rating: 4.7, imageUrl: photo("dahab-palm-garden"), featured: true,
    description: "Thatched chalets around a green garden pool with the mountains behind. A slow, family-friendly place that is a short walk from the diving centres.",
    amenities: ["Free Wi-Fi", "Pool", "Garden", "Breakfast", "Family rooms"]
  },
  {
    name: "Lagoon White Villa", location: "El Gouna", category: "Villa",
    pricePerNight: 7800, rating: 4.9, imageUrl: photo("lagoon-white-villa"), featured: true,
    description: "A modern three-bedroom villa with its own pool and a roof terrace facing the lagoon. The whole house is yours, with a full kitchen and covered parking.",
    amenities: ["Free Wi-Fi", "Private pool", "Kitchen", "Parking", "Sea view"]
  },
  {
    name: "Azure Palm Resort", location: "Hurghada", category: "Resort",
    pricePerNight: 3600, rating: 4.5, imageUrl: photo("azure-palm-resort"), featured: false,
    description: "A wooden beachfront lodge with a shallow pool for children, sun beds on the deck and an evening grill. Airport pick-up is available on request.",
    amenities: ["Free Wi-Fi", "Pool", "Private beach", "Restaurant", "Airport shuttle"]
  },
  {
    name: "Moonlight Pool Hotel", location: "Hurghada", category: "Hotel",
    pricePerNight: 2700, rating: 4.3, imageUrl: photo("moonlight-pool-hotel"), featured: false,
    description: "Low buildings around a wide pool that is lit until midnight. Rooms are simple and comfortable, and most of them open straight onto the garden.",
    amenities: ["Free Wi-Fi", "Pool", "Bar", "Gym", "Air conditioning"]
  },
  {
    name: "Corniche Sunlit Apartment", location: "Alexandria", category: "Apartment",
    pricePerNight: 1250, rating: 4.4, imageUrl: photo("corniche-apartment"), featured: false,
    description: "A bright one-bedroom apartment one street behind the corniche, with a dining corner, a sofa bed and a fast lift. Good for couples or a small family.",
    amenities: ["Free Wi-Fi", "Kitchen", "Washing machine", "Elevator"]
  },
  {
    name: "Zamalek Garden Flat", location: "Cairo", category: "Apartment",
    pricePerNight: 1500, rating: 4.6, imageUrl: photo("zamalek-garden-flat"), featured: false,
    description: "A plant-filled flat on a calm street in Zamalek. It has a work desk, a reading chair and many cafes and galleries within walking distance.",
    amenities: ["Free Wi-Fi", "Kitchen", "Work desk", "Pets allowed"]
  },
  {
    name: "Sahel Breeze Villa", location: "North Coast", category: "Villa",
    pricePerNight: 8500, rating: 4.7, imageUrl: photo("sahel-breeze-villa"), featured: false,
    description: "A two-floor summer villa with wide balconies, a garden and a private pool, seven minutes from the beach by car. Sleeps up to ten guests.",
    amenities: ["Free Wi-Fi", "Private pool", "Kitchen", "Garden", "Parking"]
  },
  {
    name: "Blue Courtyard Hotel", location: "Alexandria", category: "Hotel",
    pricePerNight: 2200, rating: 4.2, imageUrl: photo("blue-courtyard-hotel"), featured: false,
    description: "A white hotel built around a deep blue pool, close to the gardens of Montaza. Breakfast is served outside on the terrace most of the year.",
    amenities: ["Free Wi-Fi", "Pool", "Breakfast", "Restaurant", "Parking"]
  },
  {
    name: "Luxor Teak Guesthouse", location: "Luxor", category: "Guesthouse",
    pricePerNight: 950, rating: 4.8, imageUrl: photo("luxor-teak-guesthouse"), featured: false,
    description: "Six warm wooden rooms on the west bank, run by a local family who can help with bicycles and temple visits. Home-cooked dinner on request.",
    amenities: ["Free Wi-Fi", "Breakfast", "Garden", "Bicycles"]
  },
  {
    name: "Ras Sudr Beach House", location: "Ras Sudr", category: "Guesthouse",
    pricePerNight: 1800, rating: 4.1, imageUrl: photo("ras-sudr-beach-house"), featured: false,
    description: "A simple beach house with a thatched roof, set right on the sand. Popular with kite surfers in spring and very quiet for the rest of the year.",
    amenities: ["Private beach", "Kitchen", "Barbecue", "Parking"]
  }
];

const guest = (number) => "assets/images/reviews/guest-" + number + ".jpg";

// sample reviews (not real customers)
const reviews = [
  { guestName: "Farida", photo: guest(1), reviewsCount: 8, rating: 5, monthsAgo: 1, comment: "I compared five places in one evening and sent my request before going to bed." },
  { guestName: "Tarek", photo: guest(2), reviewsCount: 14, rating: 5, monthsAgo: 2, comment: "The photos were honest. The room looked exactly like the page we booked from." },
  { guestName: "Laila", photo: guest(3), reviewsCount: 5, rating: 5, monthsAgo: 3, comment: "Filtering by city saved us a lot of time when we planned our trip to Dahab." },
  { guestName: "Hesham", photo: guest(4), reviewsCount: 11, rating: 5, monthsAgo: 4, comment: "Clear prices per night and a short form. Nothing complicated, and it worked." },
  { guestName: "Stephen", photo: guest(5), reviewsCount: 27, rating: 5, monthsAgo: 6, comment: "The service was impeccable, the amenities were top-notch and the bed was great." },
  { guestName: "Robert", photo: guest(6), reviewsCount: 27, rating: 5, monthsAgo: 6, comment: "The attention to detail in the rooms and the warm welcome made my stay special." },
  { guestName: "Nadine", photo: guest(7), reviewsCount: 6, rating: 5, monthsAgo: 8, comment: "We found a quiet guesthouse in Luxor that we would never have found alone." },
  { guestName: "Jana", photo: guest(8), reviewsCount: 9, rating: 5, monthsAgo: 10, comment: "A family villa with a pool, all the details on one page, and a very fast reply." }
];

module.exports = { stays, reviews };
