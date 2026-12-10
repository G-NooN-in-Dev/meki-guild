import type { BossRaidEntry } from '@/features/tips/types/boss-raid.type'

import {
	BOSS_RAID_EQUIPMENT_IMAGE_SRC,
	BOSS_RAID_MEDAL_IMAGE_SRC,
	BOSS_RAID_SCROLL_TIER_IMAGE_SRC,
	COMMON_BOSS_RAID_MATERIALS
} from './boss-raid-entries-common.data'

/** 혼테일 보스레이드 명중컷·보상 데이터 (easy/normal/hard/chaos/guild). */
const BOSS_RAID_ENTRIES_HORNTAIL = [
	{
		boss: 'horntail',
		difficulty: 'easy',
		requiredHit: 240,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'high',
				maxLevel: 115,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'mid',
				maxLevel: 105,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 4
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'horntail',
		difficulty: 'normal',
		requiredHit: 330,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 125,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링'],
				ratePercent: 2
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'high',
				maxLevel: 115,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링'],
				ratePercent: 23
			},
			{
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'horntail',
		difficulty: 'hard',
		requiredHit: 420,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 125,
				name: '카오스 혼테일의 목걸이',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['카오스 혼테일의 목걸이'],
				ratePercent: 1
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 125,
				name: '혼테일의 목걸이',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['혼테일의 목걸이'],
				ratePercent: 9
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 125,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링'],
				ratePercent: 15
			},
			{
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'horntail',
		difficulty: 'chaos',
		requiredHit: 510,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'mid',
				maxLevel: 125,
				name: '카오스 혼테일의 목걸이',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['카오스 혼테일의 목걸이'],
				ratePercent: 5
			},
			{
				kind: 'equipment',
				grade: 'legendaryPlus',
				tier: 'low',
				maxLevel: 125,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링'],
				ratePercent: 20
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'horntail',
		difficulty: 'guild',
		requiredHit: 340,
		rewardMode: 'milestone',
		milestones: [
			{
				hpPercent: 10,
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 20,
				kind: 'equipment',
				grade: 'legendary',
				tier: 'high',
				maxLevel: 115,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링']
			},
			{
				hpPercent: 30,
				kind: 'equipment',
				grade: 'legendary',
				tier: 'high',
				maxLevel: 115,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링']
			},
			{
				hpPercent: 40,
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 50,
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'mid',
				quantity: 2,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid
			},
			{
				hpPercent: 60,
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 125,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링']
			},
			{
				hpPercent: 70,
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 125,
				name: '데아 시두스 이어링',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['데아 시두스 이어링']
			},
			{
				hpPercent: 80,
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 90,
				kind: 'scroll',
				scrollName: '혼테일의 주문서',
				tier: 'mid',
				quantity: 2,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid
			},
			{
				hpPercent: 100,
				kind: 'medal',
				name: '혼테일 원정대 훈장',
				imageSrc: BOSS_RAID_MEDAL_IMAGE_SRC['혼테일 원정대 훈장']
			}
		]
	}
] as const satisfies readonly BossRaidEntry[]

export { BOSS_RAID_ENTRIES_HORNTAIL }
