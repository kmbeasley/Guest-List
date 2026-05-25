// Keep track of which guest is selected (starts as none)
// If a guest is selected → show their details
// If no guest is selected → show the full guest list

import { useState } from "react";
import GuestDetails from "./guests/GuestDetails";
import GuestList from "./guests/GuestList";

export default function App() {
  // Store the selected guest's ID (null means no guest selected)
  const [guestId, setGuestId] = useState(null);

  return (
    <main>
      {/* If guestId exists, show details, otherwise show the list */}
      {guestId ? (
        <GuestDetails guestId={guestId} setGuestId={setGuestId} />
      ) : (
        <GuestList setGuestId={setGuestId} />
      )}
    </main>
  );
}
