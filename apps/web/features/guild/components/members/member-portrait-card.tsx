'use client'

import { cn } from '@shared/ui/utils'
import Image from 'next/image'

import JobBadge from '@/features/guild/components/shared/job-badge'
import MemberDisplayName, { useMemberDisplayName } from '@/features/guild/components/shared/member-display-name'
import { getJobColor } from '@/libs/job-class.constants'
import { getJobPortraitSrc } from '@/libs/job-portrait.constants'

type MemberPortraitCardProps = {
	name: string
	job: string
	combatPowerLabel: string
	selected: boolean
	/** 이미 선택된 카드를 다시 누르면 선택 해제 */
	allowDeselect?: boolean
	onSelect: (name: string) => void
	onDeselect?: () => void
}

const PORTRAIT_SIZE = 48
const JOB_BG_OPACITY = 0.35
const FALLBACK_JOB_BG = 'var(--color-grayscale-200)'

/**
 * md+ 멤버 선택용 초상화 카드.
 * 상단 직업 이미지 · 이름 · 직업 배지 · 전투력. 배경은 반투명 직업색, 선택 시 scale로 강조합니다.
 */
function MemberPortraitCard({
	name,
	job,
	combatPowerLabel,
	selected,
	allowDeselect = false,
	onSelect,
	onDeselect
}: MemberPortraitCardProps) {
	const displayName = useMemberDisplayName(name)
	const portraitSrc = getJobPortraitSrc(job)
	const jobBg = getJobColor(job)?.chartFill ?? FALLBACK_JOB_BG

	return (
		<button
			type="button"
			role="radio"
			aria-checked={selected}
			aria-label={displayName}
			onClick={() => {
				if (selected && allowDeselect) {
					onDeselect?.()
					return
				}
				onSelect(name)
			}}
			className={cn(
				'border-grayscale-200 bg-background relative flex h-full w-full min-w-0 cursor-pointer flex-col items-center gap-1.5 overflow-hidden rounded-xl border p-2 shadow-md transition-[transform,box-shadow,border-color] duration-200',
				'text-grayscale-900 focus-visible:ring-pastel-navy/40 focus-visible:ring-2 focus-visible:outline-none',
				selected ? 'border-grayscale-400 scale-110 shadow-lg' : 'hover:border-grayscale-300 scale-100 hover:shadow-lg'
			)}
		>
			<span
				aria-hidden
				className="absolute inset-0 rounded-xl"
				style={{ backgroundColor: jobBg, opacity: JOB_BG_OPACITY }}
			/>
			<span className="relative z-10 flex h-full w-full min-w-0 flex-col items-center gap-1.5">
				{portraitSrc ? (
					<Image
						src={portraitSrc}
						alt=""
						width={PORTRAIT_SIZE}
						height={PORTRAIT_SIZE}
						draggable={false}
						className="bg-grayscale-50/80 border-grayscale-200 size-12 shrink-0 rounded-lg border object-contain"
					/>
				) : (
					<span aria-hidden className="bg-grayscale-50/80 border-grayscale-200 size-12 shrink-0 rounded-lg border" />
				)}
				<MemberDisplayName name={name} className="block w-full truncate text-center text-xs font-semibold" />
				<JobBadge job={job} className="max-w-full truncate text-[10px]" />
				<span className="text-grayscale-500 block w-full truncate text-center text-xs">{combatPowerLabel}</span>
			</span>
		</button>
	)
}

export default MemberPortraitCard
