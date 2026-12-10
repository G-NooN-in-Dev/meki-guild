import { buttonVariants } from '@shared/ui/button'
import { cn } from '@shared/ui/utils'
import { PlusIcon } from 'lucide-react'
import Link from 'next/link'

import GuildGrowthPodiumList from '@/features/guild/components/dashboard/guild-growth-podium-list'
import GuildInfoTabs from '@/features/guild/components/dashboard/guild-info-tabs'
import type { ContentAwardSlot } from '@/features/guild/lib/dashboard/select-content-award-winners'
import { GUILD_MEMBERS_PATH, GUILD_REGISTER_PATH } from '@/features/guild/lib/shared/guild-nav'
import type { GuildContentsTabData } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildStatusTabData } from '@/features/guild/types/guild-status-tab.type'

type GuildDashboardSectionProps = {
	/** 주간 성장 TOP 3 */
	awardSlots: ContentAwardSlot[]
	/** 주간 TOP 3 (점수/단계 상위) */
	topScoreSlots: ContentAwardSlot[]
	statusData: GuildStatusTabData
	contentsData: GuildContentsTabData
}

/** 길드 대시보드. 좌측 2/3 길드 정보 탭 + 우측 1/3 주간 TOP 3 · 주간 성장 TOP 3 Carousel. */
function GuildDashboardSection({ awardSlots, topScoreSlots, statusData, contentsData }: GuildDashboardSectionProps) {
	return (
		<section className="flex w-full min-w-0 flex-col gap-6">
			<header className="flex flex-col gap-2">
				<div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
					<h1 className="text-grayscale-900 text-3xl font-semibold">길드 종합 현황</h1>
					<div className="flex shrink-0 flex-wrap items-center gap-2">
						<Link
							href={GUILD_REGISTER_PATH}
							className={cn(
								buttonVariants({ variant: 'default', size: 'default' }),
								'bg-pastel-navy hover:bg-pastel-navy-700 gap-1.5 rounded-lg'
							)}
						>
							<PlusIcon className="size-4" />
							데이터 등록
						</Link>
						<Link
							href={GUILD_MEMBERS_PATH}
							className={cn(
								buttonVariants({ variant: 'outline', size: 'default' }),
								'border-pastel-navy-300 text-pastel-navy-800 hover:bg-pastel-navy-50 rounded-lg',
								'dark:border-pastel-navy-500 dark:bg-pastel-navy-950 dark:text-pastel-navy-100 dark:hover:bg-pastel-navy-900'
							)}
						>
							길드원 정보
						</Link>
					</div>
				</div>
			</header>

			{/* 데스크톱: 2/3 · 1/3 분할 (lg 미만은 세로 스택) */}
			<div className="grid w-full min-w-0 grid-cols-1 gap-6 lg:grid-cols-3">
				<div className="min-w-0 lg:col-span-2">
					<GuildInfoTabs statusData={statusData} contentsData={contentsData} />
				</div>
				<aside className="min-w-0 lg:col-span-1">
					<GuildGrowthPodiumList growthSlots={awardSlots} topScoreSlots={topScoreSlots} />
				</aside>
			</div>
		</section>
	)
}

export default GuildDashboardSection
