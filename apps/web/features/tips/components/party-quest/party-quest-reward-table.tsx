'use client'

import { Badge } from '@shared/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@shared/ui/empty'
import { Label } from '@shared/ui/label'
import { Switch } from '@shared/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { cn } from '@shared/ui/utils'
import { LockIcon } from 'lucide-react'
import { useState } from 'react'

import { TIPS_REWARD_DETAIL_ID } from '@/features/tips/lib/shared/scroll-to-reward-detail'
import { formatLocaleNumber } from '@/utils/format-korean-number'

import {
	applyPartyQuestBurningRates,
	formatPartyQuestRatePercent,
	getPartyQuestDifficultyLabel,
	getPartyQuestEntry,
	getPartyQuestMaxValue,
	PARTY_QUEST_META,
	sortPartyQuestMaterials
} from '../../lib/party-quest/party-quest.constants'
import type { PartyQuestEntry, PartyQuestSelection } from '../../types/party-quest.type'
import { PartyQuestEquipmentItemCell, PartyQuestMaterialItemCell } from './party-quest-reward-cells'

type PartyQuestRewardTableProps = {
	selectedQuest: PartyQuestSelection
}

const cellBaseClassName =
	'min-w-0 overflow-hidden px-1.5 py-2 text-center text-xs font-semibold whitespace-normal tabular-nums xs:px-2 xs:text-sm md:px-3 md:py-2.5 md:text-base'

const itemCellClassName =
	'min-w-0 overflow-hidden px-1.5 py-2 text-left text-xs whitespace-normal xs:px-2 xs:text-sm md:px-3 md:py-2.5 md:text-base border-r-grayscale-200 border-r'

const tableHeadClassName =
	'bg-grayscale-100 text-grayscale-600 min-w-0 overflow-hidden text-center text-xs leading-tight break-keep whitespace-normal md:text-sm border-r-grayscale-200 border-r'

function PartyQuestRewardTableHeader({
	questName,
	difficultyLabel,
	requiredHit,
	defense,
	burningOn,
	onBurningChange
}: {
	questName: string
	difficultyLabel: string
	requiredHit: number
	defense: number
	burningOn: boolean
	onBurningChange: (checked: boolean) => void
}) {
	return (
		<CardHeader className="gap-2">
			<div className="flex items-start justify-between gap-2">
				<div className="flex min-w-0 flex-col gap-1">
					<CardTitle className="text-grayscale-900 text-base font-semibold md:text-lg">
						{questName} · {difficultyLabel}
					</CardTitle>
					<div className="flex flex-wrap gap-1">
						<Badge className="bg-pastel-blue-200 text-pastel-blue-900 tabular-nums">
							필요 명중 : {formatLocaleNumber(requiredHit)}
						</Badge>
						<Badge className="bg-pastel-orange-200 text-pastel-orange-900 tabular-nums">
							방어력 : {formatLocaleNumber(defense)}
						</Badge>
					</div>
				</div>

				<Label
					htmlFor="party-quest-burning"
					className={cn(
						'shrink-0 gap-2 rounded-md border px-3 py-1.5 font-medium shadow-xs transition-colors',
						burningOn
							? 'border-warning-500/40 bg-warning-50 text-warning-700'
							: 'border-grayscale-200 bg-card text-grayscale-600'
					)}
				>
					<span className="text-sm tabular-nums">버닝 {burningOn ? 'ON' : 'OFF'}</span>
					<Switch
						id="party-quest-burning"
						checked={burningOn}
						onCheckedChange={onBurningChange}
						aria-label="버닝 이벤트"
						className={cn(burningOn && 'data-checked:bg-warning')}
					/>
				</Label>
			</div>
		</CardHeader>
	)
}

