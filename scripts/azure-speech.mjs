const voices = {
  pl: ["pl-PL", "pl-PL-ZofiaNeural"],
  hu: ["hu-HU", "hu-HU-NoemiNeural"],
  lt: ["lt-LT", "lt-LT-OnaNeural"]
};

function escapeXml(text) {
  return text.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  })[character]);
}

export async function synthesize(text, language, { key, region, fetchImpl = fetch, sleep = ms => new Promise(resolve => setTimeout(resolve, ms)) }) {
  if (!key || !region || !/^[a-z0-9-]+$/.test(region)) {
    throw new Error("Set AZURE_SPEECH_KEY and a valid AZURE_SPEECH_REGION.");
  }
  const voice = voices[language];
  if (!voice) throw new Error(`Unsupported speech language: ${language}`);
  const [locale, name] = voice;
  const body = `<speak version="1.0" xml:lang="${locale}"><voice name="${name}">${escapeXml(text)}</voice></speak>`;
  const url = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;

  for (let attempt = 0; attempt < 4; attempt++) {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "riff-24khz-16bit-mono-pcm"
      },
      body,
      signal: AbortSignal.timeout(30000)
    });
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if ((response.status === 429 || response.status >= 500) && attempt < 3) {
      const retryAfter = Number(response.headers.get("retry-after"));
      await sleep(Math.min(30000, retryAfter > 0 ? retryAfter * 1000 : 1000 * 2 ** attempt));
      continue;
    }
    throw new Error(`Azure Speech request failed for ${language} (HTTP ${response.status}).`);
  }
}
