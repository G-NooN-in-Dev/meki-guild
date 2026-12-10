import { Badge } from '@shared/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { cn } from '@shared/ui/utils'

import { JOB_RELEASE_CLASS_LINE_COUNTS } from '@/features/tips/lib/job-release-order/job-release-order.constants'
import { getJobClassLineBadgeClass, JOB_CLASS_LINE_ORDER } from '@/libs/job-class.constants'

const gridBorderClassName = 'border-grayscale-300 border-r border-b last:border-r-0'
const headerClassName = cn(
	gridBorderClassName,
	'bg-grayscale-100 text-grayscale-700 px-2 text-center text-xs lg:px-3 lg:text-sm'
)
const cellClassName = cn(gridBorderClassName, 'px-2 py-2 text-center text-xs lg:px-3 lg:py-2.5 lg:text-sm')
const labelCellClassName = cn(cellClassName, 'bg-grayscale-100 text-grayscale-700 w-18 font-medium lg:w-22')

/**
 * 직업군별 메키 출시 직업 수 요약 표.
 * 헤더: 직업군 · 전사 · 마법사 · 궁수 · 도적 · 해적 / 본문: 개수
 */
function JobReleaseOrderClassLineSummary() {
	return (
		<section className="flex min-w-0 flex-col gap-3">
			<h2 className="text-grayscale-900 text-lg font-semibold md:text-xl">직업군별 출시 현황</h2>

			<div className="border-grayscale-300 bg-card shadow-soft overflow-hidden rounded-xl border">
				<Table className="w-full table-fixed border-separate border-spacing-0">
					<TableHeader className="[&_tr]:border-0">
						<TableRow className="hover:bg-transparent">
							<TableHead className={cn(headerClassName, 'w-18 lg:w-22')}>직업군</TableHead>
							{JOB_CLASS_LINE_ORDER.map((classLine) => (
								<TableHead key={classLine} className={headerClassName}>
									<span className="flex items-center justify-center">
										<Badge variant="outline" className={getJobClassLineBadgeClass(classLine)}>
											{classLine}
										</Badge>
									</span>
								</TableHead>
							))}
						</TableRow>
					</TableHeader>
					<TableBody className="[&_tr:last-child>td]:border-b-0">
						<TableRow className="border-0 hover:bg-transparent">
							<TableCell className={labelCellClassName}>개수</TableCell>
							{JOB_CLASS_LINE_ORDER.map((classLine) => (
								<TableCell key={classLine} className={cn(cellClassName, 'text-grayscale-900 font-medium tabular-nums')}>
									{JOB_RELEASE_CLASS_LINE_COUNTS[classLine]}
								</TableCell>
							))}
						</TableRow>
					</TableBody>
				</Table>
			</div>
		</section>
	)
}

export default JobReleaseOrderClassLineSummary
