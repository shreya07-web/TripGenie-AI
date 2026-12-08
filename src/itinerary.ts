
export interface TripDetails {
  destination: string
  days: number
  travellers: number
  budget: number
  interests: string[]
}

export interface DailyPlan {
  day: number
  title: string
  activities: string[]
  estimatedCost: number
}

export interface ItineraryResult {
  affordable: boolean
  estimatedTotal: number
  costPerPerson: number
  dailyPlans: DailyPlan[]
  message: string
}

// Illustrative estimates in INR per person per day
const destinationCosts: Record<string, number> = {
  goa: 2800,
  manali: 2500,
  bengaluru: 2200,
  bangalore: 2200,
  mysuru: 2000,
  mysore: 2000,
  ooty: 2300,
  jaipur: 2000,
  mumbai: 3000,
  delhi: 2500,
  kerala: 2700,
  hyderabad: 2200,
  chennai: 2300,
  coorg: 2400,
  kashmir: 3500,
  srinagar: 3500,
  shimla: 2600,
  rishikesh: 2200,
  agra: 1800,
  varanasi: 1900,
  andaman: 4000,
  darjeeling: 2500,
  kolkata: 2000,
  pune: 2300,
  udaipur: 2500,

  dubai: 8000,
  singapore: 7500,
  bangkok: 4500,
  thailand: 4500,
  "kuala lumpur": 4500,
  malaysia: 4500,
  bali: 5000,
  indonesia: 5000,
  london: 12000,
  paris: 11000,
  france: 11000,
  rome: 9500,
  italy: 9500,
  switzerland: 14000,
  zurich: 14000,
  "new york": 15000,
  usa: 13000,
  tokyo: 10000,
  japan: 10000,
  maldives: 12000,
  australia: 11000,
  sydney: 11000,
  canada: 11000,
  toronto: 11000,
  nepal: 4000,
  kathmandu: 4000,
  srilanka: 4500,
  "sri lanka": 4500,
  vietnam: 4000,
  "ho chi minh": 4000,
}

// Curated tourist attractions by destination
const destinationPlaces: Record<string, string[]> = {
  mysuru: [
    "Mysore Palace",
    "Devaraja Market",
    "Jaganmohan Palace Art Gallery",
    "Chamundi Hills",
    "Brindavan Gardens",
    "St. Philomena's Church",
    "Mysore Zoo",
    "Karanji Lake",
    "Railway Museum",
  ],
  mysore: [
    "Mysore Palace",
    "Devaraja Market",
    "Jaganmohan Palace Art Gallery",
    "Chamundi Hills",
    "Brindavan Gardens",
    "St. Philomena's Church",
    "Mysore Zoo",
    "Karanji Lake",
    "Railway Museum",
  ],
  goa: [
    "Baga Beach",
    "Calangute Beach",
    "Fort Aguada",
    "Basilica of Bom Jesus",
    "Anjuna Beach",
    "Chapora Fort",
    "Dudhsagar Falls",
    "Colva Beach",
    "Fontainhas",
  ],
  manali: [
    "Hadimba Devi Temple",
    "Mall Road",
    "Solang Valley",
    "Atal Tunnel",
    "Old Manali",
    "Vashisht Hot Springs",
    "Jogini Waterfall",
    "Naggar Castle",
    "Rohtang Pass",
  ],
  bengaluru: [
    "Lalbagh Botanical Garden",
    "Bangalore Palace",
    "Cubbon Park",
    "ISKCON Temple",
    "Vidhana Soudha",
    "Tipu Sultan's Summer Palace",
    "Bannerghatta Biological Park",
    "Ulsoor Lake",
    "Commercial Street",
  ],
  bangalore: [
    "Lalbagh Botanical Garden",
    "Bangalore Palace",
    "Cubbon Park",
    "ISKCON Temple",
    "Vidhana Soudha",
    "Tipu Sultan's Summer Palace",
    "Bannerghatta Biological Park",
    "Ulsoor Lake",
    "Commercial Street",
  ],
  ooty: [
    "Ooty Lake",
    "Government Botanical Garden",
    "Doddabetta Peak",
    "Rose Garden",
    "Pykara Falls",
    "Pine Forest",
    "Nilgiri Mountain Railway",
    "Avalanche Lake",
    "Tea Factory",
  ],
  jaipur: [
    "Amber Fort",
    "Hawa Mahal",
    "City Palace",
    "Jantar Mantar",
    "Jal Mahal",
    "Nahargarh Fort",
    "Albert Hall Museum",
    "Patrika Gate",
    "Birla Mandir",
  ],
  mumbai: [
    "Gateway of India",
    "Marine Drive",
    "Chhatrapati Shivaji Maharaj Terminus",
    "Elephanta Caves",
    "Juhu Beach",
    "Siddhivinayak Temple",
    "Haji Ali Dargah",
    "Bandra-Worli Sea Link",
    "Sanjay Gandhi National Park",
  ],
  delhi: [
    "India Gate",
    "Red Fort",
    "Qutub Minar",
    "Humayun's Tomb",
    "Lotus Temple",
    "Akshardham Temple",
    "Jama Masjid",
    "National Museum",
    "Lodhi Garden",
  ],
  dubai: [
    "Burj Khalifa",
    "Dubai Mall",
    "Dubai Fountain",
    "Palm Jumeirah",
    "Museum of the Future",
    "Dubai Marina",
    "Jumeirah Beach",
    "Gold Souk",
    "Dubai Frame",
  ],
  singapore: [
    "Gardens by the Bay",
    "Marina Bay Sands",
    "Merlion Park",
    "Sentosa Island",
    "Universal Studios Singapore",
    "Singapore Flyer",
    "Chinatown",
    "Little India",
    "Singapore Botanic Gardens",
  ],
  bangkok: [
    "Grand Palace",
    "Wat Arun",
    "Wat Pho",
    "Chatuchak Market",
    "ICONSIAM",
    "Jim Thompson House",
    "Khao San Road",
    "Lumphini Park",
    "Asiatique The Riverfront",
  ],
  paris: [
    "Eiffel Tower",
    "Louvre Museum",
    "Notre-Dame Cathedral",
    "Arc de Triomphe",
    "Champs-Élysées",
    "Montmartre",
    "Sacré-Cœur Basilica",
    "Musée d'Orsay",
    "Luxembourg Gardens",
  ],
  london: [
    "Big Ben",
    "Tower of London",
    "Buckingham Palace",
    "London Eye",
    "British Museum",
    "Tower Bridge",
    "Hyde Park",
    "Trafalgar Square",
    "Westminster Abbey",
  ],
  tokyo: [
    "Senso-ji Temple",
    "Tokyo Skytree",
    "Shibuya Crossing",
    "Meiji Jingu Shrine",
    "Tokyo Tower",
    "Ueno Park",
    "Shinjuku Gyoen",
    "Akihabara",
    "Imperial Palace",
  ],
  bali: [
    "Uluwatu Temple",
    "Tanah Lot Temple",
    "Ubud Monkey Forest",
    "Tegallalang Rice Terraces",
    "Kuta Beach",
    "Nusa Penida",
    "Tirta Empul Temple",
    "Seminyak Beach",
    "Mount Batur",
  ],
}

