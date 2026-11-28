"use client";

import React from "react";
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Clock,
  Info,
  Lightbulb,
  Scale,
  Sparkles,
  Bookmark,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudy } from "@/context/study-context";
import type { CalloutBlock, StudyCase, StudyModule } from "@/types/study";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PdfExportButton } from "@/components/pdf/pdf-export-button";

function CalloutCard({ callout }: { callout: CalloutBlock }) {
  const stylesMap = {
    info: {
      wrapper: "border-slate-blue/30 bg-slate-blue-soft/65",
      title: "text-slate-blue",
      icon: <Info className="size-4.5 text-slate-blue shrink-0 mt-0.5" />,
    },
    tip: {
      wrapper: "border-sage/30 bg-sage-soft/65",
      title: "text-sage",
      icon: <Lightbulb className="size-4.5 text-sage shrink-0 mt-0.5" />,
    },
    warning: {
      wrapper: "border-wine/30 bg-wine-soft/75",
      title: "text-wine",
      icon: <AlertTriangle className="size-4.5 text-wine shrink-0 mt-0.5" />,
    },
    article: {
      wrapper: "border-gold/40 bg-gold-soft/75",
      title: "text-gold",
      icon: <Scale className="size-4.5 text-gold shrink-0 mt-0.5" />,
    },
    formula: {
      wrapper: "border-rose-dust/40 bg-rose-soft/75",
      title: "text-wine",
      icon: <Sparkles className="size-4.5 text-rose-dust shrink-0 mt-0.5" />,
    },
  };

  const s = stylesMap[callout.variant];

  return (
    <div className={cn("rounded-2xl border p-4 sm:p-5", s.wrapper)}>
      <div className="flex items-start gap-3">
        {s.icon}
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className={cn("font-semibold text-sm tracking-tight", s.title)}>
            {callout.title}
          </p>
          <p className="study-prose text-foreground/90 whitespace-pre-line">
            {callout.body}
          </p>
          {callout.articles && callout.articles.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {callout.articles.map((art) => (
                <Badge key={art} variant="outline" className="font-mono text-[11px]">
                  {art}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CaseCard({ item, subject }: { item: StudyCase; subject: "dip" | "sucessoes" }) {
  return (
    <Card className="overflow-hidden border-t-4 border-t-primary">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="wine">{item.category}</Badge>
          {item.organ && <Badge variant="gold">{item.organ}</Badge>}
          {item.year && <Badge variant="outline">{item.year}</Badge>}
        </div>
        <CardTitle className="mt-1.5 text-lg sm:text-xl text-foreground">
          {item.title}
        </CardTitle>
        <CardDescription>{item.subtitle}</CardDescription>
        {item.parties && (
          <p className="text-xs font-medium text-muted-foreground pt-1">
            Partes: <span className="text-foreground">{item.parties}</span>
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3 study-prose">
          <div className="rounded-xl bg-muted/55 p-4 border border-border/60">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              {subject === "dip" ? "Contexto & Fatos" : "Cenário do Caso"}
            </p>
            <p className="text-foreground/90">{item.facts}</p>
          </div>

          <div className="px-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-1">
              Questão Jurídica Central
            </p>
            <p className="font-medium text-foreground">{item.legalIssue}</p>
          </div>

          <div className="rounded-xl bg-card p-4 border border-border">
            <p className="text-xs font-semibold uppercase tracking-wider text-wine mb-1.5">
              {subject === "dip" ? "Decisão & Fundamento" : "Resolução Passo a Passo"}
            </p>
            <p className="text-foreground/90 whitespace-pre-line">{item.decision}</p>
          </div>
        </div>

        <div className="rounded-xl border border-rose-dust/35 bg-rose-soft/65 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-wine mb-1 flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-gold" />
            Por que isso cai na prova
          </p>
          <p className="text-sm leading-relaxed text-foreground/90">{item.examTakeaway}</p>
        </div>

        {item.articles && item.articles.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.articles.map((art) => (
              <Badge key={art} variant="secondary" className="font-mono text-[11px]">
                {art}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ApostilaViewer({
  moduleData,
  extraPdfButton,
}: {
  moduleData: StudyModule;
  extraPdfButton?: React.ReactNode;
}) {
  const { completedTopics, toggleTopicCompleted } = useStudy();

  const totalSections = moduleData.sections.length;
  const completedCount = moduleData.sections.filter((s) =>
    completedTopics.includes(s.id)
  ).length;
  const progressPct = totalSections > 0 ? Math.round((completedCount / totalSections) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Editorial Header Card */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-rose-soft/55 p-6 sm:p-8 shadow-sm">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="wine">{moduleData.code}</Badge>
              <Badge variant="gold">
                <Clock className="size-3" />
                ~{moduleData.estimatedMinutes} min de leitura
              </Badge>
              <Badge variant="outline">
                {moduleData.cases.length}{" "}
                {moduleData.subject === "dip" ? "casos reais" : "casos resolvidos"}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <PdfExportButton
                themeId={moduleData.pdfThemeId}
                label="Baixar PDF deste tema"
                variant="gold"
              />
              {extraPdfButton}
            </div>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
              {moduleData.title}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {moduleData.subtitle}
            </p>
          </div>

          <p className="study-prose rounded-2xl border border-gold/25 bg-gold-soft/45 p-4 text-foreground/90">
            {moduleData.intro}
          </p>

          {/* Module Progress Bar */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <BookOpenCheck className="size-4 text-primary" />
                Progresso de leitura deste módulo
              </span>
              <span className="font-semibold text-primary">
                {completedCount} de {totalSections} capítulos ({progressPct}%)
              </span>
            </div>
            <Progress value={progressPct} />
          </div>
        </div>
      </div>

      {/* Quick Jump Index Pills */}
      <div className="rounded-2xl border border-border/80 bg-card/85 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5 flex items-center gap-1.5">
          <Bookmark className="size-3.5 text-gold" />
          Sumário rápido — toque para ir direto ao capítulo
        </p>
        <div className="flex flex-wrap gap-2">
          {moduleData.sections.map((sec) => {
            const done = completedTopics.includes(sec.id);
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                  done
                    ? "border-sage/35 bg-sage-soft/75 text-sage"
                    : "border-border bg-background hover:border-primary/40 hover:text-primary"
                )}
              >
                {done ? (
                  <CheckCircle2 className="size-3.5 shrink-0" />
                ) : (
                  <span className="font-mono text-[11px] text-gold font-semibold">
                    {sec.number}
                  </span>
                )}
                <span className="line-clamp-1">{sec.title.split(":")[0]}</span>
              </a>
            );
          })}
          <a
            href={`#casos-${moduleData.id}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-wine/30 bg-wine-soft/70 px-3 py-1.5 text-xs font-semibold text-wine hover:bg-wine-soft transition-colors"
          >
            <Scale className="size-3.5" />
            Casos Práticos ({moduleData.cases.length})
          </a>
          <a
            href={`#resumo-${moduleData.id}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-gold/35 bg-gold-soft/70 px-3 py-1.5 text-xs font-semibold text-gold hover:bg-gold-soft transition-colors"
          >
            <Sparkles className="size-3.5" />
            Resumo Relâmpago
          </a>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {moduleData.sections.map((section) => {
          const isDone = completedTopics.includes(section.id);
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-3xl border border-border/80 bg-card p-5 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-border/70 pb-4">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-gold">
                    Capítulo {section.number}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground leading-snug">
                    {section.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{section.summary}</p>
                </div>

                <Button
                  type="button"
                  variant={isDone ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => toggleTopicCompleted(section.id)}
                  className={cn(
                    "shrink-0 self-start",
                    isDone && "border border-sage/35 bg-sage-soft text-sage hover:bg-sage-soft/80"
                  )}
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 className="size-4" />
                      Estudado
                    </>
                  ) : (
                    <>
                      <Circle className="size-4" />
                      Marcar como lido
                    </>
                  )}
                </Button>
              </div>

              {/* Paragraphs */}
              <div className="space-y-4 study-prose text-foreground/92">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Bullet Points */}
              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <div className="space-y-3">
                  {section.bulletPoints.map((bp, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-border/70 bg-background/70 p-4 study-prose"
                    >
                      {bp.label && (
                        <p className="font-semibold text-wine mb-1">{bp.label}</p>
                      )}
                      <p className="text-foreground/90">{bp.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Articles / Legal Basis */}
              {section.articles && section.articles.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">
                    Base Legal:
                  </span>
                  {section.articles.map((art) => (
                    <Badge key={art} variant="wine" className="font-mono text-[11px] py-1">
                      {art}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Comparison Table */}
              {section.table && (
                <div className="space-y-1.5">
                  <p className="sm:hidden text-[11px] font-medium text-muted-foreground text-right">
                    Deslize a tabela para o lado →
                  </p>
                  <div className="overflow-hidden rounded-2xl border border-border">
                    {section.table.caption && (
                      <div className="bg-muted/70 px-3.5 sm:px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-wine border-b border-border">
                        {section.table.caption}
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-primary text-primary-foreground">
                            {section.table.headers.map((h, i) => (
                              <th
                                key={i}
                                className="px-3 sm:px-4 py-2.5 sm:py-3 font-semibold text-[11px] sm:text-xs uppercase tracking-wider"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/70">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="odd:bg-card even:bg-muted/30 align-top"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={cn(
                                    "px-3 sm:px-4 py-3 sm:py-3.5 leading-relaxed",
                                    cIdx === 0
                                      ? "font-semibold text-foreground min-w-28 sm:min-w-36"
                                      : "text-foreground/85 min-w-40 sm:min-w-44"
                                  )}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Callout */}
              {section.callout && <CalloutCard callout={section.callout} />}
            </section>
          );
        })}
      </div>

      {/* Cases Section */}
      <section id={`casos-${moduleData.id}`} className="scroll-mt-24 space-y-5 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <Badge variant="rose" className="mb-2">
              {moduleData.subject === "dip"
                ? "Jurisprudência & Exemplos Históricos"
                : "Exemplos Numéricos Resolvidos"}
            </Badge>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              {moduleData.subject === "dip"
                ? "Casos Práticos que Caem na Prova"
                : "Casos Práticos de Partilha Passo a Passo"}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            {moduleData.cases.length} casos analisados em detalhe
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {moduleData.cases.map((c) => (
            <CaseCard key={c.id} item={c} subject={moduleData.subject} />
          ))}
        </div>
      </section>

      {/* Quick Review */}
      <section
        id={`resumo-${moduleData.id}`}
        className="scroll-mt-24 rounded-3xl border-2 border-gold/40 bg-gradient-to-br from-gold-soft/65 via-card to-rose-soft/50 p-6 sm:p-8"
      >
        <div className="flex items-center gap-2.5 mb-4">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
            <Sparkles className="size-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Revisão de Véspera
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
              {moduleData.quickReview.title}
            </h3>
          </div>
        </div>

        <Accordion type="single" collapsible defaultValue="review-items">
          <AccordionItem value="review-items" className="border-none">
            <AccordionTrigger className="py-2 text-sm text-wine hover:no-underline">
              Ver todos os {moduleData.quickReview.points.length} pontos essenciais
            </AccordionTrigger>
            <AccordionContent className="pt-2">
              <ul className="space-y-3">
                {moduleData.quickReview.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl bg-card/90 p-3.5 border border-border/70 study-prose"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-foreground/92">{pt}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
