"use client";

import React, { useState } from "react";
import { Check, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PdfThemeId } from "@/types/study";

interface PdfExportButtonProps {
  themeId: PdfThemeId;
  label?: string;
  variant?: "default" | "outline" | "secondary" | "gold" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export function PdfExportButton({
  themeId,
  label = "Exportar PDF",
  variant = "gold",
  size = "default",
  className,
}: PdfExportButtonProps) {
  const [status, setStatus] = useState<"idle" | "generating" | "done" | "error">("idle");

  async function handleExport() {
    if (status === "generating") return;
    setStatus("generating");
    try {
      const [{ pdf }, { buildStudyPdfDocument, PDF_FILE_NAMES }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf/study-pdf-document"),
      ]);

      const doc = buildStudyPdfDocument(themeId);
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = PDF_FILE_NAMES[themeId];
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      setStatus("done");
      setTimeout(() => setStatus("idle"), 2600);
    } catch (err) {
      console.error("Erro ao gerar PDF:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleExport}
      disabled={status === "generating"}
      className={className}
    >
      {status === "generating" ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          Gerando PDF...
        </>
      ) : status === "done" ? (
        <>
          <Check className="size-4" />
          PDF baixado!
        </>
      ) : status === "error" ? (
        <>Tentar novamente</>
      ) : (
        <>
          <Download className="size-4" />
          {label}
        </>
      )}
    </Button>
  );
}
