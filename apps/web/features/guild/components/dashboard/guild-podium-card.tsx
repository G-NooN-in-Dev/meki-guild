import { cn } from '@shared/ui/utils'

import JobBadge from '@/features/guild/components/shared/job-badge'
import MemberDisplayName from '@/features/guild/components/shared/member-display-name'
import { AWARD_SLOT_BG_CLASS_NAME } from '@/features/guild/lib/dashboard/content-award-styles'
import type { ContentAwardSlot, ContentAwardWinner } from '@/features/guild/lib/dashboard/select-content-award-winners'
import { formatDate } from '@/utils/dayjs'

type ReadyAwardSlot = Extract<ContentAwardSlot, { status: 'ready' }>

/** 순위 숫자 색 */
const RANK_TEXT_CLASS_NAME = {
	1: 'text-pastel-orange-500 dark:text-pastel-orange-400',
	2: 'text-grayscale-500 dark:text-grayscale-700',
	3: 'text-pastel-orange-800'
} as const

/** 점수 표시 톤. growth=성장(초록 강조), neutral=절대 점수 */
type PodiumScoreTone = 'growth' | 'neutral'

const SCORE_TONE_CLASS_NAME = {
	growth: 'text-success-700 dark:text-success-500',
	neutral: 'text-grayscale-800'
} as const satisfies Record<PodiumScoreTone, string>

/** 카드 배치. row=순위순 가로 나열(Marquee), stage=2-1-3 단상, list=1·2·3 세로 나열(Dialog 등 좁은 열) */
type PodiumLayout = 'row' | 'stage' | 'list'

/**
 * 단상 블록 높이·색 (1등 금 · 2등 은 · 3등 동).
 * 파스텔은 다크 모드에서도 값이 같아 어두운 글자색을 쓰고, 은색은 grayscale이 반전되므로 dark:를 따로 둡니다.
 */
const STAGE_BLOCK_CLASS_NAME = {
	1: 'h-12 bg-pastel-yellow-400 text-pastel-yellow-950',
	2: 'h-9 bg-grayscale-300 text-grayscale-900 dark:bg-grayscale-600 dark:text-grayscale-50',
	3: 'h-6 bg-pastel-orange-600 text-pastel-orange-950'
} as const

/** 단상 좌→우 순서 (2등 · 1등 · 3등) */
const STAGE_RANK_ORDER = [2, 1, 3] as const

type PodiumPlaceProps = {
	winner: ContentAwardWinner
	scoreTone: PodiumScoreTone
}

type GuildPodiumCardProps = {
	slot: ReadyAwardSlot
	className?: string
	scoreTone?: PodiumScoreTone
	layout?: PodiumLayout
}

/** 한 자리: 순위 · 이름 · 직업 · 성장 점수 */
function PodiumPlace({ winner, scoreTone }: PodiumPlaceProps) {
	const { job, name, rank, scoreLabel } = winner

	const rankClassName = RANK_TEXT_CLASS_NAME[rank as 1 | 2 | 3] ?? 'text-grayscale-500 dark:text-grayscale-700'

	return (
		<div className="flex w-22 flex-col items-center gap-1 sm:w-24">
			<p className={cn('text-xs font-bold tabular-nums', rankClassName)}>{rank}</p>
			<p className="text-grayscale-900 w-full truncate text-center text-xs font-semibold sm:text-sm">
				<MemberDisplayName name={name} />
			</p>
			<JobBadge job={job} className="max-w-full shrink-0 truncate text-[10px]" />
			<p className={cn('w-full text-center text-xs font-semibold tabular-nums', SCORE_TONE_CLASS_NAME[scoreTone])}>
				{scoreLabel}
			</p>
		</div>
	)
}

