import { BOSS_RAID_ENTRIES } from '@/features/tips/lib/boss-raid/boss-raid-entries.data'
import type {
	BossRaidBonusOptionCountRates,
	BossRaidBoss,
	BossRaidDifficulty,
	BossRaidEntry,
	BossRaidEquipmentReward,
	BossRaidRewardGrade,
	BossRaidRewardTier
} from '@/features/tips/types/boss-raid.type'

/** 부가옵션 개수(0~4개) 확률 프로필 — 장비·등급·티어에서 재사용 */
const BONUS_OPTION_COUNT_RATES_30_40_30 = [30, 40, 30, 0, 0] as const satisfies BossRaidBonusOptionCountRates
const BONUS_OPTION_COUNT_RATES_30_35_25_10 = [30, 35, 25, 10, 0] as const satisfies BossRaidBonusOptionCountRates
const BONUS_OPTION_COUNT_RATES_0_30_40_30 = [0, 30, 40, 30, 0] as const satisfies BossRaidBonusOptionCountRates
const BONUS_OPTION_COUNT_RATES_0_30_35_25_10 = [0, 30, 35, 25, 10] as const satisfies BossRaidBonusOptionCountRates

/**
 * 장비 부가옵션 개수(0~4개) 확률(%) — 이름 × 등급 × 티어.
 * maxLevel과 무관. `reward.name`(string) 인덱싱을 위해 Record로 둔다. (`as const`면 키가 리터럴로 좁혀져 에러)
 */
const BOSS_RAID_BONUS_OPTION_COUNT_RATES: Record<
	string,
	Partial<Record<BossRaidRewardGrade, Partial<Record<BossRaidRewardTier, BossRaidBonusOptionCountRates>>>>
> = {
	'자쿰의 투구': {
		unique: {
			top: BONUS_OPTION_COUNT_RATES_30_40_30,
			high: BONUS_OPTION_COUNT_RATES_30_40_30
		},
		legendary: {
			low: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	},
	'카오스 자쿰의 투구': {
		legendary: {
			top: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	},
	'아쿠아틱 레터 눈장식': {
		unique: {
			top: BONUS_OPTION_COUNT_RATES_0_30_40_30,
			high: BONUS_OPTION_COUNT_RATES_0_30_40_30
		},
		legendary: {
			mid: BONUS_OPTION_COUNT_RATES_0_30_35_25_10,
			low: BONUS_OPTION_COUNT_RATES_0_30_35_25_10
		}
	},
	'데아 시두스 이어링': {
		legendary: {
			mid: BONUS_OPTION_COUNT_RATES_0_30_40_30,
			high: BONUS_OPTION_COUNT_RATES_0_30_40_30,
			top: BONUS_OPTION_COUNT_RATES_0_30_35_25_10
		},
		legendaryPlus: {
			low: BONUS_OPTION_COUNT_RATES_0_30_35_25_10
		}
	},
	'혼테일의 목걸이': {
		legendaryPlus: {
			low: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	},
	'카오스 혼테일의 목걸이': {
		legendaryPlus: {
			mid: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	},
	'핑크빛 성배': {
		legendary: {
			high: BONUS_OPTION_COUNT_RATES_0_30_40_30
		},
		legendaryPlus: {
			high: BONUS_OPTION_COUNT_RATES_0_30_35_25_10,
			mid: BONUS_OPTION_COUNT_RATES_0_30_35_25_10,
			low: BONUS_OPTION_COUNT_RATES_0_30_35_25_10
		}
	},
	'블랙빈 마크': {
		legendaryPlus: {
			high: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	},
	'카오스 핑크빈 마크': {
		legendaryPlus: {
			top: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	},
	'매커네이터 펜던트': {
		legendary: {
			top: BONUS_OPTION_COUNT_RATES_0_30_40_30
		},
		legendaryPlus: {
			low: BONUS_OPTION_COUNT_RATES_0_30_35_25_10,
			mid: BONUS_OPTION_COUNT_RATES_0_30_35_25_10
		}
	},
	'도미네이터 펜던트': {
		legendaryPlus: {
			high: BONUS_OPTION_COUNT_RATES_30_35_25_10
		}
	}
}

/** boss × difficulty 엔트리 조회 */
function getBossRaidEntry(boss: BossRaidBoss, difficulty: BossRaidDifficulty): BossRaidEntry | undefined {
	return BOSS_RAID_ENTRIES.find((entry) => entry.boss === boss && entry.difficulty === difficulty)
}

/** 명중컷 요약표용 — boss별 difficulty → requiredHit */
function getBossRaidRequiredHit(boss: BossRaidBoss, difficulty: BossRaidDifficulty): number | undefined {
	return getBossRaidEntry(boss, difficulty)?.requiredHit
}

/** 장비 부가옵션 개수 확률 — 이름 × 등급 × 티어 룩업 */
function getBossRaidBonusOptionCountRates(
	reward: Pick<BossRaidEquipmentReward, 'kind' | 'name' | 'grade' | 'tier'>
): BossRaidBonusOptionCountRates | undefined {
	if (reward.kind !== 'equipment') {
		return undefined
	}

	return BOSS_RAID_BONUS_OPTION_COUNT_RATES[reward.name]?.[reward.grade]?.[reward.tier]
}

export { getBossRaidBonusOptionCountRates, getBossRaidEntry, getBossRaidRequiredHit }
