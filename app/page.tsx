// Imports

import GenericCard from "@/components/GenericCard";
import HomeCardWater from "./water/HomeCardWater";
import MetricCard from "@/components/MetricCard";

// Main Component

export default function DashboardPage () {
	return (
		<section>
			<header className="mb-8">
				<h2 className="text-3xl font-bold">Howdy</h2>
				<p>Let&apos;s get started.</p>
			</header>

			{/* Grid Layout */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
				<HomeCardWater />
				<MetricCard title="Tasks Pending" value={12} trend="-2 since yesterday" />
				<MetricCard title="Daily Streak" value="15 Days" trend="Personal Best!" />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<GenericCard>
					<h4 className="font-semibold mb-4">Primary Schedule</h4>
					<p className="text-sm text-slate-400 italic text-center mt-10">[Calendar Widget Placeholder]</p>
				</GenericCard>

				<GenericCard>
					<h4 className="font-semibold mb-4">Recent Activity</h4>
					<p className="text-sm text-slate-400 italic text-center mt-10">[Feed Widget Placeholder]</p>
				</GenericCard>
			</div>
		</section>
	);
}
