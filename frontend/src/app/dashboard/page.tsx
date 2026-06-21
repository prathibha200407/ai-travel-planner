"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
const [email, setEmail] = useState("");
const [trips, setTrips] = useState<any[]>([]);
const [search, setSearch] = useState("");
useEffect(() => {
const userEmail = localStorage.getItem("email");


if (userEmail) {
  setEmail(userEmail);
}

fetchTrips();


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
    setTrips(data.trips);
  }
} catch (error) {
  console.error(error);
}


};




const deleteTrip = async (id: string) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://localhost:5000/api/trips/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (data.success) {
      fetchTrips();
    }
  } catch (error) {
    console.error(error);
  }
};



const editTrip = async (id: string) => {
  try {
    const newDestination = prompt(
      "Enter new destination:"
    );

    if (!newDestination) return;

    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://localhost:5000/api/trips/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          destination: newDestination,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      fetchTrips();
      alert("Trip updated successfully");
    }
  } catch (error) {
    console.error(error);
  }
};


const handleLogout = () => {
localStorage.removeItem("token");
localStorage.removeItem("email");


alert("Logged out successfully");
window.location.href = "/login";


};

return ( <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100"> <nav className="border-b bg-white/80 backdrop-blur-lg"> <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"> <h1 className="text-3xl font-bold text-blue-600">
✈ AI Travel Planner </h1>

```
      <button
        onClick={handleLogout}
        className="rounded-xl bg-red-500 px-5 py-2 font-medium text-white hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  </nav>

  <div className="mx-auto max-w-6xl px-6 py-16">
    <div className="rounded-3xl bg-white p-10 shadow-2xl">
      <h1 className="mb-4 text-5xl font-bold text-blue-600">
        Dashboard
      </h1>

      <p className="mb-10 text-lg text-gray-600">
        Welcome back to your AI Travel Planner
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-blue-50 p-6 shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-500">
            Logged In User
          </h3>

          <p className="text-xl font-bold text-blue-600">
            {email || "Guest"}
          </p>
        </div>

        <div className="rounded-2xl bg-green-50 p-6 shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-500">
            Login Status
          </h3>

          <p className="text-xl font-bold text-green-600">
            Active
          </p>
        </div>

        <div className="rounded-2xl bg-purple-50 p-6 shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-500">
            Trips Planned
          </h3>

          <p className="text-xl font-bold text-purple-600">
            {trips.length}
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="mb-6 text-3xl font-bold">
          My Trips
        </h2>

        <input
  type="text"
  placeholder="Search trips..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="mb-6 w-full rounded-xl border p-3"
/>

{trips.length === 0 ? (
  <p className="text-gray-500">
    No trips created yet.
  </p>
) : (
  <div className="grid gap-4">
    {trips
      .filter((trip: any) =>
        trip.destination
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .map((trip: any) => (
        <div
          key={trip._id}
          className="rounded-2xl border p-5 shadow"
        >
          <h3 className="text-xl font-bold text-blue-600">
            {trip.destination}
          </h3>

          <p>Days: {trip.days}</p>

          <p>Budget: {trip.budgetType}</p>

          <p>
            Interests: {trip.interests?.join(", ")}
          </p>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => deleteTrip(trip._id)}
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Delete Trip
            </button>

            <button
              onClick={() => editTrip(trip._id)}
              className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Edit Trip
            </button>
          </div>
        </div>
      ))}
  </div>
)}

        <div className="mt-10">
          <a
            href="/"
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Plan New Trip
          </a>
        </div>
      </div>
    </div>
  </div>
</div>
);
}
