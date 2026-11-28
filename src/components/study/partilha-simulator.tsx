"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Calculator,
  HeartHandshake,
  Home,
  Minus,
  Plus,
  Scale,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

type RelationshipType = "casamento" | "uniao_estavel";
type MaritalRegime =
  | "comunhao_parcial"
  | "comunhao_universal"
  | "separacao_convencional"
  | "separacao_obrigatoria"
  | "participacao_aquestos";
type HeirClass = "descendentes" | "ascendentes" | "so_conjuge";
type AscendantSetup = "both_parents" | "one_parent" | "grandparents";

const REGIMES: { id: MaritalRegime; label: string; shortDesc: string }[] = [
  {
    id: "comunhao_parcial",
    label: "Comunhão Parcial",
    shortDesc: "Regime legal padrão: meação nos comuns + herança nos particulares",
  },
  {
    id: "comunhao_universal",
    label: "Comunhão Universal",
    shortDesc: "Meação de 50% em tudo; não concorre com descendentes",
  },
  {
    id: "separacao_convencional",
    label: "Separação Convencional",
    shortDesc: "Sem meação; concorre com descendentes em todos os bens (STJ)",
  },
  {
    id: "separacao_obrigatoria",
    label: "Separação Obrigatória",
    shortDesc: "Art. 1.641 CC: não concorre com descendentes (atenção à Súmula 377)",
  },
  {
    id: "participacao_aquestos",
    label: "Partic. Final nos Aquestos",
    shortDesc: "Meação nos aquestos + concorrência nos particulares",
  },
];

function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

interface ShareRow {
  label: string;
  role: string;
  meacao: number;
  heranca: number;
  total: number;
  colorClass: string;
}

