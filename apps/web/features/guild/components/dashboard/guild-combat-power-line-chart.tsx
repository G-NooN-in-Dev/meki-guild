'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import GrowthDelta from '@/features/guild/components/shared/growth-delta'
import { createMetricAxisTickFormatter, formatMetricValue } from '@/features/guild/lib/shared/format-metric-series'
import { RECHARTS_AXIS_TICK, RECHARTS_FOCUS_OUTLINE_RESET_CLASS } from '@/features/guild/lib/shared/recharts-styles'
import type { GuildMetricPoint, GuildMetricSeries } from '@/features/guild/types/guild-dashboard.type'

type GuildCombatPowerLineChartProps = {
	/** 총 전투력 시계열 (older → previous → current) */
	series: GuildMetricSeries
}

type CombatPowerTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildMetricPoint }>
	series: GuildMetricSeries
}

/** 툴팁: 수집일 · 총 전투력 · 직전 주 대비 증감량/증감율 */
function CombatPowerTooltip({ active, payload, series }: CombatPowerTooltipProps): ReactNode {
	const point = payload?.[0]?.payload

	if (!active || !point) {
		return null
	}

	const { changeDeltaLabel, changePercentLabel, collectedAt, label, value } = point

	return (
		<div className="border-grayscale-200 bg-card rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1">{collectedAt ?? label}</p>
			<p className="text-grayscale-900 font-semibold tabular-nums">{formatMetricValue(value, series.format)}</p>
			{changeDeltaLabel || changePercentLabel ? (
				<p className="text-grayscale-500 dark:text-grayscale-700 mt-1 flex items-center gap-1">
					<span>직전 대비</span>
					<GrowthDelta value={changeDeltaLabel} percentLabel={changePercentLabel} />
				</p>
			) : null}
		</div>
	)
}

/** 전투력 총합의 최근 3주 변화 (X: 수집일, Y: 전투력 총합) */
function GuildCombatPowerLineChart({ series }: GuildCombatPowerLineChartProps) {
	const { fill, points, stroke } = series
	const values = points.map((point) => point.value).filter((value): value is number => value !== null)

	if (values.length === 0) {
		return <div className="text-grayscale-500 flex h-56 items-center justify-center text-xs">데이터 없음</div>
	}

	const tickFormatter = createMetricAxisTickFormatter(values, series.format)

	return (
		<div className={cn('h-56 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<AreaChart data={points} margin={{ top: 12, right: 16, left: 0, bottom: 0 }} accessibilityLayer={false}>
					<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" vertical={false} />
					<XAxis
						dataKey="label"
						tick={RECHARTS_AXIS_TICK}
						tickLine={false}
						axisLine={false}
						padding={{ left: 16, right: 16 }}
					/>
					<YAxis
						width={56}
						tick={RECHARTS_AXIS_TICK}
						tickLine={false}
						axisLine={false}
						domain={['auto', 'auto']}
						tickFormatter={tickFormatter}
					/>
					<Tooltip
						cursor={{ stroke: 'var(--color-grayscale-400)', strokeWidth: 1, strokeDasharray: '4 4' }}
						content={<CombatPowerTooltip series={series} />}
					/>
					<Area
						type="linear"
						dataKey="value"
						name={series.label}
						stroke={stroke}
						fill={fill}
						strokeWidth={2}
						dot={{ r: 3.5, fill: stroke, strokeWidth: 0 }}
						activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }}
						connectNulls={false}
						isAnimationActive={false}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	)
}

export default GuildCombatPowerLineChart
