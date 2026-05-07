import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/DataTable";
import { prisma } from "@/lib/prisma";
import { deleteLesson, saveLesson } from "@/app/admin/actions";

export default async function AdminLessonsPage() {
  const lessons = await prisma.lesson.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <h1 className="section-title">Sabaqlardı basqarıw</h1>
      <Card className="mt-6"><CardHeader><CardTitle>Jańa sabaq</CardTitle></CardHeader><CardContent><LessonForm /></CardContent></Card>
      <div className="mt-6">
        <DataTable headers={["Ózgertiw", "Slug", "Tártip", "Ámeller"]} rows={lessons.map((lesson) => [
          <form key={`${lesson.id}-form`} action={saveLesson} className="grid min-w-[420px] gap-2">
            <input type="hidden" name="id" value={lesson.id} />
            <input className="field" name="title" defaultValue={lesson.title} />
            <textarea className="textarea" name="description" defaultValue={lesson.description} />
            <textarea className="textarea" name="content" defaultValue={lesson.content} />
            <input type="hidden" name="imageUrl" value={lesson.imageUrl ?? ""} />
            <input type="hidden" name="slug" value={lesson.slug} />
            <input type="hidden" name="order" value={lesson.order} />
            <Button size="sm" type="submit">Saqlaw</Button>
          </form>,
          lesson.slug,
          lesson.order,
          <form key={`${lesson.id}-delete`} action={deleteLesson}>
            <input type="hidden" name="id" value={lesson.id} />
            <Button size="sm" variant="destructive">Óshiriw</Button>
          </form>
        ])} />
      </div>
    </>
  );
}

function LessonForm() {
  return (
    <form action={saveLesson} className="grid gap-3 md:grid-cols-2">
      <input className="field" name="title" placeholder="Sabaq atı" />
      <input className="field" name="slug" placeholder="slug" />
      <input className="field" name="order" type="number" placeholder="Tártip" />
      <textarea className="textarea md:col-span-2" name="description" placeholder="Qısqa túsindirme" />
      <textarea className="textarea md:col-span-2" name="content" placeholder="Sabaq mazmunı" />
      <Button className="md:col-span-2" type="submit">Qosıw</Button>
    </form>
  );
}
