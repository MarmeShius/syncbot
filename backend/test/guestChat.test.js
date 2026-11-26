import assert from "node:assert/strict";
import { after, test } from "node:test";
import request from "supertest";

process.env.NODE_ENV = "test";
process.env.MONGO_URI = "";
process.env.ALLOW_IN_MEMORY_AUTH = "true";
process.env.OPENROUTER_API_KEY = "guest-chat-test-key";
process.env.CLIENT_URLS = "https://support.example.com,https://nexora.example.com";

const { app, start } = await import("../src/server.js");
await start();

const originalFetch = globalThis.fetch;
let providerRequest;
globalThis.fetch = async (_url, options) => {
  providerRequest = JSON.parse(options.body);
  return {
    ok: true,
    status: 200,
    json: async () => ({ choices: [{ message: { content: "Nexora builds software products and web experiences." } }] }),
  };
};

after(() => { globalThis.fetch = originalFetch; });

test("guest chat answers a general Nexora question without authentication", async () => {
  const response = await request(app)
    .post("/api/ai/guest-chat")
    .send({ message: "What services does Nexora offer?" });

  assert.equal(response.status, 200);
  assert.equal(response.body.reply, "Nexora builds software products and web experiences.");
  assert.deepEqual(response.body.sources, []);
  assert.equal(response.body.mode, "guest-ai");
  assert.match(providerRequest.messages[0].content, /Nexora Technologies/);
  assert.match(providerRequest.messages[0].content, /Faisalabad, Pakistan/);
  assert.match(providerRequest.messages[0].content, /03035862728/);
  assert.match(providerRequest.messages[0].content, /eng\.maryamshah@gmail\.com/);
  assert.match(providerRequest.messages[0].content, /each item on its own Markdown bullet line/);
  assert.match(providerRequest.messages[0].content, /Use bold emphasis for important labels, email addresses, and phone numbers/);
  assert.match(providerRequest.messages[0].content, /few relevant emojis/);
  assert.match(providerRequest.messages[0].content, /Do not guess or invent company facts/);
  assert.doesNotMatch(providerRequest.messages[0].content, /Lahore|111 000 000|hello@nexora-tech\.com/);
  assert.equal(providerRequest.messages[1].content, "What services does Nexora offer?");
});

test("guest chat rejects invalid and oversized questions", async () => {
  assert.equal((await request(app).post("/api/ai/guest-chat").send({ message: " " })).status, 400);
  assert.equal((await request(app).post("/api/ai/guest-chat").send({ message: "x".repeat(1001) })).status, 400);
});

test("CORS allows two deployed frontends at the same time", async () => {
  for (const origin of ["https://support.example.com", "https://nexora.example.com"]) {
    const response = await request(app)
      .options("/api/ai/guest-chat")
      .set("Origin", origin)
      .set("Access-Control-Request-Method", "POST")
      .set("Access-Control-Request-Headers", "content-type");
    assert.equal(response.status, 204);
    assert.equal(response.headers["access-control-allow-origin"], origin);
  }
});

test("existing chat and protected support routes still require authentication", async () => {
  assert.equal((await request(app).post("/api/ai/chat").send({ message: "Hello" })).status, 401);
  assert.equal((await request(app).post("/api/ai/ticket-intake").send({ messages: [{ role: "user", content: "I have an issue" }] })).status, 401);
  assert.equal((await request(app).post("/api/tickets").send({ subject: "Guest", description: "No account" })).status, 401);
  assert.equal((await request(app).get("/api/tickets")).status, 401);
});

test("registered customer can sign in and create a ticket; another customer cannot read it", async () => {
  const username = `guest_flow_${Date.now()}`;
  const registration = await request(app).post("/api/auth/register").send({
    name: "Guest Flow Customer",
    username,
    email: `${username}@example.com`,
    password: "Customer123!",
  });
  assert.equal(registration.status, 201);

  const login = await request(app).post("/api/auth/login").send({
    identifier: username,
    password: "Customer123!",
  });
  assert.equal(login.status, 200);

  const created = await request(app).post("/api/tickets")
    .set("Authorization", `Bearer ${login.body.token}`)
    .send({
      subject: "Support from Nexora site",
      description: "I need help configuring a web application integration.",
      category: "Technical Issue",
      priority: "Medium",
      contact: login.body.user.email,
      attachments: [],
    });
  assert.equal(created.status, 201);

  const other = await request(app).post("/api/auth/register").send({
    name: "Different Customer",
    username: `${username}_other`,
    email: `${username}_other@example.com`,
    password: "Customer123!",
  });
  assert.equal(other.status, 201);
  const privateTicket = await request(app).get(`/api/tickets/${created.body.ticket.id}`)
    .set("Authorization", `Bearer ${other.body.token}`);
  assert.equal(privateTicket.status, 403);
});
