import type { GuildScoreListMember } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildMemberComparison, NumericDelta } from '@/features/guild/types/guild-snapshot.type'

/** 직전 대비 변화율(%). 비교 불가·이전값 0이면 null */
function toDiffPercentValue(delta: NumericDelta): number | null {
	const { diff, previous } = delta

	if (diff === null || previous === null || previous === 0n) {
		return null
	}

	// 소수 4자리까지: (diff / previous) * 100
	return Number((diff * 1_000_000n) / previous) / 10_000
}

/**
 * 현재 길드원 전원(탈퇴 제외)의 점수·직전 대비 변화량.
 * 점수가 입력된 인원만 포함하고, 기본 순서는 점수 내림차순입니다.
 *
 * @param pickDelta 컨텐츠별 점수 비교값 선택 (예: 토벌전 `expeditionScore`, 대항전 `rivalry`)
 */
function buildScoreMembers(
	comparisons: GuildMemberComparison[],
	pickDelta: (_comparison: GuildMemberComparison) => NumericDelta
): GuildScoreListMember[] {
	return comparisons
		.filter((comparison) => {
			const delta = pickDelta(comparison)

			// 탈퇴·미입력은 점수 표에 넣을 값이 없음
			return comparison.status !== 'left' && delta.hasValue
		})
		.sort((left, right) => {
			const leftScore = pickDelta(left).current
			const rightScore = pickDelta(right).current

			return leftScore === rightScore ? 0 : leftScore < rightScore ? 1 : -1
		})
		.map((comparison) => {
			const delta = pickDelta(comparison)
			const { current, currentLabel, diffLabel, diffPercentLabel } = delta

			return {
				name: comparison.name,
				scoreLabel: currentLabel,
				scoreValue: current.toString(),
				diffLabel,
				diffPercentLabel,
				diffPercentValue: toDiffPercentValue(delta)
			}
		})
}

export { buildScoreMembers }
