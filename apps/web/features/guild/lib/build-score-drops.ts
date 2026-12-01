import type { GuildScoreDropMember } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildMemberComparison, NumericDelta } from '@/features/guild/types/guild-snapshot.type'

/**
 * 직전 대비 점수가 하락한 길드원. 하락폭이 큰 순서입니다.
 * 신규·탈퇴 길드원은 비교 대상이 아니라 제외합니다.
 *
 * @param pickDelta 컨텐츠별 점수 비교값 선택 (예: 토벌전 `expeditionScore`, 대항전 `rivalry`)
 */
function buildScoreDrops(
	comparisons: GuildMemberComparison[],
	pickDelta: (_comparison: GuildMemberComparison) => NumericDelta
): GuildScoreDropMember[] {
	return comparisons
		.filter((comparison) => {
			const { diff } = pickDelta(comparison)

			return comparison.status === 'active' && diff !== null && diff < 0n
		})
		.sort((left, right) => {
			const leftDiff = pickDelta(left).diff ?? 0n
			const rightDiff = pickDelta(right).diff ?? 0n

			// 더 많이 떨어진(더 작은 음수) 사람이 위로
			return leftDiff === rightDiff ? 0 : leftDiff < rightDiff ? -1 : 1
		})
		.map((comparison) => {
			const { currentLabel, diffLabel, diffPercentLabel } = pickDelta(comparison)

			return { name: comparison.name, scoreLabel: currentLabel, diffLabel, diffPercentLabel }
		})
}

export { buildScoreDrops }
