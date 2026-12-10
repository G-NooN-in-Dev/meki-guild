import currentWeekJson from '@/data/current-week.json'
import olderWeekJson from '@/data/older-week.json'
import previousWeekJson from '@/data/previous-week.json'
import { countRosterChanges } from '@/features/guild/lib/dashboard/aggregate-week-metrics'
import { buildGuildDashboardCards } from '@/features/guild/lib/dashboard/guild-dashboard-cards'
import type { GuildDashboardData, GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'
import type { GuildWeekSnapshot } from '@/features/guild/types/guild-snapshot.type'

const currentWeek = currentWeekJson as GuildWeekSnapshot
const previousWeek = previousWeekJson as GuildWeekSnapshot
const olderWeek = olderWeekJson as GuildWeekSnapshot

function loadGuildDashboardData(): GuildDashboardData {
	const weeks: Record<GuildWeekSlot, GuildWeekSnapshot> = {
		older: olderWeek,
		previous: previousWeek,
		current: currentWeek
	}

	return {
		cards: buildGuildDashboardCards(weeks),
		rosterChange: countRosterChanges(currentWeek, previousWeek)
	}
}

export { loadGuildDashboardData }
