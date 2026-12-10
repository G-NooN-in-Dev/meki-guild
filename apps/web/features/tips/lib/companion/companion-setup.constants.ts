import {
	ITEM_GRADE_BADGE_CLASS,
	ITEM_GRADE_ORDER,
	ITEM_GRADE_TAB_CLASS
} from '@/features/tips/lib/shared/item-grade.constants'
import type {
	CompanionGrade,
	CompanionLoadout,
	CompanionSetupSlot,
	CompanionSlotLoadout
} from '@/features/tips/types/companion.type'
import { GRADE_LABEL } from '@/libs/grade.constants'

import { COMPANIONS } from './companion-catalog.data'

/** UI·정렬용 등급 순서 — 공통 ITEM_GRADE_ORDER 재사용 */
export const COMPANION_GRADE_ORDER = ITEM_GRADE_ORDER

/** 등급 표시 라벨·차수 (동료만 차수 표기) */
export const COMPANION_GRADE_META = {
	legendary: {
		label: GRADE_LABEL.legendary,
		tierLabel: '4차'
	},
	unique: {
		label: GRADE_LABEL.unique,
		tierLabel: '3차'
	},
	epic: {
		label: GRADE_LABEL.epic,
		tierLabel: '2차'
	}
} as const satisfies Record<CompanionGrade, { label: string; tierLabel: string }>

/** 등급 Badge·탭 색상 — 공통 상수 재사용 */
export const COMPANION_GRADE_BADGE_CLASS = ITEM_GRADE_BADGE_CLASS
export const COMPANION_GRADE_TAB_CLASS = ITEM_GRADE_TAB_CLASS

/** 등급별 최대 레벨 */
export const COMPANION_GRADE_MAX_LEVEL = {
	legendary: 16,
	unique: 10,
	epic: 30
} as const satisfies Record<CompanionGrade, number>

/** 메인 1 + 서브 6 슬롯 정의 */
export const COMPANION_SETUP_SLOTS = [
	{ id: 'main', role: 'main', subIndex: null, label: '메인 동료' },
	{ id: 'sub-1', role: 'sub', subIndex: 1, label: '서브 동료 1' },
	{ id: 'sub-2', role: 'sub', subIndex: 2, label: '서브 동료 2' },
	{ id: 'sub-3', role: 'sub', subIndex: 3, label: '서브 동료 3' },
	{ id: 'sub-4', role: 'sub', subIndex: 4, label: '서브 동료 4' },
	{ id: 'sub-5', role: 'sub', subIndex: 5, label: '서브 동료 5' },
	{ id: 'sub-6', role: 'sub', subIndex: 6, label: '서브 동료 6' }
] as const satisfies readonly CompanionSetupSlot[]

/** 빈 세팅 보드 (슬롯별 null) */
function createEmptyCompanionLoadout(): CompanionLoadout {
	return Object.fromEntries(
		COMPANION_SETUP_SLOTS.map((slot) => [slot.id, { companionId: null, level: 1 } satisfies CompanionSlotLoadout])
	)
}

function getCompanionById(id: string) {
	return COMPANIONS.find((companion) => companion.id === id)
}

export { createEmptyCompanionLoadout, getCompanionById }
