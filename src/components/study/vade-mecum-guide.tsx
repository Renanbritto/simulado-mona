"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  Highlighter,
  Link2,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudy } from "@/context/study-context";
import {
  VADE_COLOR_META,
  VADE_MARKING_RULES,
  vadeMecumArticles,
} from "@/data/sucessoes/vade-mecum";
import type { VadeArticle, VadeColor } from "@/types/study";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PdfExportButton } from "@/components/pdf/pdf-export-button";

const DIPLOMAS = [
  "Todos",
  "Código Civil (2002)",
  "CPC (2015)",
  "STF / CNJ / Súmulas",
] as const;

const COLOR_BORDER_CLASS: Record<VadeColor, string> = {
  wine: "border-l-wine",
  gold: "border-l-gold",
  sage: "border-l-sage",
  blue: "border-l-slate-blue",
};

export function VadeMecumGuide() {
  const { checkedArticles, toggleArticleChecked } = useStudy();
  const [search, setSearch] = useState("");
  const [diplomaFilter, setDiplomaFilter] = useState<(typeof DIPLOMAS)[number]>("Todos");
  const [colorFilter, setColorFilter] = useState<VadeColor | "all">("all");
  const [onlyPending, setOnlyPending] = useState(false);

  const totalCount = vadeMecumArticles.length;
  const markedCount = vadeMecumArticles.filter((a) => checkedArticles.includes(a.id)).length;
  const pct = Math.round((markedCount / totalCount) * 100);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vadeMecumArticles.filter((item) => {
      if (diplomaFilter !== "Todos" && item.diploma !== diplomaFilter) return false;
      if (colorFilter !== "all" && item.color !== colorFilter) return false;
      if (onlyPending && checkedArticles.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.article.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.whenToUse.toLowerCase().includes(q)
      );
    });
  }, [search, diplomaFilter, colorFilter, onlyPending, checkedArticles]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-card to-gold-soft/60 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="wine">
                <BookMarked className="size-3" /> Prova com Consulta
              </Badge>
              <Badge variant="gold">
                <Highlighter className="size-3" /> Código de 4 Cores
              </Badge>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
              Guia de Marcação do Vade Mecum: Partilha de Bens
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Abra seu Vade Mecum físico e vá marcando cada artigo abaixo com a cor sugerida. Toque na
              caixinha para salvar o que você já grifou e confira as remissões permitidas!
            </p>
          </div>

          <PdfExportButton
            themeId="sucessoes-vade"
            label="Exportar Guia do Vade (PDF)"
            variant="gold"
          />
        </div>

        {/* Checklist Progress */}
        <div className="space-y-2 rounded-2xl border border-border/70 bg-card/85 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground flex items-center gap-2">
              <CheckCircle2 className="size-4 text-sage" />
              Artigos marcados no seu Vade Mecum
            </span>
            <span className="font-bold text-primary">
              {markedCount} de {totalCount} ({pct}%)
            </span>
          </div>
          <Progress value={pct} />
        </div>
      </div>

      {/* 4-Color Highlighter Legend (interactive filter!) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Legenda de Marca-Texto (toque numa cor para filtrar)
          </p>
          {colorFilter !== "all" && (
            <button
              type="button"
              onClick={() => setColorFilter("all")}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              Mostrar todas as cores
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(["wine", "gold", "sage", "blue"] as VadeColor[]).map((c) => {
            const meta = VADE_COLOR_META[c];
            const active = colorFilter === c;
            const countInColor = vadeMecumArticles.filter((a) => a.color === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setColorFilter(active ? "all" : c)}
                className={cn(
                  "rounded-2xl border-2 p-4 text-left transition-all cursor-pointer",
                  active
                    ? "border-primary bg-secondary/50 shadow-xs"
                    : "border-border bg-card hover:border-rose-dust/45"
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="flex items-center gap-2 font-semibold text-xs text-foreground">
                    <span className={cn("size-3 rounded-full shrink-0", meta.dotClass)} />
                    {meta.shortLabel}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {countInColor}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {meta.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rules Accordion: What is allowed vs forbidden in Vade Mecum */}
      <Card className="border-gold/35 bg-gold-soft/35">
        <CardContent className="py-2 px-5">
          <Accordion type="single" collapsible>
            <AccordionItem value="rules" className="border-none">
              <AccordionTrigger className="py-3 text-sm font-semibold text-wine hover:no-underline">
                <span className="flex items-center gap-2">
                  <AlertCircle className="size-4 text-gold" />
                  O que PODE e o que NÃO PODE marcar no Vade Mecum na hora da prova
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="rounded-2xl bg-card p-4 border border-sage/30 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-sage flex items-center gap-1.5">
                      <ShieldCheck className="size-4" /> Permitido (Seguro)
                    </p>
                    <ul className="space-y-1.5 text-sm text-foreground/90">
                      {VADE_MARKING_RULES.allowed.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="size-4 text-sage shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-card p-4 border border-destructive/30 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-destructive flex items-center gap-1.5">
                      <XCircle className="size-4" /> Evite / Proibido
                    </p>
                    <ul className="space-y-1.5 text-sm text-foreground/90">
                      {VADE_MARKING_RULES.forbidden.map((r, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <XCircle className="size-4 text-destructive shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por artigo ou tema (ex: 1.832, colação, 1 ano)..."
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DIPLOMAS.map((d) => (
            <Button
              key={d}
              type="button"
              size="sm"
              variant={diplomaFilter === d ? "default" : "outline"}
              onClick={() => setDiplomaFilter(d)}
            >
              {d === "Código Civil (2002)"
                ? "CC/2002"
                : d === "CPC (2015)"
                  ? "CPC/2015"
                  : d === "STF / CNJ / Súmulas"
                    ? "STF & CNJ"
                    : "Todos"}
            </Button>
          ))}
          <Button
            type="button"
            size="sm"
            variant={onlyPending ? "gold" : "outline"}
            onClick={() => setOnlyPending((p) => !p)}
          >
            {onlyPending ? "Mostrando pendentes" : "Só pendentes"}
          </Button>
        </div>
      </div>

      {/* Articles List */}
      <div className="space-y-3.5">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground text-sm">
              Nenhum artigo encontrado com esses filtros. Tente limpar a busca!
            </CardContent>
          </Card>
        ) : (
          filtered.map((item: VadeArticle) => {
            const isChecked = checkedArticles.includes(item.id);
            const meta = VADE_COLOR_META[item.color];
            return (
              <Card
                key={item.id}
                className={cn(
                  "border-l-4 transition-all",
                  COLOR_BORDER_CLASS[item.color],
                  isChecked && "bg-muted/35 opacity-85"
                )}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start gap-3.5">
                    <Checkbox
                      id={item.id}
                      checked={isChecked}
                      onCheckedChange={() => toggleArticleChecked(item.id)}
                      className="mt-1"
                    />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={meta.badgeVariant} className="font-mono text-xs py-0.5">
                          {item.article}
                        </Badge>
                        <Badge variant="outline">{item.diploma}</Badge>
                        <Badge
                          variant={item.priority === "Essencial" ? "wine" : "secondary"}
                        >
                          {item.priority}
                        </Badge>
                      </div>
                      <label
                        htmlFor={item.id}
                        className={cn(
                          "block font-serif text-lg sm:text-xl font-bold text-foreground cursor-pointer",
                          isChecked && "line-through text-muted-foreground"
                        )}
                      >
                        {item.title}
                      </label>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="px-5 sm:pl-15 sm:pr-6 space-y-3 text-sm">
                  <p className="study-prose text-foreground/90">{item.summary}</p>
                  <div className="rounded-xl bg-background/80 border border-border/70 p-3">
                    <span className="font-semibold text-wine">Quando consultar na prova: </span>
                    <span className="text-foreground/85">{item.whenToUse}</span>
                  </div>
                  {item.crossReferences.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground mr-1">
                        <Link2 className="size-3.5 text-gold" />
                        Remissões para anotar ao lado:
                      </span>
                      {item.crossReferences.map((ref) => (
                        <Badge key={ref} variant="gold" className="font-mono text-[11px]">
                          {ref}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
