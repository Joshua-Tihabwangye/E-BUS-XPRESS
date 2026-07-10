export const queryKeys = {
  auth: {
    me: ['admin', 'me'] as const,
  },
  dashboard: {
    operations: ['dashboard', 'operations'] as const,
    executive: ['dashboard', 'executive'] as const,
    fleet: ['dashboard', 'fleet'] as const,
  },
  buses: {
    all: (params?: Record<string, unknown>) => ['buses', params ?? {}] as const,
    detail: (id: string) => ['buses', id] as const,
  },
  depots: {
    all: (params?: Record<string, unknown>) => ['depots', params ?? {}] as const,
    detail: (id: string) => ['depots', id] as const,
  },
  routes: {
    all: (params?: Record<string, unknown>) => ['routes', params ?? {}] as const,
    detail: (id: string) => ['routes', id] as const,
  },
  stops: {
    all: (params?: Record<string, unknown>) => ['stops', params ?? {}] as const,
  },
  trips: {
    all: (params?: Record<string, unknown>) => ['trips', params ?? {}] as const,
    detail: (id: string) => ['trips', id] as const,
  },
  crew: {
    all: (params?: Record<string, unknown>) => ['crew', params ?? {}] as const,
    detail: (id: string) => ['crew', id] as const,
  },
  passengers: {
    all: (params?: Record<string, unknown>) => ['passengers', params ?? {}] as const,
    detail: (id: string) => ['passengers', id] as const,
  },
  finance: {
    transactions: (params?: Record<string, unknown>) => ['finance', 'transactions', params ?? {}] as const,
    refunds: (params?: Record<string, unknown>) => ['finance', 'refunds', params ?? {}] as const,
    fares: (params?: Record<string, unknown>) => ['finance', 'fares', params ?? {}] as const,
  },
  support: {
    cases: (params?: Record<string, unknown>) => ['support', 'cases', params ?? {}] as const,
  },
  assistedTravel: {
    all: (params?: Record<string, unknown>) => ['assisted-travel', params ?? {}] as const,
  },
  incidents: {
    all: (params?: Record<string, unknown>) => ['incidents', params ?? {}] as const,
  },
  inspections: {
    all: (params?: Record<string, unknown>) => ['inspections', params ?? {}] as const,
  },
  maintenance: {
    workOrders: (params?: Record<string, unknown>) => ['maintenance', 'work-orders', params ?? {}] as const,
  },
  charging: {
    stations: (params?: Record<string, unknown>) => ['charging', 'stations', params ?? {}] as const,
    sessions: (params?: Record<string, unknown>) => ['charging', 'sessions', params ?? {}] as const,
  },
  reports: {
    byType: (type: string, params?: Record<string, unknown>) => ['reports', type, params ?? {}] as const,
  },
  admin: {
    users: (params?: Record<string, unknown>) => ['admin', 'users', params ?? {}] as const,
    roles: ['admin', 'roles'] as const,
    auditLogs: (params?: Record<string, unknown>) => ['admin', 'audit-logs', params ?? {}] as const,
  },
};
