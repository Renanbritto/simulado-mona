"use client";

import React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { PdfThemeId, QuizQuestion, StudyModule, VadeArticle } from "@/types/study";
import { dipConflitosModule, dipGattModule } from "@/data/dip/modules";
import { dipQuestions } from "@/data/dip/questions";
import { sucessoesPartilhaModule } from "@/data/sucessoes/partilha-module";
import { VADE_COLOR_META, vadeMecumArticles, VADE_MARKING_RULES } from "@/data/sucessoes/vade-mecum";

/**
 * Sanitize characters outside PDF standard WinAnsiEncoding so Helvetica/Times
 * always render crisp Portuguese text with zero missing-glyph boxes.
 */
function cleanPdfText(input: string): string {
  return input
    .replaceAll("→", "->")
    .replaceAll("←", "<-")
    .replaceAll("≠", "!=")
    .replaceAll("×", "x")
    .replaceAll("÷", "/")
    .replaceAll("•", "-")
    .replaceAll("\u2726", "*")
    .replaceAll("\u2014", " - ")
    .replaceAll("\u2013", "-")
    .replaceAll("‘", "'")
    .replaceAll("’", "'")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("…", "...");
}

const COLORS = {
  wine: "#6E1F36",
  wineSoft: "#F6E9EC",
  gold: "#9E7834",
  goldSoft: "#F7F0E0",
  rose: "#B86E78",
  roseSoft: "#F9EDEF",
  sage: "#3D6B59",
  sageSoft: "#E9F3EE",
  blue: "#38587A",
  blueSoft: "#EAF1F8",
  paper: "#FAF6F0",
  ink: "#2A1E21",
  muted: "#645357",
  border: "#E2D5C8",
  white: "#FFFFFF",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 52,
    paddingBottom: 52,
    paddingHorizontal: 42,
    backgroundColor: COLORS.white,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    color: COLORS.ink,
    lineHeight: 1.48,
  },
  runningHeader: {
    position: "absolute",
    top: 20,
    left: 42,
    right: 42,
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 0.75,
    borderBottomColor: COLORS.border,
    paddingBottom: 5,
    fontSize: 7.5,
    color: COLORS.muted,
  },
  runningFooter: {
    position: "absolute",
    bottom: 20,
    left: 42,
    right: 42,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 0.75,
    borderTopColor: COLORS.border,
    paddingTop: 5,
    fontSize: 7.5,
    color: COLORS.muted,
  },
  banner: {
    backgroundColor: COLORS.wine,
    borderRadius: 8,
    padding: 18,
    marginBottom: 16,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.gold,
  },
  bannerEyebrow: {
    color: "#E8C88A",
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontFamily: "Times-Bold",
    lineHeight: 1.2,
    marginBottom: 5,
  },
  bannerSubtitle: {
    color: "#F3DDE1",
    fontSize: 9.5,
    lineHeight: 1.4,
  },
  introBox: {
    backgroundColor: COLORS.paper,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
    padding: 10,
    borderRadius: 4,
    marginBottom: 14,
  },
  sectionContainer: {
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 4,
    marginBottom: 7,
  },
  sectionNumber: {
    fontFamily: "Helvetica-Bold",
    color: COLORS.gold,
    fontSize: 10,
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: "Times-Bold",
    color: COLORS.wine,
    fontSize: 13,
    flex: 1,
  },
  paragraph: {
    marginBottom: 6,
    textAlign: "justify",
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 5,
    paddingLeft: 4,
  },
  bulletDot: {
    width: 10,
    color: COLORS.wine,
    fontFamily: "Helvetica-Bold",
  },
  bulletBody: {
    flex: 1,
    textAlign: "justify",
  },
  bold: {
    fontFamily: "Helvetica-Bold",
  },
  articlesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 4,
    marginBottom: 7,
  },
  articleChip: {
    backgroundColor: COLORS.wineSoft,
    color: COLORS.wine,
    borderWidth: 0.6,
    borderColor: "#DFC0C7",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    fontSize: 7.8,
    fontFamily: "Helvetica-Bold",
  },
  callout: {
    backgroundColor: COLORS.goldSoft,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
    borderRadius: 4,
    padding: 9,
    marginTop: 6,
    marginBottom: 8,
  },
  calloutWarning: {
    backgroundColor: COLORS.roseSoft,
    borderLeftColor: COLORS.wine,
  },
  calloutTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8.8,
    color: COLORS.wine,
    marginBottom: 3,
  },
  table: {
    borderWidth: 0.75,
    borderColor: COLORS.border,
    borderRadius: 4,
    marginVertical: 7,
    overflow: "hidden",
  },
  tableCaption: {
    backgroundColor: COLORS.paper,
    padding: 5,
    fontFamily: "Helvetica-Bold",
    fontSize: 8.2,
    color: COLORS.wine,
    borderBottomWidth: 0.75,
    borderBottomColor: COLORS.border,
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: COLORS.wine,
    paddingVertical: 5,
    paddingHorizontal: 6,
  },
  tableHeaderCell: {
    flex: 1,
    color: COLORS.white,
    fontFamily: "Helvetica-Bold",
    fontSize: 8,
    paddingRight: 5,
  },
  tableRow: {
    flexDirection: "row",
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
    paddingVertical: 5,
    paddingHorizontal: 6,
  },
  tableRowAlt: {
    backgroundColor: "#FCFAF6",
  },
  tableCell: {
    flex: 1,
    fontSize: 8.2,
    lineHeight: 1.38,
    paddingRight: 5,
  },
  caseCard: {
    borderWidth: 0.85,
    borderColor: COLORS.border,
    borderTopWidth: 2.5,
    borderTopColor: COLORS.wine,
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#FFFDFB",
  },
  caseHeader: {
    marginBottom: 5,
  },
  caseMeta: {
    fontSize: 7.5,
    fontFamily: "Helvetica-Bold",
    color: COLORS.gold,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  caseTitle: {
    fontFamily: "Times-Bold",
    fontSize: 11.5,
    color: COLORS.wine,
    marginBottom: 2,
  },
  caseSubtitle: {
    fontSize: 8.5,
    color: COLORS.muted,
  },
  caseBlock: {
    marginTop: 4,
  },
  caseTakeaway: {
    marginTop: 6,
    padding: 7,
    borderRadius: 4,
    backgroundColor: COLORS.wineSoft,
  },
  reviewBox: {
    backgroundColor: COLORS.paper,
    borderWidth: 1,
    borderColor: COLORS.gold,
    borderRadius: 6,
    padding: 12,
    marginTop: 8,
  },
  reviewTitle: {
    fontFamily: "Times-Bold",
    fontSize: 12,
    color: COLORS.wine,
    marginBottom: 6,
  },
  vadeRow: {
    borderWidth: 0.75,
    borderColor: COLORS.border,
    borderLeftWidth: 3.5,
    borderRadius: 4,
    padding: 8,
    marginBottom: 7,
    backgroundColor: COLORS.white,
  },
  questionBox: {
    borderWidth: 0.75,
    borderColor: COLORS.border,
    borderRadius: 5,
    padding: 9,
    marginBottom: 9,
  },
});

