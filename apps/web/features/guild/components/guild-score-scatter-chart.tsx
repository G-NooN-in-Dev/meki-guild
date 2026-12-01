'use client'

import { cn } from '@shared/ui/utils'
import type { ReactNode } from 'react'
import type { ScatterShapeProps } from 'recharts'
import {
	CartesianGrid,
	ReferenceLine,
	ResponsiveContainer,
	Scatter,
	ScatterChart,
	Tooltip,
	useActiveTooltipDataPoints,
	XAxis,
	YAxis,
	ZAxis
} from 'recharts'

import GrowthDelta from '@/features/guild/components/growth-delta'
import MemberDisplayName from '@/features/guild/components/member-display-name'
import { formatMetricValue } from '@/features/guild/lib/format-metric-series'
import { RECHARTS_AXIS_TICK, RECHARTS_FOCUS_OUTLINE_RESET_CLASS } from '@/features/guild/lib/recharts-styles'
import type {
	GuildScoreScatterData,
	GuildScoreScatterPoint,
	GuildScoreScatterTrend
} from '@/features/guild/types/guild-contents-tab.type'

type GuildScoreScatterChartProps = {
	data: GuildScoreScatterData
	/** 상승한 길드원 점 색 (컨텐츠별 대표색) */
	fill: string
}

type ScoreTooltipProps = {
	active?: boolean
	payload?: ReadonlyArray<{ payload?: GuildScoreScatterPoint }>
}

type RatioGuide = {
	/** 직전 대비 최근 점수 배율 (1.5 = +50%) */
	ratio: number
	label: string
}

type RatioPoint = { x: number; y: number }

type ScorePointShapeProps = ScatterShapeProps & {
	fill: string
}

type LegendMarkerProps = {
	fill: string
}

/** 툴팁에 이름을 나열하는 최대 인원. 넘으면 '외 N명'으로 줄입니다. */
const TOOLTIP_MAX_NAMES = 5

/** 변동 없음/하락 점 색. 상승 색은 컨텐츠별 대표색을 씁니다. */
const SAME_FILL = 'var(--color-grayscale-400)'
const DOWN_FILL = 'var(--color-danger-500)'

/** 점이 겹쳐도 보이도록 살짝 투명하게 둡니다. */
const POINT_FILL_OPACITY = 0.75

/** 활성(툴팁이 열린) 점의 확대 배율과, 나머지 점에 거는 blur 반경(px) */
const ACTIVE_POINT_SCALE = 1.5
const INACTIVE_POINT_BLUR = 1.5

/** 활성 점 강조색 */
const ACTIVE_POINT_MIX_PERCENT = 65
const ACTIVE_POINT_STROKE = 'var(--color-grayscale-900)'

/** 대각선(변동 없음)과 평행한 보조선. 얼마나 변했는지 가늠하는 기준입니다. */
const RATIO_GUIDES: readonly RatioGuide[] = [
	{ ratio: 1.5, label: '+50%' },
	{ ratio: 0.7, label: '-30%' }
]

const AXIS_TITLE_STYLE = { fontSize: 11, fill: 'var(--color-grayscale-600)' } as const

/** 눈금 라벨 */
const formatScoreTick = (value: number) => formatMetricValue(value, 'korean')

/**
 * 최근 = 직전 × ratio 인 보조선을 도메인 안쪽으로 잘라 만듭니다.
 * 도메인 밖으로 나가는 선은 recharts가 통째로 버리므로 끝점을 미리 맞춥니다.
 * 도메인과 겹치지 않으면 null.
 */
const toRatioSegment = (ratio: number, [lower, upper]: [number, number]): [RatioPoint, RatioPoint] | null => {
	const startX = Math.max(lower, lower / ratio)
	const endX = Math.min(upper, upper / ratio)

	if (startX >= endX) {
		return null
	}

	return [
		{ x: startX, y: startX * ratio },
		{ x: endX, y: endX * ratio }
	]
}

/**
 * 산점도 점. recharts가 툴팁으로 활성화한(hover/focus된) 점 좌표를 기준으로
 * 활성 점은 확대·진한 색·외곽선으로 강조하고, 활성 점이 있을 때 나머지 점은 흐리게 합니다.
 * 점 좌표(직전·최근 점수)가 같으면 같은 점으로 봅니다.
 */
