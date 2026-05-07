"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { submitQuiz } from "@/app/quiz/actions";

type Question = { id: string; question: string; optionA: string; optionB: string; optionC: string; optionD: string };
type Result = Awaited<ReturnType<typeof submitQuiz>>;

export function QuizCard({ questions }: { questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [pending, startTransition] = useTransition();
  const send = () => startTransition(async () => setResult(await submitQuiz(answers)));
  const progress = Math.round((Object.keys(answers).length / questions.length) * 100);

  if (result) {
    return (
      <Card>
        <CardHeader><CardTitle>Juwmaqlaw nátiyje: {result.score}/{result.total} - {result.percentage}%</CardTitle></CardHeader>
        <CardContent>
          <div className="mb-5 rounded-2xl border border-sky-300/20 bg-sky-400/10 p-5">
            <p className="text-lg font-black text-sky-200">{result.recommendation}</p>
          </div>
          <div className="grid gap-3">
            {result.details.filter((detail) => !detail.ok).map((detail) => (
              <div key={detail.id} className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-100">
                <b className="flex items-center gap-2"><XCircle size={16} />{detail.question}</b>
                <p className="mt-2">Durıs juwap: {detail.correct}. {detail.explanation}</p>
              </div>
            ))}
            {result.details.every((detail) => detail.ok) ? <p className="flex items-center gap-2 text-emerald-200"><CheckCircle2 size={18} />Barlıq juwaplar durıs!</p> : null}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="grid gap-6 pt-5">
        <div>
          <div className="mb-2 flex justify-between text-sm font-semibold text-slate-300"><span>Test barısı</span><span>{progress}%</span></div>
          <div className="h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-sky-400 transition-all" style={{ width: `${progress}%` }} /></div>
        </div>
        {questions.map((question, index) => (
          <fieldset key={question.id} className="rounded-2xl border border-white/10 bg-slate-950/35 p-4">
            <legend className="px-2 font-bold text-slate-50">{index + 1}. {question.question}</legend>
            {(["A", "B", "C", "D"] as const).map((key) => {
              const active = answers[question.id] === key;
              return (
                <label key={key} className={`mt-3 flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${active ? "border-sky-300/60 bg-sky-400/15 text-sky-100" : "border-white/10 bg-white/[0.04] hover:border-sky-300/30"}`}>
                  <input className="accent-sky-400" type="radio" name={question.id} onChange={() => setAnswers((current) => ({ ...current, [question.id]: key }))} />
                  <span>{key}. {question[`option${key}`]}</span>
                </label>
              );
            })}
          </fieldset>
        ))}
        <Button onClick={send} disabled={pending || Object.keys(answers).length !== questions.length}>
          {pending ? "Esaplanbaqta..." : "Nátiyjeni kóriw"}
        </Button>
      </CardContent>
    </Card>
  );
}
