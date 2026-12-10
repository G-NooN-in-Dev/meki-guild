'use client'

import { Button } from '@shared/ui/button'
import { TableHead } from '@shared/ui/table'
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from 'lucide-react'

import type { SortDirection } from '@/features/guild/lib/shared/compare-sortable-values'

type SortableTableHeadProps = {
	label: string
	active: boolean
	direction: SortDirection
	onSort: () => void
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

/** 우측 정렬 숫자열용 정렬 헤더 버튼 */
function SortableTableHead({ active, direction, label, onSort }: SortableTableHeadProps) {
	const directionLabel = active ? (direction === 'asc' ? '오름차순' : '내림차순') : '정렬'

	return (
		<TableHead className="text-right">
			<Button
				type="button"
				variant="ghost"
				size="xs"
				className="text-foreground -mr-1.5 gap-1 font-medium"
				aria-label={`${label} ${directionLabel}`}
				onClick={onSort}
			>
				{label}
				{getSortIcon(active, direction)}
			</Button>
		</TableHead>
	)
}

export default SortableTableHead
