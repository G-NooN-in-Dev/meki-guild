'use client'

import { buttonVariants } from '@shared/ui/button'
import { Card, CardContent } from '@shared/ui/card'
import { cn } from '@shared/ui/utils'
import { PlusIcon } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import GuildMemberDetailCards from '@/features/guild/components/members/guild-member-detail-cards'
import GuildMemberRankCard from '@/features/guild/components/members/guild-member-rank-card'
import GuildMemberRivalCard from '@/features/guild/components/members/guild-member-rival-card'
import MemberPortraitSelect from '@/features/guild/components/members/member-portrait-select'
import MemberSelect, { type MemberSelectOption } from '@/features/guild/components/shared/member-select'
import { GUILD_REGISTER_PATH } from '@/features/guild/lib/shared/guild-nav'
import type { GuildDetailRosterData } from '@/features/guild/types/guild-detail-roster.type'

type GuildMemberInfoSectionProps = {
	roster: GuildDetailRosterData
}

/**
 * 길드원 정보 페이지 본문.
 * 1. 멤버 선택(기본값: 첫 번째 길드원) → 2. 라이벌과 비교하기 → 3. 길드 내 순위 → 4. 상세 데이터
 */
function GuildMemberInfoSection({ roster }: GuildMemberInfoSectionProps) {
	const { chartsByMember, comparisons } = roster
	const [selectedName, setSelectedName] = useState<string | null>(() => comparisons[0]?.name ?? null)

	const memberOptions = comparisons.map(
		({ combatPower, job, name }) =>
			({ name, job, combatPowerLabel: combatPower.currentLabel }) satisfies MemberSelectOption
	)
	const selectedCharts = selectedName ? chartsByMember[selectedName] : undefined

	return (
		<section className="flex w-full min-w-0 flex-col gap-6">
			<header className="flex flex-col gap-2">
				<p className="text-grayscale-500 text-sm">
					<Link href="/guild" className="hover:text-grayscale-800 underline-offset-2 hover:underline">
						← 대시보드
					</Link>
				</p>
				<div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
					<h1 className="text-grayscale-900 text-3xl font-semibold">길드원 정보</h1>
					<Link
						href={GUILD_REGISTER_PATH}
						className={cn(
							buttonVariants({ variant: 'default', size: 'default' }),
							'bg-pastel-navy hover:bg-pastel-navy-700 shrink-0 gap-1.5 rounded-lg'
						)}
					>
						<PlusIcon className="size-4" />
						데이터 등록
					</Link>
				</div>
			</header>

			{/* 1. 멤버 선택, 2. 라이벌과 비교하기 */}
			<div
				className={cn(
					'grid min-w-0 grid-cols-1 gap-6',
					selectedName && selectedCharts && 'sm:grid-cols-2 sm:items-start'
				)}
			>
				<Card size="sm" className="min-w-0">
					<CardContent className="">
						<MemberSelect
							label="길드원"
							description="정보를 확인할 길드원을 선택하세요."
							members={memberOptions}
							value={selectedName}
							onValueChange={setSelectedName}
							className="w-full xl:hidden"
						/>
						<MemberPortraitSelect
							label="길드원"
							description="정보를 확인할 길드원을 선택하세요."
							members={memberOptions}
							value={selectedName}
							onValueChange={setSelectedName}
							className="hidden w-full xl:block"
						/>
					</CardContent>
				</Card>

				{selectedName && selectedCharts ? (
					<GuildMemberRivalCard selectedName={selectedName} members={memberOptions} chartsByMember={chartsByMember} />
				) : null}
			</div>

			{selectedName && selectedCharts ? (
				/* 3. 길드 내 순위 (최근 3주), 4. 상세 데이터 */
				<div className="tab:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] tab:items-start grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-2">
					<GuildMemberRankCard charts={selectedCharts} />
					<GuildMemberDetailCards charts={selectedCharts} />
				</div>
			) : (
				<p className="text-grayscale-500 py-8 text-center text-sm">표시할 길드원 데이터가 없습니다.</p>
			)}
		</section>
	)
}

export default GuildMemberInfoSection
