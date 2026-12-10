import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import type { ReactNode } from 'react'

import GuildCombatPowerLineChart from '@/features/guild/components/dashboard/guild-combat-power-line-chart'
import GuildComparisonBarChart from '@/features/guild/components/dashboard/guild-comparison-bar-chart'
import GuildJobClassPieChart from '@/features/guild/components/dashboard/guild-job-class-pie-chart'
import GuildJobStackedBarChart from '@/features/guild/components/dashboard/guild-job-stacked-bar-chart'
import type { GuildStatusTabData } from '@/features/guild/types/guild-status-tab.type'

type GuildStatusPanelProps = {
	data: GuildStatusTabData
}

type StatusSectionProps = {
	/** 화면에는 보이지 않는 섹션 이름 (스크린 리더용) */
	label: string
	children: ReactNode
}

type ChartCardProps = {
	title: string
	children: ReactNode
}

/** 섹션 1개 (전투력 · 레벨 · 직업). 하위 카드는 2열 그리드로 배치합니다. */
function StatusSection({ label, children }: StatusSectionProps) {
	return (
		<section aria-label={label} className="min-w-0">
			{children}
		</section>
	)
}

function ChartCard({ title, children }: ChartCardProps) {
	return (
		<Card size="sm" className="min-w-0">
			<CardHeader className="border-b">
				<CardTitle>{title}</CardTitle>
			</CardHeader>
			<CardContent className="pt-4">{children}</CardContent>
		</Card>
	)
}

/** '전투력·레벨·직업' 탭 본문. 섹션은 세로(flex-col)로 쌓습니다. */
function GuildStatusPanel({ data }: GuildStatusPanelProps) {
	const { combatPowerDistribution, combatPowerSeries, jobClassSlices, jobStacked, levelDistribution } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<StatusSection label="전투력">
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					<ChartCard title="전투력 총합">
						{combatPowerSeries ? (
							<GuildCombatPowerLineChart series={combatPowerSeries} />
						) : (
							<div className="text-grayscale-500 flex h-56 items-center justify-center text-xs">데이터 없음</div>
						)}
					</ChartCard>
					<ChartCard title="전투력 분포">
						<GuildComparisonBarChart
							distribution={combatPowerDistribution}
							currentFill="var(--color-pastel-orange-300)"
							angledXAxis
						/>
					</ChartCard>
				</div>
			</StatusSection>

			<StatusSection label="레벨">
				<ChartCard title="레벨 분포">
					<GuildComparisonBarChart distribution={levelDistribution} currentFill="var(--color-pastel-navy-300)" />
				</ChartCard>
			</StatusSection>

			<StatusSection label="직업">
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<ChartCard title="직업군 분포">
						<GuildJobClassPieChart slices={jobClassSlices} />
					</ChartCard>
					<ChartCard title="직업 분포">
						<GuildJobStackedBarChart data={jobStacked} />
					</ChartCard>
				</div>
			</StatusSection>
		</div>
	)
}

export default GuildStatusPanel
