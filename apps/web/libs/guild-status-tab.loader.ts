import {
	buildCombatPowerDistribution,
	buildJobClassSlices,
	buildJobStackedData,
	buildLevelDistribution
} from '@/features/guild/lib/build-guild-status-tab-data'
import { parseGuildMember } from '@/features/guild/lib/parse-guild-member'
import type { GuildStatusTabData } from '@/features/guild/types/guild-status-tab.type'
import { loadGuildDashboardData } from '@/libs/guild-dashboard.loader'
import { loadGuildSnapshotData } from '@/libs/guild-snapshot.loader'

/** 길드 정보 > '전투력·레벨·직업' 탭 데이터. 분포는 최신 주 스냅샷만 사용합니다. */
function loadGuildStatusTabData(): GuildStatusTabData {
	const { cards } = loadGuildDashboardData()
	const { currentWeek } = loadGuildSnapshotData()
	const members = currentWeek.members.map(parseGuildMember)

	const combatPowerSeries =
		cards.find((card) => card.id === 'overview')?.series.find((series) => series.key === 'totalCombatPower') ?? null

	return {
		combatPowerSeries,
		combatPowerDistribution: buildCombatPowerDistribution(members),
		levelDistribution: buildLevelDistribution(members),
		jobClassSlices: buildJobClassSlices(members),
		jobStacked: buildJobStackedData(members)
	}
}

export { loadGuildStatusTabData }
