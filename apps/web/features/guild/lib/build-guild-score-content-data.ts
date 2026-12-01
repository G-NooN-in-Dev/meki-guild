import { pickSummaryStat } from '@/features/guild/lib/build-comparison-distribution'
import { buildScoreDrops } from '@/features/guild/lib/build-score-drops'
import { buildScoreScatter } from '@/features/guild/lib/build-score-scatter'
import type { GuildScoreContentData, GuildScoreContentId } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildDashboardChartCard } from '@/features/guild/types/guild-dashboard.type'
import type { GuildMemberComparison, NumericDelta } from '@/features/guild/types/guild-snapshot.type'
import { GUILD_CONTENT_UPDATED_AT, type GuildContentDateRange } from '@/libs/guild-content-dates.constants'
import { toKoreanUnitNumber } from '@/utils/korean-number-units'

/** 대항전·길드보스 눈금 후보. 수백억 ~ 조 단위 점수라 억 단위부터 둡니다. */
const RIVALRY_GUILD_BOSS_TICK_CANDIDATES = [
	toKoreanUnitNumber(100, '억'),
	toKoreanUnitNumber(200, '억'),
	toKoreanUnitNumber(300, '억'),
	toKoreanUnitNumber(500, '억'),
	toKoreanUnitNumber(1000, '억'),
	toKoreanUnitNumber(2000, '억'),
	toKoreanUnitNumber(3000, '억'),
	toKoreanUnitNumber(5000, '억'),
	toKoreanUnitNumber(1, '조'),
	toKoreanUnitNumber(2, '조'),
	toKoreanUnitNumber(3, '조'),
	toKoreanUnitNumber(5, '조'),
	toKoreanUnitNumber(10, '조')
] as const

/** 수련장 눈금 후보. 수백만 ~ 수천만 점수이며 다음 시즌 억 단위까지 대비합니다. */
const TRAINING_TICK_CANDIDATES = [
	toKoreanUnitNumber(100, '만'),
	toKoreanUnitNumber(200, '만'),
	toKoreanUnitNumber(300, '만'),
	toKoreanUnitNumber(500, '만'),
	toKoreanUnitNumber(1000, '만'),
	toKoreanUnitNumber(2000, '만'),
	toKoreanUnitNumber(3000, '만'),
	toKoreanUnitNumber(5000, '만'),
	toKoreanUnitNumber(1, '억'),
	toKoreanUnitNumber(2, '억'),
	toKoreanUnitNumber(3, '억'),
	toKoreanUnitNumber(5, '억')
] as const

/** 컨텐츠별로 달라지는 부분. 나머지(요약 Card·산점도·하락 인원) 로직은 공통입니다. */
type GuildScoreContentSpec = {
	/** 대시보드 카드 id / 총 점수 시리즈 key */
	cardId: GuildScoreContentId
	totalSeriesKey: string
	tickCandidates: readonly number[]
	/** 직전/최근 수집일 (산점도 축 제목용) */
	dates: GuildContentDateRange
	/** 직전 대비 비교값 (산점도·하락 인원 공통) */
	pickDelta: (_comparison: GuildMemberComparison) => NumericDelta
}

const GUILD_SCORE_CONTENT_SPECS = {
	rivalry: {
		cardId: 'rivalry',
		totalSeriesKey: 'totalRivalryScore',
		tickCandidates: RIVALRY_GUILD_BOSS_TICK_CANDIDATES,
		dates: GUILD_CONTENT_UPDATED_AT.rivalry,
		pickDelta: ({ rivalry }) => rivalry
	},
	training: {
		cardId: 'training',
		totalSeriesKey: 'totalTrainingScore',
		tickCandidates: TRAINING_TICK_CANDIDATES,
		dates: GUILD_CONTENT_UPDATED_AT.training,
		pickDelta: ({ training }) => training
	},
	'guild-boss': {
		cardId: 'guild-boss',
		totalSeriesKey: 'totalGuildBossScore',
		tickCandidates: RIVALRY_GUILD_BOSS_TICK_CANDIDATES,
		dates: GUILD_CONTENT_UPDATED_AT.guildBoss,
		pickDelta: ({ guildBoss }) => guildBoss
	}
} as const satisfies Record<GuildScoreContentId, GuildScoreContentSpec>

/**
 * 대항전·수련장·길드보스 하위 탭 데이터: 점수 총합 Card + 점수 산점도 + 점수 하락 인원.
 * 세 컨텐츠가 같은 형태라 `contentId`로 컨텐츠별 차이만 고릅니다.
 */
function buildGuildScoreContentData(
	contentId: GuildScoreContentId,
	cards: GuildDashboardChartCard[],
	comparisons: GuildMemberComparison[]
): GuildScoreContentData {
	const { cardId, dates, pickDelta, tickCandidates, totalSeriesKey }: GuildScoreContentSpec =
		GUILD_SCORE_CONTENT_SPECS[contentId]

	return {
		score: pickSummaryStat(cards, cardId, totalSeriesKey, '점수 총합'),
		scoreScatter: buildScoreScatter(comparisons, pickDelta, tickCandidates, dates),
		scoreDrops: buildScoreDrops(comparisons, pickDelta)
	}
}

export { buildGuildScoreContentData }
