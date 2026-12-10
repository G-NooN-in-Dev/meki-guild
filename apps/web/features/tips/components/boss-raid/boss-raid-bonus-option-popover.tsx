'use client'

import { Button } from '@shared/ui/button'
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from '@shared/ui/popover'
import { cn } from '@shared/ui/utils'
import { InfoIcon } from 'lucide-react'

import type { BossRaidBonusOptionCountRates } from '../../types/boss-raid.type'

function BossRaidBonusOptionCountTable({ rates }: { rates: BossRaidBonusOptionCountRates }) {
	return (
		<div className="border-grayscale-200 w-full min-w-0 overflow-hidden rounded-md border">
			<div className="bg-grayscale-100 text-grayscale-600 border-b-grayscale-200 grid grid-cols-5 border-b text-center text-[10px] font-medium md:text-xs">
				{rates.map((_, count) => (
					<span
						key={`bonus-option-head-${count}`}
						className={cn(count < rates.length - 1 && 'border-r-grayscale-200 border-r', 'px-0.5 py-1')}
					>
						{count}개
					</span>
				))}
			</div>
			<div className="grid grid-cols-5 text-center text-[10px] font-semibold tabular-nums md:text-xs">
				{rates.map((rate, count) => (
					<span
						key={`bonus-option-rate-${count}`}
						className={cn(
							count < rates.length - 1 && 'border-r-grayscale-200 border-r',
							'px-0.5 py-1',
							rate > 0 ? 'text-grayscale-900' : 'text-grayscale-400'
						)}
					>
						{rate > 0 ? `${rate}%` : '—'}
					</span>
				))}
			</div>
		</div>
	)
}

/** 부가옵션 확률 — 탭/클릭으로 열리므로 모바일에서도 사용 가능 */
function BossRaidBonusOptionCountPopover({ rates }: { rates: BossRaidBonusOptionCountRates }) {
	return (
		<Popover>
			<PopoverTrigger
				render={
					<Button
						type="button"
						variant="ghost"
						size="sm"
						className="text-grayscale-500 hover:text-grayscale-700 h-auto min-h-0 gap-0.5 px-0 py-0 text-[10px] font-medium hover:bg-transparent md:text-xs"
						aria-label="부가 옵션 개수 확률 보기"
					>
						부가 옵션 개수
						<InfoIcon className="size-3" />
					</Button>
				}
			/>
			<PopoverContent align="start" className="w-auto min-w-56 gap-2 p-3" collisionPadding={8}>
				<PopoverHeader>
					<PopoverTitle className="text-sm">부가 옵션 개수 확률</PopoverTitle>
				</PopoverHeader>
				<BossRaidBonusOptionCountTable rates={rates} />
			</PopoverContent>
		</Popover>
	)
}

export { BossRaidBonusOptionCountPopover, BossRaidBonusOptionCountTable }
