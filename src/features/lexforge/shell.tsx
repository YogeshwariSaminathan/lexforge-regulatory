import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Scale,
  LayoutDashboard,
  FlaskConical,
  Table2,
  LibraryBig,
  Workflow,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  ShieldCheck,
  CircleHelp,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useLex } from "./store";
import { DISCLAIMER } from "./model";
import type { ReactNode } from "react";
const navigation = [
  { label: "Dashboard", to: "/" as const, icon: LayoutDashboard },
  { label: "New Analysis", to: "/analysis" as const, icon: FlaskConical },
  { label: "Conflict Matrix", to: "/conflicts" as const, icon: Table2 },
  { label: "Corpus Manager", to: "/corpus" as const, icon: LibraryBig },
  { label: "Architecture", to: "/architecture" as const, icon: Workflow },
];
export function LexShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const { demo, setDemo } = useLex();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const page = navigation.find((n) => n.to === pathname)?.label ?? "Workspace";
  return (
    <div className="app-shell">
      <aside className={`sidebar ${collapsed ? "collapsed" : ""}`} aria-label="Main navigation">
        <Link to="/" className="brand" aria-label="LexForge dashboard">
          <Scale className="brand-icon" />
          {!collapsed && (
            <span>
              LexForge<span className="text-sidebar-muted">.</span>
            </span>
          )}
        </Link>
        {!collapsed && (
          <div className="mx-5 mb-6 flex items-center gap-3 rounded-md border border-sidebar-muted/20 p-3">
            <div className="flex size-8 items-center justify-center rounded bg-sidebar-muted/15">
              <Scale size={16} />
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold">Compliance workspace</div>
              <div className="mt-1 text-[10px] text-sidebar-muted">Personal workspace</div>
            </div>
            <ChevronDown size={13} />
          </div>
        )}
        {!collapsed && <div className="section-label">WORKSPACE</div>}
        <nav>
          {navigation.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`nav-item ${pathname === n.to ? "active" : ""}`}
              aria-current={pathname === n.to ? "page" : undefined}
              title={n.label}
            >
              <n.icon size={18} />
              {!collapsed && <span>{n.label}</span>}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-5">
          {!collapsed && (
            <>
              <div className="mb-5 rounded-md border border-sidebar-muted/20 p-4">
                <ShieldCheck size={23} className="mb-3 text-sidebar-muted" />
                <p className="text-xs font-semibold">Built for responsible analysis</p>
                <p className="mt-2 text-[11px] leading-relaxed text-sidebar-muted">
                  Exact citations. Protected rights.
                  <br />
                  Human oversight, always.
                </p>
              </div>
              <a
                href="https://www.un.org/en/about-us/universal-declaration-of-human-rights"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs text-sidebar-muted"
              >
                <CircleHelp size={15} /> Rights & resources <ArrowUpRight size={12} />
              </a>
              <div className="mt-5 border-t border-sidebar-muted/20 pt-4 text-[10px] text-sidebar-muted">
                LexForge · Prototype v1.0
              </div>
            </>
          )}
        </div>
      </aside>
      <div className={`content-shell ${collapsed ? "collapsed" : ""}`}>
        <header className="topbar">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Workspace <span className="mx-3 text-border">/</span>
              <span className="font-medium text-foreground">{page}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            {demo && <span className="pill pill-demo">DEMO – SAMPLE DATA</span>}
            <div className="flex items-center gap-2">
              <span className="hidden text-xs text-muted-foreground sm:inline">Demo mode</span>
              <Switch checked={demo} onCheckedChange={setDemo} aria-label="Demo mode" />
            </div>
            <div className="hidden h-7 border-l border-border sm:block" />
            <div
              className="hidden size-8 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-strong sm:flex"
              aria-label="Personal workspace"
            >
              LF
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="mb-2 flex items-center gap-2 font-semibold">
            <ShieldCheck size={12} /> PROFESSIONAL REVIEW REQUIRED
          </div>
          {DISCLAIMER}
        </footer>
      </div>
    </div>
  );
}
