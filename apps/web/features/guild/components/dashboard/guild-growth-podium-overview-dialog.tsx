'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@shared/ui/dialog'
import { cn } from '@shared/ui/utils'

import GuildPodiumCard from '@/features/guild/components/dashboard/guild-podium-card'
import { AWARD_SLOT_BG_CLASS_NAME } from '@/features/guild/lib/dashboard/content-award-styles'
import type {
	ContentAwardMetricKey,
	ContentAwardSlot
} from '@/features/guild/lib/dashboard/select-content-award-winners'
import { formatDate } from '@/utils/dayjs'

/** 카드 리스트 표시 순서 (전투력 → 현상수배 → 토벌전 → 대항전 → 수련장 → 길드보스) */
const PODIUM_LIST_ORDER = [
	'combatPower',
	'bounty',
	'expeditionScore',
	'rivalry',
	'training',
	'guildBoss'
] as const satisfies readonly ContentAwardMetricKey[]

type PodiumListScoreTone = 'growth' | 'neutral'

type PodiumCarouselPage = {
	id: string
	title: string
	slots: ContentAwardSlot[]
	scoreTone: PodiumListScoreTone
}

type PendingPodiumCardProps = {
	slot: Extract<ContentAwardSlot, { status: 'pending' }>
}

type PodiumPageContentProps = {
	page: PodiumCarouselPage
	/** single=Dialog 열 안 / carousel=모바일 2열·lg 1열 / responsive=기존 반응형 */
	columns?: 'responsive' | 'single' | 'carousel'
	/**
	 * 카드 내부 배치.
	 * - stage / list: 고정
	 * - overview: 모바일 list · md+ stage (캐러셀·한번에 보기 공통)
	 */
	cardLayout?: 'stage' | 'list' | 'overview'
}

type GuildGrowthPodiumOverviewDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	pages: PodiumCarouselPage[]
}

/** 시상자가 아직 없는 부문. 카드 자리를 유지해 목록 구성이 주마다 흔들리지 않게 합니다. */
function PendingPodiumCard({ slot }: PendingPodiumCardProps) {
	const { criteriaDate, key, label, pendingReason } = slot

	return (
		<article
			className={cn(
				'border-grayscale-100 flex flex-col gap-2 rounded-lg border px-3 py-2.5 opacity-70 shadow-sm',
				AWARD_SLOT_BG_CLASS_NAME[key]
			)}
		>
			<header className="flex items-baseline justify-between gap-3">
				<p className="text-grayscale-800 text-sm font-semibold">{label}</p>
				{criteriaDate ? (
					<p className="text-grayscale-400 dark:text-grayscale-700 text-xs tabular-nums">
						기준 {formatDate(criteriaDate, 'MM.DD')}
					</p>
				) : null}
			</header>
			<p className="text-grayscale-500 py-3 text-center text-xs">{pendingReason}</p>
		</article>
	)
}

/** 한 페이지(주간 TOP 3 또는 주간 성장 TOP 3)의 부문 카드 리스트 */
function PodiumPageContent({ page, columns = 'responsive', cardLayout = 'stage' }: PodiumPageContentProps) {
	const { scoreTone, slots } = page

	// 정해진 표시 순서대로 정렬 (슬롯 원본 순서와 다름)
	const orderedSlots = PODIUM_LIST_ORDER.flatMap((key) => slots.filter((slot) => slot.key === key))

	const columnsClassName =
		columns === 'single'
			? 'grid-cols-1'
			: columns === 'carousel'
				? 'grid-cols-2 lg:grid-cols-1'
				: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1'

	return (
		<div className={cn('grid gap-3', columnsClassName)}>
			{orderedSlots.map((slot) => {
				if (slot.status !== 'ready') {
					return <PendingPodiumCard key={slot.key} slot={slot} />
				}

				// 모바일 list · 데스크탑 단상 (하이드레이션 깜빡임 없이 CSS로 전환)
				if (cardLayout === 'overview') {
					return (
						<div key={slot.key} className="min-w-0">
							<GuildPodiumCard slot={slot} scoreTone={scoreTone} layout="list" className="md:hidden" />
							<GuildPodiumCard slot={slot} scoreTone={scoreTone} layout="stage" className="hidden md:flex" />
						</div>
					)
				}

				return <GuildPodiumCard key={slot.key} slot={slot} scoreTone={scoreTone} layout={cardLayout} />
			})}
		</div>
	)
}

/** 주간 TOP 3 · 주간 성장 TOP 3를 2열로 함께 봅니다. 모바일 카드만 list, md+는 단상. */
function GuildGrowthPodiumOverviewDialog({ open, onOpenChange, pages }: GuildGrowthPodiumOverviewDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="flex max-h-[90dvh] max-w-[calc(100%-(--spacing(4)))] flex-col gap-4 overflow-hidden p-4 sm:max-w-4xl sm:p-6 lg:max-w-5xl">
				<DialogHeader className="shrink-0 pr-8">
					<DialogTitle>주간 TOP 3 · 주간 성장 TOP 3</DialogTitle>
					<DialogDescription hidden />
				</DialogHeader>

				{/* 모바일·데스크탑 모두 2열. 카드 레이아웃만 뷰포트별 분기 */}
				<div className="grid min-h-0 flex-1 grid-cols-2 gap-3 overflow-y-auto sm:gap-6">
					{pages.map((page) => (
						<section key={page.id} className="flex min-w-0 flex-col gap-2 sm:gap-3">
							<h3 className="bg-background text-grayscale-900 sticky top-0 z-10 py-1 text-xs font-semibold sm:text-sm">
								{page.title}
							</h3>
							<PodiumPageContent page={page} columns="single" cardLayout="overview" />
						</section>
					))}
				</div>
			</DialogContent>
		</Dialog>
	)
}

export { GuildGrowthPodiumOverviewDialog, PodiumPageContent }
export type { GuildGrowthPodiumOverviewDialogProps, PodiumCarouselPage, PodiumListScoreTone }
