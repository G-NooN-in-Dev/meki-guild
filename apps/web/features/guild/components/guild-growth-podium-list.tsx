'use client'

import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@shared/ui/carousel'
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
function PodiumPageContent({ page }: PodiumPageContentProps) {
	const { scoreTone, slots } = page

	// 정해진 표시 순서대로 정렬 (슬롯 원본 순서와 다름)
	const orderedSlots = PODIUM_LIST_ORDER.flatMap((key) => slots.filter((slot) => slot.key === key))

	return (
		<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
			{orderedSlots.map((slot) =>
				slot.status === 'ready' ? (
					<GuildPodiumCard key={slot.key} slot={slot} scoreTone={scoreTone} layout="stage" />
				) : (
					<PendingPodiumCard key={slot.key} slot={slot} />
				)
			)}
		</div>
	)
}

/** 사용자가 선호하는 모션 감소 설정이면 자동 넘김을 끕니다. */
function prefersReducedMotion(): boolean {
	return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * 주간 TOP 3 · 주간 성장 TOP 3를 Carousel로 번갈아 보여줍니다.
 * - 일정 시간마다 자동으로 다음 항목으로 이동 (loop)
 * - 마우스 올림·키보드 포커스 중이거나 모션 감소 설정이면 자동 이동을 멈춤
 * - 상단 인디케이터로 수동 전환 가능 (전환 시 타이머 재시작)
 */
function GuildGrowthPodiumList({ growthSlots, topScoreSlots }: GuildGrowthPodiumListProps) {
	const pages: PodiumCarouselPage[] = [
		{ id: 'top-score', title: '주간 TOP 3', slots: topScoreSlots, scoreTone: 'neutral' },
		{ id: 'growth', title: '주간 성장 TOP 3', slots: growthSlots, scoreTone: 'growth' }
	]

	const [api, setApi] = useState<CarouselApi>()
	const [selectedIndex, setSelectedIndex] = useState(0)
	const [isPaused, setIsPaused] = useState(false)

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
		if (!api || isPaused || prefersReducedMotion()) return

		const timerId = window.setInterval(() => api.scrollNext(), AUTO_ADVANCE_INTERVAL_MS)

		return () => window.clearInterval(timerId)
	}, [api, isPaused, selectedIndex])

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
			</div>
			<Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
				<CarouselContent>
					{pages.map((page) => (
						<CarouselItem key={page.id}>
							<PodiumPageContent page={page} />
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</section>
	)
}

export default GuildGrowthPodiumList
