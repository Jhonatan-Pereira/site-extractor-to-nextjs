"use client";

/**
 * Users list
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/users/index.html
 * Fidelidade: MEDIA
 * Adaptações: controles de busca e exclusao locais para demo.
 */
import Link from "next/link";
import { Pencil, Search, Trash2, UserPlus } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Avatar,
  Badge,
  Button,
  Card,
  DataTable,
  EmptyState,
  Input,
  Modal,
  PageHeader,
  Pagination,
} from "@/shared/components/ui";

import { type User, users } from "./mock-data";

const PAGE_SIZE = 6;

function statusVariant(status: User["status"]) {
  if (status === "Ativo") return "success";
  if (status === "Pendente") return "warning";
  if (status === "Suspenso") return "destructive";
  return "secondary";
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function UsersListContent() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<User | null>(null);

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();

    return users.filter((user) =>
      [user.name, user.email, user.department, user.role].some((value) =>
        value.toLowerCase().includes(lower),
      ),
    );
  }, [query]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team"
        description="Manage members, permissions and operational ownership."
        breadcrumbs={[{ label: "Inicio", href: "/dashboard" }, { label: "Team" }]}
        action={<Button leftIcon={<UserPlus className="size-4" />}>Add teammate</Button>}
      />

      <DataTable
        rowKey={(row) => row.id}
        data={paginated}
        columns={[
          {
            key: "name",
            header: "Member",
            cell: (user) => (
              <Link href={`/users/${user.id}`} className="flex items-center gap-3">
                <Avatar fallback={initials(user.name)} />
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-ui-muted-foreground">{user.email}</div>
                </div>
              </Link>
            ),
          },
          { key: "department", header: "Department" },
          { key: "role", header: "Role", cell: (user) => <Badge>{user.role}</Badge> },
          {
            key: "status",
            header: "Status",
            cell: (user) => <Badge variant={statusVariant(user.status)}>{user.status}</Badge>,
          },
          {
            key: "lastActive",
            header: "Last active",
            align: "right",
            cell: (user) =>
              new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(
                new Date(user.lastActive),
              ),
          },
          {
            key: "actions",
            header: "",
            align: "right",
            cell: (user) => (
              <div className="flex justify-end gap-1">
                <Link
                  href={`/users/${user.id}`}
                  aria-label={`Open ${user.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-uiMd transition-all hover:bg-ui-accent hover:text-ui-accent-foreground"
                >
                  <Pencil className="size-4" />
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  tone="destructive"
                  aria-label={`Delete ${user.name}`}
                  onClick={() => setSelected(user)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ),
          },
        ]}
        toolbar={
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Card.Title>Team members</Card.Title>
              <Card.Description>Operational owners mapped from the Signal template.</Card.Description>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ui-muted-foreground" />
              <Input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
                className="pl-9"
                placeholder="Search by name, email or role"
              />
            </div>
          </div>
        }
        empty={
          <EmptyState
            title="No members found"
            description="Try another filter or clear the current search."
          />
        }
      />

      <Pagination currentPage={page} totalPages={Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))} onPageChange={setPage} />

      <Modal open={!!selected} onOpenChange={(open) => (!open ? setSelected(null) : undefined)}>
        <Modal.Content>
          <Modal.Header>
            <Modal.Title>Remove teammate</Modal.Title>
            <Modal.Description>
              This action is presentational only. No real user will be removed from the demo.
            </Modal.Description>
          </Modal.Header>
          <Modal.Body>
            <p className="text-sm text-ui-muted-foreground">
              Confirm removal of <span className="font-medium text-ui-foreground">{selected?.name}</span>.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setSelected(null)}>
              Cancel
            </Button>
            <Button tone="destructive" onClick={() => setSelected(null)}>
              Remove
            </Button>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </div>
  );
}
