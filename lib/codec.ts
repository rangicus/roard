// Imports

import { z } from 'zod';

// Codecs

export const StringToNumberCodec = z.codec(
    z.string(),
    z.number(),
    {
        decode: (input) => {
            const n = Number.parseFloat(input);
            if (Number.isNaN(n)) throw new Error(`Invalid number: ${input}`);

            return n;
        },
        encode: (input) => input.toString(),
    }
);
