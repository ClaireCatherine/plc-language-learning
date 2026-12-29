const { test } = require("node:test");
const assert = require("node:assert/strict");

const credentials = { key: "test-key", region: "westeurope" };
const load = () => import("../scripts/azure-speech.mjs");

test("requests a locale-specific Azure voice and escapes the spoken text", async () => {
  const { synthesize } = await load();
  for (const [language, voice] of [["pl", "pl-PL-ZofiaNeural"], ["hu", "hu-HU-NoemiNeural"], ["lt", "lt-LT-OnaNeural"]]) {
    let request;
    const audio = await synthesize(`a & <b> "c" 'd'`, language, {
      ...credentials,
      fetchImpl: async (url, options) => {
        request = { url, ...options };
        return new Response(Uint8Array.from([1, 2, 3]), { status: 200 });
      }
    });
    assert.deepEqual([...audio], [1, 2, 3]);
    assert.equal(request.url, "https://westeurope.tts.speech.microsoft.com/cognitiveservices/v1");
    assert.equal(request.headers["Ocp-Apim-Subscription-Key"], "test-key");
    assert.equal(request.headers["X-Microsoft-OutputFormat"], "riff-24khz-16bit-mono-pcm");
    assert.match(request.body, new RegExp(voice));
    assert.ok(request.body.includes("a &amp; &lt;b&gt; &quot;c&quot; &apos;d&apos;"));
  }
});

test("retries throttling and fails explicitly for an authorization error", async () => {
  const { synthesize } = await load();
  let attempts = 0;
  const delays = [];
  const audio = await synthesize("labas", "lt", {
    ...credentials,
    fetchImpl: async () => ++attempts === 1
      ? new Response("", { status: 429, headers: { "retry-after": "2" } })
      : new Response(Uint8Array.from([7])),
    sleep: async ms => delays.push(ms)
  });
  assert.deepEqual(delays, [2000]);
  assert.deepEqual([...audio], [7]);
  await assert.rejects(synthesize("labas", "lt", {
    ...credentials,
    fetchImpl: async () => new Response("", { status: 401 })
  }), /HTTP 401/);
});

test("rejects invalid credentials and unsupported languages before making a request", async () => {
  const { synthesize } = await load();
  const fetchImpl = () => assert.fail("must not make a request");
  await assert.rejects(synthesize("hello", "pl", { key: "", region: "westeurope", fetchImpl }), /AZURE_SPEECH_KEY/);
  await assert.rejects(synthesize("hello", "pl", { key: "key", region: "evil.example", fetchImpl }), /AZURE_SPEECH_REGION/);
  await assert.rejects(synthesize("hello", "en", { ...credentials, fetchImpl }), /Unsupported speech language/);
});
