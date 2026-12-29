import { z } from "zod";

const serviceInputSchema = z.object({
  serviceName: z.string().trim().min(2).max(80),
});

const ticketInputSchema = z.object({
  ticketId: z.string().trim().regex(/^IT-\d{4}$/, "Ticket ID must match IT-1001"),
});

export const tools = [
  {
    type: "function" as const,
    name: "get_service_pricing",
    description:
      "Look up pricing, billing cadence, and SLA for NovaStack IT Solutions services: Web Development, Cloud Hosting & DevOps, Cybersecurity Audit, and IT Helpdesk Support.",
    parameters: {
      type: "object",
      properties: {
        serviceName: {
          type: "string",
          description: "Service name, such as Cloud Hosting & DevOps",
        },
      },
      required: ["serviceName"],
    },
  },
  {
    type: "function" as const,
    name: "get_ticket_status",
    description:
      "Look up the current status and ETA for an existing support ticket (format IT-1001).",
    parameters: {
      type: "object",
      properties: {
        ticketId: {
          type: "string",
          description: "Support ticket ID, such as IT-1001",
        },
      },
      required: ["ticketId"],
    },
  },
];

const SERVICES: Record<
  string,
  { service: string; priceUsd: number; billing: string; sla: string }
> = {
  "web development": {
    service: "Web Development",
    priceUsd: 2400,
    billing: "per project starting",
    sla: "5 business days kickoff",
  },
  "cloud hosting & devops": {
    service: "Cloud Hosting & DevOps",
    priceUsd: 299,
    billing: "monthly",
    sla: "99.9% uptime SLA",
  },
  "cybersecurity audit": {
    service: "Cybersecurity Audit",
    priceUsd: 1200,
    billing: "one-time",
    sla: "7 business days report",
  },
  "it helpdesk support": {
    service: "IT Helpdesk Support",
    priceUsd: 180,
    billing: "monthly",
    sla: "4-hour response SLA",
  },
};

const TICKETS: Record<
  string,
  { ticketId: string; service: string; status: string; eta: string }
> = {
  "IT-1001": {
    ticketId: "IT-1001",
    service: "Cloud Hosting & DevOps",
    status: "In Progress",
    eta: "Today, 5:00 PM",
  },
  "IT-1002": {
    ticketId: "IT-1002",
    service: "IT Helpdesk Support",
    status: "Resolved",
    eta: "Completed",
  },
};

export async function runTool(name: string, args: unknown) {
  if (name === "get_service_pricing") {
    const parsed = serviceInputSchema.safeParse(args);
    if (!parsed.success) {
      return { error: "Invalid service name" };
    }
    const key = parsed.data.serviceName.toLowerCase();
    return SERVICES[key] ?? { error: "Service not found" };
  }

  if (name === "get_ticket_status") {
    const parsed = ticketInputSchema.safeParse(args);
    if (!parsed.success) {
      return { error: "Invalid ticket ID" };
    }
    const key = parsed.data.ticketId.toUpperCase();
    return TICKETS[key] ?? { error: "Ticket not found" };
  }

  return { error: "Unknown tool" };
}
