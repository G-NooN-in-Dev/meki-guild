import type { StageJourneyChapter } from '@/features/tips/types/stage-journey.type'

/** 용사의 발자취 챕터 목록 (20~29). */
const STAGE_JOURNEY_CHAPTERS_20S: readonly StageJourneyChapter[] = [
	{
		chapter: 20,
		name: '구미호',
		rewards: [
			{ itemId: 'journey-coin', amount: 12000 },
			{ itemId: 'starforce-scroll', amount: 20 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 200,
					rare: 400,
					epic: 800,
					unique: 1200,
					legendary: 3000,
					mystic: 9000,
					mysticPlus: 18000
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1000,
					rare: 2000,
					epic: 4000,
					unique: 6000,
					legendary: 15000,
					mystic: 45000,
					mysticPlus: 90000
				}
			},
			{
				label: '주 스탯',
				unit: 'flat',
				values: {
					normal: 17,
					rare: 34,
					epic: 68,
					unique: 100,
					legendary: 260,
					mystic: 510,
					mysticPlus: 770
				}
			}
		],
		special: { label: '주 스탯', value: 5, unit: 'percent' }
	},
	{
		chapter: 21,
		name: '선비귀신',
		rewards: [
			{ itemId: 'journey-coin', amount: 15000 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 230,
					rare: 460,
					epic: 920,
					unique: 1380,
					legendary: 3450,
					mystic: 10350,
					mysticPlus: 20700
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1150,
					rare: 2300,
					epic: 4600,
					unique: 6900,
					legendary: 17250,
					mystic: 51750,
					mysticPlus: 103500
				}
			},
			{
				label: '데미지',
				unit: 'percent',
				values: {
					normal: 0.8,
					rare: 1.6,
					epic: 3.2,
					unique: 4.8,
					legendary: 12,
					mystic: 24,
					mysticPlus: 30
				}
			}
		],
		special: { label: '보스 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 22,
		name: '데우',
		rewards: [
			{ itemId: 'journey-coin', amount: 19000 },
			{ itemId: 'additional-cube', amount: 5 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 260,
					rare: 520,
					epic: 1040,
					unique: 1560,
					legendary: 3900,
					mystic: 11700,
					mysticPlus: 23400
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1300,
					rare: 2600,
					epic: 5200,
					unique: 7800,
					legendary: 19500,
					mystic: 58500,
					mysticPlus: 117000
				}
			},
			{
				label: '최대 MP',
				unit: 'flat',
				values: {
					normal: 40,
					rare: 80,
					epic: 160,
					unique: 240,
					legendary: 600,
					mystic: 1200,
					mysticPlus: 1800
				}
			}
		],
		special: { label: '일반 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 23,
		name: '루루모',
		rewards: [
			{ itemId: 'journey-coin', amount: 24000 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 290,
					rare: 580,
					epic: 1160,
					unique: 1740,
					legendary: 4350,
					mystic: 13050,
					mysticPlus: 26100
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1450,
					rare: 2900,
					epic: 5800,
					unique: 8700,
					legendary: 21750,
					mystic: 65250,
					mysticPlus: 130500
				}
			},
			{
				label: '명중',
				unit: 'flat',
				values: {
					normal: 1,
					rare: 2,
					epic: 3,
					unique: 5,
					legendary: 7,
					mystic: 10,
					mysticPlus: 15
				}
			}
		],
		special: { label: '데미지', value: 20, unit: 'percent' }
	},
	{
		chapter: 24,
		name: '자동경비시스템',
		rewards: [
			{ itemId: 'journey-coin', amount: 30000 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 320,
					rare: 640,
					epic: 1280,
					unique: 1920,
					legendary: 4800,
					mystic: 14400,
					mysticPlus: 28800
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1600,
					rare: 3200,
					epic: 6400,
					unique: 9600,
					legendary: 24000,
					mystic: 72000,
					mysticPlus: 144000
				}
			},
			{
				label: '주 스탯',
				unit: 'flat',
				values: {
					normal: 19,
					rare: 38,
					epic: 76,
					unique: 110,
					legendary: 290,
					mystic: 570,
					mysticPlus: 860
				}
			}
		],
		special: { label: '최대 데미지 배율', value: 10, unit: 'percent' }
	},
	{
		chapter: 25,
		name: '그리프',
		rewards: [
			{ itemId: 'journey-coin', amount: 37000 },
			{ itemId: 'additional-cube', amount: 5 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 350,
					rare: 700,
					epic: 1400,
					unique: 2100,
					legendary: 5250,
					mystic: 15750,
					mysticPlus: 31500
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1750,
					rare: 3500,
					epic: 7000,
					unique: 10500,
					legendary: 26250,
					mystic: 78750,
					mysticPlus: 157500
				}
			},
			{
				label: '보스 몬스터 데미지',
				unit: 'percent',
				values: {
					normal: 0.4,
					rare: 0.8,
					epic: 1.6,
					unique: 2.4,
					legendary: 6,
					mystic: 12,
					mysticPlus: 18
				}
			}
		],
		special: { label: '경험치 획득량', value: 7, unit: 'percent' }
	},
	{
		chapter: 26,
		name: '레비아탄',
		rewards: [
			{ itemId: 'journey-coin', amount: 44000 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 380,
					rare: 760,
					epic: 1520,
					unique: 2280,
					legendary: 5700,
					mystic: 17100,
					mysticPlus: 34200
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 1900,
					rare: 3800,
					epic: 7600,
					unique: 11400,
					legendary: 28500,
					mystic: 85500,
					mysticPlus: 171000
				}
			},
			{
				label: '방어력',
				unit: 'flat',
				values: {
					normal: 90,
					rare: 180,
					epic: 360,
					unique: 540,
					legendary: 1350,
					mystic: 2700,
					mysticPlus: 4050
				}
			}
		],
		special: { label: '일반 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 27,
		name: '태륜',
		rewards: [
			{ itemId: 'journey-coin', amount: 53000 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 410,
					rare: 820,
					epic: 1640,
					unique: 2460,
					legendary: 6150,
					mystic: 18450,
					mysticPlus: 36900
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2050,
					rare: 4100,
					epic: 8200,
					unique: 12300,
					legendary: 30750,
					mystic: 92250,
					mysticPlus: 184500
				}
			},
			{
				label: '주 스탯',
				unit: 'flat',
				values: {
					normal: 22,
					rare: 44,
					epic: 88,
					unique: 130,
					legendary: 330,
					mystic: 660,
					mysticPlus: 990
				}
			}
		],
		special: { label: '주 스탯', value: 5, unit: 'percent' }
	},
	{
		chapter: 28,
		name: '거대 도라지',
		rewards: [
			{ itemId: 'journey-coin', amount: 63000 },
			{ itemId: 'additional-cube', amount: 5 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 440,
					rare: 880,
					epic: 1760,
					unique: 2640,
					legendary: 6600,
					mystic: 19800,
					mysticPlus: 39600
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2200,
					rare: 4400,
					epic: 8800,
					unique: 13200,
					legendary: 33000,
					mystic: 99000,
					mysticPlus: 198000
				}
			},
			{
				label: '명중',
				unit: 'flat',
				values: {
					normal: 1,
					rare: 2,
					epic: 3,
					unique: 5,
					legendary: 7,
					mystic: 10,
					mysticPlus: 15
				}
			}
		],
		special: { label: '최대 데미지 배율', value: 10, unit: 'percent' }
	},
	{
		chapter: 29,
		name: '요괴선사',
		rewards: [
			{ itemId: 'journey-coin', amount: 74000 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 470,
					rare: 940,
					epic: 1880,
					unique: 2820,
					legendary: 7050,
					mystic: 21150,
					mysticPlus: 42300
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2350,
					rare: 4700,
					epic: 9400,
					unique: 14100,
					legendary: 35250,
					mystic: 105750,
					mysticPlus: 211500
				}
			},
			{
				label: '데미지',
				unit: 'percent',
				values: {
					normal: 0.8,
					rare: 1.6,
					epic: 3.2,
					unique: 4.8,
					legendary: 12,
					mystic: 24,
					mysticPlus: 36
				}
			}
		],
		special: { label: '최소 데미지 배율', value: 10, unit: 'percent' }
	}
]

export { STAGE_JOURNEY_CHAPTERS_20S }
