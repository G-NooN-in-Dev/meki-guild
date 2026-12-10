import { Badge } from '@shared/ui/badge'
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'
import { cn } from '@shared/ui/utils'

import {
	HIT_CUT_CELL_BASE_CLASS_NAME,
	HIT_CUT_PASTEL_HEAD_CLASS_NAME,
	HitCutTableShell
} from '@/features/tips/components/shared/hit-cut-table-shell'
import {
	GUILD_BOUNTY_ATTACK_EFFECT_META,
	GUILD_BOUNTY_ATTACKS
} from '@/features/tips/lib/guild-bounty/guild-bounty.constants'
import type { GuildBountyAttackEffectId } from '@/features/tips/types/guild-bounty.type'

const ATTACK_HEAD_CLASS_NAME =
	'h-auto px-1 py-2 text-center text-xs leading-tight break-keep whitespace-normal xs:px-2 md:px-3 md:text-sm'

const ATTACK_COLUMN_WIDTH_CLASS_NAME = {
	name: 'w-[46%] md:w-[44%]',
	effects: 'w-[54%] md:w-[56%]'
} as const

type AttackEffectBadgesProps = {
	effects: readonly GuildBountyAttackEffectId[]
}

/** 한 공격의 디버프를 Badge로 나열합니다. */
function AttackEffectBadges({ effects }: AttackEffectBadgesProps) {
	return (
		<span className="flex flex-wrap items-center justify-center gap-1">
			{effects.map((effectId) => {
				const { label, badgeClassName } = GUILD_BOUNTY_ATTACK_EFFECT_META[effectId]

				return (
					<Badge
						key={effectId}
						className={cn('px-1.5 py-0 text-[10px] font-medium whitespace-nowrap md:text-xs', badgeClassName)}
					>
						{label}
					</Badge>
				)
			})}
		</span>
	)
}

/** 보스 공격 패턴 목록 — 공격 이름·디버프 효과 */
function AttackPatternsTable() {
	return (
		<div className="flex flex-col gap-2">
			<p className="text-grayscale-900 text-sm font-semibold md:text-base">공격 패턴</p>
			<HitCutTableShell scrollable={false}>
				<TableHeader>
					<TableRow className="border-grayscale-200 hover:bg-transparent">
						<TableHead
							className={cn(
								ATTACK_HEAD_CLASS_NAME,
								HIT_CUT_PASTEL_HEAD_CLASS_NAME.blue,
								ATTACK_COLUMN_WIDTH_CLASS_NAME.name
							)}
						>
							공격
						</TableHead>
						<TableHead
							className={cn(
								ATTACK_HEAD_CLASS_NAME,
								HIT_CUT_PASTEL_HEAD_CLASS_NAME.green,
								ATTACK_COLUMN_WIDTH_CLASS_NAME.effects
							)}
						>
							효과
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{GUILD_BOUNTY_ATTACKS.map(({ id, name, effects }) => (
						<TableRow key={id} className="border-grayscale-200 hover:bg-transparent">
							<TableCell
								className={cn(
									HIT_CUT_CELL_BASE_CLASS_NAME,
									'text-grayscale-900 font-medium break-keep whitespace-normal',
									ATTACK_COLUMN_WIDTH_CLASS_NAME.name
								)}
							>
								{name}
							</TableCell>
							<TableCell
								className={cn(HIT_CUT_CELL_BASE_CLASS_NAME, 'px-1 font-normal', ATTACK_COLUMN_WIDTH_CLASS_NAME.effects)}
							>
								<AttackEffectBadges effects={effects} />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</HitCutTableShell>
		</div>
	)
}

export { AttackEffectBadges, AttackPatternsTable }
export type { AttackEffectBadgesProps }
