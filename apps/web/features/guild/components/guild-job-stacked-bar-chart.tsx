'use client'

import { cn } from '@shared/ui/utils'
import type { ReactElement, ReactNode } from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import GrowthDelta from '@/features/guild/components/growth-delta'
import { toJobStackKey } from '@/features/guild/lib/job-stack-key'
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
import { formatArrowDelta } from '@/utils/format-delta-label'

type GuildJobStackedBarChartProps = {
	data: GuildJobStackedData
}

type StackedTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildJobStackedRow }>
	bars: GuildJobStackedBar[]
	previousLabel: string
	currentLabel: string
}

type SegmentLabelProps = {
	x?: number | string
	y?: number | string
	width?: number | string
	height?: number | string
	value?: unknown
}

type LegendItemProps = {
	label: string
	color: string
	/** 직전 주 범례처럼 옅게 보이게 할 때 */
	muted?: boolean
}

/** 직전 스택은 같은 직업색에 투명도만 낮춰 최근과 구분합니다. */
const PREVIOUS_FILL_OPACITY = 0.45

/** 막대 조각이 이 높이(px) 미만이면 숫자 라벨을 숨깁니다. */
const MIN_LABEL_SEGMENT_HEIGHT = 14

/** row에서 시점별 직업 인원. 키가 없거나 숫자가 아니면 0 */
function readJobCount(row: GuildJobStackedRow, slot: 'previous' | 'current', job: string): number {
	const value = row[toJobStackKey(slot, job)]
	return typeof value === 'number' ? value : 0
}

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

function LegendItem({ label, color, muted = false }: LegendItemProps) {
	return (
		<span className="flex items-center gap-1.5">
			<span
				className="size-2.5 rounded-sm"
				style={{ backgroundColor: color, opacity: muted ? PREVIOUS_FILL_OPACITY : 1 }}
			/>
			{label}
		</span>
	)
}

/** 툴팁: 직전/최근 인원 + 직전 대비 증감(GrowthDelta). 어느 스택을 호버해도 동일합니다. */
function StackedTooltip({ active, payload, bars, previousLabel, currentLabel }: StackedTooltipProps): ReactNode {
	const row = payload?.[0]?.payload

	if (!active || !row) {
		return null
	}

	const jobBars = bars.filter((bar) => bar.classLine === row.classLine)
	const totalDeltaLabel = formatArrowDelta(row.currentTotal - row.previousTotal)

	return (
		<div className="border-grayscale-200 bg-card min-w-40 rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1.5">{row.classLine}</p>
			<p className="text-grayscale-900 flex justify-between gap-4 font-semibold tabular-nums">
				<span className="text-grayscale-500 dark:text-grayscale-700 font-normal">{previousLabel}</span>
				{row.previousTotal}명
			</p>
			<p className="text-grayscale-900 flex items-baseline justify-between gap-4 font-semibold tabular-nums">
				<span className="text-grayscale-500 dark:text-grayscale-700 font-normal">{currentLabel}</span>
				<span className="flex items-baseline gap-1.5">
					{row.currentTotal}명{totalDeltaLabel ? <GrowthDelta value={totalDeltaLabel} /> : null}
				</span>
			</p>
			<ul className="border-grayscale-100 mt-2 flex flex-col gap-1.5 border-t pt-2">
				{jobBars.map(({ job, stroke }) => {
					const previousCount = readJobCount(row, 'previous', job)
					const currentCount = readJobCount(row, 'current', job)
					const deltaLabel = formatArrowDelta(currentCount - previousCount)

					return (
						<li key={job} className="flex flex-col gap-0.5">
							<p className="text-grayscale-900 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-semibold tabular-nums">
								<span className="text-grayscale-700 flex items-center gap-1.5 font-medium">
									<span className="inline-block size-2 rounded-full" style={{ backgroundColor: stroke }} aria-hidden />
									{job}
								</span>
								<span className="flex items-baseline gap-1.5">
									{currentCount}명{deltaLabel ? <GrowthDelta value={deltaLabel} /> : null}
								</span>
							</p>
						</li>
					)
				})}
			</ul>
		</div>
	)
}

/**
 * 직업군별 직업 분포 스택 막대 (직전/최근 나란히).
 * 직업 1개 = 시점별 Bar 2개이며, stackId로 직업군 안에 쌓습니다.
 */
function GuildJobStackedBarChart({ data }: GuildJobStackedBarChartProps) {
	const { bars, rows, previousLabel, currentLabel } = data
	const hasAnyCount = rows.some((row) => row.previousTotal > 0 || row.currentTotal > 0)

	if (!hasAnyCount) {
		return <div className="text-grayscale-500 flex h-64 items-center justify-center text-xs">데이터 없음</div>
	}

	/**
	 * 범례는 '직전/최근'만 구분하므로, 다크나이트처럼 grayscale인 직업색은 피하고
	 * 채도 있는 stroke를 씁니다. (직전은 같은 색 + 투명도)
	 */
	const legendColor = bars.find((bar) => !bar.stroke.includes('grayscale'))?.stroke ?? 'var(--color-pastel-navy-500)'

	return (
		<div className="flex flex-col gap-2">
			<div className="text-grayscale-700 flex items-center justify-end gap-3 text-xs">
				<LegendItem label={previousLabel} color={legendColor} muted />
				<LegendItem label={currentLabel} color={legendColor} />
			</div>
			<div className={cn('h-64 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_BAR_HOVER_SCALE_CLASS)}>
				<ResponsiveContainer width="100%" height="100%">
					<BarChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={2} accessibilityLayer={false}>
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
						<Tooltip
							cursor={{ fill: 'var(--color-grayscale-100)' }}
							content={<StackedTooltip bars={bars} previousLabel={previousLabel} currentLabel={currentLabel} />}
						/>
						{bars.map(({ job, fill, stroke }) => {
							const dataKey = toJobStackKey('previous', job)

							return (
								<Bar
									key={dataKey}
									dataKey={dataKey}
									stackId="previous"
									fill={fill}
									fillOpacity={PREVIOUS_FILL_OPACITY}
									stroke={stroke}
									strokeOpacity={PREVIOUS_FILL_OPACITY}
									strokeWidth={1}
									maxBarSize={40}
									isAnimationActive={false}
								>
									<LabelList dataKey={dataKey} content={renderSegmentLabel} />
								</Bar>
							)
						})}
						{bars.map(({ job, fill, stroke }) => {
							const dataKey = toJobStackKey('current', job)

							return (
								<Bar
									key={dataKey}
									dataKey={dataKey}
									stackId="current"
									fill={fill}
									stroke={stroke}
									strokeWidth={1}
									maxBarSize={40}
									isAnimationActive={false}
								>
									<LabelList dataKey={dataKey} content={renderSegmentLabel} />
								</Bar>
							)
						})}
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}

export default GuildJobStackedBarChart
