import { TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { cn } from '@shared/ui/utils'

import {
	HIT_CUT_CELL_BASE_CLASS_NAME,
	HIT_CUT_NEUTRAL_CELL_CLASS_NAME,
	HIT_CUT_NEUTRAL_HEAD_CLASS_NAME,
	HIT_CUT_ON_LIGHT_SURFACE_TEXT_CLASS_NAME,
	HIT_CUT_PASTEL_CELL_BG_CLASS_NAME,
	HIT_CUT_PASTEL_HEAD_CLASS_NAME,
	HitCutTableShell
} from '@/features/tips/components/shared/hit-cut-table-shell'
import {
	GUILD_TRAINING_DEFENSE,
	GUILD_TRAINING_STAGE_ENTRIES
} from '@/features/tips/lib/guild-training/guild-training.constants'
import { formatLocaleNumber } from '@/utils/format-korean-number'

const HEAD_BASE_CLASS_NAME =
	'h-auto px-1.5 py-2 text-center text-xs leading-tight break-keep xs:px-2 sm:px-3 sm:text-sm'

type DualValueCellProps = {
	primary: number
	secondary: number
	className?: string
	/** true면 모바일에서 세로 스택, false면 항상 한 줄 */
	stackOnMobile?: boolean
}

/** 일반몹 / 특수몹 값. 기본은 모바일 세로·sm 이상 가로. */
function DualValueCell({ primary, secondary, className, stackOnMobile = true }: DualValueCellProps) {
	return (
		<TableCell className={cn(HIT_CUT_CELL_BASE_CLASS_NAME, className)}>
			<span
				className={cn(
					'flex items-center justify-center gap-1.5',
					stackOnMobile && 'flex-col gap-0.5 sm:flex-row sm:gap-1.5'
				)}
			>
				<span>{formatLocaleNumber(primary)}</span>
				<span className={cn('text-grayscale-400 leading-none font-normal', stackOnMobile ? 'text-[10px]' : 'text-sm')}>
					/
				</span>
				<span>{formatLocaleNumber(secondary)}</span>
			</span>
		</TableCell>
	)
}

type DualColumnHeadProps = {
	title: string
	className?: string
}

/** 일반 / 특수 쌍 열의 헤더 — 모바일은 세로, sm 이상은 한 줄 */
function DualColumnHead({ title, className }: DualColumnHeadProps) {
	return (
		<TableHead className={cn(HEAD_BASE_CLASS_NAME, className)}>
			<span className="flex flex-col items-center gap-0.5 sm:flex-row sm:justify-center sm:gap-1">
				<span>{title}</span>
				<span className="text-[10px] leading-none font-normal opacity-80 sm:text-xs">(일반 / 특수)</span>
			</span>
		</TableHead>
	)
}

/**
 * 길드 수련장 단계별 방어력·점수·명중컷·타수 표.
 * 방어력은 전 단계·일반/특수 동일 고정값이고, 처치 점수만 모바일에서 세로 스택합니다.
 */
function GuildTrainingTable() {
	return (
		<HitCutTableShell>
			<TableHeader sticky>
				<TableRow className="border-grayscale-200 hover:bg-transparent">
					<TableHead className={cn(HEAD_BASE_CLASS_NAME, HIT_CUT_NEUTRAL_HEAD_CLASS_NAME, 'w-[10%]')}>레벨</TableHead>
					<TableHead className={cn(HEAD_BASE_CLASS_NAME, HIT_CUT_PASTEL_HEAD_CLASS_NAME.orange, 'w-[16%]')}>
						방어력
					</TableHead>
					<TableHead className={cn(HEAD_BASE_CLASS_NAME, HIT_CUT_PASTEL_HEAD_CLASS_NAME.yellow, 'w-[14%]')}>
						{/* 모바일: 2줄 / sm+: 한 줄 */}
						<span className="flex flex-col items-center gap-0.5 sm:hidden">
							<span>특수몹</span>
							<span>필요 타수</span>
						</span>
						<span className="hidden sm:inline">특수몹 필요 타수</span>
					</TableHead>
					<DualColumnHead title="처치 점수" className={cn(HIT_CUT_PASTEL_HEAD_CLASS_NAME.green, 'w-[30%]')} />
					<DualColumnHead title="필요 명중" className={cn(HIT_CUT_PASTEL_HEAD_CLASS_NAME.blue, 'w-[30%]')} />
				</TableRow>
			</TableHeader>
			<TableBody>
				{GUILD_TRAINING_STAGE_ENTRIES.map((entry) => {
					const { stage, normalKillScore, normalHitCut, specialRequiredHits, specialKillScore, specialHitCut } = entry

					return (
						<TableRow key={stage} className="border-grayscale-200 hover:bg-transparent">
							<TableCell className={cn(HIT_CUT_CELL_BASE_CLASS_NAME, HIT_CUT_NEUTRAL_CELL_CLASS_NAME)}>
								{stage}
							</TableCell>
							<TableCell
								className={cn(
									HIT_CUT_CELL_BASE_CLASS_NAME,
									HIT_CUT_PASTEL_CELL_BG_CLASS_NAME.orange,
									HIT_CUT_ON_LIGHT_SURFACE_TEXT_CLASS_NAME
								)}
							>
								{formatLocaleNumber(GUILD_TRAINING_DEFENSE)}
							</TableCell>
							<TableCell
								className={cn(
									HIT_CUT_CELL_BASE_CLASS_NAME,
									HIT_CUT_PASTEL_CELL_BG_CLASS_NAME.yellow,
									HIT_CUT_ON_LIGHT_SURFACE_TEXT_CLASS_NAME
								)}
							>
								{formatLocaleNumber(specialRequiredHits)}
							</TableCell>
							<DualValueCell
								primary={normalKillScore}
								secondary={specialKillScore}
								className={cn(HIT_CUT_PASTEL_CELL_BG_CLASS_NAME.green, HIT_CUT_ON_LIGHT_SURFACE_TEXT_CLASS_NAME)}
							/>
							<DualValueCell
								primary={normalHitCut}
								secondary={specialHitCut}
								stackOnMobile={false}
								className={cn(HIT_CUT_PASTEL_CELL_BG_CLASS_NAME.blue, HIT_CUT_ON_LIGHT_SURFACE_TEXT_CLASS_NAME)}
							/>
						</TableRow>
					)
				})}
			</TableBody>
		</HitCutTableShell>
	)
}

export default GuildTrainingTable