function ScorePointShape({ cx, cy, fill, payload, width }: ScorePointShapeProps) {
	const activePoints = useActiveTooltipDataPoints<GuildScoreScatterPoint>()

	if (cx === undefined || cy === undefined) {
		return null
	}

	const hasActivePoint = (activePoints?.length ?? 0) > 0
	const isActive =
		hasActivePoint &&
		(activePoints ?? []).some(
			(point) => point.previousScore === payload?.previousScore && point.score === payload?.score
		)
	const radius = width / 2
	// 활성 점은 색을 진하게(불투명) 바꾸고 외곽선을 둘러 눈에 띄게 합니다.
	const pointStyle = {
		fill: isActive ? `color-mix(in oklab, ${fill} ${ACTIVE_POINT_MIX_PERCENT}%, ${ACTIVE_POINT_STROKE})` : fill,
		fillOpacity: isActive ? 1 : POINT_FILL_OPACITY,
		stroke: isActive ? ACTIVE_POINT_STROKE : 'none',
		strokeWidth: 1,
		transition: 'fill 150ms ease-out, fill-opacity 150ms ease-out'
	}

	return (
		<g
			style={{
				transformOrigin: `${cx}px ${cy}px`,
				transform: `scale(${isActive ? ACTIVE_POINT_SCALE : 1})`,
				filter: hasActivePoint && !isActive ? `blur(${INACTIVE_POINT_BLUR}px)` : 'none',
				transition: 'transform 150ms ease-out, filter 150ms ease-out'
			}}
		>
			<circle cx={cx} cy={cy} r={radius} style={pointStyle} />
		</g>
	)
}

/** 범례 마커: 점과 같은 색의 원 */
function LegendMarker({ fill }: LegendMarkerProps) {
	return <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: fill }} />
}

/** 툴팁: 길드원 이름(들) + 직전/최근 점수 + 증감. 이름은 잠금 상태면 별칭으로 가립니다. */
function ScoreTooltip({ active, payload }: ScoreTooltipProps): ReactNode {
	const point = payload?.[0]?.payload

	if (!active || !point) {
		return null
	}

	const { diffLabel, diffPercentLabel, names, previousScoreLabel, scoreLabel } = point
	const visibleNames = names.slice(0, TOOLTIP_MAX_NAMES)
	const hiddenCount = names.length - visibleNames.length

	return (
		<div className="border-grayscale-200 bg-card rounded-lg border px-3 py-2 text-xs shadow-md">
			<p className="text-grayscale-900 mb-1 font-semibold">
				{visibleNames.map((name, index) => (
					<span key={name}>
						{index > 0 ? ', ' : null}
						<MemberDisplayName name={name} />
					</span>
				))}
				{hiddenCount > 0 ? ` 외 ${hiddenCount}명` : null}
			</p>
			<dl className="text-grayscale-600 dark:text-grayscale-700 flex flex-col gap-0.5 tabular-nums">
				<div className="flex justify-between gap-4">
					<dt>최근</dt>
					<dd>{scoreLabel}</dd>
				</div>
				<div className="flex justify-between gap-4">
					<dt>직전</dt>
					<dd>{previousScoreLabel}</dd>
				</div>
				{diffLabel ? (
					<div className="flex justify-between gap-4">
						<dt>증감</dt>
						<dd>
							{/* 상승/하락 색은 하락 인원 표와 같은 GrowthDelta 규칙을 따릅니다. */}
							<GrowthDelta value={diffLabel} percentLabel={diffPercentLabel} />
						</dd>
					</div>
				) : null}
			</dl>
		</div>
	)
}

/**
 * 길드원 점수 산점도. X=직전 점수, Y=최근 점수이며 점선 대각선이 '변동 없음' 기준입니다.
 * - 상승(컨텐츠 대표색)·하락(빨강)·변동 없음(회색)으로 점 색을 나눕니다.
 * - 대각선과 평행한 옅은 보조선(+50%, -30%)으로 변동폭을 가늠합니다.
 * - 직전·최근 점수가 같은 길드원은 한 점으로 묶고, 직전 기록이 없는 길드원은 목록으로 따로 보여줍니다.
 * - X·Y가 같은 로그 도메인이라 정사각형으로 그려야 대각선이 45°로 보입니다.
 */
