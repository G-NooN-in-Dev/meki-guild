import { Card, CardContent, CardHeader, CardTitle } from '@shared/ui/card'
import type { ReactNode } from 'react'

type GuildChartCardProps = {
	title: string
	children: ReactNode
}

/** 제목 + 차트/표 본문을 담는 공통 카드 (길드 컨텐츠 하위 탭용) */
function GuildChartCard({ title, children }: GuildChartCardProps) {
	return (
		<Card size="sm" className="min-w-0">
			<CardHeader className="border-b">
				<CardTitle>{title}</CardTitle>
			</CardHeader>
			<CardContent className="pt-4">{children}</CardContent>
		</Card>
	)
}

export default GuildChartCard
