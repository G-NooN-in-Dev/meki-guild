import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import { cn } from '@shared/ui/utils'

import GrowthDelta from '@/features/guild/components/growth-delta'
import { GUILD_MEMBER_INFO_SECTIONS } from '@/features/guild/lib/guild-member-info-sections'
import type { GuildRosterSectionId } from '@/features/guild/types/guild-dashboard.type'
import type { GuildDetailMemberSectionCharts } from '@/features/guild/types/guild-detail-roster.type'
import { getContentGradeTextClass } from '@/libs/content-tier-band.constants'

type GuildMemberDetailCardsProps = {
	charts: Record<GuildRosterSectionId, GuildDetailMemberSectionCharts>
}

/** 항목별 Card. 세부 항목마다 최신 값과 직전 대비 증감량·증감율을 보여줍니다. */
function GuildMemberDetailCards({ charts }: GuildMemberDetailCardsProps) {
	return (
		<div className="xs:grid-cols-2 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3">
			{GUILD_MEMBER_INFO_SECTIONS.map((section) => {
				const { id, rows, title } = section
				const { metricSeries, rankSeries } = charts[id]
				// 순위 차트 라인 색과 맞춰 Card ↔ 차트 범례를 연결
				const accentColor = rankSeries[0]?.stroke

				return (
					<Card key={id} size="sm" className="min-w-0">
						<CardHeader className="border-b">
							<CardTitle className="flex items-center gap-2">
								<span
									aria-hidden
									className="inline-block size-2 shrink-0 rounded-full"
									style={{ backgroundColor: accentColor }}
								/>
								{title}
							</CardTitle>
						</CardHeader>
						<CardContent className="pt-4">
							<ul className="flex flex-col gap-3">
								{rows.map(({ label, seriesKey }) => {
									const series = metricSeries.find((item) => item.key === seriesKey)
									const latestLabel = series?.latestLabel ?? '-'

									return (
										<li key={seriesKey} className="flex items-start justify-between gap-x-3">
											<p className="text-grayscale-600 pt-0.5 text-xs font-medium">{label}</p>
											<div className="flex min-w-0 flex-col items-end gap-0.5 text-right">
												<span
													className={cn(
														'text-sm font-semibold break-keep whitespace-nowrap tabular-nums',
														seriesKey === 'expeditionGrade'
															? getContentGradeTextClass(latestLabel)
															: 'text-grayscale-900'
													)}
												>
													{latestLabel}
												</span>
												<GrowthDelta
													value={series?.changeDeltaLabel ?? null}
													percentLabel={series?.changePercentLabel ?? null}
												/>
											</div>
										</li>
									)
								})}
							</ul>
						</CardContent>
					</Card>
				)
			})}
		</div>
	)
}

export default GuildMemberDetailCards
