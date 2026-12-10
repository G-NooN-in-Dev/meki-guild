'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@shared/ui/collapsible'
import { cn } from '@shared/ui/utils'
import { type ReactNode } from 'react'

import useMediaQuery from '@/hooks/use-media-query'

/** lg 기준 — 미만에서만 Collapsible */
const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)'

type GuildChartCardProps = {
	title: string
	children: ReactNode
	/** true면 lg 미만에서 제목으로 접기/펼치기 (기본 접힘). lg+는 항상 펼침 */
	activateCollapsible?: boolean
}

/** 제목 + 차트/표 본문을 담는 공통 카드 (길드 컨텐츠 하위 탭용) */
function GuildChartCard({ title, children, activateCollapsible = false }: GuildChartCardProps) {
	const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY)

	if (!activateCollapsible || isDesktop) {
		return (
			<Card size="sm" className="min-w-0">
				<CardHeader className="border-b">
					<CardTitle>{title}</CardTitle>
				</CardHeader>
				<CardContent className="pt-4">{children}</CardContent>
			</Card>
		)
	}

	return (
		<Card size="sm" className="min-w-0 data-[size=sm]:gap-0 data-[size=sm]:py-0">
			<Collapsible className="flex flex-col">
				<CollapsibleTrigger
					className={cn(
						'group flex w-full cursor-pointer items-center justify-between gap-2 bg-transparent px-4 py-3 text-left',
						'text-grayscale-900 text-sm font-medium',
						'focus-visible:ring-grayscale-900 rounded-md focus-visible:ring-2 focus-visible:outline-none'
					)}
				>
					{title}
					<span className="text-grayscale-400 shrink-0 text-xs font-normal">
						<span className="group-aria-expanded:hidden">펼치기</span>
						<span className="hidden group-aria-expanded:inline">접기</span>
					</span>
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div className="border-grayscale-300 border-t px-4 pt-4 pb-4">{children}</div>
				</CollapsibleContent>
			</Collapsible>
		</Card>
	)
}

export default GuildChartCard
