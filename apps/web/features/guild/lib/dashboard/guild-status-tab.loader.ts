import {
	buildCombatPowerDistribution,
	buildJobClassSlices,
	buildJobStackedData,
	buildLevelDistribution
} from '@/features/guild/lib/dashboard/build-guild-status-tab-data'
import { loadGuildDashboardData } from '@/features/guild/lib/dashboard/guild-dashboard.loader'
import { loadGuildSnapshotData } from '@/features/guild/lib/shared/guild-snapshot.loader'
import { parseGuildMember } from '@/features/guild/lib/shared/parse-guild-member'
import type { GuildStatusTabData } from '@/features/guild/types/guild-status-tab.type'

/** 길드 정보 > '전투력·레벨·직업' 탭 데이터. 분포는 직전/최근 2주 스냅샷을 비교합니다. */
function loadGuildStatusTabData(): GuildStatusTabData {
	const { cards } = loadGuildDashboardData()
	const { currentWeek, previousWeek } = loadGuildSnapshotData()
	const currentMembers = currentWeek.members.map(parseGuildMember)
	const previousMembers = previousWeek.members.map(parseGuildMember)

	const combatPowerSeries =
		cards.find((card) => card.id === 'overview')?.series.find((series) => series.key === 'totalCombatPower') ?? null

	return {
		combatPowerSeries,
		combatPowerDistribution: buildCombatPowerDistribution(currentMembers, previousMembers),
		levelDistribution: buildLevelDistribution(currentMembers, previousMembers),
		jobClassSlices: buildJobClassSlices(currentMembers),
		jobStacked: buildJobStackedData(currentMembers, previousMembers)
	}
}

export { loadGuildStatusTabData }
