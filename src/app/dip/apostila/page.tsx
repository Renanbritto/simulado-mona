"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FileCheck2, Globe2, Scale } from "lucide-react";
import { dipConflitosModule, dipGattModule } from "@/data/dip/modules";
import { ApostilaViewer } from "@/components/study/apostila-viewer";
import { PdfExportButton } from "@/components/pdf/pdf-export-button";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DipApostilaPage() {
  const fullPdfButton = (
    <PdfExportButton
      themeId="dip-completo"
      label="PDF Completo DIP + Questões"
      variant="outline"
    />
  );

  return (
    <div className="space-y-6">
      <Tabs defaultValue="gatt" className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <TabsList className="grid grid-cols-2 w-full sm:inline-flex sm:w-auto">
            <TabsTrigger value="gatt" className="gap-1.5 sm:gap-2 px-2.5 sm:px-4 text-xs sm:text-sm">
              <Globe2 className="size-4 shrink-0" />
              <span className="sm:hidden">1. GATT / OMC</span>
              <span className="hidden sm:inline">1. Direito Econômico (GATT/OMC)</span>
            </TabsTrigger>
            <TabsTrigger value="conflitos" className="gap-1.5 sm:gap-2 px-2.5 sm:px-4 text-xs sm:text-sm">
              <Scale className="size-4 shrink-0" />
              <span className="sm:hidden">2. Conflitos & Casos</span>
              <span className="hidden sm:inline">2. Resolução Pacífica & Casos</span>
            </TabsTrigger>
          </TabsList>

          <Button asChild variant="default" size="sm" className="w-full sm:w-auto shrink-0">
            <Link href="/dip/simulado">
              <FileCheck2 className="size-4" />
              Ir para o Simulado (10Q)
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <TabsContent value="gatt" className="mt-4">
          <ApostilaViewer moduleData={dipGattModule} extraPdfButton={fullPdfButton} />
        </TabsContent>

        <TabsContent value="conflitos" className="mt-4">
          <ApostilaViewer moduleData={dipConflitosModule} extraPdfButton={fullPdfButton} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
