import { hotelsByCity } from "@/data/hotels";
import { foodByCity } from "@/data/food";
import { attractionsByCity } from "@/data/attractions";

const HOTEL_LEVELS = ["budget", "comfort", "luxury"];

const EXTRA_PER_PERSON_PER_DAY = 8; // sightseeing tickets + local transport estimate (USD)
const BUFFER_RATIO = 0.06; // small safety buffer against the total budget

function pickHotel(cityId, hotelLevel, perNightBudget) {
  const all = hotelsByCity(cityId);
  let levelIdx = HOTEL_LEVELS.indexOf(hotelLevel);
  if (levelIdx === -1) levelIdx = 1;

  let adjusted = false;
  let candidates = all.filter((h) => h.level === HOTEL_LEVELS[levelIdx]);
  let inBudget = candidates.filter((h) => h.pricePerNight <= perNightBudget * 1.15);

  while (inBudget.length === 0 && levelIdx > 0) {
    levelIdx -= 1;
    adjusted = true;
    candidates = all.filter((h) => h.level === HOTEL_LEVELS[levelIdx]);
    inBudget = candidates.filter((h) => h.pricePerNight <= perNightBudget * 1.15);
  }

  if (inBudget.length === 0) {
    adjusted = true;
    inBudget = [...all].sort((a, b) => a.pricePerNight - b.pricePerNight);
  }

  const sorted = [...inBudget].sort(
    (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
  );

  return {
    recommended: sorted[0] ?? null,
    alternatives: sorted.slice(1, 3),
    adjusted,
  };
}

function pickFoodPlaces(cityId, foodPreference) {
  const list = foodByCity(cityId).filter((f) =>
    f.suitableFor.includes(foodPreference)
  );
  return [...list].sort(
    (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount
  );
}

function buildItinerary(days, foodList, attractionList) {
  const morningSpots = attractionList.filter((a) => a.timeOfDay === "morning");
  const afternoonSpots = attractionList.filter((a) => a.timeOfDay === "afternoon");
  const eveningSpots = attractionList.filter((a) => a.timeOfDay === "evening");
  const lunchSpots = foodList.filter((f) => f.mealTypes.includes("lunch"));
  const dinnerSpots = foodList.filter((f) => f.mealTypes.includes("dinner"));

  const plan = [];
  for (let d = 1; d <= days; d += 1) {
    const morning = morningSpots.length
      ? morningSpots[(d - 1) % morningSpots.length]
      : null;
    const afternoon = afternoonSpots.length
      ? afternoonSpots[(d - 1) % afternoonSpots.length]
      : null;
    const eveningTip = eveningSpots.length
      ? eveningSpots[(d - 1) % eveningSpots.length]
      : null;
    const lunch = lunchSpots.length ? lunchSpots[(d - 1) % lunchSpots.length] : null;

    let dinnerPool = dinnerSpots.filter((f) => !lunch || f.id !== lunch.id);
    if (dinnerPool.length === 0) dinnerPool = dinnerSpots;
    const dinner = dinnerPool.length ? dinnerPool[(d - 1) % dinnerPool.length] : null;

    plan.push({ day: d, morning, afternoon, eveningTip, lunch, dinner });
  }
  return plan;
}

export function buildTripPlan({
  cityId,
  days,
  travelers,
  budget,
  foodPreference,
  hotelLevel,
}) {
  const safeDays = Math.max(1, Math.min(30, Number(days) || 1));
  const safeTravelers = Math.max(1, Math.min(20, Number(travelers) || 1));
  const safeBudget = Math.max(50, Number(budget) || 0);
  const rooms = Math.max(1, Math.ceil(safeTravelers / 2));

  const perNightBudgetGuess = (safeBudget * 0.45) / safeDays / rooms;
  const hotel = pickHotel(cityId, hotelLevel, perNightBudgetGuess);

  const foodList = pickFoodPlaces(cityId, foodPreference);
  const attractionList = attractionsByCity(cityId);
  const itinerary = buildItinerary(safeDays, foodList, attractionList);

  const hotelTotal = hotel.recommended
    ? hotel.recommended.pricePerNight * safeDays * rooms
    : 0;

  const foodTotal = itinerary.reduce((sum, day) => {
    const lunchPrice = day.lunch ? day.lunch.avgPrice : 0;
    const dinnerPrice = day.dinner ? day.dinner.avgPrice : 0;
    return sum + (lunchPrice + dinnerPrice) * safeTravelers;
  }, 0);

  const extraTotal = EXTRA_PER_PERSON_PER_DAY * safeDays * safeTravelers;
  const subtotal = hotelTotal + foodTotal + extraTotal;
  const bufferTotal = Math.round(subtotal * BUFFER_RATIO);
  const grandTotal = subtotal + bufferTotal;
  const remaining = safeBudget - grandTotal;

  return {
    cityId,
    days: safeDays,
    travelers: safeTravelers,
    rooms,
    budgetInput: safeBudget,
    hotel,
    foodTopPicks: foodList.slice(0, 6),
    itinerary,
    budget: {
      hotelTotal: Math.round(hotelTotal),
      foodTotal: Math.round(foodTotal),
      extraTotal: Math.round(extraTotal),
      bufferTotal,
      grandTotal: Math.round(grandTotal),
      remaining: Math.round(remaining),
      overBudget: remaining < 0,
    },
  };
}
