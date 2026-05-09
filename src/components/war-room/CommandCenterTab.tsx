"use client";

import { StatHUD } from "@/components/war-room/StatHUD";
import { DailyMissions } from "@/components/war-room/DailyMissions";
import { AscensionProgress } from "@/components/war-room/AscensionProgress";

export function CommandCenterTab() {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StatHUD />
        </div>
        <div className="lg:col-span-1">
          <AscensionProgress />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 mt-6">
        <DailyMissions />
      </div>
    </>
  );
}
