'use client'

import { Card, CardContent } from '@shared/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@shared/ui/empty'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { cn } from '@shared/ui/utils'
import { LockIcon } from 'lucide-react'
import { useState } from 'react'

import MonsterLabel from '@/features/tips/components/shared/monster-label'
import { TIPS_REWARD_DETAIL_ID } from '@/features/tips/lib/shared/scroll-to-reward-detail'

import {
	applyBossRaidBurningRates,
	BOSS_RAID_BOSS_META,
	formatBossRaidRatePercent,
	getBossRaidDifficultyLabel,
	partitionBossRaidRewards
} from '../../lib/boss-raid/boss-raid.constants'
import { getBossRaidEntry } from '../../lib/boss-raid/boss-raid.helpers'
import type { BossRaidEntry, BossRaidMilestone, BossRaidSelection } from '../../types/boss-raid.type'
import {
	BossRaidMilestoneRewardItemCell,
	BossRaidPrimaryRewardItemCell,
	BossRaidRewardItemCell
} from './boss-raid-reward-cells'
import { BossRaidRewardTableHeader } from './boss-raid-reward-table-header'

type BossRaidRewardTableProps = {
	selectedBoss: BossRaidSelection
}

const cellBaseClassName =
	'min-w-0 overflow-hidden px-1.5 py-2 text-center text-xs font-semibold whitespace-normal tabular-nums xs:px-2 xs:text-sm md:px-3 md:py-2.5 md:text-base'

const itemCellClassName =
	'min-w-0 overflow-hidden px-1.5 py-2 text-left text-xs whitespace-normal xs:px-2 xs:text-sm md:px-3 md:py-2.5 md:text-base border-r-grayscale-200 border-r'

const tableHeadClassName =
	'bg-grayscale-100 text-grayscale-600 min-w-0 overflow-hidden text-center text-xs leading-tight break-keep whitespace-normal md:text-sm border-r-grayscale-200 border-r'

function BossRaidProbabilityRewardTable({
	entry,
	burningOn
}: {
	entry: Extract<BossRaidEntry, { rewardMode: 'probability' }>
	burningOn: boolean
}) {
	const rewards = burningOn ? applyBossRaidBurningRates(entry.rewards) : entry.rewards
	const { primary, materials } = partitionBossRaidRewards(rewards)
	const rowCount = Math.max(primary.length, materials.length)

	return (
		<div className="border-grayscale-200 overflow-auto rounded-lg border">
			<Table className="w-full table-fixed" containerClassName="overflow-visible">
				<TableHeader>
					<TableRow className="border-grayscale-200 hover:bg-transparent">
						<TableHead className={cn(tableHeadClassName, 'w-[43%] md:w-[38%]')}>장비/주문서</TableHead>
						<TableHead className={cn(tableHeadClassName, 'w-[12%]')}>확률</TableHead>
						<TableHead className={cn(tableHeadClassName, 'w-[33%] md:w-[38%]')}>기타 재화</TableHead>
						<TableHead className={cn(tableHeadClassName, 'w-[12%]')}>확률</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{Array.from({ length: rowCount }, (_, index) => {
						const primaryReward = primary[index]
						const materialReward = materials[index]

						return (
							<TableRow key={index} className="border-grayscale-200 hover:bg-transparent">
								<TableCell className={cn(itemCellClassName, 'align-middle')}>
									{primaryReward ? <BossRaidPrimaryRewardItemCell reward={primaryReward} /> : null}
								</TableCell>
								<TableCell
									className={cn(
										cellBaseClassName,
										'text-center',
										burningOn ? 'text-warning-700' : 'text-grayscale-900'
									)}
								>
									{primaryReward ? formatBossRaidRatePercent(primaryReward.ratePercent) : null}
								</TableCell>
								<TableCell className={cn(itemCellClassName, 'border-l-grayscale-200 border-l align-middle')}>
									{materialReward ? <BossRaidRewardItemCell reward={materialReward} /> : null}
								</TableCell>
								<TableCell className={cn(cellBaseClassName, 'text-grayscale-900 text-center')}>
									{materialReward ? formatBossRaidRatePercent(materialReward.ratePercent) : null}
								</TableCell>
							</TableRow>
						)
					})}
				</TableBody>
			</Table>
		</div>
	)
}

