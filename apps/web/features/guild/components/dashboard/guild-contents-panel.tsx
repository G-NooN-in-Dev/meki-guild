'use client'

import { Button } from '@shared/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import { cn } from '@shared/ui/utils'
import { type ReactNode, useState } from 'react'

import GuildBountyContent from '@/features/guild/components/dashboard/guild-bounty-content'
import GuildExpeditionContent from '@/features/guild/components/dashboard/guild-expedition-content'
import GuildRankLineChart from '@/features/guild/components/dashboard/guild-rank-line-chart'
import GuildScoreContent from '@/features/guild/components/dashboard/guild-score-content'
import { DEFAULT_GUILD_CONTENT_ID, GUILD_CONTENT_OPTIONS } from '@/features/guild/lib/shared/guild-content-options'
import type { GuildContentId, GuildContentsTabData } from '@/features/guild/types/guild-contents-tab.type'

type GuildContentsPanelProps = {
	data: GuildContentsTabData
}

type ChartCardProps = {
	title: string
	children: ReactNode
}

function ChartCard({ title, children }: ChartCardProps) {
	return (
		<Card size="sm" className="min-w-0">
			<CardHeader className="border-b">
				<CardTitle>{title}</CardTitle>
			</CardHeader>
			<CardContent className="pt-4">{children}</CardContent>
		</Card>
	)
}

/**
 * '길드 컨텐츠' 탭 본문.
 */
function GuildContentsPanel({ data }: GuildContentsPanelProps) {
	const { bounty, expedition, expeditionBountyRankSeries, guildBoss, rivalry, rivalryTrainingRankSeries, training } =
		data
	const [selectedId, setSelectedId] = useState<GuildContentId>(DEFAULT_GUILD_CONTENT_ID)

	return (
		<div className="flex min-w-0 flex-col gap-4">
			<section aria-label="순위" className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
				<ChartCard title="토벌전 · 현상수배 순위">
					<GuildRankLineChart series={expeditionBountyRankSeries} />
				</ChartCard>
				<ChartCard title="대항전 · 수련장 순위">
					<GuildRankLineChart series={rivalryTrainingRankSeries} />
				</ChartCard>
			</section>

			<section aria-label="컨텐츠 선택" className="flex min-w-0 flex-col gap-4">
				<div className="flex flex-wrap gap-2">
					{GUILD_CONTENT_OPTIONS.map(({ id, label }) => {
						const isSelected = id === selectedId

						return (
							<Button
								key={id}
								type="button"
								variant={isSelected ? 'default' : 'outline'}
								aria-pressed={isSelected}
								onClick={() => setSelectedId(id)}
								className={cn(
									'rounded-lg',
									isSelected
										? 'bg-pastel-navy hover:bg-pastel-navy-700'
										: 'border-pastel-navy-300 text-pastel-navy-800 hover:bg-pastel-navy-50 dark:border-pastel-navy-500 dark:bg-pastel-navy-950 dark:text-pastel-navy-100 dark:hover:bg-pastel-navy-900'
								)}
							>
								{label}
							</Button>
						)
					})}
				</div>

				{/* 선택한 컨텐츠 내용. 대항전·수련장·길드보스는 같은 형태라 GuildScoreContent 를 공유합니다. */}
				<div aria-live="polite" className="min-w-0">
					{selectedId === 'bounty' ? <GuildBountyContent data={bounty} /> : null}
					{selectedId === 'expedition' ? <GuildExpeditionContent data={expedition} /> : null}
					{selectedId === 'rivalry' ? (
						<GuildScoreContent data={rivalry} chartFill="var(--color-pastel-green-400)" />
					) : null}
					{selectedId === 'training' ? (
						<GuildScoreContent data={training} chartFill="var(--color-pastel-purple-400)" />
					) : null}
					{selectedId === 'guild-boss' ? (
						<GuildScoreContent data={guildBoss} chartFill="var(--color-pastel-blue-400)" />
					) : null}
				</div>
			</section>
		</div>
	)
}

export default GuildContentsPanel
