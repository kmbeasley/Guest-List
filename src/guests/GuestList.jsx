// When the component loads, fetch all guests from the API
// Store them in state
// When a row is clicked, update the selected guest ID

import { useState, useEffect } from "react";
import { getGuests } from "../api/guests";
// make sure file is named guests.js

export default function GuestList({ setGuestId }) {
  // Store the list of all guests
  const [guests, setGuests] = useState([]);

  // Fetch all guests once when the component first renders
  useEffect(() => {
    const syncGuests = async () => {
      const data = await getGuests();
      setGuests(data);
      // Save guest array to state
    };
    syncGuests();
  }, []);
  // Empty array = run once on mount

  return (
    <>
      <h1>Guest List</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {/* Loop through guests and render a row for each one */}
          {guests.map((guest) => (
            <tr key={guest.id} onClick={() => setGuestId(guest.id)}>
              <td>{guest.name}</td>
              <td>{guest.email}</td>
              <td>{guest.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Select a guest to see more details.</p>
    </>
  );
}
