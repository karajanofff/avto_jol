"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type Phase = "red" | "yellow" | "green";

const phases: Phase[] = ["red", "yellow", "green"];

export function TrafficLightCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((value) => value + 1), 650);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const phase = phases[Math.floor(tick / 4) % phases.length];
    const greenProgress = phase === "green" ? (tick % 4) / 3 : 0;
    const carX = phase === "green" ? 115 + greenProgress * 330 : 210;
    const personX = phase === "red" ? 112 : 290 + greenProgress * 145;

    clear(ctx);
    drawSky(ctx);
    drawRoad(ctx);
    drawCrosswalk(ctx, 405, 238);
    drawStopLine(ctx, 354, 232);
    drawTrafficLight(ctx, 500, 62, phase);
    drawPedestrianSignal(ctx, 450, 92, phase === "green");
    drawPedestrian(ctx, personX, phase === "red" ? 156 : 178, phase === "green");
    drawCar(ctx, carX, 212, phase === "green" ? "#2563eb" : "#64748b");
    drawLabels(ctx, phase);
  }, [tick]);

  return (
    <div className="space-y-3">
      <canvas ref={canvasRef} width={960} height={520} className="aspect-[16/9] w-full rounded-lg border bg-white" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setRunning(true)}>Baslaw</Button>
        <Button variant="outline" onClick={() => setRunning(false)}>Toqtatıw</Button>
        <Button variant="secondary" onClick={() => { setTick(0); setRunning(true); }}>Qayta baslaw</Button>
      </div>
    </div>
  );
}

function clear(ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, 960, 520);
}

function drawSky(ctx: CanvasRenderingContext2D) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 250);
  gradient.addColorStop(0, "#dff3ff");
  gradient.addColorStop(1, "#f8fafc");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 960, 520);
  ctx.fillStyle = "#dcfce7";
  ctx.fillRect(0, 295, 960, 225);
  ctx.fillStyle = "#bbf7d0";
  ctx.fillRect(0, 285, 960, 26);
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(70, 120, 130, 105);
  ctx.fillStyle = "#fde68a";
  ctx.fillRect(95, 92, 80, 38);
  ctx.fillStyle = "#78350f";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("MEKTEP", 98, 155);
}

function drawRoad(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#334155";
  ctx.fillRect(0, 260, 960, 190);
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(0, 326, 960, 8);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 7;
  ctx.setLineDash([34, 26]);
  ctx.beginPath();
  ctx.moveTo(0, 355);
  ctx.lineTo(960, 355);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(0, 448, 960, 16);
}

function drawCrosswalk(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.fillStyle = "#f8fafc";
  for (let i = 0; i < 7; i++) {
    ctx.fillRect(x + i * 24, y, 13, 88);
  }
}

function drawStopLine(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x, y, 9, 112);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("STOP LINE", x - 36, y - 10);
}

function drawTrafficLight(ctx: CanvasRenderingContext2D, x: number, y: number, phase: Phase) {
  ctx.fillStyle = "#475569";
  ctx.fillRect(x + 37, y + 166, 12, 146);
  ctx.fillStyle = "#0f172a";
  roundRect(ctx, x, y, 86, 178, 18);
  ctx.fill();
  (["red", "yellow", "green"] as Phase[]).forEach((item, index) => {
    ctx.beginPath();
    ctx.arc(x + 43, y + 40 + index * 50, 23, 0, Math.PI * 2);
    ctx.fillStyle = phase === item ? { red: "#ef4444", yellow: "#facc15", green: "#22c55e" }[item] : "#475569";
    ctx.fill();
  });
}

function drawPedestrianSignal(ctx: CanvasRenderingContext2D, x: number, y: number, walk: boolean) {
  ctx.fillStyle = "#475569";
  ctx.fillRect(x + 20, y + 94, 8, 118);
  ctx.fillStyle = "#111827";
  roundRect(ctx, x, y, 48, 86, 10);
  ctx.fill();
  ctx.strokeStyle = walk ? "#22c55e" : "#ef4444";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + 24, y + 24, 8, 0, Math.PI * 2);
  ctx.moveTo(x + 24, y + 32);
  ctx.lineTo(x + 24, y + 55);
  ctx.moveTo(x + 13, y + 44);
  ctx.lineTo(x + 35, y + 44);
  ctx.moveTo(x + 24, y + 55);
  ctx.lineTo(x + 14, y + 72);
  ctx.moveTo(x + 24, y + 55);
  ctx.lineTo(x + 35, y + 72);
  ctx.stroke();
}

function drawCar(ctx: CanvasRenderingContext2D, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  roundRect(ctx, x, y, 148, 48, 12);
  ctx.fill();
  ctx.fillStyle = "#93c5fd";
  roundRect(ctx, x + 32, y - 36, 72, 42, 12);
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(x + 34, y + 52, 18, 0, Math.PI * 2);
  ctx.arc(x + 116, y + 52, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(x + 122, y + 14, 14, 9);
}

function drawPedestrian(ctx: CanvasRenderingContext2D, x: number, y: number, active: boolean) {
  ctx.strokeStyle = active ? "#16a34a" : "#64748b";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y - 42, 15, 0, Math.PI * 2);
  ctx.moveTo(x, y - 26);
  ctx.lineTo(x, y + 22);
  ctx.moveTo(x - 28, y - 4);
  ctx.lineTo(x + 28, y - 4);
  ctx.moveTo(x, y + 22);
  ctx.lineTo(x - 24, y + 60);
  ctx.moveTo(x, y + 22);
  ctx.lineTo(x + 24, y + 60);
  ctx.stroke();
}

function drawLabels(ctx: CanvasRenderingContext2D, phase: Phase) {
  const text = phase === "red"
    ? "Qızıl: avtomobil stop line aldında toqtaydı, jayaw kútip turadı"
    : phase === "yellow"
      ? "Sarı: haydawshı tayarlanadı, tezlik arttırılmaydı"
      : "Jasıl: avtomobil háreketlenedi, jayaw signalı ruxsat berse zebra arqalı ótedi";
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("Svetofor hám jayawlar ótiw ornı", 28, 42);
  ctx.font = "16px sans-serif";
  ctx.fillText(text, 28, 72);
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
