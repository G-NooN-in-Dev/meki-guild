import GuildChartCard from '@/features/guild/components/guild-chart-card'
import GuildComparisonBarChart from '@/features/guild/components/guild-comparison-bar-chart'
import GuildScoreDropList from '@/features/guild/components/guild-score-drop-list'
import GuildScoreScatterChart from '@/features/guild/components/guild-score-scatter-chart'
import GuildSummaryStatCard from '@/features/guild/components/guild-summary-stat-card'
import type { GuildExpeditionContentData } from '@/features/guild/types/guild-contents-tab.type'

type GuildExpeditionContentProps = {
	data: GuildExpeditionContentData
}

/**
 * '토벌전
 * 1) 점수·길드 포인트 Card
 * 2) 티어 분포
 * 3) 점수 분포
 * 4) 점수 하락 인원
 */
function GuildExpeditionContent({ data }: GuildExpeditionContentProps) {
	const { guildPoints, score, scoreDrops, scoreScatter, tierDistribution } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<section aria-label="점수 요약" className="flex min-w-0 flex-col gap-4 sm:grid sm:grid-cols-2">
				<GuildSummaryStatCard stat={score} />
				<GuildSummaryStatCard stat={guildPoints} />
			</section>

			<section aria-label="티어 분포" className="min-w-0">
				<GuildChartCard title="전체 길드원 토벌전 티어 분포">
					<GuildComparisonBarChart
						distribution={tierDistribution}
						currentFill="var(--color-pastel-orange-300)"
						angledXAxis
					/>
				</GuildChartCard>
			</section>

			<section aria-label="점수 분포" className="min-w-0">
				<GuildChartCard title="점수 분포">
					<GuildScoreScatterChart data={scoreScatter} fill="var(--color-pastel-orange-400)" />
				</GuildChartCard>
			</section>

			<section aria-label="점수 하락 인원" className="min-w-0">
				<GuildChartCard title={`점수 하락 인원 (${scoreDrops.length} 명)`}>
					<GuildScoreDropList members={scoreDrops} />
				</GuildChartCard>
			</section>
		</div>
	)
}

export default GuildExpeditionContent
