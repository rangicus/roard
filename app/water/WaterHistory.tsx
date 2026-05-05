// Imports

import React from "react";

import GenericCard from "@/components/GenericCard";
import { prisma } from "@/lib/prisma";

// Main Component

export default function WaterHistory () {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <WaterHistoryAsync />
        </React.Suspense>
    )
}

async function WaterHistoryAsync () {
    "use server";

    const waterLogs = await prisma.waterLog.findMany({
		orderBy: { date: "desc" },
		take: 5,
	});

    return (
        <GenericCard>
            <h4 className="font-semibold mb-4">History</h4>

            <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-bright">
                    <tr>
                        <th className="px-6 py-3">Time</th>
                        <th className="px-6 py-3">fl oz</th>
                    </tr>
                </thead>
                <tbody>
                    {waterLogs.map((log) => (
                        <tr key={log.id} className="border-b border-bright bg-light">
                            <td className="px-6 py-4">{log.date.toLocaleString()}</td>
                            <td className="px-6 py-4">{log.ounces.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </GenericCard>
    );
}
