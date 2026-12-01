import { toLegendLabel } from '@/features/guild/lib/build-comparison-distribution'
import { SLOT_LABELS } from '@/features/guild/lib/guild-week-slot.constants'
import type {
	GuildScoreScatterData,
	GuildScoreScatterPoint,
	GuildScoreScatterTrend
} from '@/features/guild/types/guild-contents-tab.type'
import type { GuildMemberComparison, NumericDelta } from '@/features/guild/types/guild-snapshot.type'
import type { GuildContentDateRange } from '@/libs/guild-content-dates.constants'

/** 증감량 부호로 상승/하락/변동 없음을 가립니다. */
function toTrend(diff: bigint | null): GuildScoreScatterTrend {
	if (diff === null || diff === 0n) {
		return 'same'
	}

	return diff > 0n ? 'up' : 'down'
}

/**
 * 직전·최근 점수를 비교하는 산점도 데이터를 만듭니다. (X=직전, Y=최근)
 * 점수가 낮은 쪽에 몰려 있어 로그 축을 쓰며, `tickCandidates` 중 두 시점 점수를 모두 감싸는
 * 눈금만 골라 도메인·눈금으로 씁니다.
 * - 직전·최근 점수가 완전히 같은 길드원은 좌표가 겹치므로 한 점(`names`)으로 묶습니다.
 * - 로그 축에 올릴 수 없는 길드원(신규·직전 미입력·0점)은 제외하고 `excludedNames`로 알립니다.
 *
 * @param pickDelta 컨텐츠별 점수 비교값 선택 (예: 토벌전 `expeditionScore`, 대항전 `rivalry`)
 * @param tickCandidates 오름차순 눈금 후보 (컨텐츠별로 점수 규모가 달라 호출부에서 정합니다)
 * @param dateRange 축 제목에 붙일 직전/최근 수집일
 */
function buildScoreScatter(
	comparisons: GuildMemberComparison[],
	pickDelta: (_comparison: GuildMemberComparison) => NumericDelta,
	tickCandidates: readonly number[],
	dateRange: GuildContentDateRange
): GuildScoreScatterData {
	const [firstTick = 0, secondTick = firstTick] = tickCandidates
	const excludedNames: string[] = []
	// 같은 (직전, 최근) 좌표를 키로 묶습니다.
	const pointsByCoordinate = new Map<string, GuildScoreScatterPoint>()

	for (const comparison of comparisons) {
		const delta = pickDelta(comparison)

		// 탈퇴자·최근 점수 미입력은 원래부터 산점도 대상이 아닙니다.
		if (comparison.status === 'left' || !delta.hasValue) {
			continue
		}

		const { current, currentLabel, diff, diffLabel, diffPercentLabel, previous, previousLabel } = delta

		if (previous === null || previousLabel === null || previous <= 0n || current <= 0n) {
			excludedNames.push(comparison.name)
			continue
		}

		const coordinateKey = `${previous}:${current}`
		const existing = pointsByCoordinate.get(coordinateKey)

		if (existing) {
			existing.names.push(comparison.name)
			continue
		}

		pointsByCoordinate.set(coordinateKey, {
			names: [comparison.name],
			trend: toTrend(diff),
			score: Number(current),
			scoreLabel: currentLabel,
			previousScore: Number(previous),
			previousScoreLabel: previousLabel,
			diffLabel,
			diffPercentLabel
		})
	}

	const points = [...pointsByCoordinate.values()]
	const labels = {
		previousLabel: toLegendLabel(SLOT_LABELS.previous, dateRange.previous),
		currentLabel: toLegendLabel(SLOT_LABELS.current, dateRange.current)
	}

	if (points.length === 0) {
		return { points, domain: [firstTick, secondTick], ticks: [], excludedNames, ...labels }
	}

	// X(직전)·Y(최근) 축이 같은 도메인을 쓰므로 두 값을 합쳐 범위를 구합니다.
	const scores = points.flatMap((point) => [point.score, point.previousScore])
	const minScore = Math.min(...scores)
	const maxScore = Math.max(...scores)
	const lastTick = tickCandidates.at(-1) ?? firstTick
	// 최저 점수 이하 중 가장 큰 눈금 ~ 최고 점수 이상 중 가장 작은 눈금
	const lower = tickCandidates.findLast((tick) => tick <= minScore) ?? firstTick
	const upper = tickCandidates.find((tick) => tick >= maxScore) ?? lastTick

	return {
		points,
		domain: [lower, upper],
		ticks: tickCandidates.filter((tick) => tick >= lower && tick <= upper),
		excludedNames,
		...labels
	}
}

export { buildScoreScatter }
