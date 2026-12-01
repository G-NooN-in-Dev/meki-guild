import type { Metadata } from 'next'

import PageShell from '@/components/page-shell'
import { selectContentAwardSlots, selectContentTopScoreSlots } from '@/features/guild/lib/select-content-award-winners'
import GuildDashboardSection from '@/features/guild/sections/guild-dashboard.section'
import { loadGuildContentsTabData } from '@/libs/guild-contents-tab.loader'
import { loadGuildSnapshotData } from '@/libs/guild-snapshot.loader'
import { loadGuildStatusTabData } from '@/libs/guild-status-tab.loader'

export const metadata: Metadata = {
	title: '길드 정보',
	description: '메이플키우기 1서버 게임즈 길드 대시보드입니다. 주간 길드 현황을 확인해보세요.'
}

function GuildPage() {
	const { comparisons } = loadGuildSnapshotData()
	const awardSlots = selectContentAwardSlots(comparisons)
	const topScoreSlots = selectContentTopScoreSlots(comparisons)
	const statusData = loadGuildStatusTabData()
	const contentsData = loadGuildContentsTabData()

	return (
		<PageShell>
			<GuildDashboardSection
				awardSlots={awardSlots}
				topScoreSlots={topScoreSlots}
				statusData={statusData}
				contentsData={contentsData}
			/>
		</PageShell>
	)
}

export default GuildPage
