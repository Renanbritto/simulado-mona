"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudy } from "@/context/study-context";
import type { QuizQuestion } from "@/types/study";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";

export interface QuizPreset {
  id: string;
  label: string;
  description: string;
  badge: string;
  selectQuestions: (all: QuizQuestion[]) => QuizQuestion[];
}

interface QuizEngineProps {
  subject: "dip" | "sucessoes";
  title: string;
  subtitle: string;
  questions: QuizQuestion[];
  presets: QuizPreset[];
}

const LETTERS = ["A", "B", "C", "D"] as const;

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function QuizEngine({
  subject,
  title,
  subtitle,
  questions,
  presets,
}: QuizEngineProps) {
  const { quizHistory, recordQuizAttempt } = useStudy();

  const [phase, setPhase] = useState<"setup" | "active" | "results">("setup");
  const [selectedPresetId, setSelectedPresetId] = useState<string>(presets[0]?.id ?? "");
  const [studyMode, setStudyMode] = useState<boolean>(true); // true = feedback imediato; false = modo prova
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong">("all");

  useEffect(() => {
    if (phase !== "active") return;
    const timer = setInterval(() => setElapsedSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const subjectHistory = useMemo(
    () => quizHistory.filter((item) => item.subject === subject).slice(0, 5),
    [quizHistory, subject]
  );

  const selectedPreset = presets.find((p) => p.id === selectedPresetId) ?? presets[0];

  function startQuiz() {
    if (!selectedPreset) return;
    const picked = selectedPreset.selectQuestions(questions);
    setActiveQuestions(picked);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setElapsedSeconds(0);
    setReviewFilter("all");
    setPhase("active");
  }

  function selectOption(questionId: string, optionIdx: number) {
    if (studyMode && answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  }

  function toggleFlag(questionId: string) {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  }

  function finishQuiz() {
    const score = activeQuestions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    recordQuizAttempt({
      subject,
      modeLabel: `${selectedPreset?.label ?? "Simulado"} (${studyMode ? "Estudo" : "Prova"})`,
      score,
      total: activeQuestions.length,
    });
    setPhase("results");
  }

  // ===================== SETUP PHASE =====================
  if (phase === "setup") {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-card via-card to-rose-soft/55 p-6 sm:p-8 shadow-sm space-y-3">
          <Badge variant="wine">
            {subject === "dip" ? "Simulado Estilo Prova · 10 Questões" : "Prática com Consulta ao Vade"}
          </Badge>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Presets */}
        <div className="space-y-3">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            1. Escolha o formato do simulado
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {presets.map((preset) => {
              const active = preset.id === selectedPresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedPresetId(preset.id)}
                  className={cn(
                    "text-left rounded-2xl border-2 p-5 transition-all cursor-pointer",
                    active
                      ? "border-primary bg-wine-soft/55 shadow-sm"
                      : "border-border bg-card hover:border-rose-dust/50"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-serif text-lg font-bold text-foreground">
                      {preset.label}
                    </span>
                    <Badge variant={active ? "default" : "gold"}>{preset.badge}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode Toggle */}
        <Card>
          <CardContent className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="size-4 text-primary" />
                {studyMode ? "Modo Estudo (Feedback Imediato)" : "Modo Prova (Gabarito só no Final)"}
              </p>
              <p className="text-sm text-muted-foreground">
                {studyMode
                  ? "Ao tocar na alternativa, você vê na hora se acertou junto com o comentário jurídico e os artigos."
                  : "Simula o clima real da prova: você pode revisar e trocar respostas antes de entregar e ver a nota."}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-medium text-muted-foreground">Prova</span>
              <Switch
                checked={studyMode}
                onCheckedChange={setStudyMode}
                aria-label="Alternar entre Modo Estudo e Modo Prova"
              />
              <span className="text-xs font-semibold text-primary">Estudo</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button size="lg" onClick={startQuiz} className="w-full sm:w-auto px-8">
            <Play className="size-4" />
            Iniciar Simulado Agora
          </Button>
          <p className="text-xs text-muted-foreground">
            Banco disponível nesta matéria: <strong>{questions.length} questões comentadas</strong>.
          </p>
        </div>

        {/* History */}
        {subjectHistory.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Seus últimos simulados</CardTitle>
              <CardDescription>Histórico salvo automaticamente neste dispositivo.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {subjectHistory.map((h) => {
                const pct = Math.round((h.score / h.total) * 100);
                return (
                  <div
                    key={h.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-foreground truncate">{h.modeLabel}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(h.dateIso).toLocaleDateString("pt-BR", {
                          day: "2-digit",
                          month: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <Badge variant={pct >= 70 ? "sage" : pct >= 50 ? "gold" : "wine"}>
                      {h.score}/{h.total} ({pct}%)
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  // ===================== ACTIVE QUIZ PHASE =====================
  if (phase === "active") {
    const q = activeQuestions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const selectedAnswer = answers[q.id];
    const hasAnsweredCurrent = selectedAnswer !== undefined;
    const showFeedbackNow = studyMode && hasAnsweredCurrent;
    const isCorrect = selectedAnswer === q.correctIndex;

    return (
      <div className="space-y-5">
        {/* Top Quiz Bar */}
        <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="wine">
                Questão {currentIdx + 1} de {activeQuestions.length}
              </Badge>
              <Badge variant="gold">{q.topicLabel}</Badge>
              <Badge variant="outline" className="hidden sm:inline-flex">
                {q.difficulty}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">
                <Clock className="size-3.5" />
                {formatTimer(elapsedSeconds)}
              </span>
              <Button
                variant={flagged[q.id] ? "gold" : "outline"}
                size="sm"
                onClick={() => toggleFlag(q.id)}
              >
                <Flag className="size-3.5" />
                <span className="hidden sm:inline">
                  {flagged[q.id] ? "Marcada" : "Revisar"}
                </span>
              </Button>
            </div>
          </div>

          <Progress value={Math.round((answeredCount / activeQuestions.length) * 100)} />

          {/* Quick Question Navigator Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeQuestions.map((item, idx) => {
              const ans = answers[item.id];
              const isCurrent = idx === currentIdx;
              const isFlag = flagged[item.id];
              let pillClass = "border-border bg-background text-muted-foreground";
              if (ans !== undefined) {
                if (studyMode) {
                  pillClass =
                    ans === item.correctIndex
                      ? "border-sage/40 bg-sage-soft text-sage font-semibold"
                      : "border-destructive/40 bg-wine-soft text-destructive font-semibold";
                } else {
                  pillClass = "border-primary/40 bg-secondary text-primary font-semibold";
                }
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={cn(
                    "relative flex size-9 items-center justify-center rounded-lg border text-xs transition-all cursor-pointer",
                    pillClass,
                    isCurrent && "ring-2 ring-primary ring-offset-1 ring-offset-card font-bold"
                  )}
                >
                  {idx + 1}
                  {isFlag && (
                    <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-gold" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-0 overflow-hidden">
          <CardHeader className="bg-muted/35 border-b border-border/70 pb-5">
            <p className="study-prose font-medium text-foreground leading-relaxed">
              {q.statement}
            </p>
          </CardHeader>
          <CardContent className="pt-5 space-y-3">
            {q.options.map((opt, idx) => {
              const isSelected = selectedAnswer === idx;
              const isRightOption = idx === q.correctIndex;

              let optionStyle =
                "border-border bg-card hover:border-rose-dust/60 hover:bg-secondary/35";
              if (showFeedbackNow) {
                if (isRightOption) {
                  optionStyle = "border-sage bg-sage-soft/80 text-foreground";
                } else if (isSelected && !isRightOption) {
                  optionStyle = "border-destructive bg-wine-soft/80 text-foreground";
                } else {
                  optionStyle = "border-border/60 bg-card/60 opacity-70";
                }
              } else if (isSelected) {
                optionStyle = "border-primary bg-wine-soft/65 ring-1 ring-primary/30";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectOption(q.id, idx)}
                  disabled={showFeedbackNow}
                  className={cn(
                    "flex w-full items-start gap-3 sm:gap-3.5 rounded-2xl border-2 p-3.5 sm:p-4 text-left transition-all cursor-pointer disabled:cursor-default",
                    optionStyle
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-xl border text-sm font-bold transition-colors",
                      showFeedbackNow && isRightOption
                        ? "border-sage bg-sage text-white"
                        : showFeedbackNow && isSelected && !isRightOption
                          ? "border-destructive bg-destructive text-white"
                          : isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground"
                    )}
                  >
                    {LETTERS[idx]}
                  </span>
                  <span className="study-prose flex-1 pt-0.5 text-foreground/92">{opt}</span>
                  {showFeedbackNow && isRightOption && (
                    <CheckCircle2 className="size-5 shrink-0 text-sage mt-1" />
                  )}
                  {showFeedbackNow && isSelected && !isRightOption && (
                    <XCircle className="size-5 shrink-0 text-destructive mt-1" />
                  )}
                </button>
              );
            })}

            {/* Instant Study Mode Feedback */}
            {showFeedbackNow && (
              <div
                className={cn(
                  "mt-4 rounded-2xl border p-5 space-y-3",
                  isCorrect
                    ? "border-sage/40 bg-sage-soft/55"
                    : "border-wine/35 bg-wine-soft/65"
                )}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="size-5 text-sage" />
                      <span className="text-sage">Excelente! Resposta correta.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-5 text-destructive" />
                      <span className="text-wine">
                        Quase lá! A alternativa correta é a {LETTERS[q.correctIndex]}.
                      </span>
                    </>
                  )}
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
                  {q.explanation}
                </p>

                {q.wrongReasons && (
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    <strong>Por que as outras estão erradas:</strong> {q.wrongReasons}
                  </p>
                )}

                {q.examTip && (
                  <div className="flex items-start gap-2 rounded-xl bg-gold-soft/80 border border-gold/30 p-3 text-xs sm:text-sm text-foreground">
                    <Lightbulb className="size-4 text-gold shrink-0 mt-0.5" />
                    <span>
                      <strong>Dica de prova:</strong> {q.examTip}
                    </span>
                  </div>
                )}

                {q.articles && q.articles.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {q.articles.map((art) => (
                      <Badge key={art} variant="outline" className="font-mono text-[11px]">
                        {art}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer Controls */}
        <div className="flex items-center justify-between gap-2.5">
          <Button
            variant="outline"
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            disabled={currentIdx === 0}
            className="flex-1 sm:flex-none"
          >
            <ChevronLeft className="size-4" />
            Anterior
          </Button>

          <div className="flex flex-1 sm:flex-none items-center justify-end gap-2">
            {currentIdx < activeQuestions.length - 1 ? (
              <Button
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="w-full sm:w-auto"
              >
                Próxima
                <ChevronRight className="size-4" />
              </Button>
            ) : (
              <Button
                onClick={finishQuiz}
                className="w-full sm:w-auto bg-primary text-primary-foreground sm:px-6"
              >
                <Award className="size-4" />
                Finalizar ({answeredCount}/{activeQuestions.length})
              </Button>
            )}
          </div>
        </div>

        {answeredCount === activeQuestions.length && currentIdx < activeQuestions.length - 1 && (
          <div className="flex justify-center">
            <Button variant="gold" onClick={finishQuiz}>
              <Award className="size-4" />
              Todas respondidas! Encerrar e ver gabarito completo
            </Button>
          </div>
        )}
      </div>
    );
  }

  // ===================== RESULTS PHASE =====================
  const score = activeQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const pct = activeQuestions.length > 0 ? Math.round((score / activeQuestions.length) * 100) : 0;

  const topicStats = activeQuestions.reduce<Record<string, { right: number; total: number }>>(
    (acc, q) => {
      if (!acc[q.topicLabel]) acc[q.topicLabel] = { right: 0, total: 0 };
      acc[q.topicLabel].total += 1;
      if (answers[q.id] === q.correctIndex) acc[q.topicLabel].right += 1;
      return acc;
    },
    {}
  );

  const reviewList =
    reviewFilter === "wrong"
      ? activeQuestions.filter((q) => answers[q.id] !== q.correctIndex)
      : activeQuestions;

  const feedbackMessage =
    pct >= 80
      ? "Excelente resultado! Desempenho de quem está pronto para gabaritar a prova!"
      : pct >= 60
        ? "Ótimo ritmo! Dê uma olhada rápida nos itens errados abaixo para fechar 100%."
        : "Excelente treino: cada erro revisado aqui é um ponto garantido no dia da prova!";

  return (
    <div className="space-y-6">
      {/* Score Banner */}
      <div className="rounded-3xl border-2 border-gold/40 bg-gradient-to-br from-wine-soft/75 via-card to-gold-soft/65 p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
          <Award className="size-8" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">
            Resultado do Simulado
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-primary">
            {score} / {activeQuestions.length}{" "}
            <span className="text-2xl text-muted-foreground font-normal">({pct}%)</span>
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 max-w-xl mx-auto pt-1">
            {feedbackMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs text-muted-foreground">
          <Badge variant="outline">
            <Clock className="size-3" /> Tempo: {formatTimer(elapsedSeconds)}
          </Badge>
          {Object.entries(topicStats).map(([topicName, st]) => (
            <Badge key={topicName} variant="gold">
              {topicName}: {st.right}/{st.total}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button onClick={startQuiz}>
            <RotateCcw className="size-4" />
            Refazer este Simulado
          </Button>
          <Button variant="outline" onClick={() => setPhase("setup")}>
            Escolher outro formato
          </Button>
        </div>
      </div>

      {/* Review Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
          <Sparkles className="size-5 text-gold" />
          Gabarito Comentado
        </h3>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={reviewFilter === "all" ? "default" : "outline"}
            onClick={() => setReviewFilter("all")}
          >
            Todas ({activeQuestions.length})
          </Button>
          <Button
            size="sm"
            variant={reviewFilter === "wrong" ? "default" : "outline"}
            onClick={() => setReviewFilter("wrong")}
          >
            Erradas / Em branco ({activeQuestions.length - score})
          </Button>
        </div>
      </div>

      {reviewList.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center space-y-2">
            <CheckCircle2 className="size-10 text-sage mx-auto" />
            <p className="font-serif text-xl font-semibold text-foreground">
              100% de acerto! Nenhuma questão errada para revisar.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reviewList.map((q) => {
            const globalIdx = activeQuestions.findIndex((item) => item.id === q.id);
            const userAns = answers[q.id];
            const ok = userAns === q.correctIndex;
            return (
              <Card
                key={q.id}
                className={cn(
                  "border-l-4",
                  ok ? "border-l-sage" : "border-l-destructive"
                )}
              >
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant={ok ? "sage" : "wine"}>
                        Questão {globalIdx + 1} · {ok ? "Correta" : "Revisar"}
                      </Badge>
                      <Badge variant="outline">{q.topicLabel}</Badge>
                    </div>
                    {userAns === undefined && (
                      <Badge variant="gold">
                        <HelpCircle className="size-3" /> Em branco
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-foreground pt-2 leading-relaxed">
                    {q.statement}
                  </p>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {userAns !== undefined && !ok && (
                    <div className="rounded-xl bg-wine-soft/75 border border-destructive/25 p-3">
                      <span className="font-semibold text-destructive">
                        Sua resposta ({LETTERS[userAns]}):{" "}
                      </span>
                      {q.options[userAns]}
                    </div>
                  )}
                  <div className="rounded-xl bg-sage-soft/75 border border-sage/30 p-3">
                    <span className="font-semibold text-sage">
                      Gabarito ({LETTERS[q.correctIndex]}):{" "}
                    </span>
                    {q.options[q.correctIndex]}
                  </div>
                  <p className="text-foreground/90 leading-relaxed">{q.explanation}</p>
                  {q.articles && q.articles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {q.articles.map((art) => (
                        <Badge key={art} variant="secondary" className="font-mono text-[11px]">
                          {art}
                        </Badge>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
