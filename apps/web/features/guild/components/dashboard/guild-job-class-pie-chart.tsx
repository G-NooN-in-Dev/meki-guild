'use client'

import { cn } from '@shared/ui/utils'
import type { ReactElement, ReactNode } from 'react'
import { Pie, PieChart, type PieSectorDataItem, ResponsiveContainer, Sector, Tooltip } from 'recharts'

import { RECHARTS_FOCUS_OUTLINE_RESET_CLASS } from '@/features/guild/lib/shared/recharts-styles'
import type { GuildJobClassSlice } from '@/features/guild/types/guild-status-tab.type'

type GuildJobClassPieChartProps = {
	slices: GuildJobClassSlice[]
}

type PieTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildJobClassSlice }>
}

/** 툴팁: 직업군 헤더 + 해당 직업군 안 직업별 인원 (바깥 라벨에 총원이 있으므로 비율은 생략) */
function PieTooltip({ active, payload }: PieTooltipProps): ReactNode {
	const slice = payload?.[0]?.payload

	if (!active || !slice) {
		return null
	}

	// 0명 직업은 생략해 툴팁을 짧게 유지합니다.
	const jobsWithMembers = slice.jobs.filter((job) => job.count > 0)

	return (
		<div className="border-grayscale-200 bg-card min-w-36 rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1.5 flex items-center gap-1.5">
				<span className="inline-block size-2 rounded-full" style={{ backgroundColor: slice.stroke }} aria-hidden />
				{slice.classLine}
			</p>
			<ul className="flex flex-col gap-1.5">
				{jobsWithMembers.map(({ job, count, stroke }) => (
					<li
						key={job}
						className="text-grayscale-900 flex items-baseline justify-between gap-3 font-semibold tabular-nums"
					>
						<span className="text-grayscale-700 flex items-center gap-1.5 font-medium">
							<span className="inline-block size-2 rounded-full" style={{ backgroundColor: stroke }} aria-hidden />
							{job}
						</span>
						{count}명
					</li>
				))}
			</ul>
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

/** 직업군(5개) 인원 비중 파이 차트. 바깥 라벨은 `직업군 N명`, 툴팁은 직업군 안 직업 분포입니다. */
function GuildJobClassPieChart({ slices }: GuildJobClassPieChartProps) {
	const total = slices.reduce((sum, slice) => sum + slice.count, 0)

	if (total === 0) {
		return <div className="text-grayscale-500 flex h-64 items-center justify-center text-xs">데이터 없음</div>
	}

	return (
		<div className={cn('h-64 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<PieChart accessibilityLayer={false}>
					<Tooltip content={<PieTooltip />} />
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
