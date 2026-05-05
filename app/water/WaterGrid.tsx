// Imports

import React from "react";

import GenericCard from "@/components/GenericCard";
import MetricCard from "@/components/MetricCard";
import { getSettingFloat } from "@/lib/settings";
import { prisma } from "@/lib/prisma";

// Main Component

export default function WaterGrid () {
    return (
        <React.Suspense fallback={<WaterGridSkeleton />}>
            <WaterGridAsync />
        </React.Suspense>
    );
}

async function WaterGridAsync () {
    "use server";

    const ouncesPerOrange = await getSettingFloat(`OrangeWaterOunces`);

    // Goal
    const goal = await getSettingFloat(`WaterGoal`);
    const goalText = goal.toFixed(2) + ` fl oz`;

    // Intake
    const waterLogs = await prisma.waterLog.findMany();
    const total = waterLogs.reduce((sum, log) => sum + log.ounces, 0);
    const totalText = total.toFixed(2) + ` fl oz`;

    const totalPercentage = Math.max(0, total / goal);
    const totalPercentageText = (totalPercentage * 100).toFixed(2) + `%`;

    // Remaining
    const remaining = Math.max(0, goal - total);
    const remainingText = remaining.toFixed(2) + ` fl oz`;

    const remainingOrange = Math.ceil(remaining / ouncesPerOrange);
    const remainingOrangeText = `/ ${remainingOrange}`;

    // Rendering
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Today's Intake */}
            <GenericCard>
                <p className="text-sm font-medium">Today&apos;s Intake</p>
                <div className="flex items-baseline gap-2 mt-2">
                    <h3 className="text-2xl font-bold">{totalText}</h3>
                    <span className="text-xs font-medium">{totalPercentageText}</span>
                </div>
            </GenericCard>

            {/* Goal */}
            <MetricCard title="Goal" value={goalText} />

            {/* Remaining */}
            <GenericCard>
                <p className="text-sm font-medium">Remaining</p>
                <div className="flex items-baseline gap-2 mt-2">
                    <h3 className="text-2xl font-bold">{remainingText}</h3>
                    {remainingOrange > 0 && (
                        <span className="text-xs font-medium text-orange-400">{remainingOrangeText}</span>
                    )}
                </div>
            </GenericCard>
        </div>
    );
}

function WaterGridSkeleton () {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-light dark:bg-dim rounded-lg animate-pulse" />
            <div className="p-6 bg-light dark:bg-dim rounded-lg animate-pulse" />
            <div className="p-6 bg-light dark:bg-dim rounded-lg animate-pulse" />
        </div>
    );
}
