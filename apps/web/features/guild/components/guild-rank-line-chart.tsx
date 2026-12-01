'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import GrowthDelta from '@/features/guild/components/growth-delta'
import { buildIntegerYAxis, formatMetricValue } from '@/features/guild/lib/format-metric-series'
import {
	RECHARTS_AXIS_TICK,
	RECHARTS_FOCUS_OUTLINE_RESET_CLASS,
	RECHARTS_LEGEND_PROPS
} from '@/features/guild/lib/recharts-styles'
import type { GuildMetricPoint, GuildMetricSeries, GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'

type GuildRankLineChartProps = {
	/** 순위 시리즈. 시리즈마다 yAxisId(left/right)를 지정합니다. */
	series: GuildMetricSeries[]
}

type RankChartRow = {
	slot: GuildWeekSlot
	label: string
	/** 시리즈 key → 해당 주 점 (Tooltip용). 컨텐츠마다 수집일이 달라 점 단위로 보관합니다. */
	pointsByKey: Record<string, GuildMetricPoint | undefined>
	/** 시리즈 key → 순위 값 (Line dataKey) */
	[seriesKey: string]: unknown
}

type RankTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: RankChartRow }>
	series: GuildMetricSeries[]
}

/** 컨텐츠마다 수집일이 달라, X축은 날짜 대신 주차 슬롯으로 맞춥니다. */
const SLOT_LABELS = {
	older: '이전',
	previous: '직전',
	current: '최신'
} as const satisfies Record<GuildWeekSlot, string>

/** 정수 눈금을 전부 그려도 겹치지 않는 최대 개수. 넘으면 Recharts 자동 눈금을 씁니다. */
const MAX_EXPLICIT_TICKS = 8

/** 시리즈들을 슬롯 기준 한 줄씩의 행으로 합칩니다. */
function buildRankRows(seriesList: GuildMetricSeries[]): RankChartRow[] {
	const slots = seriesList[0]?.points.map((point) => point.slot) ?? []

	return slots.map((slot) => {
		const pointsByKey: RankChartRow['pointsByKey'] = {}
		const values: Record<string, number | null> = {}

		for (const { key, points } of seriesList) {
			const point = points.find((item) => item.slot === slot)
			pointsByKey[key] = point
			values[key] = point?.value ?? null
		}

		return { slot, label: SLOT_LABELS[slot], pointsByKey, ...values }
	})
}

/**
 * 한쪽 축의 순위 Y축 설정.
 * 고정 순위 스케일(rankDomain)이 모두 있으면 그 범위를, 아니면 데이터 범위(±1)를 정수 눈금으로 씁니다.
 * 순위는 숫자가 작을수록 좋으므로 호출부에서 reversed 로 뒤집습니다.
 */
function resolveRankAxis(seriesOnAxis: GuildMetricSeries[]) {
	const rankDomains = seriesOnAxis.map((item) => item.rankDomain)

	if (rankDomains.length > 0 && rankDomains.every((domain) => domain !== undefined)) {
		const min = Math.min(...rankDomains.map((domain) => domain.min))
		const max = Math.max(...rankDomains.map((domain) => domain.max))

		return {
			domain: [min, max] as [number, number],
			ticks: Array.from({ length: max - min + 1 }, (_, index) => min + index)
		}
	}

	const values = seriesOnAxis.flatMap((item) =>
		item.points.map((point) => point.value).filter((value): value is number => value !== null)
	)
	const axis = buildIntegerYAxis(values, { minFloor: 1 })

	return {
		domain: axis?.domain ?? (['auto', 'auto'] as const),
		ticks: axis && axis.ticks.length <= MAX_EXPLICIT_TICKS ? axis.ticks : undefined
	}
}

