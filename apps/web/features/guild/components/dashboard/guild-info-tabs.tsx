'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@shared/ui/tabs'

import GuildContentsPanel from '@/features/guild/components/dashboard/guild-contents-panel'
import GuildStatusPanel from '@/features/guild/components/dashboard/guild-status-panel'
import type { GuildContentsTabData } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildStatusTabData } from '@/features/guild/types/guild-status-tab.type'

type GuildInfoTabsProps = {
	statusData: GuildStatusTabData
	contentsData: GuildContentsTabData
}

/** 길드 정보 탭 정의 */
const GUILD_INFO_TABS = [
	{ value: 'status', label: '전투력 · 레벨 · 직업' },
	{ value: 'contents', label: '길드 컨텐츠' }
] as const

function GuildInfoTabs({ statusData, contentsData }: GuildInfoTabsProps) {
	return (
		<Tabs defaultValue={GUILD_INFO_TABS[0].value} className="w-full min-w-0">
			<TabsList className="grid w-full grid-cols-2 gap-4">
				{GUILD_INFO_TABS.map(({ value, label }) => (
					<TabsTrigger key={value} value={value}>
						{label}
					</TabsTrigger>
				))}
			</TabsList>

			<TabsContent value="status" className="pt-2">
				<GuildStatusPanel data={statusData} />
			</TabsContent>

			<TabsContent value="contents" className="pt-2">
				<GuildContentsPanel data={contentsData} />
			</TabsContent>
		</Tabs>
	)
}

export default GuildInfoTabs
