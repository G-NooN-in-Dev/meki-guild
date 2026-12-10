'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import {
	RECHARTS_AXIS_TICK,
	RECHARTS_BAR_HOVER_SCALE_CLASS,
	RECHARTS_FOCUS_OUTLINE_RESET_CLASS
} from '@/features/guild/lib/shared/recharts-styles'
import type { GuildComparisonBucket, GuildComparisonDistribution } from '@/features/guild/types/guild-contents-tab.type'

type GuildComparisonBarChartProps = {
	distribution: GuildComparisonDistribution
	/** 최근 막대 색. 직전 막대는 옅은 회색으로 고정합니다. */
	currentFill: string
	/** X축 라벨이 길면 기울여 겹침을 막습니다. */
	angledXAxis?: boolean
	/** Tooltip 제목 뒤에 붙는 접미어 (예: '단계') */
	tooltipLabelSuffix?: string
}

type ComparisonTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildComparisonBucket }>
	distribution: GuildComparisonDistribution
	labelSuffix: string
}

const PREVIOUS_FILL = 'var(--color-grayscale-300)'

/** 막대 위 인원 수 라벨. 0명 구간은 숨깁니다. */
const COUNT_LABEL_PROPS = {
	position: 'top',
	fontSize: 10,
	fill: 'var(--color-grayscale-600)',
	formatter: (value: unknown) => (typeof value === 'number' && value > 0 ? value : '')
} as const

/** 툴팁: 구간 라벨 + 직전/최근 인원 수 */
function ComparisonTooltip({ active, payload, distribution, labelSuffix }: ComparisonTooltipProps): ReactNode {
	const bucket = payload?.[0]?.payload

	if (!active || !bucket) {
		return null
	}

	const { previousLabel, currentLabel } = distribution

	return (
		<div className="border-grayscale-200 bg-card rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1">
				{bucket.label}
				{labelSuffix}
			</p>
			<p className="text-grayscale-900 flex justify-between gap-4 font-semibold tabular-nums">
				<span className="text-grayscale-500 dark:text-grayscale-700 font-normal">{previousLabel}</span>
				{bucket.previous}명
			</p>
			<p className="text-grayscale-900 flex justify-between gap-4 font-semibold tabular-nums">
				<span className="text-grayscale-500 dark:text-grayscale-700 font-normal">{currentLabel}</span>
				{bucket.current}명
			</p>
		</div>
	)
}

type LegendItemProps = {
	label: string
	color: string
}

function LegendItem({ label, color }: LegendItemProps) {
	return (
		<span className="flex items-center gap-1.5">
			<span className="size-2.5 rounded-sm" style={{ backgroundColor: color }} />
			{label}
		</span>
	)
}

/** 구간별 인원 수를 직전/최근 두 막대로 비교합니다. (X: 구간, Y: 인원 수) */
function GuildComparisonBarChart({
	distribution,
	currentFill,
	angledXAxis = false,
	tooltipLabelSuffix = ''
}: GuildComparisonBarChartProps) {
	const { buckets, currentLabel, previousLabel } = distribution

	if (buckets.length === 0) {
		return <div className="text-grayscale-500 flex h-56 items-center justify-center text-xs">데이터 없음</div>
	}

	return (
		<div className="flex flex-col gap-2">
			<div className="text-grayscale-700 flex items-center justify-end gap-3 text-xs">
				<LegendItem label={previousLabel} color={PREVIOUS_FILL} />
				<LegendItem label={currentLabel} color={currentFill} />
			</div>
			<div className={cn('h-56 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_BAR_HOVER_SCALE_CLASS)}>
				<ResponsiveContainer width="100%" height="100%">
					<BarChart
						data={buckets}
						margin={{ top: 16, right: 8, left: 0, bottom: 0 }}
						barGap={2}
						accessibilityLayer={false}
					>
						<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" vertical={false} />
						<XAxis
							dataKey="label"
							tick={RECHARTS_AXIS_TICK}
							tickLine={false}
							axisLine={false}
							interval={0}
							angle={angledXAxis ? -30 : 0}
							textAnchor={angledXAxis ? 'end' : 'middle'}
							height={angledXAxis ? 64 : 24}
						/>
						<YAxis
							width={28}
							tick={RECHARTS_AXIS_TICK}
							tickLine={false}
							axisLine={false}
							allowDecimals={false}
							domain={[0, 'auto']}
						/>
						<Tooltip
							cursor={{ fill: 'var(--color-grayscale-100)' }}
							content={<ComparisonTooltip distribution={distribution} labelSuffix={tooltipLabelSuffix} />}
						/>
						<Bar
							dataKey="previous"
							name={previousLabel}
							fill={PREVIOUS_FILL}
							radius={[3, 3, 0, 0]}
							isAnimationActive={false}
						>
							<LabelList dataKey="previous" {...COUNT_LABEL_PROPS} />
						</Bar>
						<Bar
							dataKey="current"
							name={currentLabel}
							fill={currentFill}
							radius={[3, 3, 0, 0]}
							isAnimationActive={false}
						>
							<LabelList dataKey="current" {...COUNT_LABEL_PROPS} />
						</Bar>
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}

export default GuildComparisonBarChart
