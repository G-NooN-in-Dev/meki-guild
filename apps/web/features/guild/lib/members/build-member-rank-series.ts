import { GUILD_MEMBER_INFO_SECTIONS } from '@/features/guild/lib/members/guild-member-info-sections'
import { SLOT_LABELS } from '@/features/guild/lib/shared/guild-week-slot.constants'
import type { GuildMetricSeries, GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'

const GUILD_MAX_RANK = 30
const MEMBER_RANK_DOMAIN = { min: 1, max: GUILD_MAX_RANK } as const

/**
 * 선택한 길드원의 6개 항목 순위 시리즈를 한 차트용으로 합칩니다.
 * - 시리즈 key·label 을 항목 기준으로 바꿔 라인이 겹치지 않게 함
 * - 길드 정원(최대 30명) 기준으로 Y축 범위를 1~30으로 고정
 * - 항목마다 수집일이 달라 X축은 날짜 대신 주차 이름(이전·직전·최근)을 씁니다.
 */
function buildMemberRankSeries(
	charts: Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>
): GuildMetricSeries[] {
	const picked = GUILD_MEMBER_INFO_SECTIONS.flatMap((section) => {
		const series = charts[section.id]?.rankSeries[0]
		return series ? [{ section, series }] : []
	})

	return picked.map(({ section, series }) => ({
		...series,
		key: section.id,
		label: section.rankLabel,
		rankDomain: MEMBER_RANK_DOMAIN,
		points: series.points.map((point) => ({
			...point,
			label: SLOT_LABELS[point.slot],
			collectedAt: null
		}))
	}))
}

export { buildMemberRankSeries }
