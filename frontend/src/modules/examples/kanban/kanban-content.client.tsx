"use client";

/**
 * Kanban
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/kanban/index.html
 * Fidelidade: MEDIA
 * Adaptações: drag and drop substituido por composicao estavel com colunas.
 */
import { KanbanCard, PageHeader } from "@/shared/components/ui";

const board = [
  {
    column: "Backlog",
    items: [
      {
        title: "Migrate user avatars to CDN",
        description: "Move avatar storage from local disk to Cloudflare R2 with automatic resizing.",
        tag: "infra",
        dueDate: "Mar 10",
        assignees: [{ name: "Sarah Chen", fallback: "SC" }],
      },
      {
        title: "Create API documentation with OpenAPI spec",
        description: "Write Swagger/OpenAPI 3.1 spec for all public endpoints and publish to docs site.",
        tag: "docs",
        dueDate: "Feb 15",
        assignees: [{ name: "Priya Patel", fallback: "PP" }],
      },
    ],
  },
  {
    column: "In Review",
    items: [
      {
        title: "Add role-based access control to team settings",
        description: "Restrict settings pages based on user roles and UI guards.",
        tag: "security",
        dueDate: "Feb 20",
        assignees: [{ name: "Priya Patel", fallback: "PP" }],
      },
    ],
  },
  {
    column: "Done",
    items: [
      {
        title: "Set up CI/CD pipeline with GitHub Actions",
        description: "Automated lint, test, build, and deploy steps for staging and production environments.",
        tag: "devops",
        dueDate: "Feb 08",
        assignees: [{ name: "James Wilson", fallback: "JW" }],
      },
    ],
  },
];

export function KanbanContent() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Task Board"
        description="Operational backlog inspired by the Signal kanban route."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Task Board" }]}
      />

      <div className="flex gap-6 overflow-x-auto pb-2">
        {board.map((column) => (
          <div key={column.column} className="w-[320px] min-w-[320px] rounded-xl bg-ui-muted/50 p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-semibold">{column.column}</h2>
              <span className="inline-flex rounded-md bg-ui-secondary px-2 py-0.5 text-[11px] font-medium">
                {column.items.length}
              </span>
            </div>
            <div className="space-y-3">
              {column.items.map((item) => (
                <KanbanCard
                  key={item.title}
                  tag={item.tag}
                  title={item.title}
                  description={item.description}
                  dueDate={item.dueDate}
                  assignees={item.assignees}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
