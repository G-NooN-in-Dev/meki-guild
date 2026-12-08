'use client'

import { Button } from '@shared/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react'
import { useState } from 'react'

import GrowthDelta from '@/features/guild/components/growth-delta'
import MemberDisplayName from '@/features/guild/components/member-display-name'
import type { GuildScoreListMember } from '@/features/guild/types/guild-contents-tab.type'

type GuildScoreMemberListProps = {
	members: GuildScoreListMember[]
}

type SortKey = 'score' | 'diff'
type SortDirection = 'asc' | 'desc'

/** 비교 불가(null)는 오름/내림과 무관하게 항상 뒤로 보냅니다. */
function compareNullableNumbers(left: number | null, right: number | null, direction: SortDirection): number {
	if (left === null && right === null) {
		return 0
	}

	if (left === null) {
		return 1
	}

	if (right === null) {
		return -1
	}

	const compared = left === right ? 0 : left < right ? -1 : 1

	return direction === 'asc' ? compared : -compared
}

/** bigint 문자열 비교. 비교 불가(null)는 항상 뒤로 보냅니다. */
function compareScoreValues(left: string, right: string, direction: SortDirection): number {
	const leftValue = BigInt(left)
	const rightValue = BigInt(right)
	const compared = leftValue === rightValue ? 0 : leftValue < rightValue ? -1 : 1

	return direction === 'asc' ? compared : -compared
}

function getSortIcon(active: boolean, direction: SortDirection) {
	if (!active) {
		return <ArrowUpDownIcon aria-hidden className="size-3.5 opacity-50" />
	}

	return direction === 'asc' ? (
		<ArrowUpIcon aria-hidden className="size-3.5" />
	) : (
		<ArrowDownIcon aria-hidden className="size-3.5" />
	)
}

/** 전체 길드원 점수 목록 (이름 · 점수 · 증감량/증감율). 점수·변화량(퍼센트) 헤더로 정렬합니다. */
function GuildScoreMemberList({ members }: GuildScoreMemberListProps) {
	const [sortKey, setSortKey] = useState<SortKey>('score')
	const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

	if (members.length === 0) {
		return (
			<div className="text-grayscale-500 flex h-24 items-center justify-center text-xs">표시할 길드원이 없습니다.</div>
		)
	}

	const handleSort = (key: SortKey) => {
		if (sortKey === key) {
			setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
			return
		}

		setSortKey(key)
		setSortDirection('desc')
	}

	const sortedMembers = [...members].sort((left, right) => {
		if (sortKey === 'score') {
			return compareScoreValues(left.scoreValue, right.scoreValue, sortDirection)
		}

		return compareNullableNumbers(left.diffPercentValue, right.diffPercentValue, sortDirection)
	})

	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>이름</TableHead>
					<TableHead className="text-right">
						<Button
							type="button"
							variant="ghost"
							size="xs"
							className="text-foreground -mr-1.5 gap-1 font-medium"
							aria-label={`점수 ${sortKey === 'score' ? (sortDirection === 'asc' ? '오름차순' : '내림차순') : '정렬'}`}
							onClick={() => handleSort('score')}
						>
							점수
							{getSortIcon(sortKey === 'score', sortDirection)}
						</Button>
					</TableHead>
					<TableHead className="text-right">
						<Button
							type="button"
							variant="ghost"
							size="xs"
							className="text-foreground -mr-1.5 gap-1 font-medium"
							aria-label={`변화량 ${sortKey === 'diff' ? (sortDirection === 'asc' ? '오름차순' : '내림차순') : '정렬'}`}
							onClick={() => handleSort('diff')}
						>
							변화량
							{getSortIcon(sortKey === 'diff', sortDirection)}
						</Button>
					</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{sortedMembers.map(({ diffLabel, diffPercentLabel, name, scoreLabel }) => (
					<TableRow key={name}>
						<TableCell>
							<MemberDisplayName name={name} />
						</TableCell>
						<TableCell className="text-right tabular-nums">{scoreLabel}</TableCell>
						<TableCell className="text-right">
							<GrowthDelta value={diffLabel} percentLabel={diffPercentLabel} />
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}

export default GuildScoreMemberList
