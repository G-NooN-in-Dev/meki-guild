'use client'

import GuildMemberMetricList from '@/features/guild/components/members/guild-member-metric-list'
import { compareBigIntStrings, compareNullableNumbers } from '@/features/guild/lib/shared/compare-sortable-values'
import type { GuildScoreListMember } from '@/features/guild/types/guild-contents-tab.type'

type GuildScoreMemberListProps = {
	members: GuildScoreListMember[]
}

/** 전체 길드원 점수 목록. 점수·변화량(퍼센트) 헤더로 정렬합니다. */
function GuildScoreMemberList({ members }: GuildScoreMemberListProps) {
	return (
		<GuildMemberMetricList
			members={members}
			metricColumnLabel="점수"
			getMetricLabel={({ scoreLabel }) => scoreLabel}
			getDiffLabel={({ diffLabel }) => diffLabel}
			getDiffPercentLabel={({ diffPercentLabel }) => diffPercentLabel}
			compareMetric={(left, right, direction) => compareBigIntStrings(left.scoreValue, right.scoreValue, direction)}
			compareDiff={(left, right, direction) =>
				compareNullableNumbers(left.diffPercentValue, right.diffPercentValue, direction)
			}
		/>
	)
}

export default GuildScoreMemberList
