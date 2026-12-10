import { Badge } from '@shared/ui/badge'

import RelicAwakeningStars from '@/features/tips/components/relic/relic-awakening-stars'
import {
	aggregateRelicStats,
	getRelicActivationCondition,
	getRelicById,
	RELIC_SETUP_SLOTS,
	resolveRelicEffects
} from '@/features/tips/lib/relic/relic.constants'
import { getRelicPotentialOptionById, resolvePotentialStats } from '@/features/tips/lib/relic/relic-potential.constants'
import type { RelicLoadout } from '@/features/tips/types/relic.type'

type RelicStatSummaryProps = {
	loadouts: RelicLoadout
}

/** 장착된 유물의 효과 합산·콘텐츠 발동 조건·유물별 효과를 보여주는 사이드 패널 */
function RelicStatSummary({ loadouts }: RelicStatSummaryProps) {
	/** 유물 기본 효과 + 잠재옵션을 라벨·스코프별로 합산 */
	const aggregatedStats = (() => {
		const stats = RELIC_SETUP_SLOTS.flatMap((slot) => {
			const loadout = loadouts[slot.id]
			if (!loadout?.relicId) {
				return []
			}

			const effects = resolveRelicEffects(loadout.relicId, loadout.stage)
			const potentialStats = resolvePotentialStats(loadout.potentialIds)
			return [...(effects?.stats ?? []), ...potentialStats]
		})

		return aggregateRelicStats(stats)
	})()

	const activeConditions = (() => {
		const set = new Set<string>()
		for (const slot of RELIC_SETUP_SLOTS) {
			const relicId = loadouts[slot.id]?.relicId
			if (!relicId) {
				continue
			}
			const condition = getRelicActivationCondition(relicId)
			if (condition) {
				set.add(condition)
			}
		}
		return [...set]
	})()

	const equippedCount = RELIC_SETUP_SLOTS.filter((slot) => Boolean(loadouts[slot.id]?.relicId)).length

	function getSlotView(slotId: string) {
		const loadout = loadouts[slotId] ?? { relicId: null, stage: 0, potentialIds: [] }
		const relic = loadout.relicId ? (getRelicById(loadout.relicId) ?? null) : null
		const effects = relic ? resolveRelicEffects(relic.id, loadout.stage) : null
		return { loadout, relic, effects }
	}

	return (
		<aside className="border-grayscale-200 bg-card shadow-soft rounded-xl border p-4 lg:sticky lg:top-24">
			<h2 className="text-grayscale-900 font-semibold">장착 효과 합산</h2>
			<p className="text-grayscale-500 mt-0.5 text-sm">유물 효과 + 잠재옵션 합친 수치</p>

			{aggregatedStats.length > 0 ? (
				<ul className="mt-4 space-y-2">
					{aggregatedStats.map((stat) => {
						const { label, value, unit, scope } = stat
						const rowKey = `${label}::${scope ?? 'always'}::${unit}`
						return (
							<li
								key={rowKey}
								className="border-grayscale-100 flex items-baseline justify-between gap-3 border-b pb-2 last:border-0 last:pb-0"
							>
								<span className="text-grayscale-600 min-w-0 text-sm">
									{label}
									{scope ? <span className="text-grayscale-400 block text-xs">{scope}</span> : null}
								</span>
								<span className="text-grayscale-900 shrink-0 text-sm font-semibold tabular-nums">
									{unit === 'percent' ? `+${value}%` : `+${value}`}
								</span>
							</li>
						)
					})}
				</ul>
			) : (
				<p className="text-grayscale-400 mt-4 text-sm">슬롯에 유물을 장착하면 여기에 합산됩니다.</p>
			)}

			{activeConditions.length > 0 ? (
				<div className="border-grayscale-100 mt-4 border-t pt-3">
					<p className="text-grayscale-500 text-xs font-medium">콘텐츠 발동 조건</p>
					<div className="mt-2 flex flex-wrap gap-1.5">
						{activeConditions.map((condition) => (
							<Badge key={condition} variant="outline" className="text-xs">
								{condition}
							</Badge>
						))}
					</div>
				</div>
			) : null}

			{equippedCount > 0 ? (
				<div className="border-grayscale-100 mt-4 border-t pt-3">
					<p className="text-grayscale-500 text-xs font-medium">유물별 효과</p>
					<ul className="mt-2 space-y-3">
						{RELIC_SETUP_SLOTS.map((slot) => {
							const { loadout, relic, effects } = getSlotView(slot.id)
							if (!relic || !effects) {
								return null
							}

							return (
								<li key={slot.id}>
									<p className="text-grayscale-900 flex items-center gap-1.5 text-xs font-semibold">
										{relic.name}
										<RelicAwakeningStars stage={loadout.stage} />
									</p>
									<ul className="text-grayscale-600 mt-1 list-inside list-disc text-xs">
										{effects.lines.map((line) => (
											<li key={`${slot.id}-${line}`}>{line}</li>
										))}
										{loadout.potentialIds.map((id, index) => {
											const option = getRelicPotentialOptionById(id)
											if (!option) {
												return null
											}
											return <li key={`${slot.id}-potential-${id}-${index}`}>잠재: {option.displayText}</li>
										})}
									</ul>
								</li>
							)
						})}
					</ul>
				</div>
			) : null}
		</aside>
	)
}

export { RelicStatSummary }
export type { RelicStatSummaryProps }