function BossRaidMilestoneRewardTable({ milestones }: { milestones: readonly BossRaidMilestone[] }) {
	return (
		<div className="border-grayscale-200 overflow-auto rounded-lg border">
			<Table className="w-full table-fixed" containerClassName="overflow-visible">
				<TableHeader>
					<TableRow className="border-grayscale-200 hover:bg-transparent">
						<TableHead className={cn(tableHeadClassName, 'border-r-grayscale-200 w-1/5 border-r')}>체력</TableHead>
						<TableHead className={cn(tableHeadClassName, 'border-r-0')}>보상</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{milestones.map((milestone) => (
						<TableRow key={milestone.hpPercent} className="border-grayscale-200 hover:bg-transparent">
							<TableCell className={cn(cellBaseClassName, 'text-grayscale-900 align-middle')}>
								{milestone.hpPercent}%
							</TableCell>
							<TableCell className={cn(itemCellClassName, 'border-l-grayscale-200 border-l align-middle')}>
								<BossRaidMilestoneRewardItemCell milestone={milestone} />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	)
}

/** 아직 해금되지 않은 난이도 — 보상 표 대신 안내 */
function BossRaidLockedDifficultyEmpty({
	bossName,
	difficultyLabel,
	imageSrc,
	imageWidth,
	imageHeight
}: {
	bossName: string
	difficultyLabel: string
	imageSrc: string
	imageWidth: number
	imageHeight: number
}) {
	return (
		<Empty className="border-grayscale-200 bg-card/50 shadow-soft border border-dashed py-10 md:py-12">
			<EmptyHeader>
				<MonsterLabel
					key={imageSrc}
					src={imageSrc}
					width={imageWidth}
					height={imageHeight}
					unoptimized
					size="panel"
					imageClassName="w-auto max-w-28 min-w-0 shrink-0"
				/>
				<EmptyMedia variant="icon">
					<LockIcon />
				</EmptyMedia>
				<EmptyTitle className="text-base md:text-lg">
					{bossName} · {difficultyLabel}
				</EmptyTitle>
				<EmptyDescription>아직 해금되지 않은 난이도입니다. 해금되면 보상 정보를 확인할 수 있습니다.</EmptyDescription>
			</EmptyHeader>
		</Empty>
	)
}

function BossRaidRewardTable({ selectedBoss }: BossRaidRewardTableProps) {
	const [burningOn, setBurningOn] = useState(false)
	const { boss, difficulty } = selectedBoss
	const { label: bossName, defense, imageSrc, imageWidth, imageHeight } = BOSS_RAID_BOSS_META[boss]
	const difficultyLabel = getBossRaidDifficultyLabel(difficulty)

	const bossRaidEntry = getBossRaidEntry(boss, difficulty)

	if (!bossRaidEntry) {
		return (
			<div id={TIPS_REWARD_DETAIL_ID} className="flex scroll-mt-14 flex-col gap-2 md:gap-4">
				<div className="flex flex-col gap-2">
					<h2 className="text-grayscale-900 text-base font-semibold md:text-lg">보상 상세</h2>
					<p className="text-grayscale-600 text-sm">선택한 보스·난이도의 보상 정보를 확인할 수 있습니다.</p>
				</div>
				<BossRaidLockedDifficultyEmpty
					bossName={bossName}
					difficultyLabel={difficultyLabel}
					imageSrc={imageSrc}
					imageWidth={imageWidth}
					imageHeight={imageHeight}
				/>
			</div>
		)
	}

	const { requiredHit, rewardMode } = bossRaidEntry
	const isMilestone = rewardMode === 'milestone'

	return (
		<div id={TIPS_REWARD_DETAIL_ID} className="flex scroll-mt-14 flex-col gap-2 md:gap-4">
			<div className="flex flex-col gap-2">
				<h2 className="text-grayscale-900 text-base font-semibold md:text-lg">보상 상세</h2>
				<p className="text-grayscale-600 text-sm">
					{isMilestone
						? '길드레이드는 보스 체력을 깎은 퍼센트에 따라 확정적으로 보상이 지급됩니다.'
						: '장비·주문서는 희귀도 순, 재화·재료는 확률 높은 순으로 정렬했습니다.'}
				</p>
			</div>

			<Card className="border-grayscale-200 shadow-soft">
				<BossRaidRewardTableHeader
					bossName={bossName}
					imageSrc={imageSrc}
					imageWidth={imageWidth}
					imageHeight={imageHeight}
					difficultyLabel={difficultyLabel}
					defense={defense}
					requiredHit={requiredHit}
					showBurningToggle={!isMilestone}
					burningOn={burningOn}
					onBurningChange={setBurningOn}
				/>
				<CardContent>
					{isMilestone ? (
						<BossRaidMilestoneRewardTable milestones={bossRaidEntry.milestones} />
					) : (
						<BossRaidProbabilityRewardTable entry={bossRaidEntry} burningOn={burningOn} />
					)}
				</CardContent>
			</Card>
		</div>
	)
}

export default BossRaidRewardTable
