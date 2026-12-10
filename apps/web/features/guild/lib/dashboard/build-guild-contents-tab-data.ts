import { buildGuildBountyContentData } from '@/features/guild/lib/dashboard/build-guild-bounty-content-data'
import { buildGuildExpeditionContentData } from '@/features/guild/lib/dashboard/build-guild-expedition-content-data'
import { buildGuildScoreContentData } from '@/features/guild/lib/dashboard/build-guild-score-content-data'
import {
	CHART_SERIES_FILL_COLORS,
	CHART_SERIES_STROKE_COLORS,
	getSectionSeriesColorIndex
} from '@/features/guild/lib/shared/chart-series-colors'
import type { GuildContentsTabData } from '@/features/guild/types/guild-contents-tab.type'
import type {
	GuildDashboardChartCard,
	GuildDashboardChartCardId,
	GuildMetricSeries,
	GuildMetricYAxisId
} from '@/features/guild/types/guild-dashboard.type'
import type { GuildMemberComparison, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'

/** 대시보드 카드의 시리즈 중 어떤 것을 어떤 이름·축으로 쓸지 정합니다. */
type RankSeriesSpec = {
	cardId: GuildDashboardChartCardId
	seriesKey: string
	label: string
	yAxisId: GuildMetricYAxisId
	/** 같은 카드에서 두 번째 이후 시리즈면 색을 구분하기 위한 순서 */
	colorSlot?: number
}

/** 토벌전 + 현상수배 */
const EXPEDITION_BOUNTY_RANK_SPECS = [
	{ cardId: 'expedition', seriesKey: 'expeditionRank', label: '토벌전 - 길드 순위', yAxisId: 'left' },
	{ cardId: 'bounty', seriesKey: 'bountyRank', label: '현상수배 - 서버 내 순위', yAxisId: 'left' },
	{
		cardId: 'bounty',
		seriesKey: 'allBountyRank',
		label: '현상수배 - 전체 서버 내 순위',
		yAxisId: 'right',
		colorSlot: 1
	}
] as const satisfies readonly RankSeriesSpec[]

/** 대항전 + 수련장 */
const RIVALRY_TRAINING_RANK_SPECS = [
	{ cardId: 'rivalry', seriesKey: 'rivalryRank', label: '대항전 - 길드 순위', yAxisId: 'left' },
	{ cardId: 'training', seriesKey: 'trainingRank', label: '수련장 - 길드 순위', yAxisId: 'left' }
] as const satisfies readonly RankSeriesSpec[]

/** 대시보드 카드에서 순위 시리즈를 골라 라벨·축·색을 순위 차트용으로 맞춥니다. */
function pickRankSeries(cards: GuildDashboardChartCard[], specs: readonly RankSeriesSpec[]): GuildMetricSeries[] {
	return specs.flatMap(({ cardId, seriesKey, label, yAxisId, colorSlot = 0 }) => {
		const series = cards.find((card) => card.id === cardId)?.series.find((item) => item.key === seriesKey)

		if (!series) {
			return []
		}

		const colorIndex = getSectionSeriesColorIndex(cardId, colorSlot)

		return [
			{
				...series,
				label,
				yAxisId,
				stroke: CHART_SERIES_STROKE_COLORS[colorIndex] ?? series.stroke,
				fill: CHART_SERIES_FILL_COLORS[colorIndex] ?? series.fill
			}
		]
	})
}

type GuildContentsTabSource = {
	cards: GuildDashboardChartCard[]
	currentMembers: ParsedGuildMember[]
	previousMembers: ParsedGuildMember[]
	comparisons: GuildMemberComparison[]
}

function buildGuildContentsTabData({
	cards,
	currentMembers,
	previousMembers,
	comparisons
}: GuildContentsTabSource): GuildContentsTabData {
	return {
		expeditionBountyRankSeries: pickRankSeries(cards, EXPEDITION_BOUNTY_RANK_SPECS),
		rivalryTrainingRankSeries: pickRankSeries(cards, RIVALRY_TRAINING_RANK_SPECS),
		bounty: buildGuildBountyContentData(cards, currentMembers, previousMembers, comparisons),
		expedition: buildGuildExpeditionContentData(cards, currentMembers, previousMembers, comparisons),
		rivalry: buildGuildScoreContentData('rivalry', cards, currentMembers, previousMembers, comparisons),
		training: buildGuildScoreContentData('training', cards, currentMembers, previousMembers, comparisons),
		guildBoss: buildGuildScoreContentData('guild-boss', cards, currentMembers, previousMembers, comparisons)
	}
}

export { buildGuildContentsTabData }
