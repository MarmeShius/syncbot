import assert from "node:assert/strict";
import { after, test } from "node:test";
import { sendEmail } from "../src/services/emailService.js";

const originalFetch = globalThis.fetch;
process.env.NODE_ENV = "production";
process.env.RESEND_API_KEY = "test-resend-key";
process.env.EMAIL_FROM = "SyncBot <support@example.com>";

after(() => {
  globalThis.fetch = originalFetch;
  delete process.env.RESEND_API_KEY;
  delete process.env.EMAIL_FROM;
});

test("sends email through the Resend HTTPS API", async () => {
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    return new Response(JSON.stringify({ id: "email-test-id" }), { status: 200 });
  };

  const result = await sendEmail({
    to: "customer@example.com",
    subject: "Test email",
    html: "<p>Hello</p>",
    text: "Hello",
  });

  assert.equal(request.url, "https://api.resend.com/emails");
  assert.equal(request.options.method, "POST");
  assert.equal(request.options.headers.Authorization, "Bearer test-resend-key");
  assert.deepEqual(JSON.parse(request.options.body), {
    from: "SyncBot <support@example.com>",
    to: "customer@example.com",
    subject: "Test email",
    html: "<p>Hello</p>",
    text: "Hello",
  });
  assert.deepEqual(result, { messageId: "email-test-id", provider: "Resend" });
});

test("logs Resend API errors when email delivery is rejected", async () => {
  const loggedErrors = [];
  const originalError = console.error;
  console.error = (...args) => loggedErrors.push(args);
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ message: "Invalid API key" }), { status: 401 });

  try {
    const result = await sendEmail({
      to: "customer@example.com",
      subject: "Test email",
      html: "<p>Hello</p>",
    });

    assert.equal(result, null);
    assert.match(loggedErrors[0][1], /Resend API request failed \(401\): Invalid API key/);
  } finally {
    console.error = originalError;
  }
});
