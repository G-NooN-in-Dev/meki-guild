'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { useState } from 'react'

import GrowthDelta from '@/features/guild/components/shared/growth-delta'
import MemberDisplayName from '@/features/guild/components/shared/member-display-name'
import SortableTableHead from '@/features/guild/components/shared/sortable-table-head'
import type { SortDirection } from '@/features/guild/lib/shared/compare-sortable-values'

type MetricSortKey = 'metric' | 'diff'

type GuildMemberMetricListProps<T extends { name: string }> = {
	members: T[]
	/** 가운데 열 헤더 (예: '점수', '단계') */
	metricColumnLabel: string
	getMetricLabel: (_row: T) => string
	getDiffLabel: (_row: T) => string | null
	getDiffPercentLabel?: (_row: T) => string | null
	compareMetric: (_left: T, _right: T, _direction: SortDirection) => number
	compareDiff: (_left: T, _right: T, _direction: SortDirection) => number
	/** 1차 정렬이 같을 때 쓰는 타이브레이크 (예: 전투력) */
	compareTiebreak?: (_left: T, _right: T) => number
}

/**
 * 이름 · 지표 · 변화량 3열 표.
 * 점수/단계 등 컨텐츠별 차이는 라벨·비교 함수로만 주입합니다.
 */
function GuildMemberMetricList<T extends { name: string }>({
	members,
	metricColumnLabel,
	getMetricLabel,
	getDiffLabel,
	getDiffPercentLabel,
	compareMetric,
	compareDiff,
	compareTiebreak
}: GuildMemberMetricListProps<T>) {
	const [sortKey, setSortKey] = useState<MetricSortKey>('metric')
	const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

	if (members.length === 0) {
		return (
			<div className="text-grayscale-500 flex h-24 items-center justify-center text-xs">표시할 길드원이 없습니다.</div>
		)
	}

	const handleSort = (key: MetricSortKey) => {
		if (sortKey === key) {
			setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
			return
		}

		setSortKey(key)
		setSortDirection('desc')
	}

	const sortedMembers = [...members].sort((left, right) => {
		const primary =
			sortKey === 'metric' ? compareMetric(left, right, sortDirection) : compareDiff(left, right, sortDirection)

		if (primary !== 0 || !compareTiebreak) {
			return primary
		}

		return compareTiebreak(left, right)
	})

	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>이름</TableHead>
					<SortableTableHead
						label={metricColumnLabel}
						active={sortKey === 'metric'}
						direction={sortDirection}
						onSort={() => handleSort('metric')}
					/>
					<SortableTableHead
						label="변화량"
						active={sortKey === 'diff'}
						direction={sortDirection}
						onSort={() => handleSort('diff')}
					/>
				</TableRow>
			</TableHeader>
			<TableBody>
				{sortedMembers.map((member) => (
					<TableRow key={member.name}>
						<TableCell>
							<MemberDisplayName name={member.name} />
						</TableCell>
						<TableCell className="text-right tabular-nums">{getMetricLabel(member)}</TableCell>
						<TableCell className="text-right">
							<GrowthDelta value={getDiffLabel(member)} percentLabel={getDiffPercentLabel?.(member)} />
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}

export default GuildMemberMetricList