function PartyQuestProbabilityRewardTable({ entry, burningOn }: { entry: PartyQuestEntry; burningOn: boolean }) {
	const { equipmentRate, materials: adjustedMaterials } = applyPartyQuestBurningRates(
		entry.difficulty,
		entry.materials,
		burningOn
	)
	const materials = sortPartyQuestMaterials(adjustedMaterials)

	return (
		<div className="border-grayscale-200 overflow-auto rounded-lg border">
			<Table className="w-full table-fixed" containerClassName="overflow-visible">
				<TableHeader>
					<TableRow className="border-grayscale-200 hover:bg-transparent">
						<TableHead className={cn(tableHeadClassName, 'w-[78%] border-r-0 md:w-[82%]')}>보상</TableHead>
						<TableHead className={cn(tableHeadClassName, 'w-[22%] border-r-0 md:w-[18%]')}>확률</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					<TableRow className="border-grayscale-200 hover:bg-transparent">
						<TableCell className={cn(itemCellClassName, 'border-r-0 align-middle')}>
							<PartyQuestEquipmentItemCell equipment={entry.equipment} />
						</TableCell>
						<TableCell
							className={cn(cellBaseClassName, 'text-center', burningOn ? 'text-warning-700' : 'text-grayscale-900')}
						>
							{formatPartyQuestRatePercent(equipmentRate)}
						</TableCell>
					</TableRow>
					{materials.map((material) => (
						<TableRow key={material.name} className="border-grayscale-200 hover:bg-transparent">
							<TableCell className={cn(itemCellClassName, 'border-r-0 align-middle')}>
								<PartyQuestMaterialItemCell material={material} />
							</TableCell>
							<TableCell className={cn(cellBaseClassName, 'text-grayscale-900 text-center')}>
								{formatPartyQuestRatePercent(material.ratePercent)}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	)
}

function PartyQuestLockedDifficultyEmpty({
	questName,
	difficultyLabel
}: {
	questName: string
	difficultyLabel: string
}) {
	return (
		<Empty className="border-grayscale-200 bg-card/50 shadow-soft border border-dashed py-10 md:py-12">
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<LockIcon />
				</EmptyMedia>
				<EmptyTitle className="text-base md:text-lg">
					{questName} · {difficultyLabel}
				</EmptyTitle>
				<EmptyDescription>아직 해금되지 않은 난이도입니다. 해금되면 보상 정보를 확인할 수 있습니다.</EmptyDescription>
			</EmptyHeader>
		</Empty>
	)
}

function PartyQuestRewardTable({ selectedQuest }: PartyQuestRewardTableProps) {
	const [burningOn, setBurningOn] = useState(false)
	const { quest, difficulty } = selectedQuest
	const { label: questName } = PARTY_QUEST_META[quest]
	const difficultyLabel = getPartyQuestDifficultyLabel(difficulty)
	const entry = getPartyQuestEntry(quest, difficulty)

	if (!entry) {
		return (
			<div id={TIPS_REWARD_DETAIL_ID} className="flex scroll-mt-14 flex-col gap-2 md:gap-4">
				<div className="flex flex-col gap-2">
					<h2 className="text-grayscale-900 text-base font-semibold md:text-lg">보상 상세</h2>
					<p className="text-grayscale-600 text-sm">선택한 파티퀘스트·난이도의 보상 정보를 확인할 수 있습니다.</p>
				</div>
				<PartyQuestLockedDifficultyEmpty questName={questName} difficultyLabel={difficultyLabel} />
			</div>
		)
	}

	return (
		<div id={TIPS_REWARD_DETAIL_ID} className="flex scroll-mt-14 flex-col gap-2 md:gap-4">
			<div className="flex flex-col gap-2">
				<h2 className="text-grayscale-900 text-base font-semibold md:text-lg">보상 상세</h2>
				<p className="text-grayscale-600 text-sm">장비를 제외한 재화·재료는 확률 높은 순으로 정렬했습니다.</p>
			</div>

			<Card className="border-grayscale-200 shadow-soft">
				<PartyQuestRewardTableHeader
					questName={questName}
					difficultyLabel={difficultyLabel}
					requiredHit={getPartyQuestMaxValue(entry.requiredHit)}
					defense={getPartyQuestMaxValue(entry.defense)}
					burningOn={burningOn}
					onBurningChange={setBurningOn}
				/>
				<CardContent>
					<PartyQuestProbabilityRewardTable entry={entry} burningOn={burningOn} />
				</CardContent>
			</Card>
		</div>
	)
}

export default PartyQuestRewardTable
