import { getResponse } from "../lib/http.js";
import { sendMessage } from "../telegram/client.js";

export default async function handler(req) {
  const body = await req.json().catch(() => ({}));
  console.log("Method:", req.method, "URL:", req.url, "body:", body);

  const errorResponse = validateBody(body);
  if (errorResponse) return errorResponse;

  sendEcho(body.message);

  return getResponse(200, { message: "Hello, World!" });
}

// Returns an error response, or null if the request is valid.
function validateBody(body) {
  if (!body) return getResponse(400, { error: "No body provided" });
  if (!body.message) return getResponse(400, { error: "No message provided" });
  if (!body.message.chat) return getResponse(400, { error: "No chat provided" });
  return null;
}

// Sends in the background: the response does not wait for Telegram.
function sendEcho({ chat, text }) {
  sendMessage({ chat_id: chat.id, text })
    .then((result) => console.log("result:", result))
    .catch((err) => console.error(err));
}
