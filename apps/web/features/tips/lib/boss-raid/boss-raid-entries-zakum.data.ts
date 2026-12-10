import type { BossRaidEntry } from '@/features/tips/types/boss-raid.type'

import {
	BOSS_RAID_EQUIPMENT_IMAGE_SRC,
	BOSS_RAID_MEDAL_IMAGE_SRC,
	BOSS_RAID_SCROLL_TIER_IMAGE_SRC,
	COMMON_BOSS_RAID_MATERIALS
} from './boss-raid-entries-common.data'

/** 자쿰 보스레이드 명중컷·보상 데이터 (easy/normal/hard/chaos/guild). */
const BOSS_RAID_ENTRIES_ZAKUM = [
	{
		boss: 'zakum',
		difficulty: 'easy',
		requiredHit: 110,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'unique',
				tier: 'top',
				maxLevel: 95,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구'],
				ratePercent: 1
			},
			{
				kind: 'equipment',
				grade: 'unique',
				tier: 'high',
				maxLevel: 80,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구'],
				ratePercent: 9
			},
			{
				kind: 'equipment',
				grade: 'unique',
				tier: 'high',
				maxLevel: 80,
				name: '아쿠아틱 레터 눈장식',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['아쿠아틱 레터 눈장식'],
				ratePercent: 15
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 4
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'zakum',
		difficulty: 'normal',
		requiredHit: 150,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'low',
				maxLevel: 110,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구'],
				ratePercent: 1
			},
			{
				kind: 'equipment',
				grade: 'unique',
				tier: 'top',
				maxLevel: 95,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구'],
				ratePercent: 9
			},
			{
				kind: 'equipment',
				grade: 'unique',
				tier: 'top',
				maxLevel: 95,
				name: '아쿠아틱 레터 눈장식',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['아쿠아틱 레터 눈장식'],
				ratePercent: 15
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'zakum',
		difficulty: 'hard',
		requiredHit: 230,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 110,
				name: '카오스 자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['카오스 자쿰의 투구'],
				ratePercent: 1
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'low',
				maxLevel: 110,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구'],
				ratePercent: 9
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'low',
				maxLevel: 110,
				name: '아쿠아틱 레터 눈장식',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['아쿠아틱 레터 눈장식'],
				ratePercent: 15
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'zakum',
		difficulty: 'chaos',
		requiredHit: 330,
		rewardMode: 'probability',
		rewards: [
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'top',
				maxLevel: 110,
				name: '카오스 자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['카오스 자쿰의 투구'],
				ratePercent: 5
			},
			{
				kind: 'equipment',
				grade: 'legendary',
				tier: 'mid',
				maxLevel: 110,
				name: '아쿠아틱 레터 눈장식',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['아쿠아틱 레터 눈장식'],
				ratePercent: 20
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'mid',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid,
				ratePercent: 1
			},
			{
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low,
				ratePercent: 3
			},
			...COMMON_BOSS_RAID_MATERIALS
		]
	},
	{
		boss: 'zakum',
		difficulty: 'guild',
		requiredHit: 190,
		rewardMode: 'milestone',
		milestones: [
			{
				hpPercent: 10,
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 20,
				kind: 'equipment',
				grade: 'unique',
				tier: 'top',
				maxLevel: 95,
				name: '아쿠아틱 레터 눈장식',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['아쿠아틱 레터 눈장식']
			},
			{
				hpPercent: 30,
				kind: 'equipment',
				grade: 'unique',
				tier: 'top',
				maxLevel: 95,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구']
			},
			{
				hpPercent: 40,
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 50,
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'mid',
				quantity: 2,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid
			},
			{
				hpPercent: 60,
				kind: 'equipment',
				grade: 'legendary',
				tier: 'low',
				maxLevel: 110,
				name: '아쿠아틱 레터 눈장식',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['아쿠아틱 레터 눈장식']
			},
			{
				hpPercent: 70,
				kind: 'equipment',
				grade: 'legendary',
				tier: 'low',
				maxLevel: 110,
				name: '자쿰의 투구',
				imageSrc: BOSS_RAID_EQUIPMENT_IMAGE_SRC['자쿰의 투구']
			},
			{
				hpPercent: 80,
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'low',
				quantity: 3,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.low
			},
			{
				hpPercent: 90,
				kind: 'scroll',
				scrollName: '자쿰의 주문서',
				tier: 'mid',
				quantity: 2,
				imageSrc: BOSS_RAID_SCROLL_TIER_IMAGE_SRC.mid
			},
			{
				hpPercent: 100,
				kind: 'medal',
				name: '팀플레이어 훈장',
				imageSrc: BOSS_RAID_MEDAL_IMAGE_SRC['팀플레이어 훈장']
			}
		]
	}
] as const satisfies readonly BossRaidEntry[]

export { BOSS_RAID_ENTRIES_ZAKUM }
