import { buildBountyStageMembers } from '@/features/guild/lib/dashboard/build-bounty-stage-members'
import {
	buildComparisonDistribution,
	countByKey,
	pickSummaryStat
} from '@/features/guild/lib/dashboard/build-comparison-distribution'
import { GUILD_CONTENT_UPDATED_AT } from '@/features/guild/lib/shared/guild-content-dates.constants'
import type { GuildBountyContentData, GuildComparisonBucket } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildDashboardChartCard } from '@/features/guild/types/guild-dashboard.type'
import type { GuildMemberComparison, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'

/**
 * 클리어 단계별 인원(직전/최근).
 * 두 시점 중 최소~최대 단계 사이를 1단계씩 채워, 인원이 없는 단계도 0명으로 보여줍니다.
 */
function buildBountyStageBuckets(
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[]
): GuildComparisonBucket[] {
	const currentStages = currentMembers.filter((member) => member.hasBounty)
	const previousStages = previousMembers.filter((member) => member.hasBounty)
	const allStages = [...currentStages, ...previousStages].map((member) => member.bounty)

	if (allStages.length === 0) {
		return []
	}

	const currentCounts = countByKey(currentStages, (member) => String(member.bounty))
	const previousCounts = countByKey(previousStages, (member) => String(member.bounty))
	const minStage = Math.min(...allStages)
	const maxStage = Math.max(...allStages)

	return Array.from({ length: maxStage - minStage + 1 }, (_, index) => {
		const key = String(minStage + index)

		return {
			key,
			label: key,
			previous: previousCounts.get(key) ?? 0,
			current: currentCounts.get(key) ?? 0
		}
	})
}

/** 현상수배 하위 탭 데이터: 총 사냥실적 Card + 클리어 단계 분포 + 길드원 단계 표 */
function buildGuildBountyContentData(
	cards: GuildDashboardChartCard[],
	currentMembers: ParsedGuildMember[],
	previousMembers: ParsedGuildMember[],
	comparisons: GuildMemberComparison[]
): GuildBountyContentData {
	return {
		huntingScore: pickSummaryStat(cards, 'bounty', 'totalHuntingScore', '사냥실적 총합'),
		stageDistribution: buildComparisonDistribution(
			buildBountyStageBuckets(currentMembers, previousMembers),
			GUILD_CONTENT_UPDATED_AT.bounty
		),
		memberStages: buildBountyStageMembers(comparisons)
	}
}

export { buildGuildBountyContentData }
