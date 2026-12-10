'use client'

import { Button } from '@shared/ui/button'
import { Carousel, type CarouselApi, CarouselContent, CarouselItem } from '@shared/ui/carousel'
import { cn } from '@shared/ui/utils'
import { useEffect, useState } from 'react'

import {
	GuildGrowthPodiumOverviewDialog,
	type PodiumCarouselPage,
	PodiumPageContent
} from '@/features/guild/components/dashboard/guild-growth-podium-overview-dialog'
import type { ContentAwardSlot } from '@/features/guild/lib/dashboard/select-content-award-winners'

/** 자동으로 다음 항목으로 넘어가는 간격(ms) */
const AUTO_ADVANCE_INTERVAL_MS = 6000

type GuildGrowthPodiumListProps = {
	/** 주간 성장 TOP 3 슬롯 */
	growthSlots: ContentAwardSlot[]
	/** 주간 TOP 3 슬롯 (점수/단계 상위) */
	topScoreSlots: ContentAwardSlot[]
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
