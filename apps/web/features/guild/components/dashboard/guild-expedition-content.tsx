import GuildComparisonBarChart from '@/features/guild/components/dashboard/guild-comparison-bar-chart'
import GuildScoreMemberList from '@/features/guild/components/dashboard/guild-score-member-list'
import GuildSummaryStatCard from '@/features/guild/components/dashboard/guild-summary-stat-card'
import GuildChartCard from '@/features/guild/components/shared/guild-chart-card'
import type { GuildExpeditionContentData } from '@/features/guild/types/guild-contents-tab.type'

type GuildExpeditionContentProps = {
	data: GuildExpeditionContentData
}

/**
 * '토벌전
 * 1) 점수·길드 포인트 Card
 * 2) 티어 분포
 * 3) 점수 분포
 * 4) 길드원 점수 표
 */
function GuildExpeditionContent({ data }: GuildExpeditionContentProps) {
	const { guildPoints, memberScores, score, scoreDistribution, tierDistribution } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<section aria-label="점수 요약" className="flex min-w-0 flex-col gap-4 sm:grid sm:grid-cols-2">
				<GuildSummaryStatCard stat={score} />
				<GuildSummaryStatCard stat={guildPoints} />
			</section>

			<section aria-label="점수 및 티어 분포" className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
				<GuildChartCard title="티어 분포">
					<GuildComparisonBarChart
						distribution={tierDistribution}
						currentFill="var(--color-pastel-orange-300)"
						angledXAxis
					/>
				</GuildChartCard>
				<GuildChartCard title="점수 분포">
					<GuildComparisonBarChart
						distribution={scoreDistribution}
						currentFill="var(--color-pastel-orange-400)"
						angledXAxis
					/>
				</GuildChartCard>
			</section>

			<section aria-label="길드원 점수" className="min-w-0">
				<GuildChartCard title={`길드원 점수 (${memberScores.length} 명)`} activateCollapsible>
					<GuildScoreMemberList members={memberScores} />
				</GuildChartCard>
			</section>
		</div>
	)
}

export default GuildExpeditionContent
