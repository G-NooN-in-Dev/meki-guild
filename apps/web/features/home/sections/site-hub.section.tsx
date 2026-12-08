import { Card, CardDescription, CardHeader, CardTitle } from '@shared/ui/card'
import { cn } from '@shared/ui/utils'
import { BookOpenIcon, ChevronRightIcon, ScrollTextIcon, UsersIcon } from 'lucide-react'
import Link from 'next/link'

import HomeSeasonsSection from '@/features/home/components/home-seasons-section'

const HUB_ENTRIES = [
	{
		href: '/guild',
		title: '길드 정보',
		description: '길드의 주간 현황을 보여줍니다. 비밀번호를 모르신다구요? 저리 가세요.',
		icon: UsersIcon
	},
	{
		href: '/tips',
		title: '정보 / 팁',
		description: '동료·유물·스테이지 등 길드 운영과 성장에 도움이 되는 참고 자료입니다.',
		icon: BookOpenIcon
	},
	{
		href: '/patch-notes',
		title: '패치노트',
		description: '게임 업데이트 내역을 일자·카테고리별로 모아 둔 공간입니다.',
		icon: ScrollTextIcon
	}
] as const

/** 사이트 진입 허브 — 길드 정보·정보/팁·패치노트를 큰 카드로 나눕니다. */
function SiteHubSection() {
	return (
		<section className="flex w-full min-w-0 flex-1 flex-col justify-center gap-8 py-6 md:gap-10 md:py-10">
			<header className="flex flex-col items-center gap-2 text-center">
				<h1 className="text-grayscale-900 text-2xl font-semibold md:text-3xl">메이플키우기 1서버 게임즈 길드</h1>
				<p className="text-grayscale-600 max-w-xl text-sm md:text-base">원하시는 공간을 선택해 주세요.</p>
			</header>
			<div className="mx-auto w-full max-w-3xl">
				<HomeSeasonsSection />
			</div>

			<div className="mx-auto grid w-full max-w-5xl gap-4 md:grid-cols-3 md:gap-6">
				{HUB_ENTRIES.map((entry) => {
					const Icon = entry.icon

					return (
						<Link
							key={entry.href}
							href={entry.href}
							className={cn(
								'group focus-visible:ring-grayscale-900 block cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none'
							)}
						>
							<Card
								className={cn(
									'border-grayscale-200 shadow-soft hover:border-grayscale-300 group-hover:bg-grayscale-50 h-full py-0 duration-200 hover:scale-105'
								)}
							>
								<CardHeader className="gap-1.5 px-3 py-3 md:gap-4 md:p-8">
									{/* 모바일: 아이콘+제목 | >  / 데스크탑: 아이콘 | > */}
									<div className="flex items-center justify-between gap-3">
										<div className="flex min-w-0 items-center gap-2.5">
											<span className="bg-grayscale-100 text-grayscale-700 flex size-8 shrink-0 items-center justify-center rounded-lg md:size-12 md:rounded-xl">
												<Icon className="size-3.5 md:size-6" aria-hidden />
											</span>
											<CardTitle className="text-grayscale-900 text-base font-semibold md:hidden">
												{entry.title}
											</CardTitle>
										</div>
										<ChevronRightIcon className="text-grayscale-400 group-hover:text-grayscale-600 size-4 shrink-0 transition-colors md:size-5" />
									</div>
									<CardTitle className="text-grayscale-900 hidden text-2xl font-semibold md:block">
										{entry.title}
									</CardTitle>
									<CardDescription className="text-grayscale-600 line-clamp-2 text-xs leading-snug md:line-clamp-none md:text-base md:leading-normal">
										{entry.description}
									</CardDescription>
								</CardHeader>
							</Card>
						</Link>
					)
				})}
			</div>
		</section>
	)
}

export default SiteHubSection
