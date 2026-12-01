import {
	buildComparisonDistribution,
	countByKey,
	pickSummaryStat
} from '@/features/guild/lib/build-comparison-distribution'
import { buildScoreDrops } from '@/features/guild/lib/build-score-drops'
import { buildScoreScatter } from '@/features/guild/lib/build-score-scatter'
import type {
	GuildComparisonBucket,
	GuildExpeditionContentData,
	GuildScoreScatterData
} from '@/features/guild/types/guild-contents-tab.type'
import type { GuildDashboardChartCard } from '@/features/guild/types/guild-dashboard.type'
import type { GuildMemberComparison, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'
import { GUILD_CONTENT_UPDATED_AT } from '@/libs/guild-content-dates.constants'
import { getGuildExpeditionGradeRank } from '@/libs/guild-expedition-tier.constants'
import { toKoreanUnitNumber } from '@/utils/korean-number-units'

/**
 * 점수 산점도 눈금 후보. 점수가 낮은 쪽에 몰려 있어 로그 축을 쓰고,
 * 실제 데이터 범위를 감싸는 후보만 골라 씁니다. (3조·2조·1조·5000억 + 낮은 구간 보강)
 */
const EXPEDITION_TICK_CANDIDATES = [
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

/** 길드원별 점수 산점도. 점수가 입력된 길드원만 포함합니다. */
function buildExpeditionScoreScatter(currentMembers: ParsedGuildMember[]): GuildScoreScatterData {
	const points = currentMembers
		.filter((member) => member.expedition.hasScore)
		.map(({ name, expedition }) => ({
			name,
			score: Number(expedition.score),
			scoreLabel: expedition.scoreLabel
		}))

	return buildScoreScatter(points, EXPEDITION_TICK_CANDIDATES)
}

/** 토벌전 하위 탭 데이터: 점수/포인트 Card + 티어 분포 + 점수 산점도 + 점수 하락 인원 */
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
		scoreScatter: buildExpeditionScoreScatter(currentMembers),
		scoreDrops: buildScoreDrops(comparisons, ({ expeditionScore }) => expeditionScore)
	}
}

export { buildGuildExpeditionContentData }
