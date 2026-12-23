import week1Json from '@/data/week-1.json'
import week2Json from '@/data/week-2.json'
import { computeMemberRankings } from '@/features/guild/lib/members/compute-member-rankings'
import { compareSnapshots, parseGuildMember } from '@/features/guild/lib/shared/compare-snapshots'
import type { GuildSnapshotData, GuildWeekSnapshot } from '@/features/guild/types/guild-snapshot.type'

const currentWeek = week1Json as GuildWeekSnapshot
const previousWeek = week2Json as GuildWeekSnapshot

function loadGuildSnapshotData(): GuildSnapshotData {
	const parsedMembers = currentWeek.members.map(parseGuildMember)
	const parsedPreviousMembers = previousWeek.members.map(parseGuildMember)
	const rankings = computeMemberRankings(parsedMembers)
	const previousRankings = computeMemberRankings(parsedPreviousMembers)

	return {
		currentWeek,
		previousWeek,
		comparisons: compareSnapshots(currentWeek, previousWeek),
		rankings,
		previousRankings
	}
}

export { loadGuildSnapshotData }
