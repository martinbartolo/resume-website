"use client";

import {
  Background,
  BackgroundVariant,
  Handle,
  type Node,
  type NodeProps,
  Position,
  ReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { type BaseNodeData, edges, nodes } from "./graph";

const handleClass = "!border-none !bg-transparent";

function BrowserNode({ data }: NodeProps<Node<BaseNodeData>>) {
  return (
    <div className="bg-card border-border rounded-lg border px-5 py-2.5 text-center shadow-sm">
      <p className="text-foreground text-xs font-medium">{data.label}</p>
      <Handle
        type="source"
        position={Position.Bottom}
        className={handleClass}
      />
    </div>
  );
}

function CoreNode({ data }: NodeProps<Node<BaseNodeData>>) {
  return (
    <div className="bg-card border-border rounded-lg border px-6 py-3 text-center shadow-sm">
      <Handle type="target" position={Position.Top} className={handleClass} />
      <p className="text-foreground text-sm font-semibold">{data.label}</p>
      <Handle
        type="source"
        position={Position.Bottom}
        className={handleClass}
      />
    </div>
  );
}

function ServiceNode({ data }: NodeProps<Node<BaseNodeData>>) {
  return (
    <div className="bg-card border-border rounded-lg border px-4 py-2 text-center shadow-sm">
      <Handle type="target" position={Position.Top} className={handleClass} />
      <p className="text-foreground text-xs font-medium">{data.label}</p>
      <p className="text-muted-foreground text-[11px]">{data.sublabel}</p>
      <Handle
        type="source"
        position={Position.Bottom}
        className={handleClass}
      />
    </div>
  );
}

// Leaf node: only receives, no outgoing edges
function LeafNode({ data }: NodeProps<Node<BaseNodeData>>) {
  return (
    <div className="bg-card border-border rounded-lg border px-2 py-2 text-center shadow-sm">
      <Handle type="target" position={Position.Top} className={handleClass} />
      <p className="text-foreground text-xs font-medium">{data.label}</p>
      <p className="text-muted-foreground text-[11px]">{data.sublabel}</p>
    </div>
  );
}

const nodeTypes = {
  browser: BrowserNode,
  core: CoreNode,
  service: ServiceNode,
  leaf: LeafNode,
};

export default function ArchitectureFlow() {
  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      defaultEdgeOptions={{
        style: {
          stroke: "var(--muted-foreground)",
          strokeWidth: 1.5,
          strokeOpacity: 0.35,
        },
      }}
      fitView
      fitViewOptions={{ padding: 0.06 }}
      nodesDraggable={false}
      nodesConnectable={false}
      nodesFocusable={false}
      edgesFocusable={false}
      elementsSelectable={false}
      panOnDrag={false}
      zoomOnScroll={false}
      zoomOnPinch={false}
      zoomOnDoubleClick={false}
      preventScrolling={false}
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={20}
        size={1}
        color="var(--muted-foreground)"
        style={{ opacity: 0.15 }}
      />
    </ReactFlow>
  );
}
