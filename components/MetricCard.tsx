// Imports

import GenericCard from "./GenericCard";

// Main Component

export default function MetricCard (props: {
	title: string;
	value: string | number;
	trend?: string;
}) {
	return (
		<GenericCard>
			<p className="text-sm font-medium">{props.title}</p>
			<div className="flex items-baseline gap-2 mt-2">
				<h3 className="text-2xl font-bold">{props.value}</h3>
				{props.trend && (
					<span className="text-xs text-green-600 font-medium">{props.trend}</span>
				)}
			</div>
		</GenericCard>
	);
}
