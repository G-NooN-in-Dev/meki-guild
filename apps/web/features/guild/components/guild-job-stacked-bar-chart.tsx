'use client'

import { cn } from '@shared/ui/utils'
import type { ReactElement, ReactNode } from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import {
	RECHARTS_AXIS_TICK,
	RECHARTS_BAR_HOVER_SCALE_CLASS,
	RECHARTS_FOCUS_OUTLINE_RESET_CLASS
} from '@/features/guild/lib/recharts-styles'
import type {
	GuildJobStackedBar,
	GuildJobStackedData,
	GuildJobStackedRow
} from '@/features/guild/types/guild-status-tab.type'

type GuildJobStackedBarChartProps = {
	data: GuildJobStackedData
}

type StackedTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildJobStackedRow }>
	bars: GuildJobStackedBar[]
}

type SegmentLabelProps = {
	x?: number | string
	y?: number | string
	width?: number | string
	height?: number | string
	value?: unknown
}

/** 막대 조각이 이 높이(px) 미만이면 숫자 라벨을 숨깁니다. */
const MIN_LABEL_SEGMENT_HEIGHT = 14

/** 조각 가운데에 인원 수를 표시합니다. 0명·낮은 조각은 생략합니다. */
function renderSegmentLabel({ x, y, width, height, value }: SegmentLabelProps): ReactElement {
	const [left, top, w, h] = [x, y, width, height].map(Number) as [number, number, number, number]

	if (typeof value !== 'number' || value <= 0 || h < MIN_LABEL_SEGMENT_HEIGHT) {
		return <g />
	}

	return (
		<text
			x={left + w / 2}
			y={top + h / 2}
			textAnchor="middle"
			dominantBaseline="central"
			fontSize={10}
			fontWeight={600}
			fill="var(--color-grayscale-900)"
		>
			{value}
		</text>
	)
}

/** 툴팁: 호버한 직업군의 직업별 인원 */
function StackedTooltip({ active, payload, bars }: StackedTooltipProps): ReactNode {
	const row = payload?.[0]?.payload

	if (!active || !row) {
		return null
	}

	const jobBars = bars.filter((bar) => bar.classLine === row.classLine)

	return (
		<div className="border-grayscale-200 bg-card min-w-32 rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1.5 flex items-baseline justify-between gap-3">
				<span>{row.classLine}</span>
				<span className="text-grayscale-900 font-semibold tabular-nums">{row.total}명</span>
			</p>
			<ul className="flex flex-col gap-1">
				{jobBars.map(({ job, stroke }) => (
					<li key={job} className="flex items-center justify-between gap-3">
						<span className="text-grayscale-700 flex items-center gap-1.5">
							<span className="inline-block size-2 rounded-full" style={{ backgroundColor: stroke }} aria-hidden />
							{job}
						</span>
						<span className="text-grayscale-900 font-semibold tabular-nums">{row[job] ?? 0}명</span>
					</li>
				))}
			</ul>
		</div>
	)
}

/** 직업군별 직업 분포 스택 막대. 직업 1개 = 독립 Bar 1개이며, 같은 stackId로 직업군 막대 안에 쌓습니다. */
function GuildJobStackedBarChart({ data }: GuildJobStackedBarChartProps) {
	const { bars, rows } = data

	if (rows.every((row) => row.total === 0)) {
		return <div className="text-grayscale-500 flex h-64 items-center justify-center text-xs">데이터 없음</div>
	}

	return (
		<div className={cn('h-64 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_BAR_HOVER_SCALE_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<BarChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} accessibilityLayer={false}>
					<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" vertical={false} />
					<XAxis dataKey="classLine" tick={RECHARTS_AXIS_TICK} tickLine={false} axisLine={false} />
					<YAxis
						width={28}
						tick={RECHARTS_AXIS_TICK}
						tickLine={false}
						axisLine={false}
						allowDecimals={false}
						domain={[0, 'auto']}
					/>
					<Tooltip cursor={{ fill: 'var(--color-grayscale-100)' }} content={<StackedTooltip bars={bars} />} />
					{bars.map(({ job, fill, stroke }) => (
						<Bar
							key={job}
							dataKey={job}
							stackId="job"
							fill={fill}
							stroke={stroke}
							strokeWidth={1}
							maxBarSize={56}
							isAnimationActive={false}
						>
							<LabelList dataKey={job} content={renderSegmentLabel} />
						</Bar>
					))}
				</BarChart>
			</ResponsiveContainer>
		</div>
	)
}

export default GuildJobStackedBarChart
