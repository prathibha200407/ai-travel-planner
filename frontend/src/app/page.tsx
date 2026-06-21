"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budgetType, setBudgetType] = useState("Medium");
  const [interests, setInterests] = useState("");

  const [trip, setTrip] = useState<any>(null);
  const [savedTrips, setSavedTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const destinations = [
    {
      name: "Tokyo",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    },
    {
      name: "Paris",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    },
    {
      name: "Bali",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    },
    {
      name: "Dubai",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    },
  ];

  const generateTrip = async () => {
  try {
    if (!destination) {
      alert("Please enter destination");
      return;
    }

    if (!days || Number(days) <= 0) {
      alert("Please enter number of days");
      return;
    }

    setLoading(true);

    const token = localStorage.getItem("token");

const response = await fetch(
  "http://localhost:5000/api/trips/create",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
        body: JSON.stringify({
          destination,
          days: Number(days),
          budgetType,
          interests: interests
            .split(",")
            .map((item) => item.trim()),
        }),
      }
    );

const data = await response.json();

console.log("API Response:", data);

if (data.success) {
  console.log("TRIP OBJECT");
  console.log(data.result);

  setTrip(data.result);
}

} catch (error) {
  console.error("FULL ERROR:", error);
  alert("Unable to generate trip right now. Please try again.");
} finally {
  setLoading(false);
}
};

useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    setIsLoggedIn(true);
    fetchTrips();
  }
}, []);

const fetchTrips = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/trips",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (data.success) {
      setSavedTrips(data.trips);
    }
  } catch (error) {
    console.error(error);
  }
};

return (
    <main className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl md:text-3xl font-bold text-blue-600">
            ✈ AI Travel Planner
          </h1>

          <div className="flex gap-3">
  {isLoggedIn ? (
    <a
      href="/dashboard"
      className="rounded-xl bg-blue-600 px-5 py-2 text-white"
    >
      Dashboard
    </a>
  ) : (
    <>
      <a
        href="/login"
        className="rounded-xl px-5 py-2 text-gray-700 hover:bg-gray-100"
      >
        Login
      </a>

      <a
        href="/register"
        className="rounded-xl bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Register
      </a>
    </>
  )}
</div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              AI Powered Travel Planning
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 lg:text-6xl">
              Plan Amazing Trips
              <span className="block text-blue-600">
                In Seconds With AI
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Generate personalized itineraries, estimate travel budgets,
              discover hotels, and create unforgettable adventures.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200"
            alt="Travel"
            className="h-[250px] sm:h-[350px] lg:h-[500px] w-full rounded-3xl object-cover shadow-2xl"
          />
        </div>

        {/* Form */}
        <div className="mx-auto mt-16 max-w-5xl rounded-3xl bg-white p-5 md:p-8 shadow-2xl">
          <div className="grid gap-5 md:grid-cols-2">
            <input
              type="text"
              placeholder="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="rounded-xl border p-4"
            />

            <input
              type="number"
              placeholder="Number of Days"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="rounded-xl border p-4"
            />

            <select
              value={budgetType}
              onChange={(e) => setBudgetType(e.target.value)}
              className="rounded-xl border p-4"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <input
              type="text"
              placeholder="Food, Culture, Adventure"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              className="rounded-xl border p-4"
            />
          </div>

          <button
            onClick={generateTrip}
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white hover:bg-blue-700"
          >
            {loading ? "Generating..." : "Generate Trip"}
          </button>
        </div>
      </section>

{/* Results */}
{trip && (
  <section className="mx-auto max-w-6xl px-6 pb-20">
    <div className="rounded-3xl bg-white p-8 shadow-2xl">

      <div className="mb-10 text-center">
        <h2 className="text-5xl font-bold text-blue-600">
          ✈ {trip.destination} Trip Plan
        </h2>

        <p className="mt-3 text-gray-500">
          AI Generated Travel Plan
        </p>
      </div>

{/* Itinerary */}
<div className="mb-12">
  <h3 className="mb-6 text-3xl font-bold">
    🗓️ Daily Itinerary
  </h3>

  <div className="grid gap-6">
    {trip.itinerary?.map((day: any, index: number) => (
      <div
        key={index}
        className="rounded-2xl border border-blue-100 bg-blue-50 p-6 shadow-md"
      >
        <h4 className="text-xl font-bold text-blue-600">
  Day {day.day}
</h4>

        <p className="mb-4 font-semibold text-gray-700">
          Theme: {day.theme}
        </p>

        <div className="space-y-4">

          <div className="rounded-xl bg-white p-4 shadow">
            <p className="font-bold text-blue-600">
              🕒 Morning
            </p>
            <p>{day.morning?.activity}</p>
            <p className="mt-2 text-sm text-gray-600">
              🍔 {day.morning?.food_suggestion}
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 shadow">
            <p className="font-bold text-blue-600">
              🕒 Afternoon
            </p>
            <p>{day.afternoon?.activity}</p>
            <p className="mt-2 text-sm text-gray-600">
              🍔 {day.afternoon?.food_suggestion}
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 shadow">
            <p className="font-bold text-blue-600">
              🕒 Evening
            </p>
            <p>{day.evening?.activity}</p>
            <p className="mt-2 text-sm text-gray-600">
              🍔 {day.evening?.food_suggestion}
            </p>
          </div>

        </div>
      </div>
    ))}
  </div>
</div>


{/* Budget */}
<div className="mb-12">
  <h3 className="mb-6 text-3xl font-bold">
    💰 Estimated Budget
  </h3>

  <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">

    <p className="text-2xl font-bold">
      {trip.estimated_budget?.grand_total}
    </p>

    <p className="mt-3">
      {trip.estimated_budget?.notes}
    </p>

    <div className="mt-6 grid gap-4 md:grid-cols-2">

      <div>
        <h4 className="font-bold">🏨 Accommodation</h4>
        <p>{trip.estimated_budget?.accommodation}</p>
      </div>

      <div>
        <h4 className="font-bold">🍔 Food</h4>
        <p>{trip.estimated_budget?.food}</p>
      </div>

      <div>
        <h4 className="font-bold">🚇 Transportation</h4>
        <p>{trip.estimated_budget?.transport}</p>
      </div>

      <div>
        <h4 className="font-bold">🎟 Activities</h4>
        <p>{trip.estimated_budget?.activities}</p>
      </div>

      <div>
        <h4 className="font-bold">💵 Miscellaneous</h4>
        <p>{trip.estimated_budget?.miscellaneous}</p>
      </div>

    </div>
  </div>
</div>

      {/* Hotels */}
      <div>
        <h3 className="mb-6 text-3xl font-bold">
          🏨 Recommended Hotels
        </h3>

        <div className="grid gap-6 md:grid-cols-3">
          {trip.hotel_recommendations?.map(
            (hotel: any, index: number) => (
              <div
                key={index}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg"
              >
                <h4 className="text-xl font-bold">
                  {hotel.name}
                </h4>

                <p className="mt-2 text-blue-600">
                  {hotel.area}
                </p>

                <p className="mt-3 text-sm text-gray-600">
                  {hotel.description}
                </p>

                <p className="mt-3 font-semibold">
                  {hotel.price_range_per_night}
                </p>
              </div>
            )
          )}
        </div>
      </div>

    </div>
  </section>
)}










      {/* Destinations */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-14 text-center text-3xl md:text-5xl font-bold">
          Popular Destinations
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <div
              key={place.name}
              className="overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              <img
                src={place.image}
                alt={place.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-2xl font-bold">
                  {place.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}