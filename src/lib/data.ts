export type Destination = {
  slug: string;
  name: string;
  region: string;
  summary: string;
  description: string;
  image: string;
  activities: string[];
  bestTime: string;
  duration: string;
  price: string;
};

export type TourPackage = {
  slug: string;
  title: string;
  destinations: string[];
  duration: string;
  category: string;
  price: string;
  summary: string;
  image: string;
  itinerary: { day: string; title: string; description: string }[];
};

export const destinations: Destination[] = [
  {
    slug: "serengeti",
    name: "Serengeti",
    region: "Northern Tanzania",
    summary: "Endless plains, iconic wildlife and the great migration.",
    description: "The Serengeti is Tanzania's best-known wilderness, where vast grasslands support extraordinary concentrations of wildlife and one of nature's greatest migrations.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=85",
    activities: ["Game drives", "Balloon safari", "Wildlife photography"],
    bestTime: "June to October; January to March",
    duration: "3–7 days",
    price: "Request a quote",
  },
  {
    slug: "ngorongoro",
    name: "Ngorongoro",
    region: "Northern Tanzania",
    summary: "A spectacular crater with remarkable wildlife diversity.",
    description: "The Ngorongoro Conservation Area surrounds a dramatic collapsed volcanic caldera, combining exceptional wildlife viewing with deep cultural and archaeological history.",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=85",
    activities: ["Crater tour", "Cultural visit", "Birdwatching"],
    bestTime: "June to October",
    duration: "1–3 days",
    price: "Request a quote",
  },
  {
    slug: "tarangire",
    name: "Tarangire",
    region: "Northern Tanzania",
    summary: "Ancient baobabs and large elephant herds.",
    description: "Tarangire is known for its striking baobabs, seasonal river, elephant herds and relaxed safari atmosphere, especially during the dry season.",
    image: "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1600&q=85",
    activities: ["Game drives", "Birdwatching", "Walking safari"],
    bestTime: "June to October",
    duration: "1–3 days",
    price: "Request a quote",
  },
  {
    slug: "kilimanjaro",
    name: "Kilimanjaro",
    region: "Kilimanjaro Region",
    summary: "Africa's highest mountain and a life-changing climb.",
    description: "Rising above the surrounding plains, Mount Kilimanjaro offers several routes through changing ecosystems to the Roof of Africa.",
    image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1600&q=85",
    activities: ["Trekking", "Photography", "Summit ascent"],
    bestTime: "January to March; June to October",
    duration: "7–9 days",
    price: "Request a quote",
  },
  {
    slug: "zanzibar",
    name: "Zanzibar",
    region: "Zanzibar Archipelago",
    summary: "White-sand beaches, spice gardens and Swahili heritage.",
    description: "Zanzibar combines turquoise Indian Ocean water, historic Stone Town, spice farms and relaxed island culture.",
    image: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=1600&q=85",
    activities: ["Beach escapes", "Stone Town", "Spice tour"],
    bestTime: "June to October; December to February",
    duration: "3–7 days",
    price: "Request a quote",
  },
  {
    slug: "materuni",
    name: "Materuni",
    region: "Kilimanjaro Region",
    summary: "Waterfalls, coffee culture and village life near Moshi.",
    description: "Materuni offers lush foothill scenery, a refreshing waterfall and opportunities to learn about local coffee traditions with the community.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85",
    activities: ["Waterfall hike", "Coffee tour", "Village experience"],
    bestTime: "June to October",
    duration: "1 day",
    price: "Request a quote",
  },
];

export const tours: TourPackage[] = [
  {
    slug: "classic-northern-circuit",
    title: "Classic Northern Safari",
    destinations: ["Tarangire", "Serengeti", "Ngorongoro"],
    duration: "7 days",
    category: "Wildlife safari",
    price: "Request a quote",
    summary: "A complete introduction to Tanzania's celebrated northern wildlife circuit.",
    image: "https://images.unsplash.com/photo-1518877593221-1f28583780b4?auto=format&fit=crop&w=1400&q=85",
    itinerary: [
      { day: "Days 1–2", title: "Tarangire", description: "Discover baobab landscapes and abundant wildlife." },
      { day: "Days 3–5", title: "Serengeti", description: "Enjoy extended game drives across the iconic plains." },
      { day: "Days 6–7", title: "Ngorongoro", description: "Explore the crater before a gentle return journey." },
    ],
  },
  {
    slug: "kilimanjaro-machame",
    title: "Machame Route Climb",
    destinations: ["Kilimanjaro"],
    duration: "7 days",
    category: "Kilimanjaro",
    price: "Request a quote",
    summary: "A scenic Kilimanjaro route with varied landscapes and acclimatisation.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    itinerary: [
      { day: "Days 1–2", title: "Rainforest to Shira", description: "Begin the ascent through montane forest." },
      { day: "Days 3–5", title: "Higher slopes", description: "Traverse rocky landscapes and acclimatise gradually." },
      { day: "Days 6–7", title: "Summit & descent", description: "Make the summit attempt and descend safely." },
    ],
  },
  {
    slug: "zanzibar-beach-holiday",
    title: "Zanzibar Beach Escape",
    destinations: ["Zanzibar"],
    duration: "6 days",
    category: "Beach holiday",
    price: "Request a quote",
    summary: "An unhurried island escape with culture, spice and turquoise water.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85",
    itinerary: [
      { day: "Day 1", title: "Stone Town", description: "Arrive and explore Zanzibar's historic heart." },
      { day: "Days 2–3", title: "Spice & coast", description: "Visit a spice farm and relax beside the Indian Ocean." },
      { day: "Days 4–6", title: "Beach time", description: "Enjoy flexible island experiences and departure arrangements." },
    ],
  },
  {
    slug: "materuni-day-experience",
    title: "Materuni Falls & Coffee",
    destinations: ["Materuni"],
    duration: "1 day",
    category: "Day trip",
    price: "Request a quote",
    summary: "A guided waterfall hike and community coffee experience near Moshi.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=85",
    itinerary: [
      { day: "Morning", title: "Village & coffee", description: "Meet hosts and learn traditional coffee-making." },
      { day: "Afternoon", title: "Waterfall hike", description: "Walk through the foothills to Materuni Falls." },
    ],
  },
];
