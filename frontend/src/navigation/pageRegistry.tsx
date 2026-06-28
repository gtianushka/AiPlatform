import type { ComponentType } from "react";
import { AgentsPage } from "@/pages/AgentsPage";
import { CompaniesPage } from "@/pages/CompaniesPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { MemoryPage } from "@/pages/MemoryPage";
import { RunsPage } from "@/pages/RunsPage";
import { SettingsPage } from "@/pages/SettingsPage";

export interface PageDefinition {
  id: string;
  label: string;
  path: string;
  component: ComponentType;
}

export const pages: PageDefinition[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/dashboard",
    component: DashboardPage,
  },
  {
    id: "runs",
    label: "Runs",
    path: "/runs",
    component: RunsPage,
  },
  {
    id: "companies",
    label: "Companies",
    path: "/companies",
    component: CompaniesPage,
  },
  {
    id: "agents",
    label: "Agents",
    path: "/agents",
    component: AgentsPage,
  },
  {
    id: "memory",
    label: "Memory",
    path: "/memory",
    component: MemoryPage,
  },
  {
    id: "settings",
    label: "Settings",
    path: "/settings",
    component: SettingsPage,
  },
];

export const DEFAULT_PAGE_PATH = pages[0].path;

export function normalizePagePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return pages.some((page) => page.path === normalized)
    ? normalized
    : DEFAULT_PAGE_PATH;
}

export function resolvePage(path: string): PageDefinition {
  const normalized = normalizePagePath(path);
  return pages.find((page) => page.path === normalized) ?? pages[0];
}
