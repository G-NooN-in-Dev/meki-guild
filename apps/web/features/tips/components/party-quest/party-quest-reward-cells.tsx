'use client'

import { Badge } from '@shared/ui/badge'
import { Button } from '@shared/ui/button'
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from '@shared/ui/popover'
import { cn } from '@shared/ui/utils'
import { InfoIcon } from 'lucide-react'
import Image from 'next/image'

import {
	getPartyQuestEquipmentMaxLevel,
	getPartyQuestMaterialQuantity,
	PARTY_QUEST_BONUS_OPTION_COUNT_RATES,
	PARTY_QUEST_REWARD_GRADE_META,
	PARTY_QUEST_REWARD_TIER_LABELS
} from '../../lib/party-quest/party-quest.constants'
import type {
	PartyQuestBonusOptionCountRates,
	PartyQuestEquipmentReward,
	PartyQuestMaterialReward
} from '../../types/party-quest.type'

function PartyQuestRewardGradeBadge({ equipment }: { equipment: PartyQuestEquipmentReward }) {
	const { grade, tier } = equipment
	const { label, badgeClassName } = PARTY_QUEST_REWARD_GRADE_META[grade]

	return (
		<Badge className={cn('shrink-0 px-1 py-0 text-[10px] font-medium md:px-1.5 md:text-xs', badgeClassName)}>
			{label} ({PARTY_QUEST_REWARD_TIER_LABELS[tier]})
		</Badge>
	)
}

function PartyQuestBonusOptionCountTable({ rates }: { rates: PartyQuestBonusOptionCountRates }) {
	return (
		<div className="border-grayscale-200 w-full min-w-0 overflow-hidden rounded-md border">
			<div className="bg-grayscale-100 text-grayscale-600 border-b-grayscale-200 grid grid-cols-5 border-b text-center text-[10px] font-medium md:text-xs">
				{rates.map((_, count) => (
					<span
						key={`bonus-option-head-${count}`}
						className={cn(count < rates.length - 1 && 'border-r-grayscale-200 border-r', 'px-0.5 py-1')}
					>
						{count}개
					</span>
				))}
			</div>
			<div className="grid grid-cols-5 text-center text-[10px] font-semibold tabular-nums md:text-xs">
				{rates.map((rate, count) => (
					<span
						key={`bonus-option-rate-${count}`}
						className={cn(
							count < rates.length - 1 && 'border-r-grayscale-200 border-r',
							'px-0.5 py-1',
							rate > 0 ? 'text-grayscale-900' : 'text-grayscale-400'
						)}
					>
						{rate > 0 ? `${rate}%` : '—'}
					</span>
				))}
			</div>
		</div>
	)
}

function PartyQuestBonusOptionCountPopover({ rates }: { rates: PartyQuestBonusOptionCountRates }) {
	return (
		<Popover>
			<PopoverTrigger
				render={
					<Button
						type="button"
						variant="ghost"
						size="sm"
						className="text-grayscale-500 hover:text-grayscale-700 h-auto min-h-0 gap-0.5 px-0 py-0 text-[10px] font-medium hover:bg-transparent md:text-xs"
						aria-label="부가 옵션 개수 확률 보기"
					>
						부가 옵션 개수
						<InfoIcon className="size-3" />
					</Button>
				}
			/>
			<PopoverContent align="start" className="w-auto min-w-56 gap-2 p-3" collisionPadding={8}>
				<PopoverHeader>
					<PopoverTitle className="text-sm">부가 옵션 개수 확률</PopoverTitle>
				</PopoverHeader>
				<PartyQuestBonusOptionCountTable rates={rates} />
			</PopoverContent>
		</Popover>
	)
}

function PartyQuestMaterialItemCell({ material }: { material: PartyQuestMaterialReward }) {
	const quantity = getPartyQuestMaterialQuantity(material)
	const { imageSrc, name } = material

	return (
		<span className="flex min-w-0 items-start gap-1.5 sm:gap-2">
			<Image
				src={imageSrc}
				alt={name}
				width={64}
				height={64}
				unoptimized
				draggable={false}
				className="bg-card border-grayscale-200 size-8 shrink-0 rounded-md border object-contain md:size-9"
			/>
			<span className="min-w-0 flex-1">
				<span className="text-grayscale-900 block truncate text-xs font-medium md:text-sm">{name}</span>
				<span className="text-grayscale-500 block text-[10px] tabular-nums md:text-xs">{quantity}</span>
			</span>
		</span>
	)
}

function PartyQuestEquipmentItemCell({ equipment }: { equipment: PartyQuestEquipmentReward }) {
	const maxLevel = getPartyQuestEquipmentMaxLevel(equipment)
	const { imageSrc, name } = equipment
	return (
		<div className="flex min-w-0 flex-col gap-0.5">
			<PartyQuestRewardGradeBadge equipment={equipment} />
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
					<div className="text-grayscale-500 flex min-w-0 flex-wrap items-center gap-x-1 text-[10px] md:text-xs">
						<span className="tabular-nums">~ Lv.{maxLevel}</span>
						<span aria-hidden>·</span>
						<PartyQuestBonusOptionCountPopover rates={PARTY_QUEST_BONUS_OPTION_COUNT_RATES} />
					</div>
				</div>
			</div>
		</div>
	)
}

export {
	PartyQuestBonusOptionCountPopover,
	PartyQuestBonusOptionCountTable,
	PartyQuestEquipmentItemCell,
	PartyQuestMaterialItemCell,
	PartyQuestRewardGradeBadge
}
