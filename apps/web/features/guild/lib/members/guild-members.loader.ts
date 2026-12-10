import currentWeekJson from '@/data/current-week.json'
import olderWeekJson from '@/data/older-week.json'
import previousWeekJson from '@/data/previous-week.json'
import { buildMemberDetailChartsByMember } from '@/features/guild/lib/members/build-member-detail-charts'
import { compareSnapshots } from '@/features/guild/lib/shared/compare-snapshots'
import type { GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailRosterData } from '@/features/guild/types/guild-detail-roster.type'
import type { GuildWeekSnapshot } from '@/features/guild/types/guild-snapshot.type'

const currentWeek = currentWeekJson as GuildWeekSnapshot
const previousWeek = previousWeekJson as GuildWeekSnapshot
const olderWeek = olderWeekJson as GuildWeekSnapshot

function getMemberWeeks(): Record<GuildWeekSlot, GuildWeekSnapshot> {
	return {
		older: olderWeek,
		previous: previousWeek,
		current: currentWeek
	}
}

/** 길드원 정보 페이지 로스터·멤버별 3주 차트 */
function loadGuildMembersRosterData(): GuildDetailRosterData {
	const weeks = getMemberWeeks()

	const comparisons = compareSnapshots(currentWeek, previousWeek).filter((comparison) => comparison.status !== 'left')

	return {
		comparisons,
		chartsByMember: buildMemberDetailChartsByMember(weeks)
	}
}

export { loadGuildMembersRosterData }
