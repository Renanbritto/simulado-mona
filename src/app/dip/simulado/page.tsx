"use client";

import React from "react";
import { dipQuestions } from "@/data/dip/questions";
import { QuizEngine, type QuizPreset } from "@/components/study/quiz-engine";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DIP_PRESETS: QuizPreset[] = [
  {
    id: "dip-prova-10",
    label: "Simulado da Prova (10 Questões)",
    badge: "Formato Oficial",
    description:
      "5 questões sorteadas de Direito Econômico (GATT/OMC) + 5 de Resolução Pacífica & Casos, exatamente no tamanho da sua prova.",
    selectQuestions: (all) => {
      const gatt = shuffle(all.filter((q) => q.topic === "gatt")).slice(0, 5);
      const conflitos = shuffle(all.filter((q) => q.topic === "conflitos")).slice(0, 5);
      return shuffle([...gatt, ...conflitos]);
    },
  },
  {
    id: "dip-gatt-10",
    label: "Intensivão GATT / OMC",
    badge: "10 Questões",
    description:
      "Todas as 10 questões sobre GATT 47/OMC, NMF, Tratamento Nacional, Defesa Comercial, OSC e casos brasileiros.",
    selectQuestions: (all) => shuffle(all.filter((q) => q.topic === "gatt")),
  },
  {
    id: "dip-conflitos-10",
    label: "Intensivão Resolução Pacífica",
    badge: "10 Questões",
    description:
      "Todas as 10 questões sobre Carta da ONU, meios diplomáticos/jurisdicionais, CIJ e casos (Corfu, Nicarágua, Palmas, Beagle, Dogger Bank).",
    selectQuestions: (all) => shuffle(all.filter((q) => q.topic === "conflitos")),
  },
  {
    id: "dip-maratona-20",
    label: "Maratona Completa DIP",
    badge: "20 Questões",
    description: "Treino completo com todas as 20 questões do banco embaralhadas.",
    selectQuestions: (all) => shuffle(all),
  },
];

export default function DipSimuladoPage() {
  return (
    <QuizEngine
      subject="dip"
      title="Simulado — Direito Internacional Público"
      subtitle="Treine para sua prova de 10 questões de múltipla escolha sobre Direito Econômico (GATT/OMC) e Resolução Pacífica de Conflitos Internacionais com gabarito jurídico detalhado."
      questions={dipQuestions}
      presets={DIP_PRESETS}
    />
  );
}
