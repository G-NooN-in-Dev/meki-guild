import { buildGuildContentsTabData } from '@/features/guild/lib/dashboard/build-guild-contents-tab-data'
import { loadGuildDashboardData } from '@/features/guild/lib/dashboard/guild-dashboard.loader'
import { loadGuildSnapshotData } from '@/features/guild/lib/shared/guild-snapshot.loader'
import { parseGuildMember } from '@/features/guild/lib/shared/parse-guild-member'
import type { GuildContentsTabData } from '@/features/guild/types/guild-contents-tab.type'

/** 길드 정보 > '길드 컨텐츠' 탭 데이터. 분포·비교는 직전/최근 2주 스냅샷을 사용합니다. */
function loadGuildContentsTabData(): GuildContentsTabData {
	const { cards } = loadGuildDashboardData()
	const { currentWeek, previousWeek, comparisons } = loadGuildSnapshotData()

	return buildGuildContentsTabData({
		cards,
		currentMembers: currentWeek.members.map(parseGuildMember),
		previousMembers: previousWeek.members.map(parseGuildMember),
		comparisons
	})
}

export { loadGuildContentsTabData }
