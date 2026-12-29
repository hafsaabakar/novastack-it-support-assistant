"use client";

import { FormEvent, useRef, useState } from "react";

type ChatMessage = { role: "user" | "assistant" | "error"; content: string };
type TicketData = {
  category: string;
  urgent: boolean;
  summary: string;
  ticketId: string | null;
  serviceName: string | null;
  phone: string | null;
};

export default function HomePage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Welcome to NovaStack IT Solutions. Ask about service pricing, SLAs, or ticket status.",
    },
  ]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [ticketInput, setTicketInput] = useState("");
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [ticketError, setTicketError] = useState<string | null>(null);
  const [ticketLoading, setTicketLoading] = useState(false);
  const bufferRef = useRef("");

  async function handleSend(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setInput("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      { role: "assistant", content: "" },
    ]);
    bufferRef.current = "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, previousId: conversationId }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Request failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bufferRef.current += decoder.decode(value, { stream: true });
        const parts = bufferRef.current.split("\n\n");
        bufferRef.current = parts.pop() ?? "";

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data:")) continue;
          const payload = JSON.parse(line.slice(5).trim());
          if (payload.type === "text") {
            setMessages((prev) => {
              const copy = [...prev];
              const last = copy[copy.length - 1];
              if (last && last.role === "assistant") {
                copy[copy.length - 1] = { ...last, content: last.content + payload.text };
              }
              return copy;
            });
          } else if (payload.type === "done") {
            setConversationId(payload.conversationId);
          } else if (payload.type === "error") {
            throw new Error(payload.error);
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Unable to complete your request. Please try again.";
      setMessages((prev) => [...prev, { role: "error", content: msg }]);
    } finally {
      setLoading(false);
    }
  }

  function handleNewChat() {
    setConversationId(undefined);
    bufferRef.current = "";
    setMessages([{ role: "assistant", content: "Started a new conversation." }]);
  }

  async function handleTicket() {
    const trimmed = ticketInput.trim();
    if (!trimmed || ticketLoading) return;
    setTicketLoading(true);
    setTicketError(null);
    try {
      const res = await fetch("/api/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Ticket extraction failed");
      setTicket(data);
    } catch (err) {
      setTicketError(err instanceof Error ? err.message : "Ticket extraction failed");
    } finally {
      setTicketLoading(false);
    }
  }

  return (
    <main
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "32px 16px",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0f172a",
      }}
    >
      <div style={{ maxWidth: 1040, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#0f172a" }}>
              NovaStack IT Support Assistant
            </h1>
            <p style={{ margin: "4px 0 0", color: "#475569", fontSize: 14 }}>
              Web Development, Cloud Hosting &amp; DevOps, Cybersecurity Audit, IT Helpdesk Support
            </p>
          </div>
          <button
            onClick={handleNewChat}
            type="button"
            style={{
              padding: "8px 14px",
              borderRadius: 8,
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            New chat
          </button>
        </header>

        <section
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 12,
            padding: 20,
            minHeight: 320,
            marginBottom: 12,
            boxShadow: "0 1px 3px rgba(15,23,42,0.05)",
          }}
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: 12,
                padding: "11px 14px",
                borderRadius: 8,
                background:
                  m.role === "user" ? "#1e3a8a" : m.role === "error" ? "#fef2f2" : "#f1f5f9",
                color:
                  m.role === "user" ? "#ffffff" : m.role === "error" ? "#b91c1c" : "#0f172a",
              }}
            >
              <strong style={{ textTransform: "capitalize" }}>{m.role}:</strong>{" "}
              {m.content || (loading && idx === messages.length - 1 ? "Thinking..." : "")}
            </div>
          ))}
        </section>

        <form onSubmit={handleSend} style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about service pricing or ticket IT-1001..."
            style={{
              flex: 1,
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              fontSize: 14,
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            style={{
              padding: "12px 22px",
              borderRadius: 8,
              border: "none",
              background: "#1e3a8a",
              color: "#ffffff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>

        <section
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 12,
            padding: 20,
            boxShadow: "0 1px 3px rgba(15,23,42,0.05)",
          }}
        >
          <h2 style={{ marginTop: 0, fontSize: 16 }}>Ticket Extractor</h2>
          <div style={{ display: "flex", gap: 10 }}>
            <input
              value={ticketInput}
              onChange={(e) => setTicketInput(e.target.value)}
              placeholder="e.g. Ticket IT-1001 cloud outage urgent, call +1-555-0194"
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #cbd5e1",
                fontSize: 14,
              }}
            />
            <button
              type="button"
              onClick={handleTicket}
              disabled={ticketLoading || !ticketInput.trim()}
              style={{
                padding: "10px 18px",
                borderRadius: 8,
                border: "1px solid #1e3a8a",
                background: "#ffffff",
                color: "#1e3a8a",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {ticketLoading ? "Extracting..." : "Create Ticket"}
            </button>
          </div>
          {ticketError && <p style={{ color: "#b91c1c", marginTop: 10 }}>{ticketError}</p>}
          {ticket && (
            <pre
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: 8,
                padding: 14,
                marginTop: 12,
                fontSize: 13,
              }}
            >
              {JSON.stringify(ticket, null, 2)}
            </pre>
          )}
        </section>
      </div>
    </main>
  );
}
