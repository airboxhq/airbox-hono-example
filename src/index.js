import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { Airbox } from "@airboxhq/api";

const client = new Airbox(process.env.WHATSAPP_API_KEY);
const app = new Hono();

app.post("/send-text", async (c) => {
  const { data, error } = await client.messages.send({
    to: "+77011234567",
    channel: "whatsapp",
    type: "text",
    text: {
      body: "Hello! Your order #1042 is ready, and you can pick it up today until 8 pm.",
    },
  }, { idempotencyKey: "order-1042" });

  if (error) {
    throw new Error(`${error.code}: ${error.message} (${error.requestId})`);
  }

  return c.json(data);
});

serve({ fetch: app.fetch, port: 3000 });
