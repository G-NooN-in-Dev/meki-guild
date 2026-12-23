'use client'

import type { ReactNode } from 'react'

import GrowthDelta from '@/features/guild/components/shared/growth-delta'
import {
	buildIntegerYAxis,
	buildTrainingYAxis,
	createMetricAxisTickFormatter,
	formatMetricValue
} from '@/features/guild/lib/shared/format-metric-series'
import type { GuildMetricSeries, GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'

type ChartPlotProps = {
	/** 이 차트에 그릴 라인만 (showInChart=true) */
	plotSeries: GuildMetricSeries[]
	/** 차트 높이 클래스. 기본 h-52 */
	heightClassName?: string
	/** 라인 보간 방식. 기본 monotone(곡선), linear면 꺾은선 */
	lineType?: 'monotone' | 'linear'
}

type ChartRow = {
	slot: GuildWeekSlot
	label: string
	collectedAt: string | null
	values: Record<string, number | null>
	valueLabels: Record<string, string | null>
	deltas: Record<string, string | null>
	percents: Record<string, string | null>
}

type CombinedTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: ChartRow; dataKey?: string | number }>
	seriesList: GuildMetricSeries[]
}

/** 모든 시리즈를 한 줄로 합칩니다. */
function buildCombinedRows(seriesList: GuildMetricSeries[]): ChartRow[] {
	const template = seriesList[0]?.points ?? []

	return template.map((point, index) => {
		const values: Record<string, number | null> = {}
		const valueLabels: Record<string, string | null> = {}
		const deltas: Record<string, string | null> = {}
		const percents: Record<string, string | null> = {}

		for (const series of seriesList) {
			const { key, points } = series
			const seriesPoint = points[index]

			values[key] = seriesPoint?.value ?? null
			valueLabels[key] = seriesPoint?.valueLabel ?? null
			deltas[key] = seriesPoint?.changeDeltaLabel ?? null
			percents[key] = seriesPoint?.changePercentLabel ?? null
		}

		const { collectedAt, label, slot } = point

		return {
			slot,
			label,
			collectedAt,
			values,
			valueLabels,
			deltas,
			percents,
			...Object.fromEntries(seriesList.map((series) => [series.key, values[series.key] ?? null]))
		}
	})
}

/** 차트 툴팁. 모든 시리즈 정보를 표시합니다. */
function GuildCombinedTooltip({ active, payload, seriesList }: CombinedTooltipProps): ReactNode {
	if (!active || !payload?.length) {
		return null
	}

	const row = payload[0]?.payload

	if (!row) {
		return null
	}

	const { collectedAt, deltas, label, percents, valueLabels, values } = row

	return (
		<div className="border-grayscale-200 bg-card max-w-72 rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-2">{collectedAt ?? label}</p>
			<ul className="flex flex-col gap-1.5">
				{seriesList.map((series) => {
					const { key, label: seriesLabel, stroke, format } = series
					const value = values[key] ?? null
					const valueLabel = valueLabels[key]
					const delta = deltas[key] ?? null
					const percent = percents[key] ?? null
					const hasChange = Boolean(delta || percent)

					return (
						<li key={key} className="flex flex-col gap-0.5">
							<p className="text-grayscale-900 flex flex-wrap items-baseline gap-x-1.5 font-semibold tabular-nums">
								<span
									className="inline-block size-2 shrink-0 rounded-full"
									style={{ backgroundColor: stroke }}
									aria-hidden
								/>
								<span className="text-grayscale-600 dark:text-grayscale-700 font-medium">{seriesLabel}</span>
								{valueLabel ?? formatMetricValue(value, format)}
							</p>
							{hasChange ? (
								<p className="text-grayscale-500 dark:text-grayscale-700 flex items-center gap-1 pl-3.5">
									<span>직전 대비</span>
									<GrowthDelta value={delta} percentLabel={percent} />
								</p>
							) : null}
						</li>
					)
				})}
			</ul>
		</div>
	)
}

/** 차트 Y축 설정을 계산합니다. */
function resolveAxisConfig(seriesOnAxis: GuildMetricSeries[], values: number[]) {
	const rankDomain = seriesOnAxis.find((series) => series.rankDomain)?.rankDomain
	const allRanks = seriesOnAxis.length > 0 && seriesOnAxis.every((series) => series.format === 'rank')
	const integerFormats = seriesOnAxis.every(
		(series) =>
			series.format === 'level' || series.format === 'stage' || series.format === 'rank' || series.format === 'count'
	)
	const lowerIsBetter = allRanks && seriesOnAxis.every((series) => series.lowerIsBetter)
	const format = seriesOnAxis[0]?.format ?? (allRanks ? 'rank' : integerFormats ? 'level' : 'korean')
	const tickFormatter = createMetricAxisTickFormatter(values, format)

	if (rankDomain && allRanks) {
		const max = Math.max(...seriesOnAxis.map((series) => series.rankDomain?.max ?? rankDomain.max))
		const min = Math.min(...seriesOnAxis.map((series) => series.rankDomain?.min ?? rankDomain.min))
		const span = max - min + 1

		/** 범위가 넓을 때(예: 1~30)는 1단위 눈금이 겹치므로 5단위 대표 눈금만 표시 */
		let ticks: number[]
		if (span <= 10) {
			ticks = Array.from({ length: span }, (_, index) => min + index)
		} else {
			ticks = [min]
			for (let tick = Math.ceil(min / 5) * 5; tick <= max; tick += 5) {
				/** 양 끝값(min/max)과 1 차이 나는 5배수 눈금은 라벨이 겹칠 수 있어 생략 */
				if (tick - min >= 2 && max - tick >= 2) {
					ticks.push(tick)
				}
			}
			if (ticks[ticks.length - 1] !== max) {
				ticks.push(max)
			}
		}

		return {
			domain: [min, max] as [number, number],
			ticks,
			reversed: true,
			allowDecimals: false,
			tickFormatter
		}
	}

	if (integerFormats && seriesOnAxis.length > 0) {
		const allCounts = seriesOnAxis.every((series) => series.format === 'count')
		/** 인원 수는 0이 최소 — 음수(-1) tick 없음 */
		const integerAxis = buildIntegerYAxis(values, allCounts ? { minFloor: 0 } : undefined)

		return {
			domain: integerAxis?.domain ?? (['auto', 'auto'] as const),
			ticks: integerAxis?.ticks,
			reversed: lowerIsBetter === true,
			allowDecimals: false,
			tickFormatter
		}
	}

	if (format === 'training') {
		const trainingAxis = buildTrainingYAxis(values)

		return {
			domain: trainingAxis?.domain ?? (['auto', 'auto'] as const),
			ticks: trainingAxis?.ticks,
			reversed: false,
			allowDecimals: true,
			tickFormatter
		}
	}

	return {
		domain: ['auto', 'auto'] as const,
		ticks: undefined,
		reversed: false,
		allowDecimals: true,
		tickFormatter
	}
}

function collectAxisValues(seriesList: GuildMetricSeries[]): number[] {
	return seriesList.flatMap((series) =>
		series.points.map((point) => point.value).filter((value): value is number => value !== null)
	)
}

export { buildCombinedRows, collectAxisValues, GuildCombinedTooltip, resolveAxisConfig }
export type { ChartPlotProps, ChartRow, CombinedTooltipProps }
