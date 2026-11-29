"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Calculator,
  CheckSquare,
  FileCheck2,
  Globe2,
  Home,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Scale,
  ScrollText,
  Sparkles,
  Sun,
  BookMarked,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudy } from "@/context/study-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import type { ReadingFontSize, ReadingTheme } from "@/types/study";

interface NavItem {
  href: string;
  label: string;
  shortLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_GROUPS: { title: string; accent: string; items: NavItem[] }[] = [
  {
    title: "Geral",
    accent: "text-gold",
    items: [{ href: "/", label: "Início & Resumo", shortLabel: "Início", icon: Home }],
  },
  {
    title: "Direito Internacional Público",
    accent: "text-wine",
    items: [
      {
        href: "/dip/apostila",
        label: "Apostila & Casos",
        shortLabel: "DIP",
        icon: Globe2,
        badge: "GATT + Paz",
      },
      {
        href: "/dip/simulado",
        label: "Simulado DIP",
        shortLabel: "Sim. DIP",
        icon: FileCheck2,
        badge: "10Q",
      },
    ],
  },
  {
    title: "Sucessões: Partilha",
    accent: "text-rose-dust",
    items: [
      {
        href: "/sucessoes/apostila",
        label: "Apostila de Partilha",
        shortLabel: "Partilha",
        icon: ScrollText,
      },
      {
        href: "/sucessoes/vade-mecum",
        label: "Guia do Vade Mecum",
        shortLabel: "Vade",
        icon: BookMarked,
        badge: "Consulta",
      },
      {
        href: "/sucessoes/simulador",
        label: "Simulador Art. 1.829",
        shortLabel: "Cálculo",
        icon: Calculator,
      },
      {
        href: "/sucessoes/simulado",
        label: "Simulado Sucessões",
        shortLabel: "Sim. Suc",
        icon: CheckSquare,
        badge: "15Q",
      },
    ],
  },
];

const ROUTE_TITLES: Record<string, string> = {
  "/": "Painel de Estudos",
  "/dip/apostila": "DIP · Apostila & Casos Reais",
  "/dip/simulado": "DIP · Simulado de Múltipla Escolha",
  "/sucessoes/apostila": "Sucessões · Apostila de Partilha de Bens",
  "/sucessoes/vade-mecum": "Sucessões · Guia de Marcação do Vade Mecum",
  "/sucessoes/simulador": "Sucessões · Simulador Visual de Partilha",
  "/sucessoes/simulado": "Sucessões · Questões Práticas com Consulta",
};

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { completedTopics, checkedArticles, quizHistory, fontSize, setFontSize } = useStudy();
  const mobileFontSizes: { id: ReadingFontSize; label: string }[] = [
    { id: "sm", label: "A-" },
    { id: "md", label: "A" },
    { id: "lg", label: "A+" },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Brand Monogram */}
      <div className="px-5 pt-6 pb-5">
        <Link
          href="/"
          onClick={onNavigate}
          className="group flex items-center gap-3.5 rounded-2xl p-1.5 transition-colors"
        >
          <div className="relative flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm ring-1 ring-gold/40">
            <Scale className="size-5 text-primary-foreground" />
            <span className="absolute -right-1 -top-1 size-3 rounded-full bg-gold ring-2 ring-card shadow-xs" />
          </div>
          <div className="min-w-0">
            <p className="font-serif text-xl font-bold tracking-tight text-foreground leading-none">
              Mona Simulado
            </p>
            <p className="mt-1 text-xs text-muted-foreground tracking-wide">
              Caderno Jurídico Interativo
            </p>
          </div>
        </Link>
      </div>

      <Separator className="mx-5 w-auto opacity-70" />

      {/* Nav Groups */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-4 py-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1.5">
            <p
              className={cn(
                "px-3 text-[11px] font-semibold uppercase tracking-[0.12em]",
                group.accent
              )}
            >
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex min-h-11 items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                      active
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-foreground/85 hover:bg-secondary/80 hover:text-primary"
                    )}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={cn(
                          "size-4.5 shrink-0",
                          active ? "text-primary-foreground" : "text-muted-foreground"
                        )}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide",
                          active
                            ? "bg-white/20 text-primary-foreground"
                            : "bg-gold-soft text-gold border border-gold/25"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Progress Footer */}
      <div className="p-4 space-y-3">
        {/* Mobile Font Size Selector (hidden on sm+ since top bar shows it) */}
        <div className="sm:hidden flex items-center justify-between rounded-2xl border border-border/80 bg-muted/60 px-3.5 py-2.5">
          <span className="text-xs font-medium text-muted-foreground">Tamanho da fonte</span>
          <div className="flex items-center gap-1">
            {mobileFontSizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setFontSize(s.id)}
                className={cn(
                  "flex min-h-8 min-w-9 items-center justify-center rounded-lg px-2 text-xs font-semibold transition-all cursor-pointer",
                  fontSize === s.id
                    ? "bg-card text-primary shadow-xs border border-border/60"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold-soft/75 via-card to-rose-soft/60 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-wine">
            <Sparkles className="size-3.5 text-gold" />
            Seu ritmo de estudos
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-card/85 px-2 py-2 border border-border/50">
              <p className="font-serif text-lg font-bold text-primary leading-none">
                {completedTopics.length}
              </p>
              <p className="mt-1 text-[10px] text-muted-foreground">Tópicos</p>
            </div>
            <div className="rounded-xl bg-card/85 px-2 py-2 border border-border/50">
              <p className="font-serif text-lg font-bold text-gold leading-none">
                {checkedArticles.length}
              </p>
              <p className="mt-1 text-[10px] text-muted-foreground">Vade</p>
            </div>
            <div className="rounded-xl bg-card/85 px-2 py-2 border border-border/50">
              <p className="font-serif text-lg font-bold text-rose-dust leading-none">
                {quizHistory.length}
              </p>
              <p className="mt-1 text-[10px] text-muted-foreground">Simulados</p>
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Progresso salvo neste dispositivo
          </p>
        </div>
      </div>
    </div>
  );
}

