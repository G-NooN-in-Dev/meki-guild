import { getDetailMetricColorIndex } from '@/features/guild/lib/shared/chart-series-colors'
import { getGuildExpeditionGradeChartValue } from '@/features/guild/lib/shared/guild-expedition-tier.constants'
import type {
	GuildMetricChartType,
	GuildMetricFormat,
	GuildMetricYAxisId,
	GuildRosterSectionId
} from '@/features/guild/types/guild-dashboard.type'
import type { ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'

/** 항목별 차트 데이터 초안 */
type MetricDraft = {
	key: string
	label: string
	format: GuildMetricFormat
	lowerIsBetter?: boolean
	showInChart?: boolean
	yAxisId?: GuildMetricYAxisId
	chartType?: GuildMetricChartType
	colorIndex?: number
	/** 점 value. null이면 해당 주 미입력 */
	pick: (_member: ParsedGuildMember | undefined) => number | null
	/** 점별 툴팁 표기 (등급명 등) */
	formatPointLabel?: (_member: ParsedGuildMember | undefined) => string | null
}

/** 항목 데이터 시리즈. colorIndex 는 순위 차트와 겹치지 않게 metricSlot 기준으로 부여 */
function buildMetricDrafts(sectionId: GuildRosterSectionId): MetricDraft[] {
	switch (sectionId) {
		case 'overview':
			return [
				{
					key: 'combatPower',
					label: '전투력',
					format: 'korean',
					yAxisId: 'left',
					chartType: 'line',
					colorIndex: getDetailMetricColorIndex(sectionId, 0),
					pick: (member) => (member?.hasCombatPower ? Number(member.combatPower) : null)
				},
				{
					key: 'level',
					label: '레벨',
					format: 'level',
					yAxisId: 'right',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 1),
					pick: (member) => (member?.hasLevel ? member.level : null)
				}
			]
		case 'expedition':
			return [
				{
					key: 'expeditionPlacement',
					label: '등수',
					format: 'rank',
					lowerIsBetter: true,
					yAxisId: 'left',
					chartType: 'line',
					colorIndex: getDetailMetricColorIndex(sectionId, 1),
					pick: (member) => (member?.expedition.hasPlacement ? member.expedition.placement : null)
				},
				{
					key: 'expeditionGrade',
					label: '등급',
					/** 차트 값은 뒤집은 순위(높을수록 상위). 툴팁은 valueLabel(등급명) */
					format: 'stage',
					yAxisId: 'overlay',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 2),
					pick: (member) => {
						if (!member?.expedition.hasGrade) return null
						return getGuildExpeditionGradeChartValue(member.expedition.grade)
					},
					formatPointLabel: (member) => (member?.expedition.hasGrade ? member.expedition.grade : null)
				},
				{
					key: 'expeditionScore',
					label: '점수',
					format: 'korean',
					yAxisId: 'right',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 0),
					pick: (member) => (member?.expedition.hasScore ? Number(member.expedition.score) : null)
				}
			]
		case 'rivalry':
			return [
				{
					key: 'rivalry',
					label: '점수',
					format: 'korean',
					yAxisId: 'left',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 0),
					pick: (member) => (member?.hasRivalry ? Number(member.rivalry) : null)
				}
			]
		case 'training':
			return [
				{
					key: 'training',
					label: '점수',
					format: 'training',
					yAxisId: 'left',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 0),
					pick: (member) => (member?.hasTraining ? Number(member.training) : null)
				}
			]
		case 'guild-boss':
			return [
				{
					key: 'guildBoss',
					label: '점수',
					format: 'korean',
					yAxisId: 'left',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 0),
					pick: (member) => (member?.hasGuildBoss ? Number(member.guildBoss) : null)
				}
			]
		case 'bounty':
			return [
				{
					key: 'bounty',
					label: '클리어 단계',
					format: 'stage',
					yAxisId: 'left',
					chartType: 'area',
					colorIndex: getDetailMetricColorIndex(sectionId, 0),
					pick: (member) => (member?.hasBounty ? member.bounty : null)
				}
			]
	}
}

export type { MetricDraft }
export { buildMetricDrafts }
