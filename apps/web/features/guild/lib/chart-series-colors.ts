import type { GuildDashboardChartCardId } from '@/features/guild/types/guild-dashboard.type'

/** 차트 라인·도트 스트로크 */
const CHART_SERIES_STROKE_COLORS = [
	'var(--color-pastel-red-700)',
	'var(--color-pastel-orange-700)',
	'var(--color-pastel-yellow-700)',
	'var(--color-pastel-green-700)',
	'var(--color-pastel-blue-700)',
	'var(--color-pastel-navy-600)',
	'var(--color-pastel-purple-700)'
] as const

/** stroke 와 같은 색상 순서(0 red … 6 purple). Area 선·채움이 같은 계열이 됩니다. */
const CHART_SERIES_FILL_COLORS = [
	'var(--color-pastel-red-200)',
	'var(--color-pastel-orange-200)',
	'var(--color-pastel-yellow-200)',
	'var(--color-pastel-green-200)',
	'var(--color-pastel-blue-200)',
	'var(--color-pastel-navy-200)',
	'var(--color-pastel-purple-200)'
] as const

const PALETTE_LENGTH = CHART_SERIES_STROKE_COLORS.length

/**
 * 항목(카드)별 대표 색 — `content-award-styles` / 포디엄 카드 배경과 동일 계열.
 * 0 red · 1 orange · 2 yellow · 3 green · 4 blue · 5 navy · 6 purple
 *
 * - overview(전투력): orange
 * - expedition(토벌전): green
 * - bounty(현상수배): red
 * - rivalry(대항전): navy
 * - training(수련장): blue
 * - guild-boss: purple
 */
const SECTION_CHART_COLOR_BASE = {
	overview: 1,
	jobs: 2,
	expedition: 3,
	rivalry: 5,
	training: 4,
	'guild-boss': 6,
	bounty: 0
} as const satisfies Record<GuildDashboardChartCardId, number>

/**
 * 같은 항목 안에서 시리즈를 구분합니다.
 * slot 0 = 대표색, slot 1,2… 마다 +2 해서 인접 지표가 비슷한 색이 되지 않게 합니다.
 */
function getSectionSeriesColorIndex(sectionId: GuildDashboardChartCardId, slot: number): number {
	const base = SECTION_CHART_COLOR_BASE[sectionId]
	return (base + slot * 2) % PALETTE_LENGTH
}

/** 길드원 정보: 순위 변동 차트 색 (컨텐츠 대표색) */
function getDetailRankColorIndex(sectionId: GuildDashboardChartCardId): number {
	return getSectionSeriesColorIndex(sectionId, 0)
}

/**
 * 길드원 정보: 항목 데이터 차트 색.
 * metricSlot 0 = 포디엄·어워드 부문 대표색.
 */
function getDetailMetricColorIndex(sectionId: GuildDashboardChartCardId, metricSlot: number): number {
	return getSectionSeriesColorIndex(sectionId, metricSlot)
}

export {
	CHART_SERIES_FILL_COLORS,
	CHART_SERIES_STROKE_COLORS,
	getDetailMetricColorIndex,
	getDetailRankColorIndex,
	getSectionSeriesColorIndex,
	PALETTE_LENGTH,
	SECTION_CHART_COLOR_BASE
}