function GuildScoreScatterChart({ data, fill }: GuildScoreScatterChartProps) {
	const { currentLabel, domain, excludedNames, points, previousLabel, ticks } = data

	if (points.length === 0) {
		return <div className="text-grayscale-500 flex h-80 items-center justify-center text-xs">데이터 없음</div>
	}

	const [lower, upper] = domain
	const pointsByTrend = {
		up: points.filter(({ trend }) => trend === 'up'),
		down: points.filter(({ trend }) => trend === 'down'),
		same: points.filter(({ trend }) => trend === 'same')
	} satisfies Record<GuildScoreScatterTrend, GuildScoreScatterPoint[]>
	// 겹친 점은 한 점이지만 범례 인원 수는 길드원 기준으로 셉니다.
	const countMembers = (target: GuildScoreScatterPoint[]) => target.reduce((sum, { names }) => sum + names.length, 0)
	const ratioSegments = RATIO_GUIDES.flatMap((guide) => {
		const segment = toRatioSegment(guide.ratio, domain)

		return segment ? [{ ...guide, segment }] : []
	})

	return (
		<div className="flex w-full min-w-0 flex-col gap-2">
			<div className="text-grayscale-700 flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-xs">
				<span className="flex items-center gap-1.5">
					<LegendMarker fill={fill} />
					상승 {countMembers(pointsByTrend.up)}명
				</span>
				<span className="flex items-center gap-1.5">
					<LegendMarker fill={DOWN_FILL} />
					하락 {countMembers(pointsByTrend.down)}명
				</span>
				<span className="flex items-center gap-1.5">
					<LegendMarker fill={SAME_FILL} />
					변동 없음 {countMembers(pointsByTrend.same)}명
				</span>
			</div>

			<div className={cn('mx-auto aspect-square w-full max-w-xl min-w-0', RECHARTS_FOCUS_OUTLINE_RESET_CLASS)}>
				<ResponsiveContainer width="100%" height="100%">
					<ScatterChart margin={{ top: 12, right: 16, left: 0, bottom: 0 }} accessibilityLayer={false}>
						<CartesianGrid strokeDasharray="3 3" stroke="var(--color-grayscale-200)" />
						<XAxis
							type="number"
							dataKey="previousScore"
							name="직전"
							scale="log"
							domain={domain}
							ticks={ticks}
							allowDataOverflow
							height={40}
							tick={RECHARTS_AXIS_TICK}
							tickLine={false}
							axisLine={false}
							tickFormatter={formatScoreTick}
							label={{ value: previousLabel, position: 'insideBottom', offset: 4, style: AXIS_TITLE_STYLE }}
						/>
						<YAxis
							type="number"
							dataKey="score"
							name="최근"
							scale="log"
							domain={domain}
							ticks={ticks}
							allowDataOverflow
							width={60}
							tick={RECHARTS_AXIS_TICK}
							tickLine={false}
							axisLine={false}
							tickFormatter={formatScoreTick}
							label={{
								value: currentLabel,
								angle: -90,
								position: 'insideLeft',
								offset: 8,
								style: { ...AXIS_TITLE_STYLE, textAnchor: 'middle' }
							}}
						/>
						{/* 점 크기를 고정합니다. */}
						<ZAxis range={[56, 56]} />
						{/* 대각선과 평행한 변동폭 보조선 */}
						{ratioSegments.map(({ label, ratio, segment }) => (
							<ReferenceLine
								key={ratio}
								segment={segment}
								stroke="var(--color-grayscale-300)"
								strokeDasharray="2 4"
								label={{ value: label, position: 'insideTopRight', fontSize: 10, fill: 'var(--color-grayscale-500)' }}
							/>
						))}
						{/* 직전 = 최근인 대각선(변동 없음 기준선) */}
						<ReferenceLine
							segment={[
								{ x: lower, y: lower },
								{ x: upper, y: upper }
							]}
							stroke="var(--color-grayscale-400)"
							strokeDasharray="4 4"
						/>
						<Tooltip
							cursor={{ strokeDasharray: '3 3', stroke: 'var(--color-grayscale-400)' }}
							content={<ScoreTooltip />}
						/>
						<Scatter
							name="변동 없음"
							data={pointsByTrend.same}
							shape={(props: ScatterShapeProps) => <ScorePointShape {...props} fill={SAME_FILL} />}
							isAnimationActive={false}
						/>
						<Scatter
							name="하락"
							data={pointsByTrend.down}
							shape={(props: ScatterShapeProps) => <ScorePointShape {...props} fill={DOWN_FILL} />}
							isAnimationActive={false}
						/>
						<Scatter
							name="상승"
							data={pointsByTrend.up}
							shape={(props: ScatterShapeProps) => <ScorePointShape {...props} fill={fill} />}
							isAnimationActive={false}
						/>
					</ScatterChart>
				</ResponsiveContainer>
			</div>

			<p className="text-grayscale-500 text-xs">대각선을 기준으로 위쪽일수록 점수 상승률이 높습니다.</p>

			{excludedNames.length > 0 ? (
				<details className="text-grayscale-500 text-xs">
					<summary className="cursor-pointer">
						직전 기록이 없거나 0점이라 제외된 길드원 {excludedNames.length} 명
					</summary>
					<p className="text-grayscale-700 mt-1">
						{excludedNames.map((name, index) => (
							<span key={name}>
								{index > 0 ? ', ' : null}
								<MemberDisplayName name={name} />
							</span>
						))}
					</p>
				</details>
			) : null}
		</div>
	)
}

export default GuildScoreScatterChart