/** 단상 한 칸: 이름·직업·점수가 블록 위에 서고, 블록 안에 순위를 표시합니다. */
function StagePlace({ winner, scoreTone }: PodiumPlaceProps) {
	const { job, name, rank, scoreLabel } = winner

	const blockClassName = STAGE_BLOCK_CLASS_NAME[rank as 1 | 2 | 3] ?? STAGE_BLOCK_CLASS_NAME[3]

	return (
		<div className="flex w-22 flex-col items-center sm:w-24">
			<div className="flex w-full flex-col items-center gap-1 pb-1.5">
				<p className="text-grayscale-900 w-full truncate text-center text-xs font-semibold sm:text-sm">
					<MemberDisplayName name={name} />
				</p>
				<JobBadge job={job} className="max-w-full shrink-0 truncate text-[10px]" />
				<p className={cn('w-full text-center text-xs font-semibold tabular-nums', SCORE_TONE_CLASS_NAME[scoreTone])}>
					{scoreLabel}
				</p>
			</div>
			<div className={cn('flex w-full items-center justify-center rounded-t-md', blockClassName)}>
				<span className="text-base font-bold tabular-nums">{rank}</span>
			</div>
		</div>
	)
}

/** 좁은 열용 한 줄: 순위 · 이름 · 점수 (직업은 이름 아래) */
function ListPlace({ winner, scoreTone }: PodiumPlaceProps) {
	const { job, name, rank, scoreLabel } = winner

	const rankClassName = RANK_TEXT_CLASS_NAME[rank as 1 | 2 | 3] ?? 'text-grayscale-500 dark:text-grayscale-700'

	return (
		<div className="flex min-w-0 items-start gap-1.5">
			<span className={cn('w-3 shrink-0 pt-0.5 text-center text-xs font-bold tabular-nums', rankClassName)}>
				{rank}
			</span>
			<div className="min-w-0 flex-1">
				<p className="text-grayscale-900 truncate text-xs font-semibold">
					<MemberDisplayName name={name} />
				</p>
				<JobBadge job={job} className="mt-0.5 max-w-full truncate text-[10px]" />
			</div>
			<p className={cn('shrink-0 pt-0.5 text-xs font-semibold tabular-nums', SCORE_TONE_CLASS_NAME[scoreTone])}>
				{scoreLabel}
			</p>
		</div>
	)
}

/** 부문 1장: 라벨 + 시상자. layout에 따라 가로·단상·세로 목록. */
function GuildPodiumCard({ slot, className, scoreTone = 'growth', layout = 'row' }: GuildPodiumCardProps) {
	const { criteriaDate, key, label, winners } = slot

	// 단상: 2등-1등-3등 순으로 재배치 (없는 순위는 건너뜀)
	const stageWinners = STAGE_RANK_ORDER.flatMap((rank) => winners.filter((winner) => winner.rank === rank))

	return (
		<article
			className={cn(
				'border-grayscale-100 flex flex-col gap-2 rounded-lg border px-3 py-2.5 shadow-sm',
				AWARD_SLOT_BG_CLASS_NAME[key],
				className
			)}
		>
			<header className="flex items-baseline justify-between gap-2">
				<p className="text-grayscale-800 min-w-0 truncate text-sm font-semibold">{label}</p>
				{criteriaDate ? (
					<p className="text-grayscale-400 dark:text-grayscale-700 shrink-0 text-xs tabular-nums">
						기준 {formatDate(criteriaDate, 'MM.DD')}
					</p>
				) : null}
			</header>

			{layout === 'stage' ? (
				<div className="flex items-end justify-center gap-1">
					{stageWinners.map((winner) => (
						<StagePlace key={`${key}-${winner.rank}-${winner.name}`} winner={winner} scoreTone={scoreTone} />
					))}
				</div>
			) : layout === 'list' ? (
				<div className="flex flex-col gap-1.5">
					{winners.map((winner) => (
						<ListPlace key={`${key}-${winner.rank}-${winner.name}`} winner={winner} scoreTone={scoreTone} />
					))}
				</div>
			) : (
				<div className="flex items-start justify-center gap-1.5 sm:gap-2">
					{winners.map((winner) => (
						<PodiumPlace key={`${key}-${winner.rank}-${winner.name}`} winner={winner} scoreTone={scoreTone} />
					))}
				</div>
			)}
		</article>
	)
}

export default GuildPodiumCard
export type { ReadyAwardSlot }
