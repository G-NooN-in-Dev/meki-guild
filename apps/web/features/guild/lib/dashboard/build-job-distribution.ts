import { WEEK_SLOTS } from '@/features/guild/lib/dashboard/aggregate-week-metrics'
import { enrichMetricSeries } from '@/features/guild/lib/shared/format-metric-series'
import type { GuildContentDateRange } from '@/features/guild/lib/shared/guild-content-dates.constants'
import { formatWeekPointLabel } from '@/features/guild/lib/shared/guild-week-slot.constants'
import { getJobClassLineChartFill, getJobClassLineChartStroke } from '@/features/guild/lib/shared/job-chart-colors'
import type { GuildMetricPoint, GuildMetricSeries, GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'
import type { GuildWeekSnapshot } from '@/features/guild/types/guild-snapshot.type'
import { getJobClassLine, JOB_CLASS_LINE_ORDER, type JobClassLine } from '@/libs/job-class.constants'

/** 한 주 스냅샷의 직업군별 인원 */
function countMembersByClassLine(week: GuildWeekSnapshot): Record<JobClassLine, number> {
	const counts = {
		전사: 0,
		마법사: 0,
		궁수: 0,
		도적: 0,
		해적: 0
	} satisfies Record<JobClassLine, number>

	for (const member of week.members) {
		const classLine = getJobClassLine(member.job)
		if (!classLine) continue
		counts[classLine] += 1
	}

	return counts
}

/** 한 주 스냅샷의 직업별 인원 추이 */
function buildCountPoints(
	weeks: Record<GuildWeekSlot, GuildWeekSnapshot>,
	dateRange: GuildContentDateRange,
	pick: (_week: GuildWeekSnapshot) => number
): Array<Omit<GuildMetricPoint, 'changeDeltaLabel' | 'changePercentLabel'>> {
	return WEEK_SLOTS.map((slot) => {
		const collectedAt = dateRange[slot] ?? null

		return {
			slot,
			label: formatWeekPointLabel(collectedAt, slot),
			collectedAt,
			value: pick(weeks[slot])
		}
	})
}

/** 직업군 차트 색상 적용 */
function applyJobClassLineColors(series: GuildMetricSeries, classLine: JobClassLine): GuildMetricSeries {
	return {
		...series,
		stroke: getJobClassLineChartStroke(classLine),
		fill: getJobClassLineChartFill(classLine)
	}
}

/**
 * 대시보드용 직업군별 인원 시계열.
 * Y축·라벨은 인원 수(명)만 사용합니다.
 */
function buildJobClassLineSeries(
	weeks: Record<GuildWeekSlot, GuildWeekSnapshot>,
	dateRange: GuildContentDateRange
): GuildMetricSeries[] {
	return JOB_CLASS_LINE_ORDER.map((classLine, index) => {
		const series = enrichMetricSeries(
			{
				key: classLine,
				label: classLine,
				format: 'count',
				changeKind: 'absolute',
				yAxisId: 'left',
				chartGroup: 0,
				points: buildCountPoints(weeks, dateRange, (week) => countMembersByClassLine(week)[classLine])
			},
			index
		)

		return applyJobClassLineColors(series, classLine)
	})
}

export { buildJobClassLineSeries }
