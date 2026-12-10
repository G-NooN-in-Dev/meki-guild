import GuildChartCard from '@/features/guild/components/shared/guild-chart-card'
import { GuildChartPlot } from '@/features/guild/components/shared/guild-chart-plot'
import { buildMemberRankSeries } from '@/features/guild/lib/members/build-member-rank-series'
import type { GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'

type GuildMemberRankCardProps = {
	charts: Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>
}

/** 길드 내 순위. 6개 항목의 최근 3주 순위 변화를 LineChart 한 장에 겹쳐 보여줍니다. */
function GuildMemberRankCard({ charts }: GuildMemberRankCardProps) {
	const rankSeries = buildMemberRankSeries(charts)

	return (
		<GuildChartCard title="길드 내 순위 변화">
			<GuildChartPlot plotSeries={rankSeries} heightClassName="h-72" lineType="linear" />
		</GuildChartCard>
	)
}

export default GuildMemberRankCard
