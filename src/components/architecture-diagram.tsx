import DesktopFlow from "./architecture/desktop-flow";
import { edges, nodes } from "./architecture/graph";

const nodeData = new Map(nodes.map(node => [node.id, node.data]));

function targetsOf(id: string) {
  return edges.filter(edge => edge.source === id).map(edge => edge.target);
}

function label(id: string) {
  return nodeData.get(id)?.label ?? id;
}

// "Prisma ORM (Database Access) → PostgreSQL (PgBouncer · Supabase)"
function describe(id: string): string {
  const data = nodeData.get(id);
  const self = data?.sublabel ? `${label(id)} (${data.sublabel})` : label(id);
  const next = targetsOf(id);
  return next.length ? `${self} → ${next.map(describe).join(", ")}` : self;
}

// Text version of the graph: visible below lg, screen-reader only above it.
function ArchitectureList() {
  return (
    <div className="bg-card border-border space-y-3 rounded-lg border p-4 text-sm">
      <p className="text-foreground font-medium">
        {label("browser")} → {label("nextjs")}
      </p>
      <ul className="space-y-3">
        {targetsOf("nextjs").map(id => {
          const next = targetsOf(id);
          return (
            <li key={id} className="border-border border-l pl-3">
              <p className="text-foreground font-medium">{label(id)}</p>
              <p className="text-muted-foreground text-xs">
                {nodeData.get(id)?.sublabel}
              </p>
              {next.length > 0 && (
                <p className="text-muted-foreground mt-1 text-xs">
                  → {next.map(describe).join(", ")}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ArchitectureDiagram() {
  return (
    <figure className="lg:-mx-32">
      <div
        aria-hidden="true"
        className="border-border hidden aspect-3/2 w-full overflow-hidden rounded-lg border lg:block"
      >
        <DesktopFlow />
      </div>
      <figcaption className="lg:sr-only">
        <p className="sr-only">Bopkit system architecture:</p>
        <ArchitectureList />
      </figcaption>
    </figure>
  );
}
