import { GUILD_MEMBER_INFO_SECTIONS } from '@/features/guild/lib/members/guild-member-info-sections'
import type { GuildMetricSeries, GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'

type MemberCompareCharts = Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>

/** 비교 결과. 한쪽이 우세하면 해당 쪽, 같거나 비교 불가면 null */
type MemberCompareWinner = 'left' | 'right' | null

type MemberCompareRow = {
	key: string
	label: string
	leftLabel: string
	rightLabel: string
	winner: MemberCompareWinner
	/** 등급처럼 값 문자열에 전용 색을 입혀야 할 때 구분용 */
	seriesKey: string
}

type MemberCompareSection = {
	id: GuildRosterSectionId
	title: string
	rows: MemberCompareRow[]
}

const EMPTY_LABEL = '-'

/** 최신(current) 주 점 값. 미입력이면 null */
function getLatestValue(series: GuildMetricSeries | undefined): number | null {
	return series?.points.find((point) => point.slot === 'current')?.value ?? null
}

/** 두 값 비교. 하나라도 비어 있거나 같으면 null (순위·등급처럼 lowerIsBetter는 작은 쪽이 우세) */
function decideWinner(
	left: GuildMetricSeries | undefined,
	right: GuildMetricSeries | undefined,
	lowerIsBetter: boolean
): MemberCompareWinner {
	const leftValue = getLatestValue(left)
	const rightValue = getLatestValue(right)

	if (leftValue === null || rightValue === null || leftValue === rightValue) {
		return null
	}

	const isLeftBigger = leftValue > rightValue

	return isLeftBigger !== lowerIsBetter ? 'left' : 'right'
}

function buildRow(
	key: string,
	label: string,
	left: GuildMetricSeries | undefined,
	right: GuildMetricSeries | undefined,
	seriesKey: string
): MemberCompareRow {
	return {
		key,
		label,
		leftLabel: left?.latestLabel ?? EMPTY_LABEL,
		rightLabel: right?.latestLabel ?? EMPTY_LABEL,
		winner: decideWinner(left, right, left?.lowerIsBetter ?? right?.lowerIsBetter ?? false),
		seriesKey
	}
}

/**
 * 두 길드원의 항목별 최신 값을 한 줄씩 비교합니다.
 * 각 항목 첫 줄은 길드 내 순위, 이후 상세 항목(전투력·점수 등)입니다.
 */
function buildMemberCompareSections(left: MemberCompareCharts, right: MemberCompareCharts): MemberCompareSection[] {
	return GUILD_MEMBER_INFO_SECTIONS.map(({ id, rows, title }) => {
		const leftCharts = left[id]
		const rightCharts = right[id]

		const rankRow = buildRow(
			`${id}-rank`,
			'길드 내 순위',
			leftCharts.rankSeries[0],
			rightCharts.rankSeries[0],
			'guildRank'
		)

		const metricRows = rows.map(({ label, seriesKey }) =>
			buildRow(
				`${id}-${seriesKey}`,
				label,
				leftCharts.metricSeries.find((series) => series.key === seriesKey),
				rightCharts.metricSeries.find((series) => series.key === seriesKey),
				seriesKey
			)
		)

		return { id, title, rows: [rankRow, ...metricRows] }
	})
}

export { buildMemberCompareSections }
export type { MemberCompareRow, MemberCompareSection, MemberCompareWinner }
