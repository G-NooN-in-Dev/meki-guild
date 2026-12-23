import type { BossRaidEntry } from '@/features/tips/types/boss-raid.type'

import {
	BOSS_RAID_EQUIPMENT_IMAGE_SRC,
	BOSS_RAID_SCROLL_TIER_IMAGE_SRC,
	COMMON_BOSS_RAID_MATERIALS
} from './boss-raid-entries-common.data'

/** 아카이럼 보스레이드 명중컷·보상 데이터 (easy/normal/hard). */
const BOSS_RAID_ENTRIES_ARKAIRUM = [
	{
		boss: 'arkairum',
		difficulty: 'easy',
		requiredHit: 380,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 125,
				name: '매커네이터 펜던트',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['매커네이터 펜던트'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 115,
				name: '매커네이터 펜던트',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['매커네이터 펜던트'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '아카이럼의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 4
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'arkairum',
		difficulty: 'normal',
		requiredHit: 470,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 135,
				name: '매커네이터 펜던트',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['매커네이터 펜던트'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 125,
				name: '매커네이터 펜던트',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['매커네이터 펜던트'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '아카이럼의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '아카이럼의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'arkairum',
		difficulty: 'hard',
		requiredHit: 560,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'high',
				maxLevel: 135,
				name: '도미네이터 펜던트',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['도미네이터 펜던트'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 135,
				name: '매커네이터 펜던트',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['매커네이터 펜던트'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '아카이럼의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '아카이럼의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	}
] as const satisfies readonly BossRaidEntry[]

export { BOSS_RAID_ENTRIES_ARKAIRUM }
