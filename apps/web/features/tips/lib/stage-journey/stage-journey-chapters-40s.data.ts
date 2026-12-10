import type { StageJourneyChapter } from '@/features/tips/types/stage-journey.type'

/** 용사의 발자취 챕터 목록 (40~47). */
const STAGE_JOURNEY_CHAPTERS_40S: readonly StageJourneyChapter[] = [
	{
		chapter: 40,
		name: '제너럴 호넷',
		rewards: [
			{ itemId: 'journey-coin', amount: 390000 },
			{ itemId: 'additional-cube', amount: 5 },
			{ itemId: 'miracle-cube', amount: 10 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 800,
					rare: 1600,
					epic: 3200,
					unique: 4800,
					legendary: 12000,
					mystic: 36000,
					mysticPlus: 72000
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 4000,
					rare: 8000,
					epic: 16000,
					unique: 24000,
					legendary: 60000,
					mystic: 180000,
					mysticPlus: 360000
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
					mysticPlus: 18
				}
			}
		],
		special: { label: '최종 데미지', value: 2.5, unit: 'percent' }
	},
	{
		chapter: 41,
		name: '타란튤로스',
		rewards: [
			{ itemId: 'journey-coin', amount: 446000 },
			{ itemId: 'starforce-scroll', amount: 20 }
		],
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				values: {
					normal: 830,
					rare: 1660,
					epic: 3320,
					unique: 4980,
					legendary: 12450,
					mystic: 37350,
					mysticPlus: 74700
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				values: {
					normal: 4150,
					rare: 8300,
					epic: 16600,
					unique: 24900,
					legendary: 62250,
					mystic: 186750,
					mysticPlus: 373500
				}
			},
			{
				label: '주 스탯',
				unit: 'flat',
				values: {
					normal: 29,
					rare: 58,
					epic: 120,
					unique: 170,
					legendary: 440,
					mystic: 870,
					mysticPlus: 1300
				}
			}
		],
		special: { label: '보스 몬스터 데미지', value: 10, unit: 'percent' }
	},
	{
		chapter: 42,
		name: '흉터곰',
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 860,
					rare: 1720,
					epic: 3440,
					unique: 5160,
					legendary: 12900,
					mystic: 38700,
					mysticPlus: 77400
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 4300,
					rare: 8600,
					epic: 17200,
					unique: 25800,
					legendary: 64500,
					mystic: 193500,
					mysticPlus: 387000
				}
			}
		]
	},
	{
		chapter: 43,
		name: '도둑 까마귀',
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 890,
					rare: 1780,
					epic: 3560,
					unique: 5340,
					legendary: 13350,
					mystic: 40050,
					mysticPlus: 80100
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 4450,
					rare: 8900,
					epic: 17800,
					unique: 26700,
					legendary: 66750,
					mystic: 200250,
					mysticPlus: 400500
				}
			}
		]
	},
	{
		chapter: 44,
		name: '게오르크',
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 920,
					rare: 1840,
					epic: 3680,
					unique: 5520,
					legendary: 13800,
					mystic: 41400,
					mysticPlus: 82800
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 4600,
					rare: 9200,
					epic: 18400,
					unique: 27600,
					legendary: 69000,
					mystic: 207000,
					mysticPlus: 414000
				}
			}
		]
	},
	{
		chapter: 45,
		name: '보라조개 슬라임',
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 950,
					rare: 1900,
					epic: 3800,
					unique: 5700,
					legendary: 14250,
					mystic: 42750,
					mysticPlus: 85500
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 4750,
					rare: 9500,
					epic: 19000,
					unique: 28500,
					legendary: 71250,
					mystic: 213750,
					mysticPlus: 427500
				}
			}
		]
	},
	{
		chapter: 46,
		name: '갈매기 슬라임',
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 980,
					rare: 1960,
					epic: 3920,
					unique: 5880,
					legendary: 14700,
					mystic: 44100,
					mysticPlus: 88200
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 4900,
					rare: 9800,
					epic: 19600,
					unique: 29400,
					legendary: 73500,
					mystic: 220500,
					mysticPlus: 441000
				}
			}
		]
	},
	{
		chapter: 47,
		name: '캡틴 블랙 슬라임',
		slots: [
			{
				label: '공격력',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 1010,
					rare: 2020,
					epic: 4040,
					unique: 6060,
					legendary: 15150,
					mystic: 45450,
					mysticPlus: 90900
				}
			},
			{
				label: '최대 HP',
				unit: 'flat',
				isEstimated: true,
				values: {
					normal: 5050,
					rare: 10100,
					epic: 20200,
					unique: 30300,
					legendary: 75750,
					mystic: 227250,
					mysticPlus: 454500
				}
			}
		]
	}
]

export { STAGE_JOURNEY_CHAPTERS_40S }
