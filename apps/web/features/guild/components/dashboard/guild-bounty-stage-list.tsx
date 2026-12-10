'use client'

import GuildMemberMetricList from '@/features/guild/components/members/guild-member-metric-list'
import { compareBigIntStringsDesc, compareNullableNumbers } from '@/features/guild/lib/shared/compare-sortable-values'
import type { GuildBountyStageListMember } from '@/features/guild/types/guild-contents-tab.type'

type GuildBountyStageListProps = {
	members: GuildBountyStageListMember[]
}

/** 전체 길드원 현상수배 단계 목록. 단계·변화량(단계수) 정렬, 동률은 전투력 순입니다. */
function GuildBountyStageList({ members }: GuildBountyStageListProps) {
	return (
		<GuildMemberMetricList
			members={members}
			metricColumnLabel="단계"
			getMetricLabel={({ stageLabel }) => stageLabel}
			getDiffLabel={({ diffLabel }) => diffLabel}
			compareMetric={(left, right, direction) => compareNullableNumbers(left.stageValue, right.stageValue, direction)}
			compareDiff={(left, right, direction) => compareNullableNumbers(left.diffValue, right.diffValue, direction)}
			compareTiebreak={(left, right) => compareBigIntStringsDesc(left.combatPowerValue, right.combatPowerValue)}
		/>
	)
}

export default GuildBountyStageList
