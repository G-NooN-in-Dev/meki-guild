'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { resolveSeriesYAxisId } from '@/features/guild/lib/shared/format-metric-series'
import { RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_LEGEND_PROPS } from '@/features/guild/lib/shared/recharts-styles'

import type { ChartPlotProps } from './guild-metric-chart.helpers'
import {
	buildCombinedRows,
	collectAxisValues,
	GuildCombinedTooltip,
	resolveAxisConfig
} from './guild-metric-chart.helpers'

/** 하나의 차트 그룹(멀티라인). */
function GuildChartPlot({ plotSeries, heightClassName = 'h-52', lineType = 'monotone' }: ChartPlotProps): ReactNode {
	const data = buildCombinedRows(plotSeries)
	const hasAnyValue = plotSeries.some((series) => series.points.some((point) => point.value !== null))

	const leftSeries = plotSeries.filter((series) => resolveSeriesYAxisId(series) === 'left')
	const rightSeries = plotSeries.filter((series) => resolveSeriesYAxisId(series) === 'right')
	const showLeft = leftSeries.length > 0
	const showRight = rightSeries.length > 0

	const leftAxis = resolveAxisConfig(leftSeries, collectAxisValues(leftSeries))
	const rightAxis = resolveAxisConfig(rightSeries, collectAxisValues(rightSeries))

	if (!hasAnyValue) {
		return <div className="text-grayscale-500 flex h-40 items-center justify-center text-xs">데이터 없음</div>
	}

	return (
		<div className={cn('w-full min-w-0', heightClassName, RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				{/* accessibilityLayer : focus 시 ring(border) 출력 여부 */}
				<LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} accessibilityLayer={false}>
					<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" vertical={false} />
					<XAxis
						dataKey="label"
						tick={{ fontSize: 10, fill: 'var(--color-grayscale-500)' }}
						tickLine={false}
						axisLine={false}
					/>
					{showLeft ? (
						<YAxis
							yAxisId="left"
							width={56}
							tick={{ fontSize: 10, fill: 'var(--color-grayscale-500)' }}
							tickLine={false}
							axisLine={false}
							domain={leftAxis.domain}
							ticks={leftAxis.ticks}
							reversed={leftAxis.reversed}
							allowDecimals={leftAxis.allowDecimals}
							tickFormatter={leftAxis.tickFormatter}
						/>
					) : null}
					{showRight ? (
						<YAxis
							yAxisId="right"
							orientation="right"
							width={48}
							tick={{ fontSize: 10, fill: 'var(--color-grayscale-500)' }}
							tickLine={false}
							axisLine={false}
							domain={rightAxis.domain}
							ticks={rightAxis.ticks}
							reversed={rightAxis.reversed}
							allowDecimals={rightAxis.allowDecimals}
							tickFormatter={rightAxis.tickFormatter}
						/>
					) : null}
					<Tooltip
						cursor={{ stroke: 'var(--color-grayscale-400)', strokeWidth: 1, strokeDasharray: '4 4' }}
						content={<GuildCombinedTooltip seriesList={plotSeries} />}
					/>
					<Legend height={28} {...RECHARTS_LEGEND_PROPS} />
					{plotSeries.map((series) => {
						const { key, label: seriesLabel, stroke } = series

						return (
							<Line
								key={key}
								yAxisId={resolveSeriesYAxisId(series)}
								type={lineType}
								dataKey={key}
								name={seriesLabel}
								stroke={stroke}
								strokeWidth={2.5}
								dot={{ r: 3.5, fill: stroke, strokeWidth: 0 }}
								activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }}
								connectNulls={false}
								isAnimationActive={false}
							/>
						)
					})}
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}

export { GuildChartPlot }
