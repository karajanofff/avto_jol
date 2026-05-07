"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { RoadSign } from "@/components/road-signs";
import { Button } from "@/components/ui/button";

export function CrossroadCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(true);
  const [wrongMode, setWrongMode] = useState(false);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setFrame((value) => value + 1), 70);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const northSouthGreen = Math.floor(frame / 55) % 2 === 0;
    drawScene(ctx, frame, northSouthGreen, wrongMode);
  }, [frame, wrongMode]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <canvas ref={ref} width={960} height={560} className="aspect-[16/9] w-full rounded-lg border bg-white" />
        <RoadSign type="stop" className="absolute left-[30%] top-[17%] h-16 w-16" />
        <RoadSign type="yield" className="absolute bottom-[20%] right-[30%] h-16 w-16" />
        {wrongMode ? <RoadSign type="no-entry" className="absolute left-[51%] top-[44%] h-16 w-16" /> : null}
        <div className={`absolute left-4 top-4 rounded-md px-3 py-2 text-sm font-semibold shadow ${wrongMode ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-800"}`}>
          {wrongMode ? "Nadurıs rejim: belgi kesilispe ortasına qoyıldı" : "Durıs rejim: belgiler kiriw noqatlarında"}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setRunning((value) => !value)}>{running ? "Toqtatıw" : "Baslaw"}</Button>
        <Button variant={wrongMode ? "destructive" : "secondary"} onClick={() => setWrongMode((value) => !value)}>
          <AlertTriangle size={16} /> {wrongMode ? "Durıs rejim" : "Nadurıs holattı kórsetiw"}
        </Button>
      </div>
    </div>
  );
}

function drawScene(ctx: CanvasRenderingContext2D, frame: number, nsGreen: boolean, wrongMode: boolean) {
  ctx.clearRect(0, 0, 960, 560);
  ctx.fillStyle = "#dcfce7";
  ctx.fillRect(0, 0, 960, 560);
  drawBlocks(ctx);
  drawRoads(ctx);
  drawLaneMarkings(ctx);
  drawCrosswalks(ctx);
  drawStopLines(ctx);
  drawTrafficLights(ctx, nsGreen);
  drawCars(ctx, frame, nsGreen, wrongMode);
  drawCaption(ctx, nsGreen, wrongMode);
}

function drawBlocks(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(42, 52, 170, 92);
  ctx.fillStyle = "#dbeafe";
  ctx.fillRect(720, 50, 150, 92);
  ctx.fillStyle = "#e0e7ff";
  ctx.fillRect(54, 405, 170, 94);
  ctx.fillStyle = "#bbf7d0";
  ctx.fillRect(710, 410, 155, 88);
  ctx.fillStyle = "#334155";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("MEKTEP", 94, 104);
  ctx.fillText("PARK", 766, 462);
}

function drawRoads(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#334155";
  ctx.fillRect(390, 0, 180, 560);
  ctx.fillRect(0, 205, 960, 150);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(430, 0, 8, 560);
  ctx.fillRect(522, 0, 8, 560);
  ctx.fillRect(0, 244, 960, 8);
  ctx.fillRect(0, 308, 960, 8);
}

function drawLaneMarkings(ctx: CanvasRenderingContext2D) {
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 6;
  ctx.setLineDash([28, 22]);
  ctx.beginPath();
  ctx.moveTo(480, 0);
  ctx.lineTo(480, 205);
  ctx.moveTo(480, 355);
  ctx.lineTo(480, 560);
  ctx.moveTo(0, 280);
  ctx.lineTo(390, 280);
  ctx.moveTo(570, 280);
  ctx.lineTo(960, 280);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCrosswalks(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#f8fafc";
  for (let i = 0; i < 7; i++) {
    ctx.fillRect(340 + i * 16, 176, 8, 28);
    ctx.fillRect(340 + i * 16, 356, 8, 28);
    ctx.fillRect(360, 210 + i * 18, 28, 9);
    ctx.fillRect(572, 210 + i * 18, 28, 9);
  }
}

function drawStopLines(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(390, 168, 180, 7);
  ctx.fillRect(390, 385, 180, 7);
  ctx.fillRect(352, 205, 7, 150);
  ctx.fillRect(602, 205, 7, 150);
}

function drawTrafficLights(ctx: CanvasRenderingContext2D, nsGreen: boolean) {
  drawLight(ctx, 335, 150, nsGreen);
  drawLight(ctx, 595, 360, nsGreen);
  drawLight(ctx, 608, 150, !nsGreen);
  drawLight(ctx, 332, 360, !nsGreen);
}

function drawLight(ctx: CanvasRenderingContext2D, x: number, y: number, green: boolean) {
  ctx.fillStyle = "#111827";
  roundRect(ctx, x, y, 32, 76, 9);
  ctx.fill();
  ctx.fillStyle = green ? "#475569" : "#ef4444";
  ctx.beginPath();
  ctx.arc(x + 16, y + 20, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = green ? "#22c55e" : "#475569";
  ctx.beginPath();
  ctx.arc(x + 16, y + 55, 9, 0, Math.PI * 2);
  ctx.fill();
}

function drawCars(ctx: CanvasRenderingContext2D, frame: number, nsGreen: boolean, wrongMode: boolean) {
  const t = (frame * 4) % 720;
  drawCar(ctx, 424, nsGreen ? t - 130 : 115, "#2563eb", "v");
  drawCar(ctx, 500, nsGreen ? 590 - t : 392, "#ef4444", "v");
  drawCar(ctx, nsGreen ? 245 : t - 145, 232, wrongMode ? "#dc2626" : "#f59e0b", "h");
  drawCar(ctx, nsGreen ? 650 : 965 - t, 300, "#10b981", "h");
}

function drawCar(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, dir: "h" | "v") {
  ctx.fillStyle = color;
  if (dir === "h") {
    roundRect(ctx, x, y, 92, 38, 10);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(x + 20, y + 40, 10, 0, Math.PI * 2);
    ctx.arc(x + 72, y + 40, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    roundRect(ctx, x, y, 38, 92, 10);
    ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(x - 2, y + 22, 10, 0, Math.PI * 2);
    ctx.arc(x + 40, y + 70, 10, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCaption(ctx: CanvasRenderingContext2D, nsGreen: boolean, wrongMode: boolean) {
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("Tórt tárepli kesilispe", 28, 34);
  ctx.font = "16px sans-serif";
  ctx.fillText(nsGreen ? "Ustunlıq: arqa-túslik baǵdarı. STOP hám Jol beriń belgileri kiriw aldında." : "Ustunlıq: shıǵıs-batıs baǵdarı. Mashinalar svetoforǵa boysınadı.", 28, 60);
  if (wrongMode) {
    ctx.fillStyle = "#b91c1c";
    ctx.fillText("Qáte: qadaǵan belgi kesilispe ortasına qoyılsa, haydawshı qarardı waqtında qabıl ete almaydı.", 28, 88);
  }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
