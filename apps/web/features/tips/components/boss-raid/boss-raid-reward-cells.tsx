'use client'

import { Badge } from '@shared/ui/badge'
import { cn } from '@shared/ui/utils'
import Image from 'next/image'
import type { ReactNode } from 'react'

import {
	BOSS_RAID_REWARD_GRADE_META,
	BOSS_RAID_REWARD_TIER_LABELS,
	formatBossRaidMilestoneRewardName,
	formatBossRaidRewardName,
	getBossRaidEquipmentMaxLevel,
	getBossRaidMaterialQuantity,
	getBossRaidMilestoneEquipmentMaxLevel
} from '../../lib/boss-raid/boss-raid.constants'
import { getBossRaidBonusOptionCountRates } from '../../lib/boss-raid/boss-raid.helpers'
import type { BossRaidBonusOptionCountRates, BossRaidMilestone, BossRaidReward } from '../../types/boss-raid.type'
import { BossRaidBonusOptionCountPopover } from './boss-raid-bonus-option-popover'

function BossRaidRewardGradeBadge({ reward }: { reward: BossRaidReward | BossRaidMilestone }) {
	if (reward.kind !== 'equipment') {
		return null
	}

	const { grade, tier } = reward
	const { label, badgeClassName } = BOSS_RAID_REWARD_GRADE_META[grade]

	return (
		<Badge className={cn('shrink-0 px-1 py-0 text-[10px] font-medium md:px-1.5 md:text-xs', badgeClassName)}>
			{label} ({BOSS_RAID_REWARD_TIER_LABELS[tier]})
		</Badge>
	)
}

function BossRaidRewardItemCell({ reward }: { reward: BossRaidReward }) {
	const name = formatBossRaidRewardName(reward)
	const quantity = getBossRaidMaterialQuantity(reward)

	return (
		<span className="flex min-w-0 items-start gap-1.5 sm:gap-2">
			<Image
				src={reward.imageSrc}
				alt={name}
				width={64}
				height={64}
				unoptimized
				draggable={false}
				className="bg-card border-grayscale-200 size-8 shrink-0 rounded-md border object-contain md:size-9"
			/>
			<span className="min-w-0 flex-1">
				<span className="text-grayscale-900 block truncate text-xs font-medium md:text-sm">{name}</span>
				{quantity ? (
					<span className="text-grayscale-500 block text-[10px] tabular-nums md:text-xs">{quantity}</span>
				) : null}
			</span>
		</span>
	)
}

/** 장비 셀 공통 레이아웃: [이미지] 등급+이름 / 레벨·부가옵션 */
function BossRaidEquipmentItemLayout({
	imageSrc,
	name,
	gradeBadge,
	maxLevel,
	bonusOptionRates
}: {
	imageSrc: string
	name: string
	gradeBadge: ReactNode
	maxLevel?: string
	bonusOptionRates?: BossRaidBonusOptionCountRates
}) {
	const hasMeta = Boolean(maxLevel || bonusOptionRates)

	return (
		<div className="flex min-w-0 flex-col gap-0.5">
			{/* 모바일에서도 등급 Badge가 이미지 폭에 가려지지 않도록 셀 전체 폭에 배치 */}
			{gradeBadge}
			<div className="flex min-w-0 items-start gap-1.5 sm:gap-2">
				<Image
					src={imageSrc}
					alt={name}
					width={64}
					height={64}
					unoptimized
					draggable={false}
					className="bg-card border-grayscale-200 size-8 shrink-0 rounded-md border object-contain md:size-9"
				/>
				<div className="mt-0.5 flex min-w-0 flex-1 flex-col gap-0.5 md:mt-1">
					<span className="text-grayscale-700 min-w-0 text-xs leading-snug font-medium break-keep md:text-sm">
						{name}
					</span>
					{hasMeta ? (
						<div className="text-grayscale-500 flex min-w-0 flex-wrap items-center gap-x-1 text-[10px] md:text-xs">
							{maxLevel ? <span className="tabular-nums">~ Lv.{maxLevel}</span> : null}
							{maxLevel && bonusOptionRates ? <span aria-hidden>·</span> : null}
							{bonusOptionRates ? <BossRaidBonusOptionCountPopover rates={bonusOptionRates} /> : null}
						</div>
					) : null}
				</div>
			</div>
		</div>
	)
}

function BossRaidPrimaryRewardItemCell({ reward }: { reward: BossRaidReward }) {
	const name = formatBossRaidRewardName(reward)
	const maxLevel = getBossRaidEquipmentMaxLevel(reward)
	const bonusOptionRates = reward.kind === 'equipment' ? getBossRaidBonusOptionCountRates(reward) : undefined

	return (
		<BossRaidEquipmentItemLayout
			imageSrc={reward.imageSrc}
			name={name}
			gradeBadge={<BossRaidRewardGradeBadge reward={reward} />}
			maxLevel={maxLevel}
			bonusOptionRates={bonusOptionRates}
		/>
	)
}

function BossRaidMilestoneRewardItemCell({ milestone }: { milestone: BossRaidMilestone }) {
	const name = formatBossRaidMilestoneRewardName(milestone)
	const maxLevel = getBossRaidMilestoneEquipmentMaxLevel(milestone)
	const bonusOptionRates = milestone.kind === 'equipment' ? getBossRaidBonusOptionCountRates(milestone) : undefined

	return (
		<BossRaidEquipmentItemLayout
			imageSrc={milestone.imageSrc}
			name={name}
			gradeBadge={<BossRaidRewardGradeBadge reward={milestone} />}
			maxLevel={maxLevel}
			bonusOptionRates={bonusOptionRates}
		/>
	)
}

export {
	BossRaidRewardGradeBadge,
	BossRaidRewardItemCell,
	BossRaidEquipmentItemLayout,
	BossRaidPrimaryRewardItemCell,
	BossRaidMilestoneRewardItemCell
}
