import type { StageJourneyChapter } from '@/features/tips/types/stage-journey.type'

/** 용사의 발자취 챕터 목록 (30~39). */
const STAGE_JOURNEY_CHAPTERS_30S: readonly StageJourneyChapter[] = [
	{
		chapter: 30,
		name: '흰털 대장 원숭이',
		rewards: [
			{ itemId: 'journey-coin', amount: 88000 },
			{ itemId: 'miracle-cube', amount: 10 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 500,
					rare: 1000,
					epic: 2000,
					unique: 3000,
					legendary: 7500,
					mystic: 22500,
					mysticPlus: 45000
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2500,
					rare: 5000,
					epic: 10000,
					unique: 15000,
					legendary: 37500,
					mystic: 112500,
					mysticPlus: 225000
				}
			},
			{
				label: '일반 몬스터 데미지',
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
		special: { label: '최종 데미지', value: 2.5, unit: 'percent' }
	},
	{
		chapter: 31,
		name: '라바나',
		rewards: [
			{ itemId: 'journey-coin', amount: 105000 },
			{ itemId: 'additional-cube', amount: 5 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 530,
					rare: 1060,
					epic: 2120,
					unique: 3180,
					legendary: 7950,
					mystic: 23850,
					mysticPlus: 47700
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2650,
					rare: 5300,
					epic: 10600,
					unique: 15900,
					legendary: 39750,
					mystic: 119250,
					mysticPlus: 238500
				}
			},
			{
				label: '주 스탯',
				unit: 'flat',
				values: {
					normal: 24,
					rare: 48,
					epic: 96,
					unique: 140,
					legendary: 360,
					mystic: 720,
					mysticPlus: 1100
				}
			}
		],
		special: { label: '주 스탯', value: 5, unit: 'percent' }
	},
	{
		chapter: 32,
		name: '도도',
		rewards: [
			{ itemId: 'journey-coin', amount: 125000 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 560,
					rare: 1120,
					epic: 2240,
					unique: 3360,
					legendary: 8400,
					mystic: 25200,
					mysticPlus: 50400
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2800,
					rare: 5600,
					epic: 11200,
					unique: 16800,
					legendary: 42000,
					mystic: 126000,
					mysticPlus: 252000
				}
			},
			{
				label: '경험치 획득량',
				unit: 'percent',
				values: {
					normal: 1,
					rare: 2,
					epic: 3,
					unique: 5,
					legendary: 7,
					mystic: 10,
					mysticPlus: 12
				}
			}
		],
		special: { label: '보스 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 33,
		name: '릴리노흐',
		rewards: [
			{ itemId: 'journey-coin', amount: 148000 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 590,
					rare: 1180,
					epic: 2360,
					unique: 3540,
					legendary: 8850,
					mystic: 26550,
					mysticPlus: 53100
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 2950,
					rare: 5900,
					epic: 11800,
					unique: 17700,
					legendary: 44250,
					mystic: 132750,
					mysticPlus: 265500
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
	},
	{
		chapter: 34,
		name: '라이카',
		rewards: [
			{ itemId: 'journey-coin', amount: 173000 },
			{ itemId: 'additional-cube', amount: 5 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 620,
					rare: 1240,
					epic: 2480,
					unique: 3720,
					legendary: 9300,
					mystic: 27900,
					mysticPlus: 55800
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 3100,
					rare: 6200,
					epic: 12400,
					unique: 18600,
					legendary: 46500,
					mystic: 139500,
					mysticPlus: 279000
				}
			},
			{
				label: '메소 획득량',
				unit: 'percent',
				values: {
					normal: 1,
					rare: 2,
					epic: 3,
					unique: 5,
					legendary: 7,
					mystic: 10,
					mysticPlus: 12
				}
			}
		],
		special: { label: '최대 데미지 배율', value: 10, unit: 'percent' }
	},
	{
		chapter: 35,
		name: '붉은 성채의 간수',
		rewards: [
			{ itemId: 'journey-coin', amount: 200000 },
			{ itemId: 'starforce-scroll', amount: 20 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 650,
					rare: 1300,
					epic: 2600,
					unique: 3900,
					legendary: 9750,
					mystic: 29250,
					mysticPlus: 58500
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 3250,
					rare: 6500,
					epic: 13000,
					unique: 19500,
					legendary: 48750,
					mystic: 146250,
					mysticPlus: 292500
				}
			},
			{
				label: '최종 데미지',
				unit: 'percent',
				values: {
					normal: 0.1,
					rare: 0.2,
					epic: 0.4,
					unique: 0.6,
					legendary: 1.5,
					mystic: 3,
					mysticPlus: 4.5
				}
			}
		],
		special: { label: '크리티컬 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 36,
		name: '마스터 레드너그',
		rewards: [
			{ itemId: 'journey-coin', amount: 231000 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 680,
					rare: 1360,
					epic: 2720,
					unique: 4080,
					legendary: 10200,
					mystic: 30600,
					mysticPlus: 61200
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 3400,
					rare: 6800,
					epic: 13600,
					unique: 20400,
					legendary: 51000,
					mystic: 153000,
					mysticPlus: 306000
				}
			},
			{
				label: '주 스탯',
				unit: 'flat',
				values: {
					normal: 27,
					rare: 54,
					epic: 110,
					unique: 160,
					legendary: 410,
					mystic: 810,
					mysticPlus: 1200
				}
			}
		],
		special: { label: '보스 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 37,
		name: '락 스피릿',
		rewards: [
			{ itemId: 'journey-coin', amount: 264000 },
			{ itemId: 'additional-cube', amount: 5 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 710,
					rare: 1420,
					epic: 2840,
					unique: 4260,
					legendary: 10650,
					mystic: 31950,
					mysticPlus: 63900
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 3550,
					rare: 7100,
					epic: 14200,
					unique: 21300,
					legendary: 53250,
					mystic: 159750,
					mysticPlus: 319500
				}
			},
			{
				label: '크리티컬 데미지',
				unit: 'percent',
				values: {
					normal: 0.4,
					rare: 0.8,
					epic: 1.6,
					unique: 2.4,
					legendary: 6,
					mystic: 12,
					mysticPlus: 15
				}
			}
		],
		special: { label: '일반 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 38,
		name: '각성한 락 스피릿',
		rewards: [
			{ itemId: 'journey-coin', amount: 300000 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 740,
					rare: 1480,
					epic: 2960,
					unique: 4440,
					legendary: 11100,
					mystic: 33300,
					mysticPlus: 66600
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 3700,
					rare: 7400,
					epic: 14800,
					unique: 22200,
					legendary: 55500,
					mystic: 166500,
					mysticPlus: 333000
				}
			},
			{
				label: '경험치 획득량',
				unit: 'percent',
				values: {
					normal: 1,
					rare: 2,
					epic: 3,
					unique: 5,
					legendary: 7,
					mystic: 10,
					mysticPlus: 12
				}
			}
		],
		special: { label: '주 스탯', value: 5, unit: 'percent' }
	},
	{
		chapter: 39,
		name: '다크 플로라',
		rewards: [
			{ itemId: 'journey-coin', amount: 341000 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 770,
					rare: 1540,
					epic: 3080,
					unique: 4620,
					legendary: 11550,
					mystic: 34650,
					mysticPlus: 69300
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 3850,
					rare: 7700,
					epic: 15400,
					unique: 23100,
					legendary: 57750,
					mystic: 173250,
					mysticPlus: 346500
				}
			},
			{
				label: '메소 획득량',
				unit: 'percent',
				values: {
					normal: 1,
					rare: 2,
					epic: 3,
					unique: 5,
					legendary: 7,
					mystic: 10,
					mysticPlus: 12
				}
			}
		],
		special: { label: '최소 데미지 배율', value: 10, unit: 'percent' }
	}
]

export { STAGE_JOURNEY_CHAPTERS_30S }
