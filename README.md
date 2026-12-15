# Telegram Testing Bot

A small echo bot for testing Telegram webhooks: it sends every text message it receives back to the same chat and logs the full update.

It is written in JavaScript for [Deno](https://deno.com/), has no dependencies, and runs on [Netlify Edge Functions](https://docs.netlify.com/edge-functions/overview/).

## Run locally

You need [Deno](https://deno.com/) 2 or later and a bot token from [@BotFather](https://t.me/BotFather).

1. Clone the repository:

   ```bash
   git clone https://github.com/telegramming/testing-bot.git
   cd testing-bot
   ```

2. Create the `.env` file and fill in your values (see [Configuration](#configuration)):

   ```bash
   cp .env.example .env
   ```

3. Start the server on `http://localhost:8000`. It restarts when the code changes:

   ```bash
   deno task dev
   ```

4. Send a test update, with your own chat ID:

   ```bash
   curl -X POST http://localhost:8000/ \
     -H "Content-Type: application/json" \
     -d '{"message": {"chat": {"id": 123456789}, "text": "Hello"}}'
   ```

   The bot sends `Hello` to the chat.

## Configuration

| Variable | Required | Description |
| --- | --- | --- |
| `API_KEY` | Yes | Bot token with the `bot` prefix, for example `bot123456789:ABC...` |
| `API_URL` | No | Telegram Bot API base URL. Default: `https://api.telegram.org` |

## Webhook

The bot accepts Telegram updates on any path and responds with JSON:

| Status | Body | Meaning |
| --- | --- | --- |
| `200` | `{"message": "Hello, World!"}` | The update was accepted |
| `400` | `{"error": "..."}` | The body is not valid JSON, or has no `message` or `message.chat` |

`200` does not mean the reply was delivered: the bot responds without waiting for Telegram. If a reply does not arrive, check the logs.

The endpoint does not check who sends the request, and the logs contain full message contents. Use this bot for testing only.

## Deploy to Netlify

1. Import the repository in Netlify. The edge function and its route are already set in `netlify.toml`, and no build command is needed.
2. Add the variables from [Configuration](#configuration) to the site's environment variables, then redeploy.
3. Connect the bot to the site. Telegram needs a public HTTPS address, so this does not work with `localhost`:

   ```bash
   curl "https://api.telegram.org/bot<token>/setWebhook" \
     -d "url=https://<your-site>.netlify.app/"
   ```

4. Send a message to the bot. If it does not reply, check `https://api.telegram.org/bot<token>/getWebhookInfo`.

## Project structure

```
src/
├── main.js        Local server (Netlify does not use it)
├── config.js      Environment variables
├── handlers/      Webhook handler, deployed as an edge function
├── lib/           HTTP responses
└── telegram/      Telegram API client
```

## License

MIT
