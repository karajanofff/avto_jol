import { simulationScenarios } from "@/data/simulationScenarios";

export function checkPlacement(scenario: string, selectedSign: string) {
  const rule = simulationScenarios.find((item) => item.scenario === scenario);
  if (!rule) {
    return {
      isCorrect: false,
      explanation: "Bul scenariy ushın qaǵıyda tabılmadı."
    };
  }
  return {
    isCorrect: rule.expectedSign === selectedSign,
    explanation: rule.expectedSign === selectedSign
      ? rule.explanation
      : `${rule.explanation} Tańlanǵan belgi bul jol jaǵdayına sáykes emes.`
  };
}
