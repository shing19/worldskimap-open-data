// Pass or day tickets? Runs in Node 18 or later, Deno, Bun and the browser.
const API = "https://worldskimap.com/api/v1";

async function get<T>(path: string, params: Record<string, string>): Promise<T> {
  const answer = await fetch(`${API}${path}?${new URLSearchParams(params)}`);
  if (!answer.ok) throw new Error(`${answer.status} ${await answer.text()}`);
  return answer.json() as Promise<T>;
}

type Trip = { day_tickets_usd: number | null; cheapest: string | null; options: { name: string; total_usd: number }[] };

const trip = await get<Trip>("/tools/pass-calculator", { trips: "niseko-united:4,rusutsu:3" });
console.log(`Day tickets: $${trip.day_tickets_usd}. Cheapest: ${trip.cheapest}`);
for (const pass of trip.options) console.log(`${pass.name}: $${pass.total_usd}`);
export {};
