import { buildGuildContentsTabData } from '@/features/guild/lib/build-guild-contents-tab-data'
import { parseGuildMember } from '@/features/guild/lib/parse-guild-member'
import type { GuildContentsTabData } from '@/features/guild/types/guild-contents-tab.type'
import { loadGuildDashboardData } from '@/libs/guild-dashboard.loader'
import { loadGuildSnapshotData } from '@/libs/guild-snapshot.loader'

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
