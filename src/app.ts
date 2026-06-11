type Destination = {
  id: string;
  name: string;
  startingPrice: number;
  bestSeason: string;
  description: string;
  topAttractions: string[];
};

type PackageCategory = "Budget" | "Deluxe" | "Premium" | "Luxury";
type TravelType = "Family" | "Couple" | "Friends" | "Solo" | "Senior Citizen";

type TourPackage = {
  id: string;
  title: string;
  destination: string;
  duration: string;
  startingCity: "Delhi";
  price: number;
  category: PackageCategory;
  travelType: TravelType;
  rating: number;
  image: string;
  shortDescription: string;
  tags: string[];
};

type PlannerInput = {
  city: string;
  days: number;
  budget: number;
  adults: number;
  children: number;
  month: string;
  travelType: TravelType;
  destinationType: "Snow" | "Mountains" | "Adventure" | "Spiritual" | "Heritage" | "Luxury" | "Budget";
};

type PlannerSuggestion = {
  title: string;
  duration: string;
  cost: number;
  places: string;
  reason: string;
  itinerary: string[];
};

export function suggestTrip(input: PlannerInput): PlannerSuggestion {
  if (input.days <= 3) {
    return {
      title: input.destinationType === "Spiritual" ? "Rishikesh Weekend Trip" : "Shimla Budget Package",
      duration: "2 Nights / 3 Days",
      cost: Math.min(input.budget, 22000),
      places: "Shimla or Rishikesh",
      reason: "Short duration trips work best near Delhi.",
      itinerary: ["Drive from Delhi and check in", "Local sightseeing and experiences", "Return to Delhi"]
    };
  }

  if (input.destinationType === "Snow" && input.budget > 30000) {
    return {
      title: "Kashmir Family Tour",
      duration: "5 Nights / 6 Days",
      cost: 47500,
      places: "Srinagar, Gulmarg, Pahalgam",
      reason: "Kashmir is best for snow, mountains, and family sightseeing with this budget.",
      itinerary: ["Arrival in Srinagar", "Srinagar sightseeing", "Gulmarg day trip", "Transfer to Pahalgam", "Pahalgam sightseeing", "Departure"]
    };
  }

  if (input.destinationType === "Spiritual") {
    return {
      title: "Uttarakhand Spiritual Tour",
      duration: "4 Nights / 5 Days",
      cost: 32000,
      places: "Haridwar, Rishikesh, Mussoorie",
      reason: "Uttarakhand matches spiritual and family-friendly travel.",
      itinerary: ["Delhi to Haridwar", "Rishikesh and Ganga aarti", "Mussoorie transfer", "Local sightseeing", "Return"]
    };
  }

  return {
    title: "Customized North India Tour",
    duration: `${input.days} Days`,
    cost: Math.min(input.budget, 50000),
    places: "Kashmir, Manali, Shimla, Rajasthan, or Uttarakhand",
    reason: "A custom package will best match the travel preferences.",
    itinerary: ["Consultation", "Route planning", "Sightseeing", "Leisure", "Return"]
  };
}
