import type { RoadSignType } from "@/data/roadSigns";
import { ChildrenSign } from "./ChildrenSign";
import { MainRoadSign } from "./MainRoadSign";
import { NoEntrySign } from "./NoEntrySign";
import { NoParkingSign } from "./NoParkingSign";
import { ParkingSign } from "./ParkingSign";
import { PedestrianCrossingSign } from "./PedestrianCrossingSign";
import { RoundaboutSign } from "./RoundaboutSign";
import { SpeedLimitSign } from "./SpeedLimitSign";
import { StopSign } from "./StopSign";
import { TrafficLightWarningSign } from "./TrafficLightWarningSign";
import { TurnRightSign } from "./TurnRightSign";
import { YieldSign } from "./YieldSign";

export function RoadSign({ type, value, className = "h-28 w-28", title }: { type: string; value?: number; className?: string; title?: string }) {
  const signType = type as RoadSignType;
  if (signType === "stop") return <StopSign className={className} title={title} />;
  if (signType === "yield") return <YieldSign className={className} title={title} />;
  if (signType === "pedestrian-crossing") return <PedestrianCrossingSign className={className} title={title} />;
  if (signType === "speed-limit") return <SpeedLimitSign className={className} value={value ?? 50} title={title} />;
  if (signType === "no-entry") return <NoEntrySign className={className} title={title} />;
  if (signType === "children") return <ChildrenSign className={className} title={title} />;
  if (signType === "traffic-light-warning") return <TrafficLightWarningSign className={className} title={title} />;
  if (signType === "parking") return <ParkingSign className={className} title={title} />;
  if (signType === "main-road") return <MainRoadSign className={className} title={title} />;
  if (signType === "no-parking") return <NoParkingSign className={className} title={title} />;
  if (signType === "turn-right") return <TurnRightSign className={className} title={title} />;
  if (signType === "roundabout") return <RoundaboutSign className={className} title={title} />;
  return <TrafficLightWarningSign className={className} title={title} />;
}
