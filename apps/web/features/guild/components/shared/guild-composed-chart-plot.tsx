'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import { Area, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { resolveSeriesYAxisId } from '@/features/guild/lib/shared/format-metric-series'
import { RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_LEGEND_PROPS } from '@/features/guild/lib/shared/recharts-styles'

import type { ChartPlotProps } from './guild-metric-chart.helpers'
import {
	buildCombinedRows,
	collectAxisValues,
	GuildCombinedTooltip,
	resolveAxisConfig
} from './guild-metric-chart.helpers'

/**
 * Line + Area ComposedChart.
 * overlay Y축은 눈금 없이 스케일만 잡아 등급 등 별도 스케일 시리즈를 그립니다.
 */
function GuildComposedChartPlot({ plotSeries, heightClassName = 'h-52' }: Omit<ChartPlotProps, 'lineType'>): ReactNode {
	const data = buildCombinedRows(plotSeries)
	const hasAnyValue = plotSeries.some((series) => series.points.some((point) => point.value !== null))

	const leftSeries = plotSeries.filter((series) => resolveSeriesYAxisId(series) === 'left')
	const rightSeries = plotSeries.filter((series) => resolveSeriesYAxisId(series) === 'right')
	const overlaySeries = plotSeries.filter((series) => resolveSeriesYAxisId(series) === 'overlay')
	const showLeft = leftSeries.length > 0
	const showRight = rightSeries.length > 0
	const showOverlay = overlaySeries.length > 0

	const leftAxis = resolveAxisConfig(leftSeries, collectAxisValues(leftSeries))
	const rightAxis = resolveAxisConfig(rightSeries, collectAxisValues(rightSeries))
	/**
	 * overlay(등급 Area 등)는 아래에서 위로 채우기 위해 반전하지 않습니다.
	 * 순위 반전축이면 Area 채움이 위에서 내려와 보입니다.
	 */
	const overlayAxis = {
		...resolveAxisConfig(overlaySeries, collectAxisValues(overlaySeries)),
		reversed: false
	}

	if (!hasAnyValue) {
		return <div className="text-grayscale-500 flex h-40 items-center justify-center text-xs">데이터 없음</div>
	}

	/**
	 * 상세 카드(2열·좁은 폭)용 margin.
	 * Y축 width 는 `3,000만` · `1,234억` 처럼 4자리+단위가 잘리지 않게 둡니다.
	 */
	const chartMargin = { top: 8, right: showRight ? 0 : 4, left: 0, bottom: 0 }

	return (
		<div className={cn('w-full min-w-0', heightClassName, RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<ComposedChart data={data} margin={chartMargin} accessibilityLayer={false}>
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
					{showOverlay ? (
						<YAxis
							yAxisId="overlay"
							hide
							domain={overlayAxis.domain}
							ticks={overlayAxis.ticks}
							reversed={overlayAxis.reversed}
							allowDecimals={overlayAxis.allowDecimals}
						/>
					) : null}
					<Tooltip
						cursor={{ stroke: 'var(--color-grayscale-400)', strokeWidth: 1, strokeDasharray: '4 4' }}
						content={<GuildCombinedTooltip seriesList={plotSeries} />}
					/>
					<Legend height={28} {...RECHARTS_LEGEND_PROPS} />
					{plotSeries.map((series) => {
						const { key, label: seriesLabel, stroke, fill, chartType } = series
						const yAxisId = resolveSeriesYAxisId(series)

						if (chartType === 'area') {
							return (
								<Area
									key={key}
									yAxisId={yAxisId}
									type="linear"
									dataKey={key}
									name={seriesLabel}
									stroke={stroke}
									fill={fill}
									strokeWidth={2}
									dot={{ r: 3, fill: stroke, strokeWidth: 0 }}
									activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }}
									connectNulls={false}
									isAnimationActive={false}
								/>
							)
						}

						return (
							<Line
								key={key}
								yAxisId={yAxisId}
								type="linear"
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
				</ComposedChart>
			</ResponsiveContainer>
		</div>
	)
}

export { GuildComposedChartPlot }
