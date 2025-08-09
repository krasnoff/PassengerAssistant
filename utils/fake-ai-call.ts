export async function fakeAiCall(userText: string): Promise<string> {
  // simulate latency
  await new Promise((r) => setTimeout(r, 900));
  return `You said: "${userText}". Here’s a helpful reply.`;
}