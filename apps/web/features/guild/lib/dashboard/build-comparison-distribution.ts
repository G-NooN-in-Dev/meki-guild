import type { GuildContentDateRange } from '@/features/guild/lib/shared/guild-content-dates.constants'
import { SLOT_LABELS } from '@/features/guild/lib/shared/guild-week-slot.constants'
import type {
	GuildComparisonBucket,
	GuildComparisonDistribution,
	GuildSummaryStat
} from '@/features/guild/types/guild-contents-tab.type'
import type { GuildDashboardChartCard, GuildDashboardChartCardId } from '@/features/guild/types/guild-dashboard.type'
import { GUILD_EMPTY_VALUE_LABEL } from '@/features/guild/types/guild-snapshot.type'

/** 'YYYY-MM-DD' → 'MM.DD'. 수집일이 없으면 null */
function toShortDate(date: string | null): string | null {
	return date ? date.slice(5).replace('-', '.') : null
}

/** 범례 문구: 수집일이 있으면 '직전 (11.14)', 없으면 '직전' */
function toLegendLabel(prefix: string, date: string | null): string {
	const shortDate = toShortDate(date)

	return shortDate ? `${prefix} (${shortDate})` : prefix
}

/**
 * 구간별 인원을 직전/최근 두 시점으로 묶습니다.
 * 막대 차트(X: 구간, Y: 인원 수)에 그대로 넘길 수 있는 형태입니다.
 */
function buildComparisonDistribution(
	buckets: GuildComparisonBucket[],
	dateRange: GuildContentDateRange
): GuildComparisonDistribution {
	return {
		buckets,
		previousLabel: toLegendLabel(SLOT_LABELS.previous, dateRange.previous),
		currentLabel: toLegendLabel(SLOT_LABELS.current, dateRange.current)
	}
}

/** 키(구간) 목록을 받아 각 시점에서 해당 키에 속한 인원 수를 셉니다. */
function countByKey<T>(items: readonly T[], getKey: (_item: T) => string): Map<string, number> {
	const counts = new Map<string, number>()

	for (const item of items) {
		const key = getKey(item)
		counts.set(key, (counts.get(key) ?? 0) + 1)
	}

	return counts
}

/** 대시보드 카드의 시리즈 한 개를 요약 Card 데이터로 변환합니다. */
function pickSummaryStat(
	cards: GuildDashboardChartCard[],
	cardId: GuildDashboardChartCardId,
	seriesKey: string,
	title: string
): GuildSummaryStat {
	const series = cards.find((card) => card.id === cardId)?.series.find((item) => item.key === seriesKey)

	return {
		title,
		currentLabel: series?.latestLabel ?? GUILD_EMPTY_VALUE_LABEL,
		changeDeltaLabel: series?.changeDeltaLabel ?? null,
		changePercentLabel: series?.changePercentLabel ?? null
	}
}

export { buildComparisonDistribution, countByKey, pickSummaryStat, toLegendLabel }
