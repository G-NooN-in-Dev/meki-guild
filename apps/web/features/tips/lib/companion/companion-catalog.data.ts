import { ITEM_GRADE_ORDER } from '@/features/tips/lib/shared/item-grade.constants'
import type { Companion, CompanionEquipEffectBase, CompanionGrade } from '@/features/tips/types/companion.type'
import { getJobPortraitSrc } from '@/libs/job-portrait.constants'

/**
 * 직업별 장착 효과 — 레전더리 1레벨 기준.
 * 아이콘이 아직 없는 직업은 getJobPortraitSrc 매핑에 없으면 플레이스홀더로 표시됩니다.
 */
export const COMPANION_EQUIP_EFFECT_BASE_BY_JOB = {
	히어로: { label: '최대 데미지 배율', legendaryLevel1Value: 20, unit: 'percent' },
	다크나이트: { label: '명중', legendaryLevel1Value: 24, unit: 'flat' },
	팔라딘: { label: '기본 공격 데미지', legendaryLevel1Value: 8, unit: 'percent' },
	불독: { label: '크리티컬 확률', legendaryLevel1Value: 12, unit: 'percent' },
	비숍: { label: '스킬 데미지', legendaryLevel1Value: 8, unit: 'percent' },
	썬콜: { label: '일반 몬스터 데미지', legendaryLevel1Value: 20, unit: 'percent' },
	보우마스터: { label: '공격 속도', legendaryLevel1Value: 20, unit: 'percent' },
	신궁: { label: '상태이상 데미지', legendaryLevel1Value: 32, unit: 'percent' },
	나이트로드: { label: '보스 몬스터 데미지', legendaryLevel1Value: 20, unit: 'percent' },
	섀도어: { label: '최소 데미지 배율', legendaryLevel1Value: 20, unit: 'percent' },
	바이퍼: { label: '주 스탯', legendaryLevel1Value: 12, unit: 'percent' },
	캡틴: { label: '크리티컬 데미지', legendaryLevel1Value: 12, unit: 'percent' },
	소울마스터: { label: '기본 공격 데미지', legendaryLevel1Value: 8, unit: 'percent' },
	플레임위자드: { label: '스킬 데미지', legendaryLevel1Value: 8, unit: 'percent' },
	윈드브레이커: { label: '보스 몬스터 데미지', legendaryLevel1Value: 20, unit: 'percent' },
	나이트워커: { label: '명중', legendaryLevel1Value: 24, unit: 'flat' }
} as const satisfies Record<string, CompanionEquipEffectBase>

/**
 * 동료 선택·보유 UI 직업 배치 순서.
 * 길드 직업 분포(JOBS_BY_CLASS_LINE)와 별도로 둡니다.
 */
const COMPANION_JOB_ORDER = [
	'히어로',
	'다크나이트',
	'팔라딘',
	'썬콜',
	'불독',
	'비숍',
	'보우마스터',
	'신궁',
	'나이트로드',
	'섀도어',
	'바이퍼',
	'캡틴',
	'소울마스터',
	'플레임위자드',
	'윈드브레이커',
	'나이트워커'
] as const satisfies readonly string[]

/**
 * 아직 출시되지 않아 동료 정보가 없는 직업.
 * 출시 후 COMPANION_EQUIP_EFFECT_BASE_BY_JOB에 수치를 넣고 여기서 제거합니다.
 */
const UNRELEASED_COMPANION_JOBS = [] as const

const UNRELEASED_COMPANION_JOB_SET = new Set<string>(UNRELEASED_COMPANION_JOBS)

/** 출시된 직업만 동료 선택에 노출합니다. */
export const COMPANION_JOBS = COMPANION_JOB_ORDER.filter((job) => !UNRELEASED_COMPANION_JOB_SET.has(job))

/** UI·정렬용 등급 순서 — 공통 ITEM_GRADE_ORDER 재사용 */
const COMPANION_GRADE_ORDER = ITEM_GRADE_ORDER

/** 동료 UI용 직업 초상화 — 길드와 동일한 경로를 씁니다. */
function getCompanionImageSrc(job: string) {
	return getJobPortraitSrc(job)
}

/** 직업 × 등급 조합으로 동료 카탈로그를 만듭니다. */
function createCompanion(job: string, grade: CompanionGrade): Companion {
	return {
		id: `${grade}-${job}`,
		name: job,
		job,
		grade,
		imageSrc: getCompanionImageSrc(job)
	}
}

export const COMPANIONS: readonly Companion[] = COMPANION_JOBS.flatMap((job) =>
	COMPANION_GRADE_ORDER.map((grade) => createCompanion(job, grade))
)

export { getCompanionImageSrc }
