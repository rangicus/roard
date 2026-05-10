// Imports

import { revalidatePath } from "next/cache";
import { Milk } from "lucide-react";
import z from "zod";

import GenericCard from "@/components/GenericCard";
import { StringToNumberCodec } from "@/lib/codec";
import { getSettingFloat } from "@/lib/settings";
import WaterHistory from "./WaterHistory";
import { prisma } from "@/lib/prisma";
import WaterGrid from "./WaterGrid";

// Schemas

const CreateWaterLogSchema = z.object({
    ounces: StringToNumberCodec,
});

// Functions

export async function getTodaysWaterLogStats () {
    "use server";
    
    const ouncesPerOrange = await getSettingFloat(`OrangeWaterOunces`);

    // Goal
    const goal = await getSettingFloat(`WaterGoal`);

    // Intake
    const waterLogs = await prisma.waterLog.findMany();
    const current = waterLogs
        .filter((x) => {
            const now = new Date();
            if (now.getDate() !== x.date.getDate()) return false;
            if (now.getMonth() !== x.date.getMonth()) return false;
            if (now.getFullYear() !== x.date.getFullYear()) return false;
            return true;
        })
        .reduce((sum, log) => sum + log.ounces, 0);
    const progress = Math.max(0, current / goal);

    // Remaining
    const remaining = Math.max(0, goal - current);
    const remainingOrange = Math.ceil(remaining / ouncesPerOrange);

    return {
        current, goal,
        remaining, remainingOrange,
        progress,
    };
}

// Server Actions

async function createWaterLog (formData: FormData) {
    "use server";

    const formObject = Object.fromEntries(formData.entries());
    const result = CreateWaterLogSchema.safeParse(formObject);
    if (!result.success) {
        console.error("Invalid form data:", result.error);
        return;
    }

    const { ounces } = result.data;
    try {
        await prisma.waterLog.create({ data: { ounces } });
        return await revalidatePath(`/water`);
    } catch (error) {
        console.error("Error creating water log:", error);
        return;
    }
}

// Main Component

export default function WaterPage () {
	return (
		<section>
			<h2 className="mb-8 text-3xl font-bold">Water Intake</h2>

			<WaterGrid />

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<GenericCard>
					<h4 className="font-semibold mb-4">Log Water Intake</h4>

                    {/* Intake Form */}
                    <form action={createWaterLog} className="mb-2">
                        <input
                            name="ounces"
                            type="number"
                            placeholder="Amount (fl oz)"
                            step="any"
                            className="w-full p-2 rounded bg-dark border border-light mb-4 focus:outline-none focus:ring-2 focus:ring-bright"
                        />

                        <button type="submit" className="w-full bg-bright hover:bg-light font-bold py-2 px-4 rounded cursor-pointer">Create Log</button>
                    </form>

                    {/* Intake Quick Buttons */}
                    <form action={createWaterLog}>
                        <input name="ounces" type="hidden" value="28.4038" />
                        <button type="submit" className="w-full bg-orange-400 hover:bg-orange-500 font-bold py-2 px-4 rounded cursor-pointer">
                            <Milk className="w-full" />
                        </button>
                    </form>
				</GenericCard>

				<WaterHistory />
			</div>
		</section>
	);
}

export const dynamic = `force-dynamic`;
