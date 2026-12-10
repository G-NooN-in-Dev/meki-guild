import {
	buildComparisonDistribution,
	countByKey,
	toLegendLabel
} from '@/features/guild/lib/dashboard/build-comparison-distribution'
import {
	GUILD_CONTENT_UPDATED_AT,
	type GuildContentDateRange
} from '@/features/guild/lib/shared/guild-content-dates.constants'
import { SLOT_LABELS } from '@/features/guild/lib/shared/guild-week-slot.constants'
import {
	getJobChartFill,
	getJobChartStroke,
	getJobClassLineChartFill,
	getJobClassLineChartStroke
} from '@/features/guild/lib/shared/job-chart-colors'
import { toJobStackKey } from '@/features/guild/lib/shared/job-stack-key'
import type { GuildComparisonBucket, GuildComparisonDistribution } from '@/features/guild/types/guild-contents-tab.type'
import type { ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'
import type {
	GuildJobClassSlice,
	GuildJobStackedBar,
	GuildJobStackedData,
	GuildJobStackedRow
} from '@/features/guild/types/guild-status-tab.type'
import { JOB_CLASS_LINE_ORDER, JOBS_BY_CLASS_LINE, resolveJobKey } from '@/libs/job-class.constants'
import { toKoreanUnitAmount } from '@/utils/korean-number-units'

/**
 * 전투력 분포 구간. 낮은 구간 → 높은 구간 순서이며 min 이상 ~ 다음 구간 min 미만입니다.
 */
const COMBAT_POWER_BUCKETS = [
	{ key: 'bucket-0', label: '5000조 미만', min: 0n },
	{ key: 'bucket-1', label: '5000조~1경', min: toKoreanUnitAmount(5000, '조') },
	{ key: 'bucket-2', label: '1경~5경', min: toKoreanUnitAmount(1, '경') },
	{ key: 'bucket-3', label: '5경~10경', min: toKoreanUnitAmount(5, '경') },
	{ key: 'bucket-4', label: '10경~15경', min: toKoreanUnitAmount(10, '경') },
	{ key: 'bucket-5', label: '15경~20경', min: toKoreanUnitAmount(15, '경') },
	{ key: 'bucket-6', label: '20경+', min: toKoreanUnitAmount(20, '경') }
] as const satisfies ReadonlyArray<{ key: string; label: string; min: bigint }>

/** 전투력이 속한 고정 구간 인덱스. 입력된 전투력만 호출합니다. */
function resolveCombatPowerBucketIndex(combatPower: bigint): number {
	let bucketIndex = 0

	// min 이상인 마지막 구간이 해당 구간 (배열이 min 오름차순)
	COMBAT_POWER_BUCKETS.forEach((bucket, index) => {
		if (combatPower >= bucket.min) bucketIndex = index
	})

	return bucketIndex
}

/** 시점별 전투력 구간 인원 */
function countCombatPowerBuckets(members: ParsedGuildMember[]): number[] {
	const counts = COMBAT_POWER_BUCKETS.map(() => 0)

	for (const member of members) {
		if (!member.hasCombatPower) continue

		const bucketIndex = resolveCombatPowerBucketIndex(member.combatPower)
		counts[bucketIndex] = (counts[bucketIndex] ?? 0) + 1
	}

	return counts
}

/** 전투력 구간별 인원 (직전/최근). 전투력이 입력된 길드원만 셉니다. */
function buildCombatPowerDistribution(
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[],
	dateRange: GuildContentDateRange = GUILD_CONTENT_UPDATED_AT.combatPower
): GuildComparisonDistribution {
	const currentCounts = countCombatPowerBuckets(currentMembers)
	const previousCounts = countCombatPowerBuckets(previousMembers)

	const buckets: GuildComparisonBucket[] = COMBAT_POWER_BUCKETS.map(({ key, label }, index) => ({
		key,
		label,
		previous: previousCounts[index] ?? 0,
		current: currentCounts[index] ?? 0
	}))

	return buildComparisonDistribution(buckets, dateRange)
}

/**
 * 레벨별 인원(직전/최근).
 * 두 시점 중 최소~최대 레벨 사이를 1레벨씩 채워, 인원이 없는 레벨도 0명으로 보여줍니다.
 */
function buildLevelDistribution(
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[],
	dateRange: GuildContentDateRange = GUILD_CONTENT_UPDATED_AT.combatPower
): GuildComparisonDistribution {
	const currentLevels = currentMembers.filter((member) => member.hasLevel)
	const previousLevels = previousMembers.filter((member) => member.hasLevel)
	const allLevels = [...currentLevels, ...previousLevels].map((member) => member.level)

	if (allLevels.length === 0) {
		return buildComparisonDistribution([], dateRange)
	}

	const currentCounts = countByKey(currentLevels, (member) => String(member.level))
	const previousCounts = countByKey(previousLevels, (member) => String(member.level))
	const minLevel = Math.min(...allLevels)
	const maxLevel = Math.max(...allLevels)

	const buckets: GuildComparisonBucket[] = Array.from({ length: maxLevel - minLevel + 1 }, (_, index) => {
		const key = String(minLevel + index)

		return {
			key,
			label: key,
			previous: previousCounts.get(key) ?? 0,
			current: currentCounts.get(key) ?? 0
		}
	})

	return buildComparisonDistribution(buckets, dateRange)
}

/** 직업군(5개)별 인원 + 직업군 안 직업 분포(툴팁용) */
function buildJobClassSlices(members: ParsedGuildMember[]): GuildJobClassSlice[] {
	return JOB_CLASS_LINE_ORDER.map((classLine) => {
		const jobs = JOBS_BY_CLASS_LINE[classLine].map((job) => {
			const count = members.filter((member) => resolveJobKey(member.job) === job).length

			return {
				job,
				count,
				fill: getJobChartFill(job),
				stroke: getJobChartStroke(job)
			}
		})

		return {
			classLine,
			count: jobs.reduce((sum, job) => sum + job.count, 0),
			fill: getJobClassLineChartFill(classLine),
			stroke: getJobClassLineChartStroke(classLine),
			jobs
		}
	})
}

/**
 * 직업군별 직업 분포 (직전/최근 나란히 스택).
 * 직업군마다 세부 직업이 달라, 모든 직업을 독립 Bar로 두고 각 행에는 자기 직업군 직업만 값을 채웁니다.
 */
function buildJobStackedData(
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[],
	dateRange: GuildContentDateRange = GUILD_CONTENT_UPDATED_AT.combatPower
): GuildJobStackedData {
	const bars: GuildJobStackedBar[] = JOB_CLASS_LINE_ORDER.flatMap((classLine) =>
		JOBS_BY_CLASS_LINE[classLine].map((job) => ({
			job,
			classLine,
			fill: getJobChartFill(job),
			stroke: getJobChartStroke(job)
		}))
	)

	const rows: GuildJobStackedRow[] = JOB_CLASS_LINE_ORDER.map((classLine) => {
		const row: GuildJobStackedRow = {
			classLine,
			previousTotal: 0,
			currentTotal: 0
		}

		for (const job of JOBS_BY_CLASS_LINE[classLine]) {
			// 시트 별칭(아크메이지(불,독) 등)도 같은 직업으로 셉니다.
			const previousCount = previousMembers.filter((member) => resolveJobKey(member.job) === job).length
			const currentCount = currentMembers.filter((member) => resolveJobKey(member.job) === job).length

			row[toJobStackKey('previous', job)] = previousCount
			row[toJobStackKey('current', job)] = currentCount
			row.previousTotal += previousCount
			row.currentTotal += currentCount
		}

		return row
	})

	return {
		bars,
		rows,
		previousLabel: toLegendLabel(SLOT_LABELS.previous, dateRange.previous),
		currentLabel: toLegendLabel(SLOT_LABELS.current, dateRange.current)
	}
}

export { buildCombatPowerDistribution, buildJobClassSlices, buildJobStackedData, buildLevelDistribution }
