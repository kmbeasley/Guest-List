// Receive the selected guest's ID as prop
// When the component loads fetch that guest's details from the API
// Waiting, show "Loading..."
// Once loaded, display the guest's name, email, phone, job, and bio
// Show a "Back" button that clears the selected guest

import { getGuest } from "../api/guests";
// make sure file is named guests.js
import { useState, useEffect } from "react";

export default function GuestDetails({ guestId, setGuestId }) {
  // Store the fetched guest object (null until data arrives)
  const [guest, setGuest] = useState(null);

  // Fetch the guest whenever guestId changes
  useEffect(() => {
    const syncGuest = async () => {
      const data = await getGuest(guestId);
      setGuest(data); // Save fetched guest to state
    };
    syncGuest();
  }, [guestId]);

  // Show loading message while data is being fetched
  if (!guest) return <p>Loading...</p>;

  // Display guest details once data is ready
  return (
    <article className="guest-details">
      <h1>{guest.name}</h1>
      <address>
        {guest.email}
        <br />
        {guest.phone}
      </address>
      <p>{guest.job}</p>
      <p>{guest.bio}</p>
      {/* Clicking Back sets guestId to null, returning to the list */}
      <button onClick={() => setGuestId(null)}>Back</button>
    </article>
  );
}
