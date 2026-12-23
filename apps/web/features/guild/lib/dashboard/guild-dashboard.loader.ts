import week1Json from '@/data/week-1.json'
import week2Json from '@/data/week-2.json'
import week3Json from '@/data/week-3.json'
import week4Json from '@/data/week-4.json'
import week5Json from '@/data/week-5.json'
import { countRosterChanges } from '@/features/guild/lib/dashboard/aggregate-week-metrics'
import { buildGuildDashboardCards } from '@/features/guild/lib/dashboard/guild-dashboard-cards'
import type { GuildDashboardData, GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'
import type { GuildWeekSnapshot } from '@/features/guild/types/guild-snapshot.type'

const week1 = week1Json as GuildWeekSnapshot
const week2 = week2Json as GuildWeekSnapshot
const week3 = week3Json as GuildWeekSnapshot
const week4 = week4Json as GuildWeekSnapshot
const week5 = week5Json as GuildWeekSnapshot

function loadGuildDashboardData(): GuildDashboardData {
	const weeks: Record<GuildWeekSlot, GuildWeekSnapshot> = {
		week5,
		week4,
		week3,
		week2,
		week1
	}

	return {
		cards: buildGuildDashboardCards(weeks),
		rosterChange: countRosterChanges(week1, week2)
	}
}

export { loadGuildDashboardData }
