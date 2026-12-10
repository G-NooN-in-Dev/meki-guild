/** 스택 차트 dataKey: 시점 + 직업 */
function toJobStackKey(slot: 'previous' | 'current', job: string): string {
	return `${slot}:${job}`
}

export { toJobStackKey }
