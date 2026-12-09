import type { GuildComparisonDistribution } from '@/features/guild/types/guild-contents-tab.type'
import type { GuildMetricSeries } from '@/features/guild/types/guild-dashboard.type'
import type { JobClassLine } from '@/libs/job-class.constants'

/** 직업군 파이 조각 안, 세부 직업 1개 */
type GuildJobClassJobCount = {
	job: string
	count: number
	fill: string
	stroke: string
}

/** 직업군 파이 차트 조각 */
type GuildJobClassSlice = {
	classLine: JobClassLine
	count: number
	fill: string
	stroke: string
	/** 해당 직업군 안 직업별 인원 (툴팁용) */
	jobs: GuildJobClassJobCount[]
}

/** 스택 막대에서 직업 1개 = 독립 Bar 1개 */
type GuildJobStackedBar = {
	job: string
	classLine: JobClassLine
	fill: string
	stroke: string
}

/**
 * 직전/최근 비교 스택 막대 한 행(직업군 1개).
 * 직업 값은 `previous:${job}` / `current:${job}` 키로 둡니다.
 */
type GuildJobStackedRow = {
	classLine: JobClassLine
	previousTotal: number
	currentTotal: number
	[jobKey: string]: number | string
}

/** 직업군별 직전/최근 직업 분포 스택 */
type GuildJobStackedData = {
	bars: GuildJobStackedBar[]
	rows: GuildJobStackedRow[]
	previousLabel: string
	currentLabel: string
}

/** '전투력·레벨·직업' 탭이 쓰는 데이터. 클라이언트로 넘기므로 bigint 없이 직렬화 가능한 값만 둡니다. */
type GuildStatusTabData = {
	/** 최근 3주 총 전투력 시계열. 데이터가 없으면 null */
	combatPowerSeries: GuildMetricSeries | null
	/** 길드원 전투력 분포 (직전/최근 비교, 낮은 구간 → 높은 구간) */
	combatPowerDistribution: GuildComparisonDistribution
	/** 길드원 레벨 분포 (직전/최근 비교, 1단위, 두 주 min~max 사이 빈 레벨 포함) */
	levelDistribution: GuildComparisonDistribution
	/** 직업군(5개) 인원 비중 */
	jobClassSlices: GuildJobClassSlice[]
	/** 직업군별 직업 분포 (직전/최근 나란히 스택) */
	jobStacked: GuildJobStackedData
}

export type {
	GuildJobClassJobCount,
	GuildJobClassSlice,
	GuildJobStackedBar,
	GuildJobStackedData,
	GuildJobStackedRow,
	GuildStatusTabData
}
