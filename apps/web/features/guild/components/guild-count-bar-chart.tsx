'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import {
	RECHARTS_AXIS_TICK,
	RECHARTS_BAR_HOVER_SCALE_CLASS,
	RECHARTS_FOCUS_OUTLINE_RESET_CLASS
} from '@/features/guild/lib/recharts-styles'
import type { GuildCountBucket } from '@/features/guild/types/guild-status-tab.type'

type GuildCountBarChartProps = {
	data: GuildCountBucket[]
	/** 막대 색 */
	fill: string
	/** X축 라벨이 길면 기울여 겹침을 막습니다. */
	angledXAxis?: boolean
	/** Tooltip 제목 앞에 붙는 접두어 (예: 'Lv.') */
	tooltipLabelPrefix?: string
}

type CountTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildCountBucket }>
	labelPrefix: string
}

/** 툴팁: 구간 라벨 + 인원 수 */
function CountTooltip({ active, payload, labelPrefix }: CountTooltipProps): ReactNode {
	const bucket = payload?.[0]?.payload

	if (!active || !bucket) {
		return null
	}

	return (
		<div className="border-grayscale-200 bg-card rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-500 dark:text-grayscale-700 mb-1">
				{labelPrefix}
				{bucket.label}
			</p>
			<p className="text-grayscale-900 font-semibold tabular-nums">{bucket.count}명</p>
		</div>
	)
}

/** 구간별 인원 수 막대 차트 (X: 구간, Y: 인원 수). 전투력·레벨 분포에서 함께 씁니다. */
function GuildCountBarChart({ data, fill, angledXAxis = false, tooltipLabelPrefix = '' }: GuildCountBarChartProps) {
	if (data.length === 0) {
		return <div className="text-grayscale-500 flex h-56 items-center justify-center text-xs">데이터 없음</div>
	}

	return (
		<div className={cn('h-56 w-full min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS, RECHARTS_BAR_HOVER_SCALE_CLASS)}>
			<ResponsiveContainer width="100%" height="100%">
				<BarChart data={data} margin={{ top: 16, right: 8, left: 0, bottom: 0 }} accessibilityLayer={false}>
					<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" vertical={false} />
					<XAxis
						dataKey="label"
						tick={RECHARTS_AXIS_TICK}
						tickLine={false}
						axisLine={false}
						interval={0}
						angle={angledXAxis ? -30 : 0}
						textAnchor={angledXAxis ? 'end' : 'middle'}
						height={angledXAxis ? 48 : 24}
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
						content={<CountTooltip labelPrefix={tooltipLabelPrefix} />}
					/>
					<Bar dataKey="count" fill={fill} radius={[3, 3, 0, 0]} isAnimationActive={false}>
						{/* 0명 구간은 라벨을 숨깁니다. */}
						<LabelList
							dataKey="count"
							position="top"
							fontSize={10}
							fill="var(--color-grayscale-600)"
							formatter={(value: unknown) => (typeof value === 'number' && value > 0 ? value : '')}
						/>
					</Bar>
				</BarChart>
			</ResponsiveContainer>
		</div>
	)
}

export default GuildCountBarChart
