import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { prisma } from "@/lib/prisma";
import { deleteQuestion, saveQuestion } from "@/app/admin/actions";

export default async function AdminQuestionsPage() {
  const questions = await prisma.quizQuestion.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <h1 className="section-title">Test sorawların basqarıw</h1>
      <Card className="mt-6"><CardHeader><CardTitle>Jańa soraw</CardTitle></CardHeader><CardContent><QuestionForm /></CardContent></Card>
      <div className="mt-6">
        <DataTable headers={["Ózgertiw", "Durıs", "Túsindirme", "Ámeller"]} rows={questions.map((question) => [
          <form key={`${question.id}-edit`} action={saveQuestion} className="grid min-w-[460px] gap-2">
            <input type="hidden" name="id" value={question.id} />
            <textarea className="textarea" name="question" defaultValue={question.question} />
            <input className="field" name="optionA" defaultValue={question.optionA} />
            <input className="field" name="optionB" defaultValue={question.optionB} />
            <input className="field" name="optionC" defaultValue={question.optionC} />
            <input className="field" name="optionD" defaultValue={question.optionD} />
            <select className="field" name="correctOption" defaultValue={question.correctOption}><option>A</option><option>B</option><option>C</option><option>D</option></select>
            <input className="field" name="explanation" defaultValue={question.explanation} />
            <input className="field" name="topic" defaultValue={question.topic} />
            <Button size="sm" type="submit">Saqlaw</Button>
          </form>,
          question.correctOption,
          question.explanation,
          <form key={`${question.id}-delete`} action={deleteQuestion}>
            <input type="hidden" name="id" value={question.id} />
            <Button size="sm" variant="destructive">Óshiriw</Button>
          </form>
        ])} />
      </div>
    </>
  );
}

function QuestionForm() {
  return (
    <form action={saveQuestion} className="grid gap-3 md:grid-cols-2">
      <textarea className="textarea md:col-span-2" name="question" placeholder="Soraw" />
      <input className="field" name="optionA" placeholder="A variant" />
      <input className="field" name="optionB" placeholder="B variant" />
      <input className="field" name="optionC" placeholder="C variant" />
      <input className="field" name="optionD" placeholder="D variant" />
      <select className="field" name="correctOption"><option>A</option><option>B</option><option>C</option><option>D</option></select>
      <input className="field" name="explanation" placeholder="Túsindirme" />
      <input className="field" name="topic" placeholder="Tema" />
      <Button className="md:col-span-2" type="submit">Qosıw</Button>
    </form>
  );
}
