'use client'

import { Badge } from '@shared/ui/badge'
import { CardHeader, CardTitle } from '@shared/ui/card'
import { Label } from '@shared/ui/label'
import { Switch } from '@shared/ui/switch'
import { cn } from '@shared/ui/utils'

import MonsterLabel from '@/features/tips/components/shared/monster-label'
import { formatLocaleNumber } from '@/utils/format-korean-number'

function BossRaidRewardTableHeader({
	bossName,
	imageSrc,
	imageWidth,
	imageHeight,
	difficultyLabel,
	defense,
	requiredHit,
	showBurningToggle,
	burningOn,
	onBurningChange
}: {
	bossName: string
	imageSrc: string
	imageWidth: number
	imageHeight: number
	difficultyLabel: string
	defense: number
	requiredHit: number
	showBurningToggle: boolean
	burningOn: boolean
	onBurningChange: (checked: boolean) => void
}) {
	return (
		<CardHeader className="gap-2 px-4 md:px-6">
			<div className="flex items-center gap-2 md:gap-3">
				{/* src가 바뀌면 Image를 다시 마운트해 GIF 프레임이 이전 보스에 남지 않게 합니다. */}
				<MonsterLabel key={imageSrc} src={imageSrc} width={imageWidth} height={imageHeight} unoptimized size="panel" />
				<div className="flex min-w-0 flex-col gap-1">
					<CardTitle className="text-grayscale-900 text-sm font-semibold whitespace-nowrap md:text-lg">
						{bossName} · {difficultyLabel}
					</CardTitle>
					<div className="flex flex-wrap gap-1">
						<Badge className="bg-pastel-blue-200 text-pastel-blue-900 tabular-nums">
							필요 명중 : {formatLocaleNumber(requiredHit)}
						</Badge>
						<Badge className="bg-pastel-orange-200 text-pastel-orange-900 tabular-nums">
							방어력 : {formatLocaleNumber(defense)}
						</Badge>
					</div>
				</div>

				{showBurningToggle ? (
					<Label
						htmlFor="boss-raid-burning"
						className={cn(
							'ml-auto shrink-0 gap-2 rounded-md border px-2.5 py-1 font-medium shadow-xs transition-colors md:px-3 md:py-1.5',
							burningOn
								? 'border-warning-500/40 bg-warning-50 text-warning-700'
								: 'border-grayscale-200 bg-card text-grayscale-600'
						)}
					>
						<span className="text-sm tabular-nums">버닝 {burningOn ? 'ON' : 'OFF'}</span>
						<Switch
							id="boss-raid-burning"
							checked={burningOn}
							onCheckedChange={onBurningChange}
							aria-label="버닝 이벤트"
							className={cn(burningOn && 'data-checked:bg-warning')}
						/>
					</Label>
				) : null}
			</div>
		</CardHeader>
	)
}

export { BossRaidRewardTableHeader }