function ReadingControls() {
  const { theme, setTheme, fontSize, setFontSize } = useStudy();

  const themes: { id: ReadingTheme; label: string; icon: React.ReactNode }[] = [
    { id: "paper", label: "Papel", icon: <Sun className="size-3.5" /> },
    { id: "sepia", label: "Sépia", icon: <BookOpen className="size-3.5" /> },
    { id: "dark", label: "Noite", icon: <Moon className="size-3.5" /> },
  ];

  const sizes: { id: ReadingFontSize; label: string }[] = [
    { id: "sm", label: "A-" },
    { id: "md", label: "A" },
    { id: "lg", label: "A+" },
  ];

  return (
    <div className="flex items-center gap-2">
      {/* Theme Pill */}
      <div
        role="group"
        aria-label="Tema de leitura"
        className="flex items-center rounded-xl border border-border/80 bg-muted/70 p-1"
      >
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            title={`Tema ${t.label}`}
            className={cn(
              "flex min-h-8 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer",
              theme === t.id
                ? "bg-card text-primary shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t.icon}
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      {/* Font Size Pill */}
      <div
        role="group"
        aria-label="Tamanho do texto"
        className="hidden sm:flex items-center rounded-xl border border-border/80 bg-muted/70 p-1"
      >
        {sizes.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setFontSize(s.id)}
            title={`Fonte ${s.label}`}
            className={cn(
              "flex min-h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-semibold transition-all cursor-pointer",
              fontSize === s.id
                ? "bg-card text-primary shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TabletShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { sidebarCollapsed, toggleSidebarCollapsed } = useStudy();

  const pageTitle = ROUTE_TITLES[pathname] ?? "Mona Simulado";

  const quickBottomNav: NavItem[] = [
    { href: "/", label: "Início", icon: Home },
    { href: "/dip/apostila", label: "DIP", icon: Globe2 },
    { href: "/dip/simulado", label: "Simulado", icon: FileCheck2 },
    { href: "/sucessoes/apostila", label: "Partilha", icon: ScrollText },
    { href: "/sucessoes/vade-mecum", label: "Vade", icon: BookMarked },
  ];

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-background text-foreground">
      {/* Retractable Left Sidebar on Tablet Landscape & Desktop (lg+) */}
      <aside
        aria-hidden={sidebarCollapsed}
        className={cn(
          "hidden lg:flex lg:shrink-0 lg:flex-col lg:bg-card/85 lg:sticky lg:top-0 lg:h-screen overflow-hidden transition-[width,opacity,border-color] duration-250 ease-out",
          sidebarCollapsed
            ? "lg:w-0 lg:opacity-0 lg:border-r-0 pointer-events-none"
            : "lg:w-72 lg:opacity-100 lg:border-r lg:border-border/80"
        )}
      >
        <div className="w-72 h-full">
          <SidebarNav />
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-border/80 bg-background/90 px-4 sm:px-6 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile & Tablet Portrait Drawer Trigger (< lg) */}
            <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden shrink-0"
                  aria-label="Abrir menu de navegação"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navegação Mona Simulado</SheetTitle>
                </SheetHeader>
                <SidebarNav onNavigate={() => setDrawerOpen(false)} />
              </SheetContent>
            </Sheet>

            {/* Desktop & Tablet Landscape Sidebar Collapse Trigger (lg+) */}
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={toggleSidebarCollapsed}
              title={sidebarCollapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
              aria-label={sidebarCollapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
              aria-expanded={!sidebarCollapsed}
              className="hidden lg:inline-flex shrink-0"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="size-5 text-primary" />
              ) : (
                <PanelLeftClose className="size-5 text-muted-foreground" />
              )}
            </Button>

            <div className="min-w-0">
              <p
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.14em] text-gold",
                  !sidebarCollapsed && "lg:hidden"
                )}
              >
                Mona Simulado
              </p>
              <h1 className="truncate font-serif text-base sm:text-lg font-semibold text-foreground">
                {pageTitle}
              </h1>
            </div>
          </div>

          <ReadingControls />
        </header>

        {/* Main Scrollable Content */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-3.5 py-5 sm:px-6 md:px-8 pb-28 lg:pb-12">
          {children}
          <footer className="mt-12 border-t border-border/70 pt-6 text-center">
            <p className="font-serif text-sm italic text-muted-foreground">
              Desenvolvido com carinho por quem ama muito a{" "}
              <span className="not-italic font-semibold text-primary">Monalysa</span> e torce por
              cada conquista sua.
            </p>
          </footer>
        </main>

        {/* Bottom Dock for Mobile & Tablet Portrait (< lg) */}
        <nav
          aria-label="Navegação rápida"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-card/95 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
            {quickBottomNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-medium transition-colors",
                    active
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="size-4.5" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
