"use client";

import { useEffect, useRef, useState } from "react";
import { RoadSign } from "@/components/road-signs";
import { Button } from "@/components/ui/button";

export function PedestrianCrossingCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [safe, setSafe] = useState(true);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    drawScene(ctx, safe);
  }, [safe]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <canvas ref={ref} width={960} height={520} className="aspect-[16/9] w-full rounded-lg border bg-white" />
        <RoadSign type="pedestrian-crossing" className="absolute right-[13%] top-[18%] h-24 w-24" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setSafe(true)}>Qáwipsiz holat</Button>
        <Button variant="destructive" onClick={() => setSafe(false)}>Qáwipli holat</Button>
      </div>
    </div>
  );
}

function drawScene(ctx: CanvasRenderingContext2D, safe: boolean) {
  ctx.clearRect(0, 0, 960, 520);
  const gradient = ctx.createLinearGradient(0, 0, 0, 520);
  gradient.addColorStop(0, safe ? "#e0f2fe" : "#fee2e2");
  gradient.addColorStop(1, safe ? "#dcfce7" : "#fecaca");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 960, 520);
  drawEnvironment(ctx);
  drawRoad(ctx);
  drawZebra(ctx);
  drawStopLine(ctx);
  drawCar(ctx, safe ? 190 : 470, 282, safe ? "#2563eb" : "#dc2626");
  drawPedestrian(ctx, safe ? 490 : 505, safe ? 214 : 278, safe);
  drawWarningSign(ctx);
  drawCaption(ctx, safe);
}

function drawEnvironment(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(70, 76, 180, 110);
  ctx.fillStyle = "#fde68a";
  ctx.fillRect(112, 38, 96, 48);
  ctx.fillStyle = "#78350f";
  ctx.font = "bold 19px sans-serif";
  ctx.fillText("MEKTEP", 118, 130);
  ctx.fillStyle = "#bbf7d0";
  ctx.fillRect(0, 200, 960, 60);
}

function drawRoad(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#334155";
  ctx.fillRect(0, 260, 960, 180);
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(0, 345, 960, 8);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 7;
  ctx.setLineDash([34, 24]);
  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.lineTo(960, 350);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 440, 960, 15);
}

function drawZebra(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 8; i++) {
    ctx.fillRect(418 + i * 24, 265, 13, 166);
  }
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("ZEBRA", 474, 456);
}

function drawStopLine(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(382, 260, 8, 180);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("Toqtaw sızıǵı", 318, 250);
}

function drawCar(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  roundRect(ctx, x, y, 155, 54, 13);
  ctx.fill();
  ctx.fillStyle = "#bfdbfe";
  roundRect(ctx, x + 36, y - 40, 76, 45, 12);
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(x + 36, y + 58, 19, 0, Math.PI * 2);
  ctx.arc(x + 122, y + 58, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(x + 132, y + 17, 15, 10);
}

function drawPedestrian(ctx: CanvasRenderingContext2D, x: number, y: number, safe: boolean) {
  ctx.strokeStyle = safe ? "#16a34a" : "#dc2626";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y - 34, 14, 0, Math.PI * 2);
  ctx.moveTo(x, y - 18);
  ctx.lineTo(x, y + 34);
  ctx.moveTo(x - 28, y + 2);
  ctx.lineTo(x + 28, y + 2);
  ctx.moveTo(x, y + 34);
  ctx.lineTo(x - 24, y + 72);
  ctx.moveTo(x, y + 34);
  ctx.lineTo(x + 24, y + 72);
  ctx.stroke();
}

function drawWarningSign(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#475569";
  ctx.fillRect(794, 190, 12, 122);
}

function drawCaption(ctx: CanvasRenderingContext2D, safe: boolean) {
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("Jayawlar ótiw ornı", 28, 42);
  ctx.font = "16px sans-serif";
  ctx.fillText(safe ? "Durıs: avtomobil toqtaw sızıǵı aldında toqtadı, jayaw zebra arqalı ótpekte." : "Qáte: avtomobil zebraǵa kirip ketti, jayaw ushın qáwip payda boldı.", 28, 72);
  ctx.fillStyle = safe ? "#047857" : "#b91c1c";
  roundRect(ctx, 28, 92, 250, 38, 10);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 15px sans-serif";
  ctx.fillText(safe ? "QÁWIPSIZ HOLAT" : "QÁWIPLI HOLAT", 48, 116);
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
