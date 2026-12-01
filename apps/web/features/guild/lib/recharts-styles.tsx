import { cn } from '@shared/ui/utils'

/** Recharts wrapper·자손 클릭/포커스 시 outline·ring 제거 */
const RECHARTS_FOCUS_OUTLINE_RESET_CLASS = cn(
	'[&_.recharts-wrapper]:ring-0 [&_.recharts-wrapper]:outline-hidden',
	'[&_.recharts-wrapper]:focus:ring-0 [&_.recharts-wrapper]:focus:outline-hidden',
	'[&_.recharts-wrapper_*]:ring-0 [&_.recharts-wrapper_*]:outline-hidden',
	'[&_.recharts-wrapper_*]:focus:ring-0 [&_.recharts-wrapper_*]:focus:outline-hidden',
	'[&_.recharts-surface]:ring-0 [&_.recharts-surface]:outline-hidden',
	'[&_.recharts-surface]:focus:ring-0 [&_.recharts-surface]:focus:outline-hidden',
	'[&_svg]:ring-0 [&_svg]:outline-hidden',
	'[&_svg]:focus:ring-0 [&_svg]:focus:outline-hidden'
)

/**
 * 막대(Bar) hover 시 아래쪽 기준으로 살짝 커지는 효과.
 * SVG 요소는 transform-box를 fill-box로 둬야 자기 크기 기준으로 scale 됩니다.
 */
const RECHARTS_BAR_HOVER_SCALE_CLASS = cn(
	'[&_.recharts-bar-rectangle]:origin-bottom [&_.recharts-bar-rectangle]:[transform-box:fill-box]',
	'[&_.recharts-bar-rectangle]:transition-transform [&_.recharts-bar-rectangle]:duration-150',
	'[&_.recharts-bar-rectangle:hover]:scale-x-105 [&_.recharts-bar-rectangle:hover]:scale-y-103',
	'motion-reduce:[&_.recharts-bar-rectangle]:transition-none'
)

/** 축 눈금 공통 스타일. 다크모드에서 잘 보이도록 grayscale-600(다크: slate-400)을 씁니다. */
const RECHARTS_AXIS_TICK = { fontSize: 10, fill: 'var(--color-grayscale-600)' } as const

/**
 * recharts <Legend> 공통 속성.
 * Legend 글자는 기본으로 시리즈 색이 되어 다크모드에서 어두운 색이 안 보이므로,
 * formatter로 글자만 밝은 중립색으로 통일하고 색 구분은 아이콘에 맡깁니다.
 */
const RECHARTS_LEGEND_PROPS = {
	iconType: 'circle',
	wrapperStyle: { fontSize: 11 },
	formatter: (value: string) => <span className="text-grayscale-700">{value}</span>
} as const

export { RECHARTS_AXIS_TICK, RECHARTS_BAR_HOVER_SCALE_CLASS, RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_LEGEND_PROPS }
