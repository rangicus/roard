// Imports

import { prisma } from "./prisma";

// SettingFloat

const SETTING_FLOAT_DEFAULTS = {
	WaterGoal: 170,
    OrangeWaterOunces: 28.4038,
} as const;

export async function getSettingFloat (id: keyof typeof SETTING_FLOAT_DEFAULTS): Promise<number> {
    try {
        const setting = await prisma.settingFloat.findUnique({ where: { id } });
        if (!setting) {
            await prisma.settingFloat.create({ data: { id, value: SETTING_FLOAT_DEFAULTS[id] } });
            return SETTING_FLOAT_DEFAULTS[id];
        }

        return setting.value;
    } catch (error) {
        console.error(`Error fetching settingFloat "${id}":`, error);
        return SETTING_FLOAT_DEFAULTS[id];
    }
}
