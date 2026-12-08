import type { GuildBountyStageListMember } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildMemberComparison } from '@/features/guild/types/guild-snapshot.type'

/**
 * 현재 길드원 전원(탈퇴 제외)의 현상수배 클리어 단계·직전 대비 변화량.
 * 단계가 입력된 인원만 포함하고, 기본 순서는 단계 내림차순 → 전투력 내림차순입니다.
 */
function buildBountyStageMembers(comparisons: GuildMemberComparison[]): GuildBountyStageListMember[] {
	return comparisons
		.filter((comparison) => comparison.status !== 'left' && comparison.bounty.hasValue)
		.sort((left, right) => {
			const stageDiff = right.bounty.current - left.bounty.current

			if (stageDiff !== 0) {
				return stageDiff
			}

			const leftPower = left.combatPower.current
			const rightPower = right.combatPower.current

			return leftPower === rightPower ? 0 : leftPower < rightPower ? 1 : -1
		})
		.map((comparison) => {
			const { current, currentLabel, diff, diffLabel } = comparison.bounty

			return {
				name: comparison.name,
				stageLabel: currentLabel,
				stageValue: current,
				diffLabel,
				diffValue: diff,
				combatPowerValue: comparison.combatPower.current.toString()
			}
		})
}

export { buildBountyStageMembers }
