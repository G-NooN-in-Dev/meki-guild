import {
	getJobChartFill,
	getJobChartStroke,
	getJobClassLineChartFill,
	getJobClassLineChartStroke
} from '@/features/guild/lib/job-chart-colors'
import type { ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'
import type {
	GuildCountBucket,
	GuildJobClassSlice,
	GuildJobStackedBar,
	GuildJobStackedData,
	GuildJobStackedRow
} from '@/features/guild/types/guild-status-tab.type'
import { getJobClassLine, JOB_CLASS_LINE_ORDER, JOBS_BY_CLASS_LINE, resolveJobKey } from '@/libs/job-class.constants'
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

/** 전투력 구간별 인원. 전투력이 입력된 길드원만 셉니다. */
function buildCombatPowerDistribution(members: ParsedGuildMember[]): GuildCountBucket[] {
	const counts = COMBAT_POWER_BUCKETS.map(() => 0)

	for (const member of members) {
		if (!member.hasCombatPower) continue

		// min 이상인 마지막 구간이 해당 구간 (배열이 min 오름차순)
		let bucketIndex = 0
		COMBAT_POWER_BUCKETS.forEach((bucket, index) => {
			if (member.combatPower >= bucket.min) bucketIndex = index
		})
		counts[bucketIndex] = (counts[bucketIndex] ?? 0) + 1
	}

	return COMBAT_POWER_BUCKETS.map(({ key, label }, index) => ({ key, label, count: counts[index] ?? 0 }))
}

/** 레벨별 인원(1단위). 최소~최대 레벨 사이에 인원이 없는 레벨도 0으로 채웁니다. */
function buildLevelDistribution(members: ParsedGuildMember[]): GuildCountBucket[] {
	const levels = members.filter((member) => member.hasLevel).map((member) => member.level)

	if (levels.length === 0) {
		return []
	}

	const counts = new Map<number, number>()
	for (const level of levels) {
		counts.set(level, (counts.get(level) ?? 0) + 1)
	}

	const minLevel = Math.min(...levels)
	const maxLevel = Math.max(...levels)

	return Array.from({ length: maxLevel - minLevel + 1 }, (_, index) => {
		const level = minLevel + index
		return { key: String(level), label: String(level), count: counts.get(level) ?? 0 }
	})
}

/** 직업군(5개)별 인원 */
function buildJobClassSlices(members: ParsedGuildMember[]): GuildJobClassSlice[] {
	return JOB_CLASS_LINE_ORDER.map((classLine) => ({
		classLine,
		count: members.filter((member) => getJobClassLine(member.job) === classLine).length,
		fill: getJobClassLineChartFill(classLine),
		stroke: getJobClassLineChartStroke(classLine)
	}))
}

/**
 * 직업군별 직업 분포 (스택 막대).
 * 직업군마다 세부 직업이 달라, 모든 직업을 독립 Bar로 두고 각 행에는 자기 직업군 직업만 값을 채웁니다.
 */
function buildJobStackedData(members: ParsedGuildMember[]): GuildJobStackedData {
	const bars: GuildJobStackedBar[] = JOB_CLASS_LINE_ORDER.flatMap((classLine) =>
		JOBS_BY_CLASS_LINE[classLine].map((job) => ({
			job,
			classLine,
			fill: getJobChartFill(job),
			stroke: getJobChartStroke(job)
		}))
	)

	const rows: GuildJobStackedRow[] = JOB_CLASS_LINE_ORDER.map((classLine) => {
		const row: GuildJobStackedRow = { classLine, total: 0 }

		for (const job of JOBS_BY_CLASS_LINE[classLine]) {
			// 시트 별칭(아크메이지(불,독) 등)도 같은 직업으로 셉니다.
			const count = members.filter((member) => resolveJobKey(member.job) === job).length
			row[job] = count
			row.total += count
		}

		return row
	})

	return { bars, rows }
}

export { buildCombatPowerDistribution, buildJobClassSlices, buildJobStackedData, buildLevelDistribution }