// Find a known destination using its name or a common alias
function findDestinationKey(destination: string): string | undefined {
  const place = destination.toLowerCase().trim()

  const aliases: Record<string, string> = {
    mysore: "mysuru",
    bangalore: "bengaluru",
  }

  if (destinationPlaces[place]) return place
  if (aliases[place]) return aliases[place]

  return Object.keys(destinationPlaces).find(
    key => place.includes(key)
  )
}

function getDailyCost(destination: string): number {
  const place = destination.toLowerCase().trim()

  for (const [name, cost] of Object.entries(destinationCosts)) {
    if (place === name || place.includes(name)) {
      return cost
    }
  }

  const internationalCountries = [
    "uae",
    "united arab emirates",
    "qatar",
    "saudi arabia",
    "germany",
    "spain",
    "netherlands",
    "portugal",
    "south korea",
    "china",
    "new zealand",
    "turkey",
    "egypt",
    "south africa",
    "brazil",
    "mexico",
    "united states",
    "united kingdom",
    "uk",
  ]

  if (
    internationalCountries.some(country =>
      place.includes(country)
    )
  ) {
    return 8000
  }

  return 2500
}

export function generateItinerary(
  trip: TripDetails
): ItineraryResult {
  const { destination, days, travellers, budget } = trip

  const dailyPerPerson = getDailyCost(destination)

  const estimatedTotal =
    dailyPerPerson * days * travellers

  const costPerPerson = dailyPerPerson * days

  const affordable = estimatedTotal <= budget

  const destinationKey = findDestinationKey(destination)
  const places = destinationKey
    ? destinationPlaces[destinationKey]
    : []

  // Distribute up to three different places per day
  const dailyPlans: DailyPlan[] = Array.from(
    { length: days },
    (_, index) => ({
      day: index + 1,
      title: destinationKey
        ? `Explore ${destination} - Day ${index + 1}`
        : `Discover ${destination} - Day ${index + 1}`,
      activities: places.slice(index * 3, index * 3 + 3),
      estimatedCost: dailyPerPerson * travellers,
    })
  )

  return {
    affordable,
    estimatedTotal,
    costPerPerson,
    dailyPlans: affordable ? dailyPlans : [],
    message: affordable
      ? "Your estimated trip cost fits within your budget!"
      : "Your budget is insufficient for this estimated plan. Try increasing your budget or reducing the trip duration.",
  }
}
