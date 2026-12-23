import type { BossRaidEntry } from '@/features/tips/types/boss-raid.type'

import {
	BOSS_RAID_EQUIPMENT_IMAGE_SRC,
	BOSS_RAID_MEDAL_IMAGE_SRC,
	BOSS_RAID_SCROLL_TIER_IMAGE_SRC,
	COMMON_BOSS_RAID_MATERIALS
} from './boss-raid-entries-common.data'

/** 핑크빈 보스레이드 명중컷·보상 데이터 (easy/normal/hard/chaos/guild). */
const BOSS_RAID_ENTRIES_PINK_BEAN = [
	{
		boss: 'pinkBean',
		difficulty: 'easy',
		requiredHit: 360,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 120,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'high',
				maxLevel: 110,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 4
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'pinkBean',
		difficulty: 'normal',
		requiredHit: 450,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 130,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 120,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'pinkBean',
		difficulty: 'hard',
		requiredHit: 540,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'top',
				maxLevel: 130,
				name: '카오스 핑크빈 마크',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['카오스 핑크빈 마크'],
				ratePercent: 1
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'high',
				maxLevel: 130,
				name: '블랙빈 마크',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['블랙빈 마크'],
				ratePercent: 9
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 130,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배'],
				ratePercent: 15
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'pinkBean',
		difficulty: 'chaos',
		requiredHit: 630,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'top',
				maxLevel: 130,
				name: '카오스 핑크빈 마크',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['카오스 핑크빈 마크'],
				ratePercent: 5
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'high',
				maxLevel: 130,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배'],
				ratePercent: 20
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'pinkBean',
		difficulty: 'guild',
		requiredHit: 460,
		rewardMode: 'milestone',
		milestones: [
			{
				hpPercent: 10,
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 20,
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 120,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배']
			},
			{
				hpPercent: 30,
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 120,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배']
			},
			{
				hpPercent: 40,
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 50,
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'mid',
				quantity: 2,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid
			},
			{
				hpPercent: 60,
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 130,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배']
			},
			{
				hpPercent: 70,
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 130,
				name: '핑크빛 성배',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['핑크빛 성배']
			},
			{
				hpPercent: 80,
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 90,
				kind: 'scroll',
				scrollName: '핑크빈의 주문서',
				tier: 'mid',
				quantity: 2,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid
			},
			{
				hpPercent: 100,
				kind: 'medal',
				name: '핑크빈 슬레이어',
				imageSrc: BOSS_RAID_MEDAL_IMAGE_SRC['핑크빈 슬레이어']
			}
		]
	}
] as const satisfies readonly BossRaidEntry[]

export { BOSS_RAID_ENTRIES_PINK_BEAN }
