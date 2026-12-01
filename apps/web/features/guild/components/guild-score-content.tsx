import GuildChartCard from '@/features/guild/components/guild-chart-card'
import GuildScoreDropList from '@/features/guild/components/guild-score-drop-list'
import GuildScoreScatterChart from '@/features/guild/components/guild-score-scatter-chart'
import GuildSummaryStatCard from '@/features/guild/components/guild-summary-stat-card'
import type { GuildScoreContentData } from '@/features/guild/types/guild-contents-tab.type'

type GuildScoreContentProps = {
	data: GuildScoreContentData
	/** 산점도 점 색 (컨텐츠별 대표색) */
	scatterFill: string
}

/**
 * '대항전' · '수련장' · '길드보스'
 * 1) 점수 총합 Card
 * 2) 점수 분포
 * 3) 점수 하락 인원
 */
function GuildScoreContent({ data, scatterFill }: GuildScoreContentProps) {
	const { score, scoreDrops, scoreScatter } = data

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<section aria-label="점수 요약" className="min-w-0">
				<GuildSummaryStatCard stat={score} />
			</section>

			<section aria-label="점수 분포" className="min-w-0">
				<GuildChartCard title="점수 분포">
					<GuildScoreScatterChart data={scoreScatter} fill={scatterFill} />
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

export default GuildScoreContent
