import type { Metadata } from 'next'

import PageShell from '@/components/page-shell'
import { loadGuildMembersRosterData } from '@/features/guild/lib/members/guild-members.loader'
import GuildMemberInfoSection from '@/features/guild/sections/guild-member-info.section'

export const metadata: Metadata = {
	title: '길드원 정보',
	description: '길드원별 길드 내 순위 변화와 항목별 상세 데이터를 확인합니다.'
}

/** 길드원 정보. 대시보드 '길드원 정보'로 진입합니다. */
function GuildMembersPage() {
	const roster = loadGuildMembersRosterData()

	return (
		<PageShell>
			<GuildMemberInfoSection roster={roster} />
		</PageShell>
	)
}

export default GuildMembersPage
