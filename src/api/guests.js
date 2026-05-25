// Import the API URL
// getGuests fetch all guests from the API, return the array
// getGuest fetch one guest by ID from the API, return that guest

import { API } from "../constants";

// Fetch and return all guests
export async function getGuests() {
  try {
    const response = await fetch(API + "/guests");
    const result = await response.json();
    return result.data;
    // Array of all guests
  } catch (e) {
    console.error(e);
    return [];
    // Return empty array if something goes wrong
  }
}

// Fetch and return a single guest by their ID
export async function getGuest(id) {
  try {
    const response = await fetch(API + "/guests/" + id);
    const result = await response.json();
    return result.data; // Single guest object
  } catch (e) {
    console.error(e);
    return null; // Return null if something goes wrong
  }
}
