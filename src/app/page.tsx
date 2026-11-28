"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calculator,
  CheckSquare,
  FileCheck2,
  FileDown,
  Globe2,
  Heart,
  Scale,
  ScrollText,
  Sparkles,
} from "lucide-react";
import { useStudy } from "@/context/study-context";
import { dipModules } from "@/data/dip/modules";
import { sucessoesPartilhaModule } from "@/data/sucessoes/partilha-module";
import { vadeMecumArticles } from "@/data/sucessoes/vade-mecum";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PdfExportButton } from "@/components/pdf/pdf-export-button";
import type { PdfThemeId } from "@/types/study";

const PDF_ITEMS: {
  id: PdfThemeId;
  title: string;
  subtitle: string;
  tag: string;
}[] = [
  {
    id: "dip-gatt",
    title: "DIP · Direito Econômico (GATT / OMC)",
    subtitle: "Princípios, Defesa Comercial, OSC e 4 casos reais",
    tag: "DIP · Tema 1",
  },
  {
    id: "dip-conflitos",
    title: "DIP · Resolução Pacífica de Conflitos",
    subtitle: "Carta da ONU, meios diplomáticos/jurisdicionais e 6 casos clássicos",
    tag: "DIP · Tema 2",
  },
  {
    id: "dip-completo",
    title: "DIP · Apostila Completa + 20 Questões",
    subtitle: "Os dois módulos completos + caderno de questões comentadas",
    tag: "Pacote Completo",
  },
  {
    id: "sucessoes-partilha",
    title: "Sucessões · Apostila de Partilha de Bens",
    subtitle: "Meação, concorrência, colação, partilha, CPC e 5 casos resolvidos",
    tag: "Sucessões",
  },
  {
    id: "sucessoes-vade",
    title: "Sucessões · Guia de Marcação do Vade Mecum",
    subtitle: "26 artigos essenciais organizados por 4 cores + remissões permitidas",
    tag: "Prova com Consulta",
  },
];

