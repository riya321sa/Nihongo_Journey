export async function sendMessageToAgent(
  userMessage: string,
  agentUrl?: string
): Promise<string> {
  const env = (import.meta.env as unknown) as Record<string, string | undefined>;
  const envUrl = env.VITE_AGENT_URL;
  const base = (agentUrl || envUrl || "https://production-adk-agent-rlqebqdtba-ew.a.run.app").replace(/\/$/, "");
  const endpoints = ["/invoke", "/run"];
  let lastError: unknown = null;

  for (const ep of endpoints) {
    const url = `${base}${ep}`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: "user-session", input: userMessage }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        lastError = new Error(`Agent ${url} responded with status ${res.status} ${text}`);
        continue; // try next endpoint
      }

      const data = await res.json().catch(() => null);

      // ADK responses commonly return `output` (string or array) — normalize to string
      if (!data) return "";
      if (typeof data.output === "string") return data.output;
      if (Array.isArray(data.output)) return data.output.join("\n");
      if (typeof data.output?.text === "string") return data.output.text;

      // fallback: try common fields
      if (typeof data?.response?.messages?.[0]?.parts?.[0]?.text === "string") {
        return data.response.messages[0].parts[0].text;
      }

      return JSON.stringify(data);
    } catch (err) {
      // Network error / CORS failures often surface as a generic TypeError: Failed to fetch
      console.error(`Request to ${url} failed:`, err);
      lastError = err;
      // try the next endpoint
    }
  }

  // If we reached here, all endpoints failed — surface the last error with helpful hint
  const hint = `Check that the agent URL is correct, the Cloud Run service is reachable, and CORS is enabled on the server.`;
  const message = lastError instanceof Error ? `${lastError.message} — ${hint}` : `${String(lastError)} — ${hint}`;
  throw new Error(message);
}
