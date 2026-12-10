import {
	buildComparisonDistribution,
	countByKey,
	pickSummaryStat
} from '@/features/guild/lib/dashboard/build-comparison-distribution'
import {
	buildScoreDistribution,
	EXPEDITION_SCORE_BUCKETS
} from '@/features/guild/lib/dashboard/build-score-distribution'
import { buildScoreMembers } from '@/features/guild/lib/dashboard/build-score-members'
import { GUILD_CONTENT_UPDATED_AT } from '@/features/guild/lib/shared/guild-content-dates.constants'
import { getGuildExpeditionGradeRank } from '@/features/guild/lib/shared/guild-expedition-tier.constants'
import type { GuildComparisonBucket, GuildExpeditionContentData } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildDashboardChartCard } from '@/features/guild/types/guild-dashboard.type'
import type { GuildMemberComparison, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'

/**
 * 토벌전 티어별 인원(직전/최근).
 * 두 시점 중 한 번이라도 나온 티어만, 낮은 티어 → 높은 티어 순으로 둡니다.
 */
function buildTierBuckets(
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[]
): GuildComparisonBucket[] {
	const currentTiers = currentMembers.filter((member) => member.expedition.hasGrade)
	const previousTiers = previousMembers.filter((member) => member.expedition.hasGrade)
	const currentCounts = countByKey(currentTiers, (member) => member.expedition.grade)
	const previousCounts = countByKey(previousTiers, (member) => member.expedition.grade)
	const tiers = new Set([...currentCounts.keys(), ...previousCounts.keys()])

	return (
		[...tiers]
			// 등급 순위 1=챔피언1(최상위)이므로 내림차순이 낮은 티어 → 높은 티어입니다.
			.sort((left, right) => (getGuildExpeditionGradeRank(right) ?? 0) - (getGuildExpeditionGradeRank(left) ?? 0))
			.map((tier) => ({
				key: tier,
				label: tier,
				previous: previousCounts.get(tier) ?? 0,
				current: currentCounts.get(tier) ?? 0
			}))
	)
}

/** 토벌전 점수 목록. 점수가 입력된 길드원만 포함합니다. */
function pickExpeditionScores(members: ParsedGuildMember[]): bigint[] {
	return members.filter((member) => member.expedition.hasScore).map((member) => member.expedition.score)
}

/** 토벌전 하위 탭 데이터: 점수/포인트 Card + 티어 분포 + 점수 구간 분포 + 길드원 점수 표 */
function buildGuildExpeditionContentData(
	cards: GuildDashboardChartCard[],
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[],
	comparisons: GuildMemberComparison[]
): GuildExpeditionContentData {
	return {
		score: pickSummaryStat(cards, 'expedition', 'totalExpeditionScore', '점수 총합'),
		guildPoints: pickSummaryStat(cards, 'expedition', 'expeditionGuildPoints', '길드 포인트 총합'),
		tierDistribution: buildComparisonDistribution(
			buildTierBuckets(currentMembers, previousMembers),
			GUILD_CONTENT_UPDATED_AT.expedition
		),
		scoreDistribution: buildScoreDistribution(
			pickExpeditionScores(currentMembers),
			pickExpeditionScores(previousMembers),
			EXPEDITION_SCORE_BUCKETS,
			GUILD_CONTENT_UPDATED_AT.expedition
		),
		memberScores: buildScoreMembers(comparisons, ({ expeditionScore }) => expeditionScore)
	}
}

export { buildGuildExpeditionContentData }
