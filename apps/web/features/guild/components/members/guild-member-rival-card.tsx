'use client'

import { Button } from '@shared/ui/button'
import { Card, CardContent } from '@shared/ui/card'
import { useState } from 'react'

import GuildMemberCompareDialog from '@/features/guild/components/members/guild-member-compare-dialog'
import MemberPortraitSelect from '@/features/guild/components/members/member-portrait-select'
import MemberSelect, { type MemberSelectOption } from '@/features/guild/components/shared/member-select'
import type { GuildDetailChartsByMember } from '@/features/guild/types/guild-detail-roster.type'

type GuildMemberRivalCardProps = {
	/** 기준 길드원(멤버 선택 섹션의 선택값) */
	selectedName: string
	members: MemberSelectOption[]
	chartsByMember: GuildDetailChartsByMember
}

/** 라이벌과 비교하기. 라이벌은 기본값 없이 직접 고르고, 버튼으로 비교 Dialog를 엽니다. */
function GuildMemberRivalCard({ selectedName, members, chartsByMember }: GuildMemberRivalCardProps) {
	const [rivalName, setRivalName] = useState<string | null>(null)
	const [isOpen, setIsOpen] = useState(false)

	// 기준 길드원이 라이벌과 같아지면 라이벌 선택을 비운 것으로 취급 (effect 없이 파생)
	const activeRivalName = rivalName && rivalName !== selectedName ? rivalName : null

	const leftMember = members.find((member) => member.name === selectedName)
	const rightMember = members.find((member) => member.name === activeRivalName)
	const leftCharts = chartsByMember[selectedName]
	const rightCharts = activeRivalName ? chartsByMember[activeRivalName] : undefined

	const canCompare = Boolean(leftMember && rightMember && leftCharts && rightCharts)

	return (
		<Card size="sm" className="min-w-0">
			<CardContent className="flex flex-col gap-3">
				{/* 모바일 Select / xl+ 초상화 */}
				<MemberSelect
					label="라이벌과 비교하기"
					description="비교할 라이벌 길드원을 선택하세요."
					members={members}
					value={activeRivalName}
					onValueChange={setRivalName}
					excludeName={selectedName}
					className="w-full xl:hidden"
				/>
				<MemberPortraitSelect
					label="라이벌과 비교하기"
					description="비교할 라이벌 길드원을 선택하세요."
					members={members}
					value={activeRivalName}
					onValueChange={setRivalName}
					excludeName={selectedName}
					selectionSummaryLabel="선택한 라이벌"
					allowDeselect
					className="hidden w-full xl:block"
				/>
				<Button type="button" disabled={!canCompare} onClick={() => setIsOpen(true)} className="w-full lg:w-auto">
					비교하기
				</Button>
			</CardContent>

			{canCompare && leftMember && rightMember && leftCharts && rightCharts ? (
				<GuildMemberCompareDialog
					open={isOpen}
					onOpenChange={setIsOpen}
					left={{ member: leftMember, charts: leftCharts }}
					right={{ member: rightMember, charts: rightCharts }}
				/>
			) : null}
		</Card>
	)
}

export default GuildMemberRivalCard
export type { GuildMemberRivalCardProps }
