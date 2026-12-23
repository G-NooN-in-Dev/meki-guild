import { GUILD_MEMBER_INFO_SECTIONS } from '@/features/guild/lib/members/guild-member-info-sections'
import { SLOT_LABELS } from '@/features/guild/lib/shared/guild-week-slot.constants'
import type { GuildMetricSeries, GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'

const GUILD_MIN_RANK = 1
const GUILD_MAX_RANK = 30
/** 데이터 위아래로 확보할 순위 여유 폭 */
const RANK_DOMAIN_PADDING = 2
/** 순위 변동이 작을 때도 지나치게 확대되지 않도록 보장하는 최소 구간 폭 (칸 수) */
const MIN_RANK_SPAN = 5

/**
 * 실제 순위 값들을 바탕으로 1~30 범위 내의 동적 Y축 범위를 계산합니다.
 * - 최솟값·최댓값에 ±2 여유를 두고 1~30으로 클램핑
 * - 범위가 너무 좁으면 최소 5칸 폭을 확보해 과도한 확대를 방지
 */
function resolveMemberRankDomain(ranks: number[]): { min: number; max: number } {
	if (ranks.length === 0) {
		return { min: GUILD_MIN_RANK, max: MIN_RANK_SPAN }
	}

	let min = Math.max(GUILD_MIN_RANK, Math.min(...ranks) - RANK_DOMAIN_PADDING)
	let max = Math.min(GUILD_MAX_RANK, Math.max(...ranks) + RANK_DOMAIN_PADDING)

	const deficit = MIN_RANK_SPAN - (max - min + 1)
	if (deficit > 0) {
		const expandDown = Math.min(deficit, GUILD_MAX_RANK - max)
		max += expandDown
		min = Math.max(GUILD_MIN_RANK, min - (deficit - expandDown))
	}

	return { min, max }
}

/**
 * 선택한 길드원의 6개 항목 순위 시리즈를 한 차트용으로 합칩니다.
 * - 시리즈 key·label 을 항목 기준으로 바꿔 라인이 겹치지 않게 함
 * - Y축 범위는 6개 항목 순위 기준 동적 범위(±2, 최소 5칸, 1~30 제한)로 통일
 * - 항목마다 수집일이 달라 X축은 날짜 대신 주차 이름(1주차~5주차)을 씁니다.
 */
function buildMemberRankSeries(
	charts: Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>
): GuildMetricSeries[] {
	const picked = GUILD_MEMBER_INFO_SECTIONS.flatMap((section) => {
		const series = charts[section.id]?.rankSeries[0]
		return series ? [{ section, series }] : []
	})

	const ranks = picked.flatMap(({ series }) =>
		series.points.map((point) => point.value).filter((value): value is number => value !== null)
	)
	const rankDomain = resolveMemberRankDomain(ranks)

	return picked.map(({ section, series }) => ({
		...series,
		key: section.id,
		label: section.rankLabel,
		rankDomain,
		points: series.points.map((point) => ({
			...point,
			label: SLOT_LABELS[point.slot],
			collectedAt: null
		}))
	}))
}

export { buildMemberRankSeries }
