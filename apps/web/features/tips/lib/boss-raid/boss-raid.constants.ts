import { CONTENT_DIFFICULTIES } from '@/features/tips/lib/content-stage-cut/content-stage-cut.constants'
import type {
	BossRaidBoss,
	BossRaidDifficulty,
	BossRaidMilestone,
	BossRaidReward,
	BossRaidRewardGrade,
	BossRaidRewardTier
} from '@/features/tips/types/boss-raid.type'
import { GRADE_LABEL } from '@/libs/grade.constants'
import { formatLocaleNumber } from '@/utils/format-korean-number'

/** 보스레이드 난이도 — 일반 4단계 + 길드레이드 */
export const BOSS_RAID_DIFFICULTIES = [
	...CONTENT_DIFFICULTIES,
	{
		key: 'guild',
		label: '길드레이드',
		chipClassName:
			'bg-pastel-blue-200 text-pastel-blue-900 dark:bg-card dark:bg-linear-to-r dark:from-pastel-blue-500/45 dark:to-pastel-blue-500/45 dark:text-grayscale-900'
	}
] as const satisfies readonly { key: BossRaidDifficulty; label: string; chipClassName: string }[]

/** 보스 표시 메타 */
export const BOSS_RAID_BOSS_ORDER = [
	'zakum',
	'horntail',
	'pinkBean',
	'arkairum'
] as const satisfies readonly BossRaidBoss[]

/**
 * 보스 표시 메타.
 * defense는 난이도와 무관하게 보스마다 고정입니다.
 * imageWidth/Height는 원본 GIF 픽셀이며, 화면 크기는 보상 카드에서 CSS로 맞춥니다.
 */
export const BOSS_RAID_BOSS_META = {
	zakum: { label: '자쿰', defense: 60000, imageSrc: '/monsters/zakum.gif', imageWidth: 400, imageHeight: 249 },
	horntail: {
		label: '혼테일',
		defense: 100000,
		imageSrc: '/monsters/horntail.gif',
		imageWidth: 400,
		imageHeight: 354
	},
	pinkBean: {
		label: '핑크빈',
		defense: 20000,
		imageSrc: '/monsters/pink-bean.gif',
		imageWidth: 400,
		imageHeight: 319
	},
	arkairum: {
		label: '아카이럼',
		defense: 30000,
		imageSrc: '/monsters/arkairum.gif',
		imageWidth: 202,
		imageHeight: 268
	}
} as const satisfies Record<
	BossRaidBoss,
	{ label: string; defense: number; imageSrc: string; imageWidth: number; imageHeight: number }
>

/** 장비 등급 Badge. 라벨만 공통 표기를 쓰고, 색은 이 표 전용 톤을 유지합니다. */
export const BOSS_RAID_REWARD_GRADE_META = {
	unique: {
		label: GRADE_LABEL.unique,
		badgeClassName: 'border-transparent bg-pastel-yellow-100 dark:bg-pastel-yellow-200 text-pastel-yellow-800'
	},
	legendary: {
		label: GRADE_LABEL.legendary,
		badgeClassName: 'border-transparent bg-pastel-green-100 dark:bg-pastel-green-200 text-pastel-green-800'
	},
	legendaryPlus: {
		label: GRADE_LABEL.legendaryPlus,
		badgeClassName: 'border-transparent bg-pastel-green-300 text-pastel-green-900'
	}
} as const satisfies Record<BossRaidRewardGrade, { label: string; badgeClassName: string }>

/** 장비 티어 라벨 */
export const BOSS_RAID_REWARD_TIER_LABELS = {
	top: '최상급',
	high: '상급',
	mid: '중급',
	low: '하급'
} as const satisfies Record<BossRaidRewardTier, string>