export function PartilhaSimulator() {
  const [relationship, setRelationship] = useState<RelationshipType>("casamento");
  const [regime, setRegime] = useState<MaritalRegime>("comunhao_parcial");
  const [commonAssets, setCommonAssets] = useState<number>(600000);
  const [privateAssets, setPrivateAssets] = useState<number>(300000);
  const [debts, setDebts] = useState<number>(0);
  const [heirClass, setHeirClass] = useState<HeirClass>("descendentes");
  const [commonChildren, setCommonChildren] = useState<number>(2);
  const [exclusiveChildren, setExclusiveChildren] = useState<number>(0);
  const [ascendantSetup, setAscendantSetup] = useState<AscendantSetup>("both_parents");
  const [hasWill, setHasWill] = useState<boolean>(false);

  const spouseLabel = relationship === "casamento" ? "Cônjuge Sobrevivente" : "Companheiro(a) Sobrevivente";

  function applyPreset(preset: "parcial" | "reserva" | "hibrida" | "ascendentes") {
    setDebts(0);
    setHasWill(false);
    if (preset === "parcial") {
      setRelationship("casamento");
      setRegime("comunhao_parcial");
      setCommonAssets(600000);
      setPrivateAssets(300000);
      setHeirClass("descendentes");
      setCommonChildren(2);
      setExclusiveChildren(0);
    } else if (preset === "reserva") {
      setRelationship("casamento");
      setRegime("separacao_convencional");
      setCommonAssets(0);
      setPrivateAssets(1200000);
      setHeirClass("descendentes");
      setCommonChildren(4);
      setExclusiveChildren(0);
    } else if (preset === "hibrida") {
      setRelationship("casamento");
      setRegime("separacao_convencional");
      setCommonAssets(0);
      setPrivateAssets(1000000);
      setHeirClass("descendentes");
      setCommonChildren(2);
      setExclusiveChildren(2);
    } else {
      setRelationship("uniao_estavel");
      setRegime("comunhao_parcial");
      setCommonAssets(400000);
      setPrivateAssets(200000);
      setHeirClass("ascendentes");
      setAscendantSetup("both_parents");
    }
  }

  const calc = useMemo(() => {
    const safeCommon = Math.max(0, commonAssets);
    const safePrivate = Math.max(0, privateAssets);
    const safeDebts = Math.max(0, debts);

    let meacao = 0;
    let grossCommonEstate = 0;
    let grossPrivateEstate = 0;

    if (regime === "comunhao_universal") {
      const pool = safeCommon + safePrivate;
      meacao = pool * 0.5;
      grossCommonEstate = pool * 0.5;
      grossPrivateEstate = 0;
    } else if (regime === "comunhao_parcial" || regime === "participacao_aquestos") {
      meacao = safeCommon * 0.5;
      grossCommonEstate = safeCommon * 0.5;
      grossPrivateEstate = safePrivate;
    } else {
      meacao = 0;
      grossCommonEstate = 0;
      grossPrivateEstate = safeCommon + safePrivate;
    }

    const grossEstate = grossCommonEstate + grossPrivateEstate;
    const paidDebts = Math.min(safeDebts, grossEstate);
    const unpaidDebts = Math.max(0, safeDebts - grossEstate);
    const netEstate = Math.max(0, grossEstate - paidDebts);

    const netRatio = grossEstate > 0 ? netEstate / grossEstate : 0;
    const netCommonEstate = grossCommonEstate * netRatio;
    const netPrivateEstate = grossPrivateEstate * netRatio;

    // If will exists, all scenarios here involve necessary heirs (descendants, ascendants or spouse/partner), so 50% available
    const availablePortion = hasWill ? netEstate * 0.5 : 0;
    const legalEstateRatio = hasWill ? 0.5 : 1;
    const legalCommon = netCommonEstate * legalEstateRatio;
    const legalPrivate = netPrivateEstate * legalEstateRatio;
    const legalTotal = netEstate * legalEstateRatio;

    const rows: ShareRow[] = [];
    const articles: string[] = ["Art. 1.784 CC (Saisine)"];
    const notes: string[] = [];

    if (relationship === "uniao_estavel") {
      articles.push("STF Temas 498 e 809 (Companheiro = Cônjuge)");
      notes.push(
        "União estável equiparada ao casamento na sucessão (inconstitucionalidade do Art. 1.790 CC — STF RE 878.694 e RE 646.721)."
      );
    }

    if (unpaidDebts > 0) {
      articles.push("Arts. 1.792 e 1.997 CC (Intra vires hereditatis)");
      notes.push(
        `As dívidas superaram a herança em ${formatBRL(unpaidDebts)}. Os herdeiros NÃO respondem com patrimônio pessoal pelo excedente!`
      );
    } else if (paidDebts > 0) {
      articles.push("Art. 1.997 CC (Pagamento de dívidas)");
    }

    if (hasWill && netEstate > 0) {
      articles.push("Arts. 1.789, 1.845 e 1.846 CC (Legítima 50% / Disponível 50%)");
      notes.push(
        `Com herdeiros necessários, o testamento respeita a legítima (50% = ${formatBRL(legalTotal)}) e pode dispor livremente de até 50% (${formatBRL(availablePortion)}).`
      );
    }

    let spouseHeranca = 0;

    if (heirClass === "descendentes") {
      const totalChildren = Math.max(1, commonChildren + exclusiveChildren);
      const safeCommonKids = commonChildren + exclusiveChildren === 0 ? 1 : commonChildren;
      const safeExclusiveKids = commonChildren + exclusiveChildren === 0 ? 0 : exclusiveChildren;

      articles.push("Art. 1.829, I CC");

      const concursOnPrivate =
        regime === "comunhao_parcial" ||
        regime === "participacao_aquestos" ||
        regime === "separacao_convencional";

      if (regime === "comunhao_universal") {
        notes.push("Na Comunhão Universal, o cônjuge/companheiro já tem meação de 50% em tudo e NÃO concorre na herança com descendentes.");
      } else if (regime === "separacao_obrigatoria") {
        notes.push("Na Separação Obrigatória (Art. 1.641 CC), não há concorrência com descendentes. Atenção à Súmula 377 do STF se houver prova de esforço comum na aquisição de bens!");
        articles.push("Art. 1.641 CC", "Súmula 377 STF");
      } else if (regime === "comunhao_parcial") {
        notes.push("Na Comunhão Parcial (STJ REsp 1.368.123), há meação de 50% nos bens comuns e concorrência sucessória APENAS nos bens particulares.");
        articles.push("STJ REsp 1.368.123");
      } else if (regime === "separacao_convencional") {
        notes.push("Na Separação Convencional, o cônjuge/companheiro CONCORRE com os descendentes sobre toda a herança (jurisprudência consolidada do STJ).");
      }

      const perChildFromCommon = legalCommon / totalChildren;
      let perChildFromPrivate = 0;

      if (concursOnPrivate && legalPrivate > 0) {
        articles.push("Art. 1.832 CC");
        const isPureCommonFilial = safeCommonKids > 0 && safeExclusiveKids === 0;
        const reserveTriggered = isPureCommonFilial && totalChildren >= 4;

        if (reserveTriggered) {
          spouseHeranca = legalPrivate * 0.25;
          perChildFromPrivate = (legalPrivate * 0.75) / totalChildren;
          notes.push(
            `RESERVA DE 1/4 ACIONADA (Art. 1.832 CC): como há ${totalChildren} filhos COMUNS, o sobrevivente recebe no mínimo 25% da massa em concorrência, e os filhos dividem os 75% restantes.`
          );
        } else {
          spouseHeranca = legalPrivate / (totalChildren + 1);
          perChildFromPrivate = legalPrivate / (totalChildren + 1);
          if (safeCommonKids > 0 && safeExclusiveKids > 0) {
            articles.push("Enunciado 527 CJF");
            notes.push(
              "FILIAÇÃO HÍBRIDA (filhos comuns + exclusivos): afasta-se a reserva de 1/4 do Art. 1.832 CC (Enunciado 527 CJF), dividindo-se igualmente por cabeça!"
            );
          } else if (safeExclusiveKids > 0 && safeCommonKids === 0) {
            notes.push(
              "Filhos exclusivos do falecido: sem reserva de 1/4 — divisão igualitária por cabeça (Art. 1.832 CC)."
            );
          }
        }
      } else {
        perChildFromPrivate = legalPrivate / totalChildren;
      }

      const perChildTotal = perChildFromCommon + perChildFromPrivate;

      rows.push({
        label: spouseLabel,
        role:
          meacao > 0 && spouseHeranca > 0
            ? "Meeiro(a) + Herdeiro(a)"
            : meacao > 0
              ? "Apenas Meeiro(a)"
              : spouseHeranca > 0
                ? "Herdeiro(a) Concorrente"
                : "Sem meação e sem herança",
        meacao,
        heranca: spouseHeranca,
        total: meacao + spouseHeranca,
        colorClass: "bg-primary",
      });

      if (safeCommonKids > 0) {
        rows.push({
          label:
            safeCommonKids === 1
              ? "Filho(a) Comum (1)"
              : `Filhos Comuns (${safeCommonKids} × ${formatBRL(perChildTotal)})`,
          role: "Descendentes (herdeiros necessários)",
          meacao: 0,
          heranca: perChildTotal * safeCommonKids,
          total: perChildTotal * safeCommonKids,
          colorClass: "bg-gold",
        });
      }

      if (safeExclusiveKids > 0) {
        rows.push({
          label:
            safeExclusiveKids === 1
              ? "Filho(a) Exclusivo(a) (1)"
              : `Filhos Exclusivos (${safeExclusiveKids} × ${formatBRL(perChildTotal)})`,
          role: "Descendentes exclusivos do falecido",
          meacao: 0,
          heranca: perChildTotal * safeExclusiveKids,
          total: perChildTotal * safeExclusiveKids,
          colorClass: "bg-rose-dust",
        });
      }
    } else if (heirClass === "ascendentes") {
      articles.push("Art. 1.829, II CC", "Arts. 1.836 e 1.837 CC");
      notes.push(
        "Com ASCENDENTES, o cônjuge/companheiro concorre sobre TODA a herança, independentemente do regime de bens!"
      );

      if (ascendantSetup === "both_parents") {
        spouseHeranca = legalTotal / 3;
        const parentsEach = legalTotal / 3;
        rows.push({
          label: spouseLabel,
          role: meacao > 0 ? "Meeiro(a) + 1/3 da Herança" : "Herdeiro(a) (1/3)",
          meacao,
          heranca: spouseHeranca,
          total: meacao + spouseHeranca,
          colorClass: "bg-primary",
        });
        rows.push({
          label: `Pai e Mãe (2 × ${formatBRL(parentsEach)})`,
          role: "Ascendentes de 1º grau (1/3 cada)",
          meacao: 0,
          heranca: parentsEach * 2,
          total: parentsEach * 2,
          colorClass: "bg-gold",
        });
      } else if (ascendantSetup === "one_parent") {
        spouseHeranca = legalTotal * 0.5;
        const parentShare = legalTotal * 0.5;
        rows.push({
          label: spouseLabel,
          role: meacao > 0 ? "Meeiro(a) + 1/2 da Herança" : "Herdeiro(a) (1/2)",
          meacao,
          heranca: spouseHeranca,
          total: meacao + spouseHeranca,
          colorClass: "bg-primary",
        });
        rows.push({
          label: "Genitor Sobrevivente (Pai ou Mãe)",
          role: "Único ascendente de 1º grau (1/2)",
          meacao: 0,
          heranca: parentShare,
          total: parentShare,
          colorClass: "bg-gold",
        });
      } else {
        spouseHeranca = legalTotal * 0.5;
        const grandparentsShare = legalTotal * 0.5;
        rows.push({
          label: spouseLabel,
          role: meacao > 0 ? "Meeiro(a) + 1/2 da Herança" : "Herdeiro(a) (1/2)",
          meacao,
          heranca: spouseHeranca,
          total: meacao + spouseHeranca,
          colorClass: "bg-primary",
        });
        rows.push({
          label: "Avós / Ascendentes de Grau Maior",
          role: "Dividem 1/2 por linhas (paterna e materna — Art. 1.836, §2º)",
          meacao: 0,
          heranca: grandparentsShare,
          total: grandparentsShare,
          colorClass: "bg-gold",
        });
      }
    } else {
      articles.push("Art. 1.829, III CC", "Art. 1.838 CC");
      spouseHeranca = legalTotal;
      notes.push(
        "Sem descendentes e sem ascendentes, o cônjuge/companheiro herda 100% da herança legítima (Art. 1.838 CC), independentemente do regime de bens, excluindo irmãos/colaterais!"
      );
      rows.push({
        label: spouseLabel,
        role: "Herdeiro(a) Universal (100% da legítima)",
        meacao,
        heranca: spouseHeranca,
        total: meacao + spouseHeranca,
        colorClass: "bg-primary",
      });
    }

    if (hasWill && availablePortion > 0) {
      rows.push({
        label: "Beneficiários do Testamento (Parte Disponível)",
        role: "Até 50% da herança líquida (Art. 1.789 CC)",
        meacao: 0,
        heranca: availablePortion,
        total: availablePortion,
        colorClass: "bg-sage",
      });
    }

    articles.push("Art. 1.831 CC (Direito Real de Habitação)");

    const totalDistributed = meacao + netEstate;

    return {
      meacao,
      grossEstate,
      paidDebts,
      unpaidDebts,
      netEstate,
      totalDistributed,
      rows,
      articles: Array.from(new Set(articles)),
      notes,
    };
  }, [
    relationship,
    regime,
    commonAssets,
    privateAssets,
    debts,
    heirClass,
    commonChildren,
    exclusiveChildren,
    ascendantSetup,
    hasWill,
    spouseLabel,
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-card to-rose-soft/55 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="wine">
            <Calculator className="size-3" /> Simulador Interativo
          </Badge>
          <Badge variant="gold">Art. 1.829 & Art. 1.832 CC</Badge>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
          Simulador Visual de Partilha de Bens
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
          Teste qualquer combinação de regime de bens, patrimônio e herdeiros para visualizar
          instantaneamente a separação entre <strong>meação</strong> e <strong>herança</strong> e os
          artigos exatos para citar na prova.
        </p>

        {/* One-tap Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">
            Cenários rápidos:
          </span>
          <Button size="sm" variant="outline" onClick={() => applyPreset("parcial")}>
            Comunhão Parcial (2 filhos)
          </Button>
          <Button size="sm" variant="outline" onClick={() => applyPreset("reserva")}>
            Reserva de 1/4 (4 filhos)
          </Button>
          <Button size="sm" variant="outline" onClick={() => applyPreset("hibrida")}>
            Filiação Híbrida
          </Button>
          <Button size="sm" variant="outline" onClick={() => applyPreset("ascendentes")}>
            União Estável + Pais
          </Button>
        </div>
      </div>

      {/* Main 2-Column Layout on Tablet Landscape / Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Controls */}
        <div className="lg:col-span-6 space-y-5">
          {/* 1. Vínculo e Regime */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <HeartHandshake className="size-5 text-primary" />
                1. Relacionamento e Regime de Bens
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: "casamento", label: "Casamento" },
                    { id: "uniao_estavel", label: "União Estável" },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRelationship(r.id)}
                    className={cn(
                      "min-h-11 rounded-xl border-2 px-3 py-2 text-sm font-semibold transition-all cursor-pointer",
                      relationship === r.id
                        ? "border-primary bg-wine-soft/70 text-wine"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {REGIMES.map((rg) => {
                  const active = regime === rg.id;
                  return (
                    <button
                      key={rg.id}
                      type="button"
                      onClick={() => setRegime(rg.id)}
                      className={cn(
                        "w-full text-left rounded-xl border-2 p-3.5 transition-all cursor-pointer",
                        active
                          ? "border-primary bg-wine-soft/50"
                          : "border-border bg-background/60 hover:border-rose-dust/50"
                      )}
                    >
                      <p className="text-sm font-semibold text-foreground">{rg.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{rg.shortDesc}</p>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* 2. Patrimônio */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Scale className="size-5 text-gold" />
                2. Patrimônio e Dívidas (R$)
              </CardTitle>
              <CardDescription>
                Informe o valor bruto dos bens comuns, bens particulares do falecido e eventuais dívidas.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {regime === "separacao_convencional" || regime === "separacao_obrigatoria"
                    ? "Bens adquiridos na constância (em nome do falecido)"
                    : "Bens Comuns do Casal (Aquestos)"}
                </label>
                <Input
                  type="number"
                  min={0}
                  step={50000}
                  value={commonAssets}
                  onChange={(e) => setCommonAssets(Number(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Bens Particulares do Falecido (anteriores ou herança/doação)
                </label>
                <Input
                  type="number"
                  min={0}
                  step={50000}
                  value={privateAssets}
                  onChange={(e) => setPrivateAssets(Number(e.target.value) || 0)}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Dívidas do Falecido (Art. 1.997 CC)
                </label>
                <Input
                  type="number"
                  min={0}
                  step={10000}
                  value={debts}
                  onChange={(e) => setDebts(Number(e.target.value) || 0)}
                />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/70 p-3.5">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Deixou testamento dispondo da parte disponível?
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Separa até 50% da herança líquida para o testamento (Art. 1.789 CC).
                  </p>
                </div>
                <Switch checked={hasWill} onCheckedChange={setHasWill} />
              </div>
            </CardContent>
          </Card>

          {/* 3. Herdeiros */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="size-5 text-rose-dust" />
                3. Quem Sobreviveu (Ordem de Vocação)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {(
                  [
                    { id: "descendentes", label: "Descendentes" },
                    { id: "ascendentes", label: "Ascendentes" },
                    { id: "so_conjuge", label: "Só Sobreviv." },
                  ] as const
                ).map((hc) => (
                  <button
                    key={hc.id}
                    type="button"
                    onClick={() => setHeirClass(hc.id)}
                    className={cn(
                      "min-h-11 rounded-xl border-2 px-1.5 sm:px-2 py-2 text-[11px] sm:text-sm font-semibold transition-all cursor-pointer",
                      heirClass === hc.id
                        ? "border-primary bg-wine-soft/70 text-wine"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {hc.label}
                  </button>
                ))}
              </div>

              {heirClass === "descendentes" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl border border-border bg-background/70 p-3.5 space-y-2">
                    <p className="text-xs font-semibold text-foreground">Filhos COMUNS do casal</p>
                    <div className="flex items-center justify-between gap-2">
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="outline"
                        onClick={() => setCommonChildren((n) => Math.max(0, n - 1))}
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="font-serif text-2xl font-bold text-primary">
                        {commonChildren}
                      </span>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="outline"
                        onClick={() => setCommonChildren((n) => Math.min(10, n + 1))}
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-background/70 p-3.5 space-y-2">
                    <p className="text-xs font-semibold text-foreground">
                      Filhos EXCLUSIVOS do falecido
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="outline"
                        onClick={() => setExclusiveChildren((n) => Math.max(0, n - 1))}
                      >
                        <Minus className="size-4" />
                      </Button>
                      <span className="font-serif text-2xl font-bold text-rose-dust">
                        {exclusiveChildren}
                      </span>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="outline"
                        onClick={() => setExclusiveChildren((n) => Math.min(10, n + 1))}
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {heirClass === "ascendentes" && (
                <div className="space-y-2">
                  {(
                    [
                      { id: "both_parents", label: "Pai e Mãe vivos (1º grau) → sobrevivente leva 1/3" },
                      { id: "one_parent", label: "Apenas 1 genitor vivo → sobrevivente leva 1/2" },
                      { id: "grandparents", label: "Avós / grau maior → sobrevivente leva 1/2" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAscendantSetup(opt.id)}
                      className={cn(
                        "w-full text-left rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all cursor-pointer",
                        ascendantSetup === opt.id
                          ? "border-primary bg-wine-soft/55 text-wine"
                          : "border-border bg-background/60 text-foreground/85"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: Live Results */}
        <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-20">
          {/* Summary Totals */}
          <Card className="border-2 border-primary/25 bg-gradient-to-br from-card via-card to-gold-soft/45">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-xl flex items-center gap-2">
                  <Sparkles className="size-5 text-gold" />
                  Resultado da Partilha
                </CardTitle>
                <Badge variant="gold">Cálculo ao vivo</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* 3 KPI Boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border bg-card p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    1º Meação
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-wine">
                    {formatBRL(calc.meacao)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Não entra na herança</p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    2º Herança Líquida
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-gold">
                    {formatBRL(calc.netEstate)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {calc.paidDebts > 0
                      ? `Já abatidos ${formatBRL(calc.paidDebts)}`
                      : "Monte partível"}
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Total Partilhado
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold text-foreground">
                    {formatBRL(calc.totalDistributed)}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Meação + Herança</p>
                </div>
              </div>

              {/* Distribution Bars */}
              <div className="space-y-3.5">
                {calc.rows.map((row) => {
                  const pct =
                    calc.totalDistributed > 0
                      ? Math.round((row.total / calc.totalDistributed) * 1000) / 10
                      : 0;
                  return (
                    <div
                      key={row.label}
                      className="rounded-2xl border border-border/80 bg-card p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-sm text-foreground">{row.label}</p>
                          <p className="text-xs text-muted-foreground">{row.role}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-serif text-lg font-bold text-primary">
                            {formatBRL(row.total)}
                          </p>
                          <p className="text-xs font-mono text-muted-foreground">{pct}%</p>
                        </div>
                      </div>

                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn("h-full rounded-full transition-all duration-300", row.colorClass)}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>

                      {row.meacao > 0 && (
                        <p className="text-xs text-muted-foreground">
                          Composição: <strong>{formatBRL(row.meacao)}</strong> de meação +{" "}
                          <strong>{formatBRL(row.heranca)}</strong> de herança.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Legal Explanations */}
              <div className="space-y-2.5">
                {calc.notes.map((note, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-gold/30 bg-gold-soft/55 p-3.5 text-xs sm:text-sm text-foreground/90 leading-relaxed"
                  >
                    <AlertTriangle className="size-4 text-gold shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}

                <div className="flex items-start gap-2.5 rounded-xl border border-sage/30 bg-sage-soft/55 p-3.5 text-xs sm:text-sm text-foreground/90">
                  <Home className="size-4 text-sage shrink-0 mt-0.5" />
                  <span>
                    <strong>Lembrete de ouro (Art. 1.831 CC):</strong> Independentemente do regime, se
                    houver um único imóvel residencial da família a inventariar, o sobrevivente tem{" "}
                    <strong>Direito Real de Habitação</strong> vitalício!
                  </span>
                </div>
              </div>

              {/* Articles to Cite */}
              <div className="space-y-2 pt-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Artigos do Vade Mecum para fundamentar este caso:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {calc.articles.map((art) => (
                    <Badge key={art} variant="wine" className="font-mono text-[11px] py-1">
                      {art}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
