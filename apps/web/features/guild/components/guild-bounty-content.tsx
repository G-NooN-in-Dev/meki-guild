import GuildBountyStageList from '@/features/guild/components/guild-bounty-stage-list'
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
 * 3) 길드원 단계 표
 */
function GuildBountyContent({ data }: GuildBountyContentProps) {
	const { huntingScore, memberStages, stageDistribution } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<section aria-label="사냥실적 요약" className="min-w-0">
				<GuildSummaryStatCard stat={huntingScore} />
			</section>

			<section aria-label="클리어 단계 분포" className="min-w-0">
				<GuildChartCard title="전체 길드원 클리어 단계 분포">
					<GuildComparisonBarChart
						distribution={stageDistribution}
						currentFill="var(--color-pastel-navy-300)"
						tooltipLabelSuffix="단계"
					/>
				</GuildChartCard>
			</section>

			<section aria-label="길드원 단계" className="min-w-0">
				<GuildChartCard title={`길드원 단계 (${memberStages.length} 명)`} activateCollapsible>
					<GuildBountyStageList members={memberStages} />
				</GuildChartCard>
			</section>
		</div>
	)
}

export default GuildBountyContent
