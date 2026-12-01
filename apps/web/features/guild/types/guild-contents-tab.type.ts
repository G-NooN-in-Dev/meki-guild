import type { GuildDashboardChartCardId, GuildMetricSeries } from '@/features/guild/types/guild-dashboard.type'

/** '길드 컨텐츠' 탭에서 선택할 수 있는 컨텐츠 id */
type GuildContentId = Exclude<GuildDashboardChartCardId, 'overview' | 'jobs'>

/** Card 1개에 보여줄 요약 수치 (현재 값 + 직전 대비 증감) */
type GuildSummaryStat = {
	title: string
	currentLabel: string
	/** 직전 대비 증감량. 비교 불가면 null */
	changeDeltaLabel: string | null
	/** 직전 대비 증감율. 증감량만 보여줄 지표는 null */
	changePercentLabel: string | null
}

/** 직전/최근 비교 막대 차트의 한 칸 (X축 구간 + 두 시점의 인원 수) */
type GuildComparisonBucket = {
	key: string
	label: string
	previous: number
	current: number
}

/** 직전/최근 비교 막대 차트 데이터 */
type GuildComparisonDistribution = {
	buckets: GuildComparisonBucket[]
	/** 범례용 (예: '직전 · 11.14') */
	previousLabel: string
	currentLabel: string
}

/** 직전 대비 점수 흐름. 산점도 색·모양 구분에 씁니다. */
type GuildScoreScatterTrend = 'up' | 'down' | 'same'

/**
 * 점수 산점도의 점 1개 (X=직전 점수, Y=최근 점수).
 * 직전·최근 점수가 완전히 같은 길드원은 좌표가 겹치므로 한 점으로 묶습니다.
 */
type GuildScoreScatterPoint = {
	/** 실명 목록. 화면 표시는 MemberDisplayName 으로 마스킹합니다. */
	names: string[]
	trend: GuildScoreScatterTrend
	/** 최근 점수 (Y축) */
	score: number
	scoreLabel: string
	/** 직전 점수 (X축) */
	previousScore: number
	previousScoreLabel: string
	/** 직전 대비 증감. 툴팁용 */
	diffLabel: string | null
	diffPercentLabel: string | null
}

/** 점수 산점도 데이터. 로그 축이라 도메인·눈금을 미리 계산해 넘깁니다. */
type GuildScoreScatterData = {
	points: GuildScoreScatterPoint[]
	domain: [number, number]
	ticks: number[]
	/** 직전 점수가 없거나 0점이라 산점도에서 빠진 길드원 실명 (신규·직전 미입력) */
	excludedNames: string[]
	/** 축 제목용 (예: '직전 · 11.14') */
	previousLabel: string
	currentLabel: string
}

/** 직전 대비 점수가 하락한 길드원 */
type GuildScoreDropMember = {
	name: string
	scoreLabel: string
	diffLabel: string | null
	diffPercentLabel: string | null
}

type GuildBountyContentData = {
	huntingScore: GuildSummaryStat
	stageDistribution: GuildComparisonDistribution
}

type GuildExpeditionContentData = {
	score: GuildSummaryStat
	guildPoints: GuildSummaryStat
	tierDistribution: GuildComparisonDistribution
	scoreScatter: GuildScoreScatterData
	scoreDrops: GuildScoreDropMember[]
}

/** 점수 총합 · 점수 분포 · 점수 하락 인원으로 구성된 컨텐츠 id (대항전·수련장·길드보스) */
type GuildScoreContentId = Extract<GuildContentId, 'rivalry' | 'training' | 'guild-boss'>

/** 대항전·수련장·길드보스 하위 탭 데이터 (동일한 형태) */
type GuildScoreContentData = {
	score: GuildSummaryStat
	scoreScatter: GuildScoreScatterData
	scoreDrops: GuildScoreDropMember[]
}

/** '길드 컨텐츠' 탭이 쓰는 데이터. 직렬화 가능한 값만 둡니다. */
type GuildContentsTabData = {
	/** 토벌전 길드 순위 · 현상수배 서버 내 순위(왼쪽 축) · 현상수배 전체 서버 내 순위(오른쪽 축) */
	expeditionBountyRankSeries: GuildMetricSeries[]
	/** 대항전 · 수련장 길드 순위 */
	rivalryTrainingRankSeries: GuildMetricSeries[]
	bounty: GuildBountyContentData
	expedition: GuildExpeditionContentData
	rivalry: GuildScoreContentData
	training: GuildScoreContentData
	guildBoss: GuildScoreContentData
}

export type {
	GuildBountyContentData,
	GuildComparisonBucket,
	GuildComparisonDistribution,
	GuildContentId,
	GuildContentsTabData,
	GuildExpeditionContentData,
	GuildScoreContentData,
	GuildScoreContentId,
	GuildScoreDropMember,
	GuildScoreScatterData,
	GuildScoreScatterPoint,
	GuildScoreScatterTrend,
	GuildSummaryStat
}
