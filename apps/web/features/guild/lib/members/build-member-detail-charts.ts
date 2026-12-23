import { WEEK_SLOTS } from '@/features/guild/lib/dashboard/aggregate-week-metrics'
import { buildMetricDrafts, type MetricDraft } from '@/features/guild/lib/members/build-member-detail-chart-drafts'
import { computeMemberRankings, type MemberRankings } from '@/features/guild/lib/members/compute-member-rankings'
import { getDetailRankColorIndex } from '@/features/guild/lib/shared/chart-series-colors'
import { enrichMetricSeries } from '@/features/guild/lib/shared/format-metric-series'
import {
	GUILD_CONTENT_UPDATED_AT,
	type GuildContentDateRange
} from '@/features/guild/lib/shared/guild-content-dates.constants'
import { formatWeekPointLabel } from '@/features/guild/lib/shared/guild-week-slot.constants'
import { parseGuildMember } from '@/features/guild/lib/shared/parse-guild-member'
import type {
	GuildMetricPoint,
	GuildMetricSeries,
	GuildRosterSectionId,
	GuildWeekSlot
} from '@/features/guild/types/guild-dashboard.type'
import type {
	GuildDetailChartsByMember,
	GuildDetailMemberSectionCharts
} from '@/features/guild/types/guild-detail-roster.type'
import type { GuildWeekSnapshot, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'

type RankingMetricKey = keyof MemberRankings

/** 항목별 순위 계산 메트릭 */
const SECTION_RANKING_METRIC = {
	overview: 'combatPower',
	bounty: 'bounty',
	expedition: 'expeditionScore',
	rivalry: 'rivalry',
	training: 'training',
	'guild-boss': 'guildBoss'
} as const satisfies Record<GuildRosterSectionId, RankingMetricKey>

/** 항목별 차트 데이터 범위 */
const SECTION_DATE_RANGE = {
	overview: GUILD_CONTENT_UPDATED_AT.combatPower,
	bounty: GUILD_CONTENT_UPDATED_AT.bounty,
	expedition: GUILD_CONTENT_UPDATED_AT.expedition,
	rivalry: GUILD_CONTENT_UPDATED_AT.rivalry,
	training: GUILD_CONTENT_UPDATED_AT.training,
	'guild-boss': GUILD_CONTENT_UPDATED_AT.guildBoss
} as const satisfies Record<GuildRosterSectionId, GuildContentDateRange>

/** 주 스냅샷에서 멤버 찾기 */
function findMember(week: GuildWeekSnapshot, name: string): ParsedGuildMember | undefined {
	const input = week.members.find((member) => member.name === name)
	return input ? parseGuildMember(input) : undefined
}

/** 차트 점 데이터 생성 */
function buildRawPoints(
	weeks: Record<GuildWeekSlot, GuildWeekSnapshot>,
	dateRange: GuildContentDateRange,
	memberName: string,
	pick: (_member: ParsedGuildMember | undefined) => number | null,
	formatPointLabel?: (_member: ParsedGuildMember | undefined) => string | null
): Array<Omit<GuildMetricPoint, 'changeDeltaLabel' | 'changePercentLabel'>> {
	return WEEK_SLOTS.map((slot) => {
		const collectedAt = dateRange[slot] ?? null
		const member = findMember(weeks[slot], memberName)

		return {
			slot,
			label: formatWeekPointLabel(collectedAt, slot),
			collectedAt,
			value: pick(member),
			...(formatPointLabel ? { valueLabel: formatPointLabel(member) } : {})
		}
	})
}

/** 차트 시리즈 생성 */
function buildSeriesFromDraft(
	draft: MetricDraft,
	weeks: Record<GuildWeekSlot, GuildWeekSnapshot>,
	dateRange: GuildContentDateRange,
	memberName: string,
	seriesIndex: number
): GuildMetricSeries {
	const { format, key, label, pick, colorIndex, formatPointLabel, lowerIsBetter, showInChart, yAxisId, chartType } =
		draft

	return enrichMetricSeries(
		{
			key,
			label,
			format,
			lowerIsBetter,
			showInChart,
			yAxisId,
			chartType,
			colorIndex: colorIndex ?? seriesIndex,
			chartGroup: 0,
			points: buildRawPoints(weeks, dateRange, memberName, pick, formatPointLabel)
		},
		seriesIndex
	)
}

/**
 * 멤버 본인 3주 순위만으로 Y축 범위를 잡습니다.
 * 길드 전체 1~N 고정이면 변동이 거의 안 보여서, ±1 여유만 둡니다.
 */
function buildMemberRankDomain(ranks: number[]): { min: number; max: number } {
	if (ranks.length === 0) {
		return { min: 1, max: 1 }
	}

	const minRank = Math.min(...ranks)
	const maxRank = Math.max(...ranks)

	return {
		min: Math.max(1, minRank - 1),
		max: maxRank + 1
	}
}

function buildRankSeries(
	sectionId: GuildRosterSectionId,
	memberName: string,
	metric: RankingMetricKey,
	slotRankings: Record<GuildWeekSlot, MemberRankings>,
	dateRange: GuildContentDateRange
): GuildMetricSeries[] {
	const memberRanks = WEEK_SLOTS.map((slot) => slotRankings[slot][metric][memberName]).filter(
		(rank): rank is number => rank !== undefined
	)
	const colorIndex = getDetailRankColorIndex(sectionId)

	return [
		enrichMetricSeries(
			{
				key: 'guildRank',
				label: '길드 내 순위',
				format: 'rank',
				changeKind: 'absolute',
				lowerIsBetter: true,
				rankDomain: buildMemberRankDomain(memberRanks),
				yAxisId: 'left',
				chartGroup: 0,
				colorIndex,
				points: WEEK_SLOTS.map((slot) => {
					const collectedAt = dateRange[slot] ?? null
					const rank = slotRankings[slot][metric][memberName]

					return {
						slot,
						label: formatWeekPointLabel(collectedAt, slot),
						collectedAt,
						value: rank === undefined ? null : rank
					}
				})
			},
			colorIndex
		)
	]
}

function buildSectionCharts(
	sectionId: GuildRosterSectionId,
	memberName: string,
	weeks: Record<GuildWeekSlot, GuildWeekSnapshot>,
	slotRankings: Record<GuildWeekSlot, MemberRankings>
): GuildDetailMemberSectionCharts {
	const dateRange = SECTION_DATE_RANGE[sectionId]
	const metric = SECTION_RANKING_METRIC[sectionId]
	const drafts = buildMetricDrafts(sectionId)

	return {
		rankSeries: buildRankSeries(sectionId, memberName, metric, slotRankings, dateRange),
		metricSeries: drafts.map((draft, index) => buildSeriesFromDraft(draft, weeks, dateRange, memberName, index))
	}
}

/** 현재 주 로스터 전원에 대해 항목별 5주 순위·지표 차트를 만듭니다. */
function buildMemberDetailChartsByMember(weeks: Record<GuildWeekSlot, GuildWeekSnapshot>): GuildDetailChartsByMember {
	const slotRankings: Record<GuildWeekSlot, MemberRankings> = {
		week5: computeMemberRankings(weeks.week5.members.map(parseGuildMember)),
		week4: computeMemberRankings(weeks.week4.members.map(parseGuildMember)),
		week3: computeMemberRankings(weeks.week3.members.map(parseGuildMember)),
		week2: computeMemberRankings(weeks.week2.members.map(parseGuildMember)),
		week1: computeMemberRankings(weeks.week1.members.map(parseGuildMember))
	}

	const sectionIds = Object.keys(SECTION_RANKING_METRIC) as GuildRosterSectionId[]
	const chartsByMember: GuildDetailChartsByMember = {}

	for (const member of weeks.week1.members) {
		const bySection = {} as Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>

		for (const sectionId of sectionIds) {
			bySection[sectionId] = buildSectionCharts(sectionId, member.name, weeks, slotRankings)
		}

		chartsByMember[member.name] = bySection
	}

	return chartsByMember
}

export { buildMemberDetailChartsByMember, SECTION_RANKING_METRIC }
