/** 수련장: 이 값 이상이면 게임·Sheet 모두 단위 표기 */
const TRAINING_KOREAN_FORMAT_THRESHOLD = 10_000_000n

/**
 * 큰 단위 → 작은 단위. 배수·포맷 순서의 단일 소스입니다.
 * 해(10²⁰) · 경(10¹⁶) · 조(10¹²) · 억(10⁸) · 만(10⁴)
 */
const KOREAN_UNITS = [
	['해', 100_000_000_000_000_000_000n],
	['경', 10_000_000_000_000_000n],
	['조', 1_000_000_000_000n],
	['억', 100_000_000n],
	['만', 10_000n]
] as const

type KoreanUnit = (typeof KOREAN_UNITS)[number][0]

const KOREAN_UNIT_MULTIPLIERS = Object.fromEntries(KOREAN_UNITS) as {
	readonly [K in KoreanUnit]: bigint
}

/** 정규식 대안 (`해|경|조|억|만`) — 단위 추가 시 KOREAN_UNITS만 수정 */
const KOREAN_UNIT_ALT = KOREAN_UNITS.map(([name]) => name).join('|')
/** 문자 클래스용 (`해경조억만`) */
const KOREAN_UNIT_CHARS = KOREAN_UNITS.map(([name]) => name).join('')

/**
 * 한국어 단위 금액을 bigint로 만듭니다. (예: 5000조 → `toKoreanUnitAmount(5000, '조')`)
 * 정밀도가 필요한 비교·구간 경계용입니다.
 */
function toKoreanUnitAmount(count: number | bigint, unit: KoreanUnit): bigint {
	return BigInt(count) * KOREAN_UNIT_MULTIPLIERS[unit]
}

/**
 * 한국어 단위 금액을 number로 만듭니다. (예: 1000억 → `toKoreanUnitNumber(1000, '억')`)
 * 차트 눈금처럼 number가 필요한 곳용입니다. 값이 2^53을 넘으면 정밀도가 떨어지니 주의합니다.
 */
function toKoreanUnitNumber(count: number | bigint, unit: KoreanUnit): number {
	return Number(toKoreanUnitAmount(count, unit))
}

/** 차트 Y축 눈금 단위. divisor는 축 값을 나눌 때 씁니다. */
type ChartAxisUnit = { readonly divisor: number; readonly suffix: KoreanUnit }

function toChartAxisUnit(unit: KoreanUnit): ChartAxisUnit {
	return { divisor: Number(KOREAN_UNIT_MULTIPLIERS[unit]), suffix: unit }
}

/** 차트 Y축 단위 후보. KOREAN_UNITS에서 파생해 큰 단위 → 작은 단위 순서를 유지합니다. */
const KOREAN_CHART_AXIS_UNITS: readonly ChartAxisUnit[] = KOREAN_UNITS.map(([unit]) => toChartAxisUnit(unit))

export {
	KOREAN_CHART_AXIS_UNITS,
	KOREAN_UNIT_ALT,
	KOREAN_UNIT_CHARS,
	KOREAN_UNIT_MULTIPLIERS,
	KOREAN_UNITS,
	toChartAxisUnit,
	toKoreanUnitAmount,
	toKoreanUnitNumber,
	TRAINING_KOREAN_FORMAT_THRESHOLD
}
export type { ChartAxisUnit, KoreanUnit }
