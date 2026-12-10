import type {
	CompanionEquipEffect,
	CompanionEquipEffectUnit,
	CompanionGrade
} from '@/features/tips/types/companion.type'

import { COMPANION_EQUIP_EFFECT_BASE_BY_JOB } from './companion-catalog.data'

/**
 * 레전더리 1레벨 대비 등급별 1레벨 수치 배율.
 * 유니크·에픽으로 갈수록 절반씩 줄어듭니다. (1 → 0.5 → 0.25)
 */
const COMPANION_GRADE_LEVEL1_MULTIPLIER = {
	legendary: 1,
	unique: 0.5,
	epic: 0.25
} as const satisfies Record<CompanionGrade, number>

/**
 * 레벨당 상승률 (해당 등급 1레벨 수치 대비).
 * 실측: 레전더리/에픽 10%, 유니크 11%.
 */
const COMPANION_GRADE_LEVEL_GROWTH_RATE = {
	legendary: 0.1,
	unique: 0.11,
	epic: 0.1
} as const satisfies Record<CompanionGrade, number>

/** 등급별 최대 레벨 */
const COMPANION_GRADE_MAX_LEVEL = {
	legendary: 16,
	unique: 10,
	epic: 30
} as const satisfies Record<CompanionGrade, number>

/** 게임 표시와 맞추기: %는 소수 1자리, 절대값은 정수 */
function roundEquipEffectValue(value: number, unit: CompanionEquipEffectUnit) {
	if (unit === 'percent') {
		return Math.round(value * 10) / 10
	}

	return Math.round(value)
}

function formatEquipEffectValue(value: number, unit: CompanionEquipEffectUnit) {
	const rounded = roundEquipEffectValue(value, unit)
	return unit === 'percent' ? `+${rounded}%` : `+${rounded}`
}

/** 등급 최대 레벨 안으로 레벨을 보정합니다. */
function clampCompanionLevel(grade: CompanionGrade, level: number) {
	const maxLevel = COMPANION_GRADE_MAX_LEVEL[grade]
	return Math.min(maxLevel, Math.max(1, Math.floor(level)))
}

/**
 * 장착 효과 계산.
 * 수치 = 등급1레벨값 × (1 + (레벨-1) × 등급상승률)
 */
function resolveEquipEffects(job: string, grade: CompanionGrade, level: number): readonly CompanionEquipEffect[] {
	const base = COMPANION_EQUIP_EFFECT_BASE_BY_JOB[job as keyof typeof COMPANION_EQUIP_EFFECT_BASE_BY_JOB]

	if (!base) {
		return [
			{
				label: '장착 효과',
				value: 0,
				unit: 'flat',
				displayText: '장착 효과 — 수치 입력 예정'
			}
		]
	}

	const safeLevel = clampCompanionLevel(grade, level)
	const level1Value = base.legendaryLevel1Value * COMPANION_GRADE_LEVEL1_MULTIPLIER[grade]
	const rawValue = level1Value * (1 + (safeLevel - 1) * COMPANION_GRADE_LEVEL_GROWTH_RATE[grade])
	const value = roundEquipEffectValue(rawValue, base.unit)

	return [
		{
			label: base.label,
			value,
			unit: base.unit,
			displayText: `${base.label} ${formatEquipEffectValue(value, base.unit)}`
		}
	]
}

/**
 * 같은 효과 라벨끼리 수치를 합산해 최종 목록을 만듭니다.
 * (예: 히어로+히어로 다른 등급이 둘 다 있으면 최대 데미지 배율을 합침)
 */
function aggregateEquipEffects(effects: readonly CompanionEquipEffect[]): readonly CompanionEquipEffect[] {
	const totals = new Map<string, { label: string; value: number; unit: CompanionEquipEffectUnit }>()

	for (const effect of effects) {
		const existing = totals.get(effect.label)
		if (existing) {
			existing.value += effect.value
			continue
		}

		totals.set(effect.label, {
			label: effect.label,
			value: effect.value,
			unit: effect.unit
		})
	}

	return [...totals.values()].map((entry) => {
		const value = roundEquipEffectValue(entry.value, entry.unit)
		return {
			label: entry.label,
			value,
			unit: entry.unit,
			displayText: `${entry.label} ${formatEquipEffectValue(value, entry.unit)}`
		}
	})
}

export { aggregateEquipEffects, clampCompanionLevel, resolveEquipEffects, roundEquipEffectValue }