/** 툴팁: 시리즈별 순위 · 직전 주 대비 변동 · 수집일 */
function RankTooltip({ active, payload, series }: RankTooltipProps): ReactNode {
	const row = payload?.[0]?.payload

	if (!active || !row) {
		return null
	}

	return (
		<div className="border-grayscale-200 bg-card max-w-72 rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-2">{row.label}</p>
			<ul className="flex flex-col gap-1.5">
				{series.map(({ key, label, stroke }) => {
					const point = row.pointsByKey[key]
					const hasChange = Boolean(point?.changeDeltaLabel)

					return (
						<li key={key} className="flex flex-col gap-0.5">
							<p className="text-grayscale-900 flex flex-wrap items-baseline gap-x-1.5 font-semibold tabular-nums">
								<span
									className="inline-block size-2 shrink-0 rounded-full"
									style={{ backgroundColor: stroke }}
									aria-hidden
								/>
								<span className="text-grayscale-600 dark:text-grayscale-700 font-medium">{label}</span>
								{formatMetricValue(point?.value ?? null, 'rank')}
							</p>
							{point?.collectedAt || hasChange ? (
								<p className="text-grayscale-500 dark:text-grayscale-700 flex items-center gap-1.5 pl-3.5">
									{point?.collectedAt ? <span>{point.collectedAt}</span> : null}
									{hasChange ? (
										<>
											<span>직전 대비</span>
											<GrowthDelta value={point?.changeDeltaLabel ?? null} />
										</>
									) : null}
								</p>
							) : null}
						</li>
					)
				})}
			</ul>
		</div>
	)
}

/**
 * 순위 LineChart (X: 주차, Y: 순위). 1위가 위쪽에 오도록 Y축을 뒤집습니다.
 * 규모가 다른 순위(예: 서버 내 / 전체 서버)는 시리즈의 yAxisId 로 왼쪽·오른쪽 축에 나눕니다.
 */
function GuildRankLineChart({ series }: GuildRankLineChartProps) {
	const hasAnyValue = series.some((item) => item.points.some((point) => point.value !== null))

	if (!hasAnyValue) {
		return <div className="text-grayscale-500 flex h-64 items-center justify-center text-xs">데이터 없음</div>
	}

	const rows = buildRankRows(series)
	const leftSeries = series.filter((item) => item.yAxisId === 'left')
	const rightSeries = series.filter((item) => item.yAxisId === 'right')
	const leftAxis = resolveRankAxis(leftSeries)
	const rightAxis = resolveRankAxis(rightSeries)

	return (
		<div className={cn('h-64 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<LineChart data={rows} margin={{ top: 12, right: 8, left: 0, bottom: 0 }} accessibilityLayer={false}>
					<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" vertical={false} />
					<XAxis
						dataKey="label"
						tick={RECHARTS_AXIS_TICK}
						tickLine={false}
						axisLine={false}
						padding={{ left: 16, right: 16 }}
					/>
					{leftSeries.length > 0 ? (
						<YAxis
							yAxisId="left"
							width={32}
							tick={RECHARTS_AXIS_TICK}
							tickLine={false}
							axisLine={false}
							reversed
							allowDecimals={false}
							domain={leftAxis.domain}
							ticks={leftAxis.ticks}
						/>
					) : null}
					{rightSeries.length > 0 ? (
						<YAxis
							yAxisId="right"
							orientation="right"
							width={36}
							tick={RECHARTS_AXIS_TICK}
							tickLine={false}
							axisLine={false}
							reversed
							allowDecimals={false}
							domain={rightAxis.domain}
							ticks={rightAxis.ticks}
						/>
					) : null}
					<Tooltip
						cursor={{ stroke: 'var(--color-grayscale-400)', strokeWidth: 1, strokeDasharray: '4 4' }}
						content={<RankTooltip series={series} />}
					/>
					<Legend {...RECHARTS_LEGEND_PROPS} />
					{series.map(({ key, label, stroke, yAxisId }) => (
						<Line
							key={key}
							yAxisId={yAxisId}
							type="linear"
							dataKey={key}
							name={label}
							stroke={stroke}
							strokeWidth={2.5}
							dot={{ r: 3.5, fill: stroke, strokeWidth: 0 }}
							activeDot={{ r: 5, stroke: '#fff', strokeWidth: 2 }}
							connectNulls={false}
							isAnimationActive={false}
						/>
					))}
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}

export default GuildRankLineChart
