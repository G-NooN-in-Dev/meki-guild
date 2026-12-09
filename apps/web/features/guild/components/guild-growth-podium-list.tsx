'use client'

import { Button } from '@shared/ui/button'
import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@shared/ui/carousel'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@shared/ui/dialog'
import { cn } from '@shared/ui/utils'
import { useEffect, useState } from 'react'

import GuildPodiumCard from '@/features/guild/components/guild-podium-card'
import { AWARD_SLOT_BG_CLASS_NAME } from '@/features/guild/lib/content-award-styles'
import type { ContentAwardMetricKey, ContentAwardSlot } from '@/features/guild/lib/select-content-award-winners'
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

/** 자동으로 다음 항목으로 넘어가는 간격(ms) */
const AUTO_ADVANCE_INTERVAL_MS = 6000

type PodiumListScoreTone = 'growth' | 'neutral'

type GuildGrowthPodiumListProps = {
	/** 주간 성장 TOP 3 슬롯 */
	growthSlots: ContentAwardSlot[]
	/** 주간 TOP 3 슬롯 (점수/단계 상위) */
	topScoreSlots: ContentAwardSlot[]
}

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

/** 사용자가 선호하는 모션 감소 설정이면 자동 넘김을 끕니다. */
function prefersReducedMotion(): boolean {
	return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * 주간 TOP 3 · 주간 성장 TOP 3를 Carousel로 번갈아 보여줍니다.
 * - 일정 시간마다 자동으로 다음 항목으로 이동 (loop)
 * - 마우스 올림·키보드 포커스·한번에 보기 Dialog 열림·모션 감소 설정이면 자동 이동을 멈춤
 * - 상단 인디케이터로 수동 전환 가능 (전환 시 타이머 재시작)
 * - ‘한번에 보기’로 두 목록을 Dialog에서 함께 확인
 */
function GuildGrowthPodiumList({ growthSlots, topScoreSlots }: GuildGrowthPodiumListProps) {
	const pages: PodiumCarouselPage[] = [
		{ id: 'top-score', title: '주간 TOP 3', slots: topScoreSlots, scoreTone: 'neutral' },
		{ id: 'growth', title: '주간 성장 TOP 3', slots: growthSlots, scoreTone: 'growth' }
	]

	const [api, setApi] = useState<CarouselApi>()
	const [selectedIndex, setSelectedIndex] = useState(0)
	const [isPaused, setIsPaused] = useState(false)
	const [overviewOpen, setOverviewOpen] = useState(false)

	// embla 선택 변경을 구독해 제목·인디케이터에 반영
	useEffect(() => {
		if (!api) return

		const handleSelect = () => setSelectedIndex(api.selectedScrollSnap())

		api.on('select', handleSelect)
		api.on('reInit', handleSelect)

		return () => {
			api.off('select', handleSelect)
			api.off('reInit', handleSelect)
		}
	}, [api])

	// 자동 넘김. selectedIndex가 바뀔 때마다 타이머를 새로 시작해 수동 전환 직후 바로 넘어가지 않게 함
	useEffect(() => {
		if (!api || isPaused || overviewOpen || prefersReducedMotion()) return

		const timerId = window.setInterval(() => api.scrollNext(), AUTO_ADVANCE_INTERVAL_MS)

		return () => window.clearInterval(timerId)
	}, [api, isPaused, overviewOpen, selectedIndex])

	const currentTitle = pages[selectedIndex]?.title ?? '주간 TOP 3'

	return (
		<section
			aria-label="주간 TOP 3 · 주간 성장 TOP 3"
			className="flex w-full min-w-0 flex-col gap-3"
			onMouseEnter={() => setIsPaused(true)}
			onMouseLeave={() => setIsPaused(false)}
			onFocus={() => setIsPaused(true)}
			onBlur={() => setIsPaused(false)}
		>
			<div className="flex items-center justify-between gap-3">
				<h2 className="text-grayscale-900 text-lg font-semibold">{currentTitle}</h2>
				<div className="flex items-center gap-2">
					<div className="flex items-center gap-1.5" role="group" aria-label="항목 선택">
						{pages.map(({ id, title }, index) => (
							<button
								key={id}
								type="button"
								aria-label={`${title} 보기`}
								aria-current={index === selectedIndex}
								onClick={() => api?.scrollTo(index)}
								className={cn(
									'focus-visible:ring-ring h-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
									index === selectedIndex ? 'bg-pastel-navy w-5' : 'bg-grayscale-200 hover:bg-grayscale-300 w-2'
								)}
							/>
						))}
					</div>
					<Button
						type="button"
						variant="outline"
						size="sm"
						className="text-grayscale-600 shrink-0 rounded-md"
						onClick={() => setOverviewOpen(true)}
					>
						한번에 보기
					</Button>
				</div>
			</div>
			<Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
				<CarouselContent>
					{pages.map((page) => (
						<CarouselItem key={page.id}>
							{/* 모바일: 2열 list / lg+: 기존 단상 1열 */}
							<PodiumPageContent page={page} columns="carousel" cardLayout="overview" />
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>

			<GuildGrowthPodiumOverviewDialog open={overviewOpen} onOpenChange={setOverviewOpen} pages={pages} />
		</section>
	)
}

export default GuildGrowthPodiumList
