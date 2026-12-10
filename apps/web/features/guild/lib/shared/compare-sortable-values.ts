type SortDirection = 'asc' | 'desc'

/** 비교 불가(null)는 오름/내림과 무관하게 항상 뒤로 보냅니다. */
function compareNullableNumbers(left: number | null, right: number | null, direction: SortDirection): number {
	if (left === null && right === null) {
		return 0
	}

	if (left === null) {
		return 1
	}

	if (right === null) {
		return -1
	}

	const compared = left === right ? 0 : left < right ? -1 : 1

	return direction === 'asc' ? compared : -compared
}

/** bigint 문자열 비교 */
function compareBigIntStrings(left: string, right: string, direction: SortDirection): number {
	const leftValue = BigInt(left)
	const rightValue = BigInt(right)
	const compared = leftValue === rightValue ? 0 : leftValue < rightValue ? -1 : 1

	return direction === 'asc' ? compared : -compared
}

/** 전투력 등 큰 값이 위로 오는 타이브레이크 */
function compareBigIntStringsDesc(left: string, right: string): number {
	return compareBigIntStrings(left, right, 'desc')
}

export { compareBigIntStrings, compareBigIntStringsDesc, compareNullableNumbers }
export type { SortDirection }
