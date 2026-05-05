// Imports

import React from "react";

import GenericCard from "@/components/GenericCard";
import MetricCard from "@/components/MetricCard";
import { getTodaysWaterLogStats } from "./page";

// Main Component

export default function WaterGrid () {
    return (
        // <Skeleton />
        <React.Suspense fallback={<Skeleton />}>
            <WaterGridAsync />
        </React.Suspense>
    );
}

async function WaterGridAsync () {
    "use server";

    const stats = await getTodaysWaterLogStats();
    const goalText = stats.goal.toFixed(2) + ` fl oz`; // Goal

    // Intake
    const totalText = stats.current.toFixed(2) + ` fl oz`;
    const totalPercentageText = (stats.progress * 100).toFixed(2) + `%`;

    // Remaining
    const remainingText = stats.remaining.toFixed(2) + ` fl oz`;
    const remainingOrangeText = `/ ${stats.remainingOrange}`;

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
                    {stats.remainingOrange > 0 && (
                        <span className="text-xs font-medium text-orange-400">{remainingOrangeText}</span>
                    )}
                </div>
            </GenericCard>
        </div>
    );
}

function Skeleton () {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="py-12 px-6 bg-light dark:bg-dim rounded-lg animate-pulse" />
            <div className="py-12 px-6 bg-light dark:bg-dim rounded-lg animate-pulse" />
            <div className="py-12 px-6 bg-light dark:bg-dim rounded-lg animate-pulse" />
        </div>
    );
}
