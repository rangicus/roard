// Imports

import Link from "next/link";
import React from "react";

import GenericCard from "@/components/GenericCard";
import { getTodaysWaterLogStats } from "./page";

// Main Component

export default function HomeCardWater () {
    // Rendering
    return (
		// <Skeleton />
		<Link href="/water">
			<React.Suspense fallback={<Skeleton />}>
				<HomeCardWaterAsync />
			</React.Suspense>
		</Link>
    );
}

async function HomeCardWaterAsync () {
    "use server";

    const stats = await getTodaysWaterLogStats();
    
    // Rendering
    return (
        <GenericCard>
            <p className="text-sm font-medium">Water</p>
            <div className="flex w-full justify-between items-baseline mt-2">
                <span className="text-2xl">{(stats.progress * 100).toFixed(2)}%</span>
                <span className="text-2xl text-orange-400">{stats.remainingOrange}</span>
            </div>
        </GenericCard>
    );
}

function Skeleton () {
    return (
		<GenericCard>
			<p className="text-sm font-medium">Water</p>
			<div className="flex w-full justify-between items-baseline mt-2 gap-2">
				<div className="bg-dim dark:bg-light rounded-lg py-6 px-10 animate-pulse" />
				<div className="bg-dim dark:bg-light rounded-lg p-6 animate-pulse" />
			</div>
		</GenericCard>
    );
}
