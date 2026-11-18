import type { Edge, Node } from "@xyflow/react";

export type BaseNodeData = {
  label: string;
  sublabel?: string;
};

// Layout: Next.js fans out to the services. Every destination Inngest
// writes to sits in one row directly beneath it, so no edge has to pass
// behind another node.
//   Row 1: Better Auth · tRPC · Inngest · PayPal
//   Row 2: Prisma │ Supabase Storage · FFmpeg · Sharp · YouTube · Resend
//   Row 3: PostgreSQL

const NODE_W = 140;
const LEAF_W = 100;
const SERVICE_Y = 215;
const LEAF_Y = 340;

function node(
  id: string,
  type: "service" | "leaf",
  x: number,
  y: number,
  label: string,
  sublabel: string,
): Node<BaseNodeData> {
  return {
    id,
    type,
    position: { x, y },
    data: { label, sublabel },
    style: { width: type === "leaf" ? LEAF_W : NODE_W },
    draggable: false,
  };
}

export const nodes: Node<BaseNodeData>[] = [
  {
    id: "browser",
    type: "browser",
    position: { x: 300, y: 0 },
    data: { label: "Client / Browser" },
    draggable: false,
  },
  {
    id: "nextjs",
    type: "core",
    position: { x: 210, y: 75 },
    data: { label: "Next.js on Vercel" },
    style: { width: 305 },
    draggable: false,
  },

  node(
    "betterauth",
    "service",
    0,
    SERVICE_Y,
    "Better Auth",
    "Email · Google OAuth · Sessions",
  ),
  node("trpc", "service", 180, SERVICE_Y, "tRPC", "Typesafe API Layer"),
  node("inngest", "service", 395, SERVICE_Y, "Inngest", "Durable Workflows"),
  node(
    "paypal",
    "service",
    600,
    SERVICE_Y,
    "PayPal PPCP",
    "Payments · Webhooks",
  ),

  node("prisma", "service", 180, LEAF_Y - 10, "Prisma ORM", "Database Access"),
  node("postgresql", "service", 90, 440, "PostgreSQL", "PgBouncer · Supabase"),

  node("supabase", "leaf", 330, LEAF_Y, "Supabase Storage", "Files & Assets"),
  node("ffmpeg", "leaf", 440, LEAF_Y, "FFmpeg", "Audio / Video"),
  node("sharp", "leaf", 550, LEAF_Y, "Sharp", "Images"),
  node("youtube", "leaf", 660, LEAF_Y, "YouTube API", "Video Upload"),
  node("resend", "leaf", 770, LEAF_Y, "Resend", "Email Delivery"),
];

function edge(source: string, target: string, type?: string): Edge {
  return { id: `e-${source}-${target}`, source, target, type };
}

export const edges: Edge[] = [
  edge("browser", "nextjs"),

  edge("nextjs", "betterauth"),
  edge("nextjs", "trpc"),
  edge("nextjs", "inngest"),
  edge("nextjs", "paypal"),
  edge("nextjs", "supabase"),

  edge("betterauth", "postgresql", "smoothstep"),
  edge("trpc", "prisma"),
  edge("prisma", "postgresql"),

  edge("inngest", "supabase"),
  edge("inngest", "ffmpeg"),
  edge("inngest", "sharp"),
  edge("inngest", "youtube"),
  edge("inngest", "resend"),
];