export default function HomePage() {
  const { completedTopics, checkedArticles, quizHistory } = useStudy();

  const dipSectionIds = dipModules.flatMap((m) => m.sections.map((s) => s.id));
  const sucSectionIds = sucessoesPartilhaModule.sections.map((s) => s.id);

  const dipCompleted = dipSectionIds.filter((id) => completedTopics.includes(id)).length;
  const sucCompleted = sucSectionIds.filter((id) => completedTopics.includes(id)).length;
  const vadeCompleted = vadeMecumArticles.filter((a) => checkedArticles.includes(a.id)).length;

  const dipPct = Math.round((dipCompleted / dipSectionIds.length) * 100);
  const sucPct = Math.round((sucCompleted / sucSectionIds.length) * 100);
  const vadePct = Math.round((vadeCompleted / vadeMecumArticles.length) * 100);

  const bestDipScore = quizHistory
    .filter((q) => q.subject === "dip")
    .reduce((best, q) => Math.max(best, Math.round((q.score / q.total) * 100)), 0);

  return (
    <div className="space-y-8">
      {/* Editorial Hero Greeting */}
      <section className="relative overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-br from-card via-wine-soft/45 to-gold-soft/65 p-6 sm:p-9 shadow-sm">
        <div className="absolute -right-12 -top-12 size-56 rounded-full bg-rose-dust/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 left-1/3 size-48 rounded-full bg-gold/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-card/85 px-3.5 py-1 text-xs font-semibold text-wine shadow-xs">
              <Heart className="size-3.5 fill-rose-dust text-rose-dust" />
              Feito especialmente para você, Mona
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
              Seu caderno de estudos para gabaritar{" "}
              <span className="text-primary">DIP</span> e{" "}
              <span className="text-primary">Sucessões</span>.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Apostilas detalhadas com casos práticos, simulados no formato da prova, guia colorido
              de artigos para marcar no seu Vade Mecum e exportação em PDF com 1 toque — tudo
              adaptado para leitura confortável no tablet.
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-1 gap-2 sm:gap-2.5 md:min-w-52 shrink-0">
            <div className="rounded-2xl border border-border/80 bg-card/90 p-2.5 sm:p-3.5 flex md:items-center md:justify-between flex-col md:flex-row gap-0.5 sm:gap-1 text-center md:text-left">
              <span className="text-[11px] sm:text-xs text-muted-foreground">Apostilas</span>
              <span className="font-serif text-lg sm:text-xl font-bold text-primary">
                {dipCompleted + sucCompleted}/{dipSectionIds.length + sucSectionIds.length}
              </span>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/90 p-2.5 sm:p-3.5 flex md:items-center md:justify-between flex-col md:flex-row gap-0.5 sm:gap-1 text-center md:text-left">
              <span className="text-[11px] sm:text-xs text-muted-foreground">Vade</span>
              <span className="font-serif text-lg sm:text-xl font-bold text-gold">
                {vadeCompleted}/{vadeMecumArticles.length}
              </span>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card/90 p-2.5 sm:p-3.5 flex md:items-center md:justify-between flex-col md:flex-row gap-0.5 sm:gap-1 text-center md:text-left">
              <span className="text-[11px] sm:text-xs text-muted-foreground">Melhor DIP</span>
              <span className="font-serif text-lg sm:text-xl font-bold text-sage">
                {bestDipScore > 0 ? `${bestDipScore}%` : "—"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Two Main Subject Cards (side-by-side on tablet landscape) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Direito Internacional Público */}
        <Card className="relative overflow-hidden border-t-4 border-t-primary flex flex-col justify-between">
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-wine-soft text-wine">
                <Globe2 className="size-6" />
              </div>
              <Badge variant="wine">Prova: 10 Questões Objetivas</Badge>
            </div>
            <div>
              <CardTitle className="text-2xl">Direito Internacional Público</CardTitle>
              <CardDescription className="mt-1.5">
                <strong>Direito Econômico (GATT / OMC)</strong> e{" "}
                <strong>Resolução Pacífica de Conflitos Internacionais</strong> com 10 casos reais
                explicados e simulado calibrado para a prova.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="gold">GATT 1947 → OMC</Badge>
              <Badge variant="outline">Art. 33 ONU & CIJ</Badge>
              <Badge variant="rose">10 Casos Reais</Badge>
              <Badge variant="secondary">20 Questões</Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-muted-foreground">Leitura da apostila DIP</span>
                <span className="text-primary font-semibold">{dipPct}%</span>
              </div>
              <Progress value={dipPct} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Button asChild className="w-full justify-between">
                <Link href="/dip/apostila">
                  <span className="flex items-center gap-2">
                    <BookOpen className="size-4" />
                    Ler Apostila
                  </span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-between">
                <Link href="/dip/simulado">
                  <span className="flex items-center gap-2">
                    <FileCheck2 className="size-4 text-primary" />
                    Simulado 10Q
                  </span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Direito das Sucessões — Partilha */}
        <Card className="relative overflow-hidden border-t-4 border-t-gold flex flex-col justify-between">
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-gold-soft text-gold">
                <Scale className="size-6" />
              </div>
              <Badge variant="gold">Prova COM Consulta ao Vade</Badge>
            </div>
            <div>
              <CardTitle className="text-2xl">Sucessões: Partilha de Bens</CardTitle>
              <CardDescription className="mt-1.5">
                Apostila detalhada passo a passo, <strong>Guia Colorido do Vade Mecum</strong>{" "}
                (CC + CPC + STF/CNJ), <strong>Simulador Visual do Art. 1.829</strong> e questões
                práticas comentadas.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="wine">CC 1.829–2.027</Badge>
              <Badge variant="blue">CPC 610–673</Badge>
              <Badge variant="gold">26 Artigos Vade</Badge>
              <Badge variant="sage">Simulador R$</Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-muted-foreground">Apostila</span>
                  <span className="text-primary font-semibold">{sucPct}%</span>
                </div>
                <Progress value={sucPct} />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-muted-foreground">Vade marcado</span>
                  <span className="text-gold font-semibold">{vadePct}%</span>
                </div>
                <Progress value={vadePct} indicatorClassName="bg-gold" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <Button asChild className="w-full justify-between px-3 sm:px-4 text-xs sm:text-sm">
                <Link href="/sucessoes/apostila">
                  <span className="flex items-center gap-1.5 truncate">
                    <ScrollText className="size-4 shrink-0" />
                    Apostila
                  </span>
                  <ArrowRight className="size-3.5 sm:size-4 shrink-0" />
                </Link>
              </Button>
              <Button asChild variant="gold" className="w-full justify-between px-3 sm:px-4 text-xs sm:text-sm">
                <Link href="/sucessoes/vade-mecum">
                  <span className="flex items-center gap-1.5 truncate">
                    <BookMarked className="size-4 shrink-0" />
                    Guia Vade
                  </span>
                  <ArrowRight className="size-3.5 sm:size-4 shrink-0" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-between px-3 sm:px-4 text-xs sm:text-sm">
                <Link href="/sucessoes/simulador">
                  <span className="flex items-center gap-1.5 truncate">
                    <Calculator className="size-4 shrink-0 text-primary" />
                    Simulador
                  </span>
                  <ArrowRight className="size-3.5 sm:size-4 shrink-0" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full justify-between px-3 sm:px-4 text-xs sm:text-sm">
                <Link href="/sucessoes/simulado">
                  <span className="flex items-center gap-1.5 truncate">
                    <CheckSquare className="size-4 shrink-0 text-primary" />
                    Simulado
                  </span>
                  <ArrowRight className="size-3.5 sm:size-4 shrink-0" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Central de Exportação PDF por Tema */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <Badge variant="gold" className="mb-2">
              <FileDown className="size-3" /> Pronto para GoodNotes / Samsung Notes / Impressão
            </Badge>
            <h3 className="font-serif text-2xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="size-5 text-gold" />
              Exportar Apostilas em PDF por Tema
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            PDFs vetoriais A4 com texto selecionável — baixe com 1 toque no tablet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PDF_ITEMS.map((item) => (
            <Card key={item.id} className="justify-between">
              <CardHeader className="pb-2">
                <Badge variant="secondary" className="mb-1">
                  {item.tag}
                </Badge>
                <CardTitle className="text-base font-bold leading-snug">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-xs">{item.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <PdfExportButton
                  themeId={item.id}
                  label="Baixar PDF"
                  variant="outline"
                  size="sm"
                  className="w-full"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
