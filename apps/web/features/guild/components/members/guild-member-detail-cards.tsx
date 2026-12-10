import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'

import { GuildComposedChartPlot } from '@/features/guild/components/shared/guild-composed-chart-plot'
import { GUILD_MEMBER_INFO_SECTIONS } from '@/features/guild/lib/members/guild-member-info-sections'
import type { GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'

type GuildMemberDetailCardsProps = {
	charts: Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>
}

/** 항목별 Card. 지난 3주 metricSeries 를 ComposedChart 로 보여줍니다. */
function GuildMemberDetailCards({ charts }: GuildMemberDetailCardsProps) {
	return (
		<div className="xs:grid-cols-2 grid min-w-0 grid-cols-1 gap-4">
			{GUILD_MEMBER_INFO_SECTIONS.map((section) => {
				const { id, title } = section
				const { metricSeries, rankSeries } = charts[id]
				const plotSeries = metricSeries.filter((series) => series.showInChart)
				// 순위 차트 라인 색과 맞춰 Card ↔ 차트 범례를 연결
				const accentColor = rankSeries[0]?.stroke

				return (
					<Card key={id} size="sm" className="min-w-0">
						<CardHeader className="border-b group-data-[size=sm]/card:px-3">
							<CardTitle className="flex items-center gap-2">
								<span
									aria-hidden
									className="inline-block size-2 shrink-0 rounded-full"
									style={{ backgroundColor: accentColor }}
								/>
								{title}
							</CardTitle>
						</CardHeader>
						<CardContent className="pt-4 group-data-[size=sm]/card:px-2">
							<GuildComposedChartPlot plotSeries={plotSeries} heightClassName="h-48" />
						</CardContent>
					</Card>
				)
			})}
		</div>
	)
}

export default GuildMemberDetailCards
