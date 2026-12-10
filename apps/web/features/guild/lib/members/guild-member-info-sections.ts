import type { GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'

/** 상세 데이터 Card 한 줄. seriesKey 는 build-member-detail-charts 의 metricSeries key 와 맞춥니다. */
type GuildMemberInfoRow = {
	seriesKey: string
	label: string
}

type GuildMemberInfoSection = {
	id: GuildRosterSectionId
	/** 상세 데이터 Card 제목 */
	title: string
	/** 순위 차트 범례 라벨 */
	rankLabel: string
	rows: readonly GuildMemberInfoRow[]
}

/** 길드원 정보 페이지 항목. 순서가 순위 차트 범례·Card 배치 순서입니다. */
const GUILD_MEMBER_INFO_SECTIONS = [
	{
		id: 'overview',
		title: '전투력·레벨',
		rankLabel: '전투력',
		rows: [
			{ seriesKey: 'combatPower', label: '전투력' },
			{ seriesKey: 'level', label: '레벨' }
		]
	},
	{
		id: 'bounty',
		title: '현상수배',
		rankLabel: '현상수배',
		rows: [{ seriesKey: 'bounty', label: '단계' }]
	},
	{
		id: 'expedition',
		title: '토벌전',
		rankLabel: '토벌전',
		rows: [
			{ seriesKey: 'expeditionGrade', label: '등급' },
			{ seriesKey: 'expeditionScore', label: '점수' },
			{ seriesKey: 'expeditionPlacement', label: '등수' }
		]
	},
	{
		id: 'rivalry',
		title: '대항전',
		rankLabel: '대항전',
		rows: [{ seriesKey: 'rivalry', label: '점수' }]
	},
	{
		id: 'training',
		title: '수련장',
		rankLabel: '수련장',
		rows: [{ seriesKey: 'training', label: '점수' }]
	},
	{
		id: 'guild-boss',
		title: '길드보스',
		rankLabel: '길드보스',
		rows: [{ seriesKey: 'guildBoss', label: '점수' }]
	}
] as const satisfies readonly GuildMemberInfoSection[]

export { GUILD_MEMBER_INFO_SECTIONS }
export type { GuildMemberInfoRow, GuildMemberInfoSection }
