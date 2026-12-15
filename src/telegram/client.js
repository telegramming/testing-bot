import { API_KEY, API_URL } from "../config.js";

// Contains the bot token: do not log it.
const URI = `${API_URL}/${API_KEY}/sendMessage`;

export async function sendMessage(message) {
  try {
    const response = await fetch(URI, {
      method: "POST",
      body: JSON.stringify(message),
      headers: { "Content-Type": "application/json" },
    });

    const contentType = response.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      return await response.json();
    }
    return await response.text();
  } catch (error) {
    throw new Error(`HTTP request failed: ${error.message}`);
  }
}