function ModulePdfPages({ mod }: { mod: StudyModule }) {
  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.runningHeader} fixed>
        <Text>{cleanPdfText(`Mona Simulado | ${mod.code}`)}</Text>
        <Text>{cleanPdfText(mod.title)}</Text>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerEyebrow}>{cleanPdfText(`Mona Simulado · ${mod.code}`)}</Text>
        <Text style={styles.bannerTitle}>{cleanPdfText(mod.title)}</Text>
        <Text style={styles.bannerSubtitle}>{cleanPdfText(mod.subtitle)}</Text>
      </View>

      <View style={styles.introBox}>
        <Text>{cleanPdfText(mod.intro)}</Text>
      </View>

      {mod.sections.map((section) => (
        <View key={section.id} style={styles.sectionContainer}>
          <View style={styles.sectionHeader} wrap={false}>
            <Text style={styles.sectionNumber}>{section.number}</Text>
            <Text style={styles.sectionTitle}>{cleanPdfText(section.title)}</Text>
          </View>

          {section.paragraphs.map((p, idx) => (
            <Text key={idx} style={styles.paragraph}>
              {cleanPdfText(p)}
            </Text>
          ))}

          {section.bulletPoints?.map((bp, idx) => (
            <View key={idx} style={styles.bulletItem} wrap={false}>
              <Text style={styles.bulletDot}>-</Text>
              <Text style={styles.bulletBody}>
                {bp.label ? <Text style={styles.bold}>{cleanPdfText(bp.label)}: </Text> : null}
                {cleanPdfText(bp.text)}
              </Text>
            </View>
          ))}

          {section.articles && section.articles.length > 0 && (
            <View style={styles.articlesRow} wrap={false}>
              {section.articles.map((art, idx) => (
                <Text key={idx} style={styles.articleChip}>
                  {cleanPdfText(art)}
                </Text>
              ))}
            </View>
          )}

          {section.table && (
            <View style={styles.table} wrap={false}>
              {section.table.caption && (
                <Text style={styles.tableCaption}>{cleanPdfText(section.table.caption)}</Text>
              )}
              <View style={styles.tableHeaderRow}>
                {section.table.headers.map((h, i) => (
                  <Text key={i} style={styles.tableHeaderCell}>
                    {cleanPdfText(h)}
                  </Text>
                ))}
              </View>
              {section.table.rows.map((row, rIdx) => (
                <View
                  key={rIdx}
                  style={[styles.tableRow, rIdx % 2 === 1 ? styles.tableRowAlt : {}]}
                >
                  {row.map((cell, cIdx) => (
                    <Text
                      key={cIdx}
                      style={[styles.tableCell, cIdx === 0 ? styles.bold : {}]}
                    >
                      {cleanPdfText(cell)}
                    </Text>
                  ))}
                </View>
              ))}
            </View>
          )}

          {section.callout && (
            <View
              style={[
                styles.callout,
                section.callout.variant === "warning" ? styles.calloutWarning : {},
              ]}
              wrap={false}
            >
              <Text style={styles.calloutTitle}>{cleanPdfText(section.callout.title)}</Text>
              <Text>{cleanPdfText(section.callout.body)}</Text>
            </View>
          )}
        </View>
      ))}

      {/* Casos Práticos */}
      {mod.cases.length > 0 && (
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader} wrap={false}>
            <Text style={styles.sectionNumber}>CASOS</Text>
            <Text style={styles.sectionTitle}>
              {mod.subject === "dip"
                ? "Casos Emblemáticos e Jurisprudência de Prova"
                : "Casos Práticos de Partilha Resolvidos Passo a Passo"}
            </Text>
          </View>

          {mod.cases.map((c) => (
            <View key={c.id} style={styles.caseCard} wrap={false}>
              <View style={styles.caseHeader}>
                <Text style={styles.caseMeta}>
                  {cleanPdfText(
                    [c.category, c.organ, c.year].filter(Boolean).join(" | ")
                  )}
                </Text>
                <Text style={styles.caseTitle}>{cleanPdfText(c.title)}</Text>
                <Text style={styles.caseSubtitle}>{cleanPdfText(c.subtitle)}</Text>
              </View>

              <Text style={styles.caseBlock}>
                <Text style={styles.bold}>Fatos: </Text>
                {cleanPdfText(c.facts)}
              </Text>
              <Text style={styles.caseBlock}>
                <Text style={styles.bold}>Questão Jurídica: </Text>
                {cleanPdfText(c.legalIssue)}
              </Text>
              <Text style={styles.caseBlock}>
                <Text style={styles.bold}>
                  {mod.subject === "dip" ? "Decisão: " : "Resolução / Cálculo: "}
                </Text>
                {cleanPdfText(c.decision)}
              </Text>

              <View style={styles.caseTakeaway}>
                <Text>
                  <Text style={[styles.bold, { color: COLORS.wine }]}>Ponto de Prova: </Text>
                  {cleanPdfText(c.examTakeaway)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Quick Review */}
      <View style={styles.reviewBox} wrap={false}>
        <Text style={styles.reviewTitle}>{cleanPdfText(mod.quickReview.title)}</Text>
        {mod.quickReview.points.map((pt, i) => (
          <View key={i} style={styles.bulletItem}>
            <Text style={styles.bulletDot}>*</Text>
            <Text style={styles.bulletBody}>{cleanPdfText(pt)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.runningFooter} fixed>
        <Text>Mona Simulado - Material de Estudo Personalizado</Text>
        <Text
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </View>
    </Page>
  );
}

function QuestionsPdfPage({
  title,
  questions,
}: {
  title: string;
  questions: QuizQuestion[];
}) {
  const letters = ["A", "B", "C", "D"];
  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.runningHeader} fixed>
        <Text>Mona Simulado | Caderno de Questões Comentadas</Text>
        <Text>{cleanPdfText(title)}</Text>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerEyebrow}>Mona Simulado · Treino Objetivo</Text>
        <Text style={styles.bannerTitle}>{cleanPdfText(title)}</Text>
        <Text style={styles.bannerSubtitle}>
          {`${questions.length} questões de múltipla escolha com gabarito fundamentado ao final de cada item.`}
        </Text>
      </View>

      {questions.map((q, idx) => (
        <View key={q.id} style={styles.questionBox} wrap={false}>
          <Text style={[styles.caseMeta, { marginBottom: 3 }]}>
            {cleanPdfText(`Questão ${idx + 1} | ${q.topicLabel} | Nível: ${q.difficulty}`)}
          </Text>
          <Text style={[styles.paragraph, styles.bold]}>{cleanPdfText(q.statement)}</Text>
          {q.options.map((opt, oIdx) => (
            <Text key={oIdx} style={{ marginBottom: 3, paddingLeft: 6 }}>
              <Text style={styles.bold}>{letters[oIdx]}) </Text>
              {cleanPdfText(opt)}
            </Text>
          ))}
          <View style={[styles.caseTakeaway, { marginTop: 5 }]}>
            <Text>
              <Text style={[styles.bold, { color: COLORS.wine }]}>
                {`Gabarito: ${letters[q.correctIndex]} - `}
              </Text>
              {cleanPdfText(q.explanation)}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.runningFooter} fixed>
        <Text>Mona Simulado - Caderno de Questões</Text>
        <Text
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </View>
    </Page>
  );
}

function VadeMecumPdfPage({ articles }: { articles: VadeArticle[] }) {
  const borderColorByTag = {
    wine: COLORS.wine,
    gold: COLORS.gold,
    sage: COLORS.sage,
    blue: COLORS.blue,
  };

  return (
    <Page size="A4" style={styles.page}>
      <View style={styles.runningHeader} fixed>
        <Text>Mona Simulado | Guia de Marcação do Vade Mecum</Text>
        <Text>Direito das Sucessões - Partilha de Bens</Text>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerEyebrow}>Mona Simulado · Prova com Consulta</Text>
        <Text style={styles.bannerTitle}>Guia de Marcação do Vade Mecum: Partilha de Bens</Text>
        <Text style={styles.bannerSubtitle}>
          Artigos exatos do Código Civil (2002), CPC (2015) e entendimentos do STF/CNJ organizados por cor de marca-texto e remissões permitidas.
        </Text>
      </View>

      <View style={styles.callout} wrap={false}>
        <Text style={styles.calloutTitle}>Código de 4 Cores Sugerido para o seu Vade Mecum</Text>
        {(["wine", "gold", "sage", "blue"] as const).map((c) => (
          <Text key={c} style={{ marginBottom: 2 }}>
            <Text style={styles.bold}>{cleanPdfText(VADE_COLOR_META[c].label)}: </Text>
            {cleanPdfText(VADE_COLOR_META[c].description)}
          </Text>
        ))}
      </View>

      <View style={[styles.callout, styles.calloutWarning]} wrap={false}>
        <Text style={styles.calloutTitle}>Regras de Ouro: O que PODE e o que NÃO PODE no Vade</Text>
        <Text style={{ marginBottom: 3 }}>
          <Text style={styles.bold}>PODE: </Text>
          {cleanPdfText(VADE_MARKING_RULES.allowed.join(" "))}
        </Text>
        <Text>
          <Text style={styles.bold}>NÃO PODE: </Text>
          {cleanPdfText(VADE_MARKING_RULES.forbidden.join(" "))}
        </Text>
      </View>

      {articles.map((item) => (
        <View
          key={item.id}
          style={[
            styles.vadeRow,
            { borderLeftColor: borderColorByTag[item.color] },
          ]}
          wrap={false}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 2,
            }}
          >
            <Text style={[styles.bold, { color: borderColorByTag[item.color], fontSize: 10 }]}>
              {cleanPdfText(`[ ] ${item.article} - ${item.title}`)}
            </Text>
            <Text style={{ fontSize: 7.5, color: COLORS.muted }}>
              {cleanPdfText(`${item.diploma} | ${item.priority}`)}
            </Text>
          </View>
          <Text style={{ marginBottom: 2 }}>{cleanPdfText(item.summary)}</Text>
          <Text style={{ fontSize: 8.4, color: COLORS.muted }}>
            <Text style={styles.bold}>Quando usar: </Text>
            {cleanPdfText(item.whenToUse)}
          </Text>
          {item.crossReferences.length > 0 && (
            <Text style={{ fontSize: 8, color: COLORS.wine, marginTop: 2 }}>
              <Text style={styles.bold}>Remissões permitidas: </Text>
              {cleanPdfText(item.crossReferences.join(" | "))}
            </Text>
          )}
        </View>
      ))}

      <View style={styles.runningFooter} fixed>
        <Text>Mona Simulado - Guia de Marcação do Vade Mecum</Text>
        <Text
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </View>
    </Page>
  );
}

