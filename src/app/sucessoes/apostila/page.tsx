"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookMarked, Calculator, CheckSquare } from "lucide-react";
import { sucessoesPartilhaModule } from "@/data/sucessoes/partilha-module";
import { ApostilaViewer } from "@/components/study/apostila-viewer";
import { PdfExportButton } from "@/components/pdf/pdf-export-button";
import { Button } from "@/components/ui/button";

export default function SucessoesApostilaPage() {
  return (
    <div className="space-y-6">
      {/* Quick Action Bar for Sucessões tools */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-border bg-card/85 p-3.5">
        <p className="text-xs sm:text-sm font-medium text-muted-foreground px-1">
          Ferramentas complementares para sua prova com consulta:
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="gold" size="sm">
            <Link href="/sucessoes/vade-mecum">
              <BookMarked className="size-4" />
              Guia do Vade Mecum
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/sucessoes/simulador">
              <Calculator className="size-4 text-primary" />
              Simulador Art. 1.829
            </Link>
          </Button>
          <Button asChild variant="default" size="sm">
            <Link href="/sucessoes/simulado">
              <CheckSquare className="size-4" />
              Questões Práticas
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <ApostilaViewer
        moduleData={sucessoesPartilhaModule}
        extraPdfButton={
          <PdfExportButton
            themeId="sucessoes-vade"
            label="Baixar Guia do Vade (PDF)"
            variant="outline"
          />
        }
      />
    </div>
  );
}
