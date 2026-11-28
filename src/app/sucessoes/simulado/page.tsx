"use client";

import React from "react";
import { sucessoesQuestions } from "@/data/sucessoes/questions";
import { QuizEngine, type QuizPreset } from "@/components/study/quiz-engine";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const SUCESSOES_PRESETS: QuizPreset[] = [
  {
    id: "suc-completo-15",
    label: "Simulado Completo de Partilha",
    badge: "15 Questões",
    description:
      "Todas as 15 questões cobrindo cálculos de meação/concorrência, reserva de 1/4, colação, sonegados, anulação/rescisão, sobrepartilha e CPC.",
    selectQuestions: (all) => shuffle(all),
  },
  {
    id: "suc-rapido-10",
    label: "Treino Rápido com Vade Mecum",
    badge: "10 Questões",
    description:
      "10 questões sorteadas para treinar velocidade de consulta aos artigos certos do Código Civil e do CPC.",
    selectQuestions: (all) => shuffle(all).slice(0, 10),
  },
  {
    id: "suc-calculos",
    label: "Foco: Cálculos & Concorrência",
    badge: "Casos Práticos",
    description:
      "Questões numéricas sobre Comunhão Parcial, Separação Convencional, Reserva de 1/4, Filiação Híbrida e União Estável.",
    selectQuestions: (all) => all.filter((q) => q.topic === "partilha"),
  },
  {
    id: "suc-vade-ritos",
    label: "Foco: Artigos da Partilha & Ritos",
    badge: "11 Questões",
    description:
      "Colação (CC × CPC), sonegados, evicção, prazo de 1 ano para anular, sobrepartilha, dívidas e Resolução CNJ 571/2024.",
    selectQuestions: (all) => shuffle(all.filter((q) => q.topic === "vade")),
  },
];

export default function SucessoesSimuladoPage() {
  return (
    <QuizEngine
      subject="sucessoes"
      title="Simulado — Sucessões (Partilha de Bens)"
      subtitle="Pratique com o seu Vade Mecum aberto ao lado! Cada questão indica exatamente os artigos do CC, CPC e entendimentos do STF/CNJ que fundamentam a resposta."
      questions={sucessoesQuestions}
      presets={SUCESSOES_PRESETS}
    />
  );
}
