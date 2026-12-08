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

/** 컨텐츠 점수 표 한 행 (표시 라벨 + 정렬용 값) */
type GuildScoreListMember = {
	name: string
	scoreLabel: string
	/** 정렬용 점수. bigint를 문자열로 직렬화 */
	scoreValue: string
	diffLabel: string | null
	diffPercentLabel: string | null
	/** 정렬용 변화율(%). 비교 불가면 null */
	diffPercentValue: number | null
}

/** 현상수배 단계 표 한 행 */
type GuildBountyStageListMember = {
	name: string
	stageLabel: string
	/** 정렬용 현재 단계 */
	stageValue: number
	diffLabel: string | null
	/** 정렬용 단계 변화량. 비교 불가면 null */
	diffValue: number | null
	/** 단계 동률 시 정렬용 전투력. bigint 문자열 */
	combatPowerValue: string
}

type GuildBountyContentData = {
	huntingScore: GuildSummaryStat
	stageDistribution: GuildComparisonDistribution
	/** 현재 길드원 클리어 단계·변화량 (탈퇴·미입력 제외) */
	memberStages: GuildBountyStageListMember[]
}

type GuildExpeditionContentData = {
	score: GuildSummaryStat
	guildPoints: GuildSummaryStat
	tierDistribution: GuildComparisonDistribution
	/** 점수 구간별 인원 (직전/최근) */
	scoreDistribution: GuildComparisonDistribution
	/** 현재 길드원 점수·변화량 (탈퇴·미입력 제외) */
	memberScores: GuildScoreListMember[]
}

/** 점수 총합 · 점수 분포 · 길드원 점수 표로 구성된 컨텐츠 id (대항전·수련장·길드보스) */
type GuildScoreContentId = Extract<GuildContentId, 'rivalry' | 'training' | 'guild-boss'>

/** 대항전·수련장·길드보스 하위 탭 데이터 (동일한 형태) */
type GuildScoreContentData = {
	score: GuildSummaryStat
	/** 점수 구간별 인원 (직전/최근) */
	scoreDistribution: GuildComparisonDistribution
	/** 현재 길드원 점수·변화량 (탈퇴·미입력 제외) */
	memberScores: GuildScoreListMember[]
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
	GuildBountyStageListMember,
	GuildComparisonBucket,
	GuildComparisonDistribution,
	GuildContentId,
	GuildContentsTabData,
	GuildExpeditionContentData,
	GuildScoreContentData,
	GuildScoreContentId,
	GuildScoreListMember,
	GuildSummaryStat
}
