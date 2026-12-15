// Local server. On Netlify, the same route is declared in netlify.toml.
import webhook from "./handlers/webhook.js";

Deno.serve((req) => webhook(req));
