import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'

import GrowthDelta from '@/features/guild/components/shared/growth-delta'
import type { GuildSummaryStat } from '@/features/guild/types/guild-contents-tab.type'

type GuildSummaryStatCardProps = {
	stat: GuildSummaryStat
}

/** 현재 총합과 직전 대비 증감(증감량 · 증감율)을 보여주는 요약 카드 */
function GuildSummaryStatCard({ stat }: GuildSummaryStatCardProps) {
	const { changeDeltaLabel, changePercentLabel, currentLabel, title } = stat

	return (
		<Card size="sm" className="min-w-0">
			<CardHeader>
				<CardTitle className="text-grayscale-600">{title}</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-1">
				<p className="text-grayscale-900 text-2xl font-semibold tabular-nums">{currentLabel}</p>
				<p className="text-grayscale-500 flex flex-wrap items-baseline gap-1 text-xs">
					<span>직전 대비</span>
					{/* 증감 정보가 없으면(직전 데이터 없음) 빈 값 표기를 그대로 보여줍니다. */}
					<GrowthDelta value={changeDeltaLabel} percentLabel={changePercentLabel} className="justify-start" />
				</p>
			</CardContent>
		</Card>
	)
}

export default GuildSummaryStatCard
