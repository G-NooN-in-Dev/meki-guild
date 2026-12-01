'use client'

import { cn } from '@shared/ui/utils'
import type { ReactElement, ReactNode } from 'react'
import { Pie, PieChart, type PieSectorDataItem, ResponsiveContainer, Sector, Tooltip } from 'recharts'

import { RECHARTS_FOCUS_OUTLINE_RESET_CLASS } from '@/features/guild/lib/recharts-styles'
import type { GuildJobClassSlice } from '@/features/guild/types/guild-status-tab.type'

type GuildJobClassPieChartProps = {
	slices: GuildJobClassSlice[]
}

type PieTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildJobClassSlice }>
	total: number
}

/** 툴팁: 직업군 · 인원 수 · 비율 */
function PieTooltip({ active, payload, total }: PieTooltipProps): ReactNode {
	const slice = payload?.[0]?.payload

	if (!active || !slice) {
		return null
	}

	const percent = total > 0 ? Math.round((slice.count / total) * 1000) / 10 : 0

	return (
		<div className="border-grayscale-200 bg-card rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1 flex items-center gap-1.5">
				<span className="inline-block size-2 rounded-full" style={{ backgroundColor: slice.stroke }} aria-hidden />
				{slice.classLine}
			</p>
			<p className="text-grayscale-900 font-semibold tabular-nums">
				{slice.count}명 <span className="text-grayscale-500 dark:text-grayscale-700 font-normal">({percent}%)</span>
			</p>
		</div>
	)
}

type PieLabelProps = {
	x?: number
	y?: number
	textAnchor?: 'start' | 'middle' | 'end' | 'inherit'
	name?: string
	value?: number
}

/** 조각 바깥 라벨 `직업군 N명` */
function renderPieLabel({ x, y, textAnchor, name, value }: PieLabelProps): ReactElement {
	return (
		<text x={x} y={y} textAnchor={textAnchor} dominantBaseline="central" fontSize={12} fill={PIE_LABEL_FILL}>
			{name}{' '}
			<tspan fontWeight="700" fontSize={14}>
				{value}
			</tspan>{' '}
			명
		</text>
	)
}

/** hover 한 조각이 바깥으로 커지는 폭(px) */
const ACTIVE_SECTOR_GROW_PX = 6

/** 조각 라벨 글자색. 슬라이스 색(밝은 pastel)을 쓰면 라이트 모드에서 흐려 중간 톤 gray 로 고정합니다. */
const PIE_LABEL_FILL = 'var(--color-grayscale-700)'

/** 직업군(5개) 인원 비중 파이 차트. 라벨은 조각 바깥에 `직업군 N명`으로 표시합니다. */
function GuildJobClassPieChart({ slices }: GuildJobClassPieChartProps) {
	const total = slices.reduce((sum, slice) => sum + slice.count, 0)

	if (total === 0) {
		return <div className="text-grayscale-500 flex h-64 items-center justify-center text-xs">데이터 없음</div>
	}

	return (
		<div className={cn('h-64 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<PieChart accessibilityLayer={false}>
					<Tooltip content={<PieTooltip total={total} />} />
					<Pie
						data={slices.filter((slice) => slice.count > 0)}
						dataKey="count"
						nameKey="classLine"
						innerRadius="45%"
						outerRadius="70%"
						paddingAngle={2}
						strokeWidth={1.5}
						isAnimationActive={false}
						activeShape={(props: PieSectorDataItem) => (
							<Sector {...props} outerRadius={props.outerRadius + ACTIVE_SECTOR_GROW_PX} />
						)}
						label={renderPieLabel}
						labelLine={{ stroke: 'var(--color-grayscale-400)' }}
					/>
				</PieChart>
			</ResponsiveContainer>
		</div>
	)
}

export default GuildJobClassPieChart