export function buildStudyPdfDocument(themeId: PdfThemeId) {
  switch (themeId) {
    case "dip-gatt":
      return (
        <Document
          title="Mona Simulado - DIP: Direito Econômico Internacional (GATT/OMC)"
          author="Mona Simulado"
        >
          <ModulePdfPages mod={dipGattModule} />
        </Document>
      );
    case "dip-conflitos":
      return (
        <Document
          title="Mona Simulado - DIP: Resolução Pacífica de Conflitos"
          author="Mona Simulado"
        >
          <ModulePdfPages mod={dipConflitosModule} />
        </Document>
      );
    case "dip-completo":
      return (
        <Document
          title="Mona Simulado - Apostila Completa de Direito Internacional Público"
          author="Mona Simulado"
        >
          <ModulePdfPages mod={dipGattModule} />
          <ModulePdfPages mod={dipConflitosModule} />
          <QuestionsPdfPage
            title="Direito Internacional Público - 20 Questões Comentadas"
            questions={dipQuestions}
          />
        </Document>
      );
    case "sucessoes-partilha":
      return (
        <Document
          title="Mona Simulado - Sucessões: Partilha de Bens"
          author="Mona Simulado"
        >
          <ModulePdfPages mod={sucessoesPartilhaModule} />
        </Document>
      );
    case "sucessoes-vade":
      return (
        <Document
          title="Mona Simulado - Guia de Marcação do Vade Mecum (Partilha de Bens)"
          author="Mona Simulado"
        >
          <VadeMecumPdfPage articles={vadeMecumArticles} />
        </Document>
      );
  }
}

export const PDF_FILE_NAMES: Record<PdfThemeId, string> = {
  "dip-gatt": "Mona-Simulado-DIP-GATT-OMC.pdf",
  "dip-conflitos": "Mona-Simulado-DIP-Resolucao-Pacifica-Conflitos.pdf",
  "dip-completo": "Mona-Simulado-DIP-Apostila-Completa-e-Questoes.pdf",
  "sucessoes-partilha": "Mona-Simulado-Sucessoes-Partilha-de-Bens.pdf",
  "sucessoes-vade": "Mona-Simulado-Guia-Vade-Mecum-Partilha.pdf",
};
