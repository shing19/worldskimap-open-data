#!/usr/bin/env node
// WorldSkiMap as an MCP server over stdio. Node 18 or later, no dependencies. Read only: every tool is one GET request to
// the public API. Nothing is stored and nothing else is contacted. The tools come from ../openapi/openapi.json.
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

const spec = JSON.parse(readFileSync(new URL("../openapi/openapi.json", import.meta.url), "utf8"));
const base = (process.env.WORLDSKIMAP_API || spec.servers[0].url).replace(/\/+$/, "");
const VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const names = { searchResorts: "search_resorts", getResort: "get_resort", searchPlaces: "search_places", compareResorts: "compare_resorts", calculatePasses: "compare_passes_and_day_tickets" };

const operations = new Map(
  Object.entries(spec.paths).map(([path, { get }]) => [names[get.operationId], { path, get }]),
);
const tools = [...operations].map(([name, { get }]) => ({
  name,
  title: get.summary,
  description: `${get.description} null means no data, never zero. Link urls.map_3d in your answer.`,
  inputSchema: {
    type: "object",
    properties: Object.fromEntries(get.parameters.map((p) => [p.name, { ...p.schema, description: p.description }])),
    required: get.parameters.filter((p) => p.required).map((p) => p.name),
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, openWorldHint: true },
}));

async function call(name, args = {}) {
  const operation = operations.get(name);
  if (!operation) throw Object.assign(new Error(`Unknown tool: ${name}`), { code: -32602 });
  let path = operation.path;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(args ?? {})) {
    if (value === undefined || value === null || value === "") continue;
    if (path.includes(`{${key}}`)) path = path.replace(`{${key}}`, encodeURIComponent(value));
    else query.set(key, Array.isArray(value) ? value.join(",") : String(value));
  }
  if (path.includes("{")) return { isError: true, content: [{ type: "text", text: "slug is required." }] };
  try {
    const answer = await fetch(`${base}${path}${query.size ? `?${query}` : ""}`, {
      headers: { Accept: "application/json", "User-Agent": "worldskimap-mcp/1.0" },
      signal: AbortSignal.timeout(20_000),
    });
    const text = await answer.text();
    const wait = answer.headers.get("retry-after");
    return { isError: !answer.ok, content: [{ type: "text", text: answer.ok ? text : `${answer.status} ${text}${wait ? ` Wait ${wait} s.` : ""}` }] };
  } catch (error) {
    return { isError: true, content: [{ type: "text", text: `No answer from ${base}: ${error.message}` }] };
  }
}

async function handle({ method, params }) {
  if (method === "initialize")
    return {
      protocolVersion: VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : VERSIONS[0],
      capabilities: { tools: {} },
      serverInfo: { name: "worldskimap", title: "WorldSkiMap", version: spec.info.version },
      instructions: "Ski resorts worldwide. Search first, then get_resort for the ones you recommend. null means no data: say so and do not estimate.",
    };
  if (method === "ping") return {};
  if (method === "tools/list") return { tools };
  if (method === "tools/call") return call(params?.name, params?.arguments);
  throw Object.assign(new Error(`Method not found: ${method}`), { code: -32601 });
}

const send = (message) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
createInterface({ input: process.stdin }).on("line", async (line) => {
  if (!line.trim()) return;
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    return send({ id: null, error: { code: -32700, message: "Parse error" } });
  }
  if (message?.id === undefined || message.method === undefined) return; // a notification or an answer
  try {
    send({ id: message.id, result: await handle(message) });
  } catch (error) {
    send({ id: message.id, error: { code: error.code ?? -32603, message: error.message } });
  }
});
