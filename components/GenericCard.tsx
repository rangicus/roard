// Imports

import React from "react";

// Main Component

/**
 * bg-dim
 * border-light
 */
export default function GenericCard (props: {
    children?: React.ReactNode;
}) {
    return (
		<div className="p-6 bg-dim rounded-xl border border-light shadow-sm">
            {props.children}
        </div>
    );
}
