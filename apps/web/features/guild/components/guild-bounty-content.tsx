import GuildChartCard from '@/features/guild/components/guild-chart-card'
import GuildComparisonBarChart from '@/features/guild/components/guild-comparison-bar-chart'
import GuildSummaryStatCard from '@/features/guild/components/guild-summary-stat-card'
import type { GuildBountyContentData } from '@/features/guild/types/guild-contents-tab.type'

type GuildBountyContentProps = {
	data: GuildBountyContentData
}

/** '현상수배'
 * 1) 사냥실적 총합 Card
 * 2) 전체 길드원 클리어 단계 분포
 */
function GuildBountyContent({ data }: GuildBountyContentProps) {
	const { huntingScore, stageDistribution } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<GuildSummaryStatCard stat={huntingScore} />
			<GuildChartCard title="전체 길드원 클리어 단계 분포">
				<GuildComparisonBarChart
					distribution={stageDistribution}
					currentFill="var(--color-pastel-navy-300)"
					tooltipLabelSuffix="단계"
				/>
			</GuildChartCard>
		</div>
	)
}

export default GuildBountyContent
