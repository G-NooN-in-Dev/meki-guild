'use client'

import { cn } from '@shared/ui/utils'
import { useState } from 'react'

import RelicSlot from '@/features/tips/components/relic/relic-slot'
import RelicSlotEditor from '@/features/tips/components/relic/relic-slot-editor'
import { RelicStatSummary } from '@/features/tips/components/relic/relic-stat-summary'
import {
	clampRelicAwakeningStage,
	getRelicById,
	getRelicMaxAwakeningStage,
	RELIC_SETUP_SLOTS,
	resolveRelicEffects
} from '@/features/tips/lib/relic/relic.constants'
import { clampPotentialIds } from '@/features/tips/lib/relic/relic-potential.constants'
import type { Relic, RelicLoadout, RelicSlotLoadout } from '@/features/tips/types/relic.type'

type RelicSetupBoardProps = {
	loadouts: RelicLoadout
	onLoadoutsChange?: (loadouts: RelicLoadout) => void
	/** 선택 가능한 유물만 제한. 없으면 전체 */
	allowedIds?: ReadonlySet<string> | null
	/** 슬롯 각성을 보유 각성에 맞춤 — 선택 시 각성 고정 */
	stageByRelicId?: ReadonlyMap<string, number> | null
	readOnly?: boolean
	/** 보드 제목 */
	title?: string
	className?: string
}

const EMPTY_LOADOUT: RelicSlotLoadout = { relicId: null, stage: 0, potentialIds: [] }

/**
 * 유물 5슬롯 세팅 보드 + (편집 시) Sheet.
 * 세팅 보드에서 슬롯·각성·잠재옵션을 조절합니다.
 */
function RelicSetupBoard({
	loadouts,
	onLoadoutsChange,
	allowedIds = null,
	stageByRelicId = null,
	readOnly = false,
	title = '세팅 보드',
	className
}: RelicSetupBoardProps) {
	const [editingSlotId, setEditingSlotId] = useState<string | null>(null)
	const lockStage = Boolean(stageByRelicId)

	const editingSlot = editingSlotId ? (RELIC_SETUP_SLOTS.find((slot) => slot.id === editingSlotId) ?? null) : null
	const editingLoadout = editingSlotId ? (loadouts[editingSlotId] ?? EMPTY_LOADOUT) : EMPTY_LOADOUT
	const editingRelic = editingLoadout.relicId ? (getRelicById(editingLoadout.relicId) ?? null) : null

	const excludedIds = (() => {
		const ids = new Set<string>()
		for (const [slotId, loadout] of Object.entries(loadouts)) {
			if (loadout.relicId && slotId !== editingSlotId) {
				ids.add(loadout.relicId)
			}
		}
		return ids
	})()

	const equippedCount = RELIC_SETUP_SLOTS.filter((slot) => Boolean(loadouts[slot.id]?.relicId)).length

	function updateLoadouts(next: RelicLoadout) {
		onLoadoutsChange?.(next)
	}

	function handleSelectRelic(relic: Relic) {
		if (!editingSlotId || readOnly) {
			return
		}

		const previous = loadouts[editingSlotId]
		const isSameRelic = previous?.relicId === relic.id
		const ownedStage = stageByRelicId?.get(relic.id)
		const maxStage = getRelicMaxAwakeningStage(relic.grade)
		const stage =
			ownedStage !== undefined
				? clampRelicAwakeningStage(ownedStage, maxStage)
				: isSameRelic
					? clampRelicAwakeningStage(previous?.stage ?? 0, maxStage)
					: 0

		updateLoadouts({
			...loadouts,
			[editingSlotId]: {
				relicId: relic.id,
				stage,
				potentialIds: isSameRelic ? clampPotentialIds(previous?.potentialIds ?? [], relic.grade) : []
			}
		})
	}

	function handleClearSlot() {
		if (!editingSlotId || readOnly) {
			return
		}

		updateLoadouts({
			...loadouts,
			[editingSlotId]: { ...EMPTY_LOADOUT }
		})
	}

	function handleStageChange(stage: number) {
		if (!editingSlotId || readOnly || lockStage) {
			return
		}

		const loadout = loadouts[editingSlotId]
		if (!loadout?.relicId) {
			return
		}

		const relic = getRelicById(loadout.relicId)
		if (!relic) {
			return
		}

		updateLoadouts({
			...loadouts,
			[editingSlotId]: {
				...loadout,
				stage: clampRelicAwakeningStage(stage, getRelicMaxAwakeningStage(relic.grade))
			}
		})
	}

	function handlePotentialChange(potentialIds: readonly string[]) {
		if (!editingSlotId || readOnly) {
			return
		}

		const loadout = loadouts[editingSlotId]
		if (!loadout?.relicId) {
			return
		}

		const relic = getRelicById(loadout.relicId)
		if (!relic) {
			return
		}

		updateLoadouts({
			...loadouts,
			[editingSlotId]: {
				...loadout,
				potentialIds: clampPotentialIds(potentialIds, relic.grade)
			}
		})
	}

	function getSlotView(slotId: string) {
		const loadout = loadouts[slotId] ?? EMPTY_LOADOUT
		const relic = loadout.relicId ? (getRelicById(loadout.relicId) ?? null) : null
		const effects = relic ? resolveRelicEffects(relic.id, loadout.stage) : null
		return { loadout, relic, effects }
	}

	return (
		<div
			className={cn(
				'grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]',
				className
			)}
		>
			<div className="flex flex-col gap-3">
				<div className="flex items-end justify-between gap-2">
					<h2 className="text-grayscale-900 font-semibold">{title}</h2>
					<p className="text-grayscale-600 text-sm tabular-nums">
						{equippedCount}/{RELIC_SETUP_SLOTS.length} 장착
					</p>
				</div>

				<div className="grid gap-2 sm:grid-cols-2">
					{RELIC_SETUP_SLOTS.map((slot) => {
						const { id, label } = slot
						const { loadout, relic, effects } = getSlotView(id)
						return (
							<RelicSlot
								key={id}
								label={label}
								relic={relic}
								stage={loadout.stage}
								potentialIds={loadout.potentialIds}
								resolvedEffects={effects}
								isEditing={!readOnly && editingSlotId === id}
								readOnly={readOnly}
								onOpen={readOnly ? undefined : () => setEditingSlotId(id)}
							/>
						)
					})}
				</div>
			</div>

			<RelicStatSummary loadouts={loadouts} />

			{!readOnly ? (
				<RelicSlotEditor
					open={editingSlotId !== null}
					onOpenChange={(open) => {
						if (!open) {
							setEditingSlotId(null)
						}
					}}
					slotLabel={editingSlot?.label ?? null}
					relic={editingRelic}
					stage={editingLoadout.stage}
					potentialIds={editingLoadout.potentialIds}
					excludedIds={excludedIds}
					allowedIds={allowedIds}
					lockStage={lockStage}
					onSelect={handleSelectRelic}
					onClear={handleClearSlot}
					onStageChange={handleStageChange}
					onPotentialChange={handlePotentialChange}
				/>
			) : null}
		</div>
	)
}

export default RelicSetupBoard
