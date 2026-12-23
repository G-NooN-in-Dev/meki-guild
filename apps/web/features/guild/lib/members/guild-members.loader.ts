import week1Json from '@/data/week-1.json'
import week2Json from '@/data/week-2.json'
import week3Json from '@/data/week-3.json'
import week4Json from '@/data/week-4.json'
import week5Json from '@/data/week-5.json'
import { buildMemberDetailChartsByMember } from '@/features/guild/lib/members/build-member-detail-charts'
import { compareSnapshots } from '@/features/guild/lib/shared/compare-snapshots'
import type { GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailRosterData } from '@/features/guild/types/guild-detail-roster.type'
import type { GuildWeekSnapshot } from '@/features/guild/types/guild-snapshot.type'

const week1 = week1Json as GuildWeekSnapshot
const week2 = week2Json as GuildWeekSnapshot
const week3 = week3Json as GuildWeekSnapshot
const week4 = week4Json as GuildWeekSnapshot
const week5 = week5Json as GuildWeekSnapshot

function getMemberWeeks(): Record<GuildWeekSlot, GuildWeekSnapshot> {
	return {
		week5,
		week4,
		week3,
		week2,
		week1
	}
}

/** 길드원 정보 페이지 로스터·멤버별 5주 차트 */
function loadGuildMembersRosterData(): GuildDetailRosterData {
	const weeks = getMemberWeeks()

	const comparisons = compareSnapshots(week1, week2).filter((comparison) => comparison.status !== 'left')

	return {
		comparisons,
		chartsByMember: buildMemberDetailChartsByMember(weeks)
	}
}

export { loadGuildMembersRosterData }
