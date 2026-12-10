import type { NumericDelta, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'
import { GUILD_EMPTY_VALUE_LABEL } from '@/features/guild/types/guild-snapshot.type'
import { formatDeltaPercent, formatKoreanDelta, formatTrainingDelta } from '@/utils/format-korean-number'

/** 값이 없는 빈 NumericDelta. */
function createEmptyNumericDelta(): NumericDelta {
	return {
		current: 0n,
		previous: null,
		diff: null,
		currentLabel: GUILD_EMPTY_VALUE_LABEL,
		previousLabel: null,
		diffLabel: null,
		diffPercentLabel: null,
		hasValue: false
	}
}

function createNumericDelta(
	current: bigint,
	currentLabel: string,
	hasValue: boolean,
	previous: ParsedGuildMember | null,
	getValue: (_member: ParsedGuildMember) => bigint,
	getLabel: (_member: ParsedGuildMember) => string,
	hasPreviousValue: (_member: ParsedGuildMember) => boolean
): NumericDelta {
	if (!hasValue) {
		return createEmptyNumericDelta()
	}

	if (!previous || !hasPreviousValue(previous)) {
		return {
			current,
			previous: null,
			diff: null,
			currentLabel,
			previousLabel: null,
			diffLabel: null,
			diffPercentLabel: null,
			hasValue: true
		}
	}

	const previousValue = getValue(previous)
	const diff = current - previousValue

	return {
		current,
		previous: previousValue,
		diff,
		currentLabel,
		previousLabel: getLabel(previous),
		diffLabel: formatKoreanDelta(diff),
		diffPercentLabel: formatDeltaPercent(diff, previousValue),
		hasValue: true
	}
}

/** 수련장 점수는 formatTrainingDelta 를 적용합니다. */
function withTrainingDelta(delta: NumericDelta): NumericDelta {
	return {
		...delta,
		diffLabel: delta.diff === null ? null : formatTrainingDelta(delta.diff)
	}
}

export { createEmptyNumericDelta, createNumericDelta, withTrainingDelta }
