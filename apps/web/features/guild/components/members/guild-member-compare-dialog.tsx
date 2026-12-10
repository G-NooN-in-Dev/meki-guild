'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@shared/ui/dialog'
import { cn } from '@shared/ui/utils'

import JobBadge from '@/features/guild/components/shared/job-badge'
import MemberDisplayName from '@/features/guild/components/shared/member-display-name'
import type { MemberSelectOption } from '@/features/guild/components/shared/member-select'
import {
	buildMemberCompareSections,
	type MemberCompareWinner
} from '@/features/guild/lib/members/build-member-compare-rows'
import type { GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'
import { getContentGradeTextClass } from '@/libs/content-tier-band.constants'

type MemberCompareCharts = Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>

type GuildMemberCompareDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	/** 기준 길드원(위 멤버 선택) */
	left: { member: MemberSelectOption; charts: MemberCompareCharts }
	/** 비교 대상 라이벌 */
	right: { member: MemberSelectOption; charts: MemberCompareCharts }
}

/** 헤더 한쪽 길드원 요약 */
function CompareMemberHeader({ member, side }: { member: MemberSelectOption; side: 'left' | 'right' }) {
	return (
		<div className={cn('flex min-w-0 flex-col gap-1', side === 'left' ? 'items-start' : 'items-end text-right')}>
			<MemberDisplayName name={member.name} className="text-grayscale-900 max-w-full truncate text-sm font-semibold" />
			<JobBadge job={member.job} className="text-[11px]" />
		</div>
	)
}

/** 값 한 칸. 우세한 쪽은 강조색·굵게 표시합니다. */
function CompareValue({
	label,
	isWinner,
	seriesKey,
	side
}: {
	label: string
	isWinner: boolean
	seriesKey: string
	side: 'left' | 'right'
}) {
	return (
		<span
			className={cn(
				'min-w-0 rounded-md px-2 py-1 text-sm break-keep tabular-nums',
				side === 'left' ? 'text-left' : 'text-right',
				isWinner ? 'bg-success-50 text-success-700 font-semibold' : 'text-grayscale-700',
				// 등급은 우세가 아닐 때만 등급 전용 색 사용
				seriesKey === 'expeditionGrade' && !isWinner && getContentGradeTextClass(label)
			)}
		>
			{label}
		</span>
	)
}

function GuildMemberCompareDialog({ open, onOpenChange, left, right }: GuildMemberCompareDialogProps) {
	const sections = buildMemberCompareSections(left.charts, right.charts)

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="flex max-h-[90dvh] max-w-[calc(100%-(--spacing(4)))] flex-col gap-4 overflow-hidden p-4 sm:max-w-xl sm:p-6">
				<DialogHeader className="shrink-0 pr-8">
					<DialogTitle>라이벌과 비교하기</DialogTitle>
					<DialogDescription hidden />
				</DialogHeader>

				{/* 길드원 헤더는 고정, 항목 목록만 스크롤 */}
				<div className="grid shrink-0 grid-cols-2 gap-3 border-b pb-3">
					<CompareMemberHeader member={left.member} side="left" />
					<CompareMemberHeader member={right.member} side="right" />
				</div>

				<div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto">
					{sections.map(({ id, rows, title }) => (
						<section key={id} className="flex flex-col gap-1.5">
							<h3 className="text-grayscale-900 text-xs font-semibold">{title}</h3>
							<ul className="flex flex-col gap-1">
								{rows.map(({ key, label, leftLabel, rightLabel, seriesKey, winner }) => {
									const isWinner = (side: Exclude<MemberCompareWinner, null>) => winner === side

									return (
										<li key={key} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
											<CompareValue label={leftLabel} isWinner={isWinner('left')} seriesKey={seriesKey} side="left" />
											<span className="text-grayscale-500 w-20 text-center text-xs font-medium break-keep">
												{label}
											</span>
											<CompareValue
												label={rightLabel}
												isWinner={isWinner('right')}
												seriesKey={seriesKey}
												side="right"
											/>
										</li>
									)
								})}
							</ul>
						</section>
					))}
				</div>
			</DialogContent>
		</Dialog>
	)
}

export default GuildMemberCompareDialog
export type { GuildMemberCompareDialogProps }