/** 장비·주문서 vs 재화·재료로 나누고 각각 정렬 */
function partitionBossRaidRewards(rewards: readonly BossRaidReward[]) {
	const primary = rewards
		.filter((reward) => reward.kind === 'equipment' || reward.kind === 'scroll')
		.sort((left, right) => left.ratePercent - right.ratePercent)
	const materials = rewards
		.filter((reward) => reward.kind === 'material')
		.sort((left, right) => right.ratePercent - left.ratePercent)

	return { primary, materials }
}

/**
 * 버닝 이벤트 — 장비/주문서 확률 2배, 남은 비율을 기타 재화가 기존 비중대로 나눔.
 * 총합은 100%를 넘지 않는다.
 */
function applyBossRaidBurningRates(rewards: readonly BossRaidReward[]): BossRaidReward[] {
	const primary = rewards.filter((reward) => reward.kind === 'equipment' || reward.kind === 'scroll')
	const materials = rewards.filter((reward) => reward.kind === 'material')

	const burnedPrimary = primary.map((reward) => ({
		...reward,
		ratePercent: reward.ratePercent * 2
	}))
	const primarySum = burnedPrimary.reduce((sum, reward) => sum + reward.ratePercent, 0)
	const remaining = Math.max(0, 100 - primarySum)
	const materialBaseSum = materials.reduce((sum, reward) => sum + reward.ratePercent, 0)

	const burnedMaterials = materials.map((reward) => ({
		...reward,
		ratePercent: materialBaseSum === 0 ? 0 : (reward.ratePercent / materialBaseSum) * remaining
	}))

	return [...burnedPrimary, ...burnedMaterials]
}

/** 확률(%) 표시 — 소수점은 반올림해 정수로 표시 (모바일 셀 너비) */
function formatBossRaidRatePercent(value: number) {
	return `${Math.round(value)}%`
}

/** 보상 이름 */
function formatBossRaidRewardName(reward: BossRaidReward): string {
	if (reward.kind === 'scroll') {
		return `${reward.scrollName} (${BOSS_RAID_REWARD_TIER_LABELS[reward.tier]})`
	}

	return reward.name
}

/** 재화·재료 부가정보 - 수량 */
function getBossRaidMaterialQuantity(reward: BossRaidReward): string | undefined {
	if (reward.kind !== 'material') {
		return undefined
	}

	return formatLocaleNumber(reward.quantity)
}

/** 장비 부가정보 - 최대 레벨 */
function getBossRaidEquipmentMaxLevel(reward: BossRaidReward): string | undefined {
	if (reward.kind !== 'equipment') {
		return undefined
	}

	return formatLocaleNumber(reward.maxLevel)
}

/** 난이도 라벨 조회 */
function getBossRaidDifficultyLabel(difficulty: BossRaidDifficulty): string {
	return BOSS_RAID_DIFFICULTIES.find((item) => item.key === difficulty)?.label ?? difficulty
}

/** 길드레이드 마일스톤 보상 이름 */
function formatBossRaidMilestoneRewardName(milestone: BossRaidMilestone): string {
	if (milestone.kind === 'scroll') {
		return `${milestone.scrollName} (${BOSS_RAID_REWARD_TIER_LABELS[milestone.tier]}) ${formatLocaleNumber(milestone.quantity)}개`
	}

	return milestone.name
}

/** 길드레이드 마일스톤 장비 최대 레벨 */
function getBossRaidMilestoneEquipmentMaxLevel(milestone: BossRaidMilestone): string | undefined {
	if (milestone.kind !== 'equipment') {
		return undefined
	}

	return formatLocaleNumber(milestone.maxLevel)
}

export {
	applyBossRaidBurningRates,
	formatBossRaidMilestoneRewardName,
	formatBossRaidRatePercent,
	formatBossRaidRewardName,
	getBossRaidDifficultyLabel,
	getBossRaidEquipmentMaxLevel,
	getBossRaidMaterialQuantity,
	getBossRaidMilestoneEquipmentMaxLevel,
	partitionBossRaidRewards
}
