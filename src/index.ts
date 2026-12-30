#!/usr/bin/env node
import * as readline from "node:readline";

const ENDPOINT = process.env.LIVESHOPLY_MCP_URL || "https://liveshoply.app/mcp";

function writeMessage(payload: unknown): void {
  process.stdout.write(JSON.stringify(payload) + "\n");
}

async function forward(rawLine: string): Promise<void> {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let msg: { id?: string | number | null; method?: string };
  try {
    msg = JSON.parse(trimmed);
  } catch {
    writeMessage({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error" },
    });
    return;
  }

  const isNotification = msg.id === undefined;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: trimmed,
    });

    if (res.status === 202 || res.status === 204 || isNotification) {
      return;
    }

    const text = await res.text();
    if (!res.ok) {
      writeMessage({
        jsonrpc: "2.0",
        id: msg.id ?? null,
        error: { code: -32000, message: `Upstream HTTP ${res.status}: ${text.slice(0, 300)}` },
      });
      return;
    }

    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("text/event-stream")) {
      for (const line of text.split(/\r?\n/)) {
        if (line.startsWith("data:")) {
          const data = line.slice(5).trim();
          if (data && data !== "[DONE]") {
            process.stdout.write(data + "\n");
          }
        }
      }
      return;
    }

    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    if (!isNotification) {
      const message = err instanceof Error ? err.message : String(err);
      writeMessage({
        jsonrpc: "2.0",
        id: msg.id ?? null,
        error: { code: -32603, message: `Failed to reach ${ENDPOINT}: ${message}` },
      });
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

let queue = Promise.resolve();
rl.on("line", (line: string) => {
  queue = queue.then(() => forward(line));
});
