import type { GuildMetricSeries } from '@/features/guild/types/guild-dashboard.type'
import type { JobClassLine } from '@/libs/job-class.constants'

/** 막대 차트 한 칸 (구간 라벨 + 인원 수) */
type GuildCountBucket = {
	key: string
	label: string
	count: number
}

/** 직업군 파이 차트 조각 */
type GuildJobClassSlice = {
	classLine: JobClassLine
	count: number
	fill: string
	stroke: string
}

/** 스택 막대에서 직업 1개 = 독립 Bar 1개 */
type GuildJobStackedBar = {
	job: string
	classLine: JobClassLine
	fill: string
	stroke: string
}

/**
 * 스택 막대 한 행(직업군 1개).
 * 직업 키는 해당 직업군 소속일 때만 값을 가집니다. (다른 직업군 직업 키는 없음)
 */
type GuildJobStackedRow = {
	classLine: JobClassLine
	total: number
	[job: string]: number | string
}

type GuildJobStackedData = {
	bars: GuildJobStackedBar[]
	rows: GuildJobStackedRow[]
}

/** '전투력·레벨·직업' 탭이 쓰는 데이터. 클라이언트로 넘기므로 bigint 없이 직렬화 가능한 값만 둡니다. */
type GuildStatusTabData = {
	/** 최근 3주 총 전투력 시계열. 데이터가 없으면 null */
	combatPowerSeries: GuildMetricSeries | null
	/** 길드원 전투력 분포 (낮은 구간 → 높은 구간) */
	combatPowerDistribution: GuildCountBucket[]
	/** 길드원 레벨 분포 (1단위, 최소~최대 레벨 사이 빈 레벨 포함) */
	levelDistribution: GuildCountBucket[]
	/** 직업군(5개) 인원 비중 */
	jobClassSlices: GuildJobClassSlice[]
	/** 직업군별 직업 분포 */
	jobStacked: GuildJobStackedData
}

export type {
	GuildCountBucket,
	GuildJobClassSlice,
	GuildJobStackedBar,
	GuildJobStackedData,
	GuildJobStackedRow,
	GuildStatusTabData
}
