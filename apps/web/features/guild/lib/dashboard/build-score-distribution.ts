import { buildComparisonDistribution } from '@/features/guild/lib/dashboard/build-comparison-distribution'
import type { GuildContentDateRange } from '@/features/guild/lib/shared/guild-content-dates.constants'
import type { GuildComparisonBucket, GuildComparisonDistribution } from '@/features/guild/types/guild-contents-tab.type'
import { toKoreanUnitAmount } from '@/utils/korean-number-units'

/** 점수 구간의 하한. 짧은 라벨은 '1000억 미만' / '1000억~2000억' / '3조+' 조합에 씁니다. */
type ScoreBucketThreshold = {
	min: bigint
	label: string
}

type ScoreBucketDef = {
	key: string
	label: string
	min: bigint
}

/** 토벌전 점수 구간 */
const EXPEDITION_SCORE_THRESHOLDS = [
	{ min: toKoreanUnitAmount(3000, '억'), label: '3000억' },
	{ min: toKoreanUnitAmount(5000, '억'), label: '5000억' },
	{ min: toKoreanUnitAmount(7000, '억'), label: '7000억' },
	{ min: toKoreanUnitAmount(1, '조'), label: '1조' },
	{ min: toKoreanUnitAmount(2, '조'), label: '2조' },
	{ min: toKoreanUnitAmount(3, '조'), label: '3조' }
] as const satisfies readonly ScoreBucketThreshold[]

/** 대항전 점수 구간 */
const RIVALRY_SCORE_THRESHOLDS = [
	{ min: toKoreanUnitAmount(2000, '억'), label: '2000억' },
	{ min: toKoreanUnitAmount(3000, '억'), label: '3000억' },
	{ min: toKoreanUnitAmount(4000, '억'), label: '4000억' },
	{ min: toKoreanUnitAmount(5000, '억'), label: '5000억' },
	{ min: toKoreanUnitAmount(7000, '억'), label: '7000억' },
	{ min: toKoreanUnitAmount(1, '조'), label: '1조' }
] as const satisfies readonly ScoreBucketThreshold[]

/** 수련장 점수 구간 */
const TRAINING_SCORE_THRESHOLDS = [
	{ min: toKoreanUnitAmount(1000, '만'), label: '1000만' },
	{ min: toKoreanUnitAmount(1500, '만'), label: '1500만' },
	{ min: toKoreanUnitAmount(2000, '만'), label: '2000만' },
	{ min: toKoreanUnitAmount(2500, '만'), label: '2500만' },
	{ min: toKoreanUnitAmount(3000, '만'), label: '3000만' },
	{ min: toKoreanUnitAmount(3500, '만'), label: '3500만' }
] as const satisfies readonly ScoreBucketThreshold[]

/**
 * 길드보스 점수 구간.
 */
const GUILD_BOSS_SCORE_THRESHOLDS = [
	{ min: toKoreanUnitAmount(1000, '억'), label: '1000억' },
	{ min: toKoreanUnitAmount(1500, '억'), label: '1500억' },
	{ min: toKoreanUnitAmount(2000, '억'), label: '2000억' },
	{ min: toKoreanUnitAmount(3000, '억'), label: '3000억' },
	{ min: toKoreanUnitAmount(5000, '억'), label: '5000억' },
	{ min: toKoreanUnitAmount(8000, '억'), label: '8000억' }
] as const satisfies readonly ScoreBucketThreshold[]

/** 하한 목록 → 고정 구간 정의 (첫 구간은 'N 미만', 마지막은 'N+') */
function toScoreBucketDefs(thresholds: readonly ScoreBucketThreshold[]): ScoreBucketDef[] {
	const [first, ...rest] = thresholds

	if (!first) {
		return []
	}

	return [
		{ key: 'bucket-0', label: `${first.label} 미만`, min: 0n },
		...thresholds.map((threshold, index) => {
			const next = rest[index]

			return {
				key: `bucket-${index + 1}`,
				label: next ? `${threshold.label}~${next.label}` : `${threshold.label}+`,
				min: threshold.min
			}
		})
	]
}

const EXPEDITION_SCORE_BUCKETS = toScoreBucketDefs(EXPEDITION_SCORE_THRESHOLDS)
const RIVALRY_SCORE_BUCKETS = toScoreBucketDefs(RIVALRY_SCORE_THRESHOLDS)
const TRAINING_SCORE_BUCKETS = toScoreBucketDefs(TRAINING_SCORE_THRESHOLDS)
const GUILD_BOSS_SCORE_BUCKETS = toScoreBucketDefs(GUILD_BOSS_SCORE_THRESHOLDS)

/** 점수가 속한 고정 구간 인덱스. min 이상인 마지막 구간이 해당 구간입니다. */
function resolveScoreBucketIndex(score: bigint, buckets: readonly ScoreBucketDef[]): number {
	let bucketIndex = 0

	buckets.forEach((bucket, index) => {
		if (score >= bucket.min) bucketIndex = index
	})

	return bucketIndex
}

/** 시점별 점수 구간 인원 */
function countScoreBuckets(scores: readonly bigint[], buckets: readonly ScoreBucketDef[]): number[] {
	const counts = buckets.map(() => 0)

	for (const score of scores) {
		const bucketIndex = resolveScoreBucketIndex(score, buckets)
		counts[bucketIndex] = (counts[bucketIndex] ?? 0) + 1
	}

	return counts
}

/**
 * 점수 구간별 인원(직전/최근).
 * 입력된 점수만 세며, 구간 정의는 컨텐츠별로 다릅니다.
 */
function buildScoreDistribution(
	currentScores: readonly bigint[],
	previousScores: readonly bigint[],
	buckets: readonly ScoreBucketDef[],
	dateRange: GuildContentDateRange
): GuildComparisonDistribution {
	const currentCounts = countScoreBuckets(currentScores, buckets)
	const previousCounts = countScoreBuckets(previousScores, buckets)

	const comparisonBuckets: GuildComparisonBucket[] = buckets.map(({ key, label }, index) => ({
		key,
		label,
		previous: previousCounts[index] ?? 0,
		current: currentCounts[index] ?? 0
	}))

	return buildComparisonDistribution(comparisonBuckets, dateRange)
}

export {
	buildScoreDistribution,
	EXPEDITION_SCORE_BUCKETS,
	GUILD_BOSS_SCORE_BUCKETS,
	RIVALRY_SCORE_BUCKETS,
	TRAINING_SCORE_BUCKETS
}
export type { ScoreBucketDef }
