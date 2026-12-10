import { pickSummaryStat } from '@/features/guild/lib/dashboard/build-comparison-distribution'
import type { ScoreBucketDef } from '@/features/guild/lib/dashboard/build-score-distribution'
import {
	buildScoreDistribution,
	GUILD_BOSS_SCORE_BUCKETS,
	RIVALRY_SCORE_BUCKETS,
	TRAINING_SCORE_BUCKETS
} from '@/features/guild/lib/dashboard/build-score-distribution'
import { buildScoreMembers } from '@/features/guild/lib/dashboard/build-score-members'
import {
	GUILD_CONTENT_UPDATED_AT,
	type GuildContentDateRange
} from '@/features/guild/lib/shared/guild-content-dates.constants'
import type { GuildScoreContentData, GuildScoreContentId } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildDashboardChartCard } from '@/features/guild/types/guild-dashboard.type'
import type { GuildMemberComparison, NumericDelta, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'

/** 컨텐츠별로 달라지는 부분. 나머지(요약 Card·점수 분포·하락 인원) 로직은 공통입니다. */
type GuildScoreContentSpec = {
	/** 대시보드 카드 id / 총 점수 시리즈 key */
	cardId: GuildScoreContentId
	totalSeriesKey: string
	/** 점수 구간 정의 (컨텐츠별 점수 규모가 달라 호출부에서 정합니다) */
	scoreBuckets: readonly ScoreBucketDef[]
	/** 직전/최근 수집일 (분포 범례용) */
	dates: GuildContentDateRange
	/** 직전 대비 비교값 (길드원 점수표용) */
	pickDelta: (_comparison: GuildMemberComparison) => NumericDelta
	/** 시점별 입력된 점수만 골라냅니다. */
	pickScores: (_members: ParsedGuildMember[]) => bigint[]
}

const GUILD_SCORE_CONTENT_SPECS = {
	rivalry: {
		cardId: 'rivalry',
		totalSeriesKey: 'totalRivalryScore',
		scoreBuckets: RIVALRY_SCORE_BUCKETS,
		dates: GUILD_CONTENT_UPDATED_AT.rivalry,
		pickDelta: ({ rivalry }) => rivalry,
		pickScores: (members) => members.filter((member) => member.hasRivalry).map((member) => member.rivalry)
	},
	training: {
		cardId: 'training',
		totalSeriesKey: 'totalTrainingScore',
		scoreBuckets: TRAINING_SCORE_BUCKETS,
		dates: GUILD_CONTENT_UPDATED_AT.training,
		pickDelta: ({ training }) => training,
		pickScores: (members) => members.filter((member) => member.hasTraining).map((member) => member.training)
	},
	'guild-boss': {
		cardId: 'guild-boss',
		totalSeriesKey: 'totalGuildBossScore',
		scoreBuckets: GUILD_BOSS_SCORE_BUCKETS,
		dates: GUILD_CONTENT_UPDATED_AT.guildBoss,
		pickDelta: ({ guildBoss }) => guildBoss,
		pickScores: (members) => members.filter((member) => member.hasGuildBoss).map((member) => member.guildBoss)
	}
} as const satisfies Record<GuildScoreContentId, GuildScoreContentSpec>

/**
 * 대항전·수련장·길드보스 하위 탭 데이터: 점수 총합 Card + 점수 구간 분포 + 길드원 점수 표.
 * 세 컨텐츠가 같은 형태라 `contentId`로 컨텐츠별 차이만 고릅니다.
 */
function buildGuildScoreContentData(
	contentId: GuildScoreContentId,
	cards: GuildDashboardChartCard[],
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[],
	comparisons: GuildMemberComparison[]
): GuildScoreContentData {
	const { cardId, dates, pickDelta, pickScores, scoreBuckets, totalSeriesKey }: GuildScoreContentSpec =
		GUILD_SCORE_CONTENT_SPECS[contentId]

	return {
		score: pickSummaryStat(cards, cardId, totalSeriesKey, '점수 총합'),
		scoreDistribution: buildScoreDistribution(
			pickScores(currentMembers),
			pickScores(previousMembers),
			scoreBuckets,
			dates
		),
		memberScores: buildScoreMembers(comparisons, pickDelta)
	}
}

export { buildGuildScoreContentData }
