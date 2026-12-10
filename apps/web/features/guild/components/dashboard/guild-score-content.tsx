import GuildComparisonBarChart from '@/features/guild/components/dashboard/guild-comparison-bar-chart'
import GuildScoreMemberList from '@/features/guild/components/dashboard/guild-score-member-list'
import GuildSummaryStatCard from '@/features/guild/components/dashboard/guild-summary-stat-card'
import GuildChartCard from '@/features/guild/components/shared/guild-chart-card'
import type { GuildScoreContentData } from '@/features/guild/types/guild-contents-tab.type'

type GuildScoreContentProps = {
	data: GuildScoreContentData
	/** 최근 막대 색 (컨텐츠별 대표색) */
	chartFill: string
}

/**
 * '대항전' · '수련장' · '길드보스'
 * 1) 점수 총합 Card
 * 2) 점수 분포
 * 3) 길드원 점수 표
 */
function GuildScoreContent({ data, chartFill }: GuildScoreContentProps) {
	const { memberScores, score, scoreDistribution } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<section aria-label="점수 요약" className="min-w-0">
				<GuildSummaryStatCard stat={score} />
			</section>

			<section aria-label="점수 분포" className="min-w-0">
				<GuildChartCard title="점수 분포">
					<GuildComparisonBarChart distribution={scoreDistribution} currentFill={chartFill} angledXAxis />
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

export default GuildScoreContent
