'use client'

import { cn } from '@shared/ui/utils'

import MemberPortraitCard from '@/features/guild/components/members/member-portrait-card'
import MemberDisplayName from '@/features/guild/components/shared/member-display-name'
import type { MemberSelectOption } from '@/features/guild/components/shared/member-select'
import useDragScroll from '@/hooks/use-drag-scroll'
import { getJobColor } from '@/libs/job-class.constants'

const FALLBACK_JOB_BG = 'var(--color-grayscale-200)'
const JOB_BG_OPACITY = 0.3

type MemberPortraitSelectProps = {
	label: string
	description?: string
	members: MemberSelectOption[]
	value: string | null
	onValueChange: (value: string | null) => void
	/** 상대방(또는 나)에서 이미 선택한 이름은 목록에서 제외 */
	excludeName?: string | null
	/** 선택 요약 문구 접두 (기본: 선택한 길드원) */
	selectionSummaryLabel?: string
	/** 같은 카드 재클릭 시 선택 해제 */
	allowDeselect?: boolean
	className?: string
}

/**
 * xl+ 전용 길드원 초상화 선택 UI.
 */
function MemberPortraitSelect({
	label,
	description,
	members,
	value,
	onValueChange,
	excludeName,
	selectionSummaryLabel = '선택한 길드원',
	allowDeselect = false,
	className
}: MemberPortraitSelectProps) {
	const { ref: dragScrollRef, onClickCapture } = useDragScroll<HTMLDivElement>()
	const options = excludeName ? members.filter((member) => member.name !== excludeName) : members
	const selectedMember = value ? members.find((member) => member.name === value) : undefined
	const selectedJobBg = selectedMember ? (getJobColor(selectedMember.job)?.chartFill ?? FALLBACK_JOB_BG) : undefined

	return (
		<div className={cn('flex min-w-0 flex-col gap-2', className)}>
			<div className="flex min-w-0 flex-wrap items-center gap-x-10 gap-y-1">
				<div className="min-w-0">
					<p className="text-grayscale-900 text-sm font-medium">{label}</p>
					{description ? <p className="text-grayscale-500 mt-0.5 text-xs">{description}</p> : null}
				</div>
				<div className="flex flex-col items-center">
					<p className="text-grayscale-400 text-sm font-medium">{selectionSummaryLabel}</p>
					{value ? (
						<div className="border-grayscale-200 bg-background relative overflow-hidden rounded-md border p-1">
							{selectedJobBg ? (
								<span
									aria-hidden
									className="absolute inset-0 rounded-md"
									style={{ backgroundColor: selectedJobBg, opacity: JOB_BG_OPACITY }}
								/>
							) : null}
							<span className="relative z-10">
								<MemberDisplayName name={value} className="font-semibold" />
							</span>
						</div>
					) : (
						<span className="text-grayscale-500">없음</span>
					)}
				</div>
			</div>

			<div
				ref={dragScrollRef}
				role="radiogroup"
				aria-label={label}
				onClickCapture={onClickCapture}
				className="flex cursor-grab gap-2 overflow-x-auto px-1 py-3"
			>
				{options.map((member) => {
					const { combatPowerLabel, job, name } = member
					return (
						<div key={name} className="flex w-26 shrink-0">
							<MemberPortraitCard
								name={name}
								job={job}
								combatPowerLabel={combatPowerLabel}
								selected={value === name}
								allowDeselect={allowDeselect}
								onSelect={onValueChange}
								onDeselect={() => onValueChange(null)}
							/>
						</div>
					)
				})}
			</div>
		</div>
	)
}

export default MemberPortraitSelect
export type { MemberPortraitSelectProps }
