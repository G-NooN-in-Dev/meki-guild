import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { cn } from '@shared/ui/utils'

import RelicAwakeningCellControl from '@/features/tips/components/relic/relic-awakening-cell-control'
import RelicEffectLineList from '@/features/tips/components/relic/relic-effect-line-list'
import RelicIdentity from '@/features/tips/components/relic/relic-identity'
import { getRelicMaxAwakeningStage } from '@/features/tips/lib/relic/relic.constants'
import { ITEM_GRADE_SLOT_CLASS } from '@/features/tips/lib/shared/item-grade.constants'
import type { RelicEffectRow } from '@/features/tips/types/relic.type'

/** 열 구분선 — 좌우 1px만 약하게. 표는 border-collapse라 인접 열 경계선이 하나로 합쳐집니다. */
const columnBorderClassName = 'border-x border-grayscale-200'

/** tab~lg는 촘촘하게, lg부터 여유 있게 */
const nameHeaderClassName =
	'bg-grayscale-100 text-grayscale-600 sticky left-0 z-30 w-[22%] min-w-0 px-2 text-left text-xs lg:w-[20%] lg:px-3 lg:text-sm'
const nameCellClassName =
	'bg-grayscale-50 sticky left-0 z-[1] w-[22%] min-w-0 px-2 py-2.5 align-middle lg:w-[20%] lg:px-3 lg:py-3'
/** 각성 열 — 별(warning) 톤으로 구분. 7.5rem = w-30 */
const stageHeaderClassName =
	'bg-warning-100 text-warning-700 dark:bg-pastel-yellow-950 dark:text-pastel-yellow-300 w-30 min-w-30 px-1.5 py-2 text-center text-xs lg:w-32 lg:min-w-32 lg:text-sm'
const stageCellClassName =
	'bg-warning-50 dark:bg-pastel-yellow-950/40 w-30 min-w-30 px-1.5 py-2.5 text-center align-middle lg:w-32 lg:min-w-32'
const effectHeaderClassName =
	'bg-grayscale-100 text-grayscale-600 min-w-0 px-2 py-2 text-left text-xs lg:px-3 lg:text-sm'
const effectCellClassName = 'min-w-0 px-2 py-2.5 align-middle lg:px-3 lg:py-3'
const possessionHeaderClassName =
	'bg-grayscale-100 text-grayscale-600 w-[22%] min-w-34 px-2 py-2 text-left text-xs lg:w-[20%] lg:min-w-40 lg:px-3 lg:text-sm'
const possessionCellClassName = 'w-[22%] min-w-34 px-2 py-2.5 align-middle lg:w-[20%] lg:min-w-40 lg:px-3'

type RelicEffectDesktopTableProps = {
	rows: readonly RelicEffectRow[]
	onStageChange: (relicId: string, stage: number) => void
}

/**
 * 데스크탑용 4열 표. 각성 한 칸이 장착·보유 수치를 같이 바꿉니다.
 * tab(896px)부터 노출. min-w-3xl(768px)이라 본문이 그보다 좁으면 가로 스크롤이 납니다.
 */
function RelicEffectDesktopTable({ rows, onStageChange }: RelicEffectDesktopTableProps) {
	return (
		<div className="border-grayscale-200 bg-card shadow-soft max-h-[min(70dvh,44rem)] overflow-auto rounded-xl border">
			<Table className="w-full min-w-3xl" containerClassName="overflow-visible">
				<TableHeader sticky>
					<TableRow className="border-grayscale-200 hover:bg-transparent">
						<TableHead className={cn(nameHeaderClassName, columnBorderClassName)}>유물</TableHead>
						<TableHead className={cn(stageHeaderClassName, columnBorderClassName)}>각성</TableHead>
						<TableHead className={cn(effectHeaderClassName, columnBorderClassName)}>장착 효과</TableHead>
						<TableHead className={cn(possessionHeaderClassName, columnBorderClassName)}>보유 효과</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{rows.map(({ relic, stage, equipLines, possessionLines }) => (
						<TableRow key={relic.id} className="border-grayscale-200 hover:bg-transparent">
							{/* 등급 색(border-color)보다 열 구분선 색이 우선되도록 columnBorderClassName을 마지막에 둡니다. */}
							<TableCell className={cn(nameCellClassName, ITEM_GRADE_SLOT_CLASS[relic.grade], columnBorderClassName)}>
								<RelicIdentity relic={relic} />
							</TableCell>
							<TableCell className={cn(stageCellClassName, columnBorderClassName)}>
								<RelicAwakeningCellControl
									stage={stage}
									maxStage={getRelicMaxAwakeningStage(relic.grade)}
									onStageChange={(next) => onStageChange(relic.id, next)}
								/>
							</TableCell>
							<TableCell className={cn(effectCellClassName, columnBorderClassName)}>
								<RelicEffectLineList lines={equipLines} lineKeyPrefix={`${relic.id}-equip`} />
							</TableCell>
							<TableCell className={cn(possessionCellClassName, columnBorderClassName)}>
								<RelicEffectLineList lines={possessionLines} lineKeyPrefix={`${relic.id}-possession`} />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	)
}

export default RelicEffectDesktopTable
