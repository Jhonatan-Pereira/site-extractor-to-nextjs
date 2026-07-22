/**
 * Users mock data
 *
 * Replica: sites/signal-devops.dashboardpack.com/dashboard/users/index.html
 * Fidelidade: MEDIA
 * Adaptações: tabela do template foi normalizada para DataTable compartilhada.
 */
export type UserRole = "Administrador" | "Editor" | "Visualizador" | "Moderador" | "Suporte";
export type UserStatus = "Ativo" | "Inativo" | "Pendente" | "Suspenso";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  lastActive: string;
  createdAt: string;
  bio: string;
};

export const users: User[] = [
  { id: "u-001", name: "Ana Silva", email: "ana.silva@signal.app", role: "Administrador", department: "Platform", status: "Ativo", lastActive: "2026-07-22T08:45:00Z", createdAt: "2024-01-10T10:00:00Z", bio: "Lidera a plataforma e a governanca de infraestrutura." },
  { id: "u-002", name: "Lucas Pereira", email: "lucas.pereira@signal.app", role: "Editor", department: "Financeiro", status: "Inativo", lastActive: "2026-07-11T12:00:00Z", createdAt: "2024-02-14T09:20:00Z", bio: "Responsavel por custos de nuvem e reconciliacao financeira." },
  { id: "u-003", name: "Marina Souza", email: "marina.souza@signal.app", role: "Moderador", department: "Support", status: "Ativo", lastActive: "2026-07-22T07:10:00Z", createdAt: "2024-03-08T13:00:00Z", bio: "Coordena a triagem de incidentes criticos." },
  { id: "u-004", name: "Pedro Gomes", email: "pedro.gomes@signal.app", role: "Visualizador", department: "Observability", status: "Pendente", lastActive: "2026-07-21T18:05:00Z", createdAt: "2024-04-01T08:45:00Z", bio: "Analisa eventos de telemetria e capacity planning." },
  { id: "u-005", name: "Carla Martins", email: "carla.martins@signal.app", role: "Suporte", department: "Customer Success", status: "Ativo", lastActive: "2026-07-22T05:35:00Z", createdAt: "2024-04-25T11:12:00Z", bio: "Acompanha feedback de clientes enterprise." },
  { id: "u-006", name: "Diego Nunes", email: "diego.nunes@signal.app", role: "Editor", department: "Security", status: "Ativo", lastActive: "2026-07-22T06:40:00Z", createdAt: "2024-05-18T16:10:00Z", bio: "Mantem politicas de acesso e posture de seguranca." },
  { id: "u-007", name: "Julia Costa", email: "julia.costa@signal.app", role: "Visualizador", department: "Marketing", status: "Inativo", lastActive: "2026-07-09T10:40:00Z", createdAt: "2024-06-06T14:45:00Z", bio: "Usa analytics para campanhas e conteudo." },
  { id: "u-008", name: "Rafael Lima", email: "rafael.lima@signal.app", role: "Moderador", department: "Infra", status: "Ativo", lastActive: "2026-07-22T09:15:00Z", createdAt: "2024-06-22T12:00:00Z", bio: "Escala incidentes e atua na operacao de clusters." },
  { id: "u-009", name: "Beatriz Carvalho", email: "beatriz.carvalho@signal.app", role: "Administrador", department: "Product", status: "Ativo", lastActive: "2026-07-22T09:00:00Z", createdAt: "2024-07-11T15:32:00Z", bio: "Conecta roadmap de produto e saude operacional." },
  { id: "u-010", name: "Thiago Rocha", email: "thiago.rocha@signal.app", role: "Suporte", department: "Support", status: "Pendente", lastActive: "2026-07-20T19:25:00Z", createdAt: "2024-07-20T09:05:00Z", bio: "Responsavel por escalas on-call e handoff." },
  { id: "u-011", name: "Fernanda Dias", email: "fernanda.dias@signal.app", role: "Editor", department: "Engineering", status: "Ativo", lastActive: "2026-07-22T07:55:00Z", createdAt: "2024-08-03T10:10:00Z", bio: "Trabalha no runtime e na distribuicao de workloads." },
  { id: "u-012", name: "Henrique Castro", email: "henrique.castro@signal.app", role: "Visualizador", department: "Data", status: "Suspenso", lastActive: "2026-06-30T12:35:00Z", createdAt: "2024-08-20T17:20:00Z", bio: "Apoia relatorios executivos de consumo e disponibilidade." },
];

export function findUserById(id: string) {
  return users.find((user) => user.id === id);
}
