'use client'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@shared/ui/collapsible'
import { Separator } from '@shared/ui/separator'
import { cn } from '@shared/ui/utils'
import { ChevronDownIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

type NavChildLink = {
	href: string
	label: string
}

/** 모바일 Sheet 하위 메뉴의 카테고리 묶음 (라벨 + 링크 목록) */
type NavChildGroup = {
	/** 없으면 카테고리 헤더 없이 링크만 표시합니다 */
	label?: string
	items: readonly NavChildLink[]
}

type NavLinkItem = {
	type: 'link'
	href: string
	label: string
	/**
	 * 있으면 모바일 Sheet에서만 하위 링크로 표시.
	 * 카테고리 라벨·구분선으로 묶여 한 번 펼치면 전체를 스캔할 수 있습니다.
	 */
	children?: readonly NavChildGroup[]
}

type NavComingSoonItem = {
	type: 'coming-soon'
	label: string
}

type NavItem = NavLinkItem | NavComingSoonItem

function isNavActive(pathname: string, href: string) {
	return pathname === href || pathname.startsWith(`${href}/`)
}

/**
 * Sheet를 링크 클릭과 동시에 닫으면 포커스 트랩이 라우팅을 가로챌 수 있어
 * 다음 프레임으로 미룹니다.
 */
function closeSheetAfterNavigate(onNavigate?: () => void) {
	requestAnimationFrame(() => {
		onNavigate?.()
	})
}

/** 모바일 Sheet 전용 — 부모 링크 + 카테고리별 하위 메뉴 */
function MobileNavGroup({
	item,
	onNavigate
}: {
	item: NavLinkItem & { children: readonly NavChildGroup[] }
	onNavigate?: () => void
}) {
	const pathname = usePathname()
	const parentActive = isNavActive(pathname, item.href)
	// 정보/팁 경로에 있으면 기본으로 펼쳐 하위 메뉴를 바로 보이게 합니다
	const [open, setOpen] = useState(parentActive)
	const [seenPathname, setSeenPathname] = useState(pathname)

	// 경로가 팁 구간으로 바뀌면 렌더 중 펼침 상태를 맞춤 (effect setState 린트 회피)
	if (pathname !== seenPathname) {
		setSeenPathname(pathname)
		if (isNavActive(pathname, item.href)) {
			setOpen(true)
		}
	}

	return (
		<Collapsible open={open} onOpenChange={setOpen} className="flex flex-col">
			<div className="flex items-center gap-0.5">
				<Link
					href={item.href}
					onClick={() => closeSheetAfterNavigate(onNavigate)}
					className={cn(
						'hover:bg-grayscale-50 inline-flex min-w-0 flex-1 items-center gap-1.5 rounded-md px-3 py-2.5 transition-colors',
						parentActive ? 'text-grayscale-900 bg-grayscale-50 font-semibold' : 'hover:text-grayscale-900'
					)}
				>
					{item.label}
				</Link>
				<CollapsibleTrigger
					aria-label={`${item.label} 하위 메뉴 ${open ? '접기' : '펼치기'}`}
					className={cn(
						'text-grayscale-500 hover:bg-grayscale-50 hover:text-grayscale-900 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors',
						'focus-visible:ring-grayscale-900 focus-visible:ring-2 focus-visible:outline-none'
					)}
				>
					<ChevronDownIcon className={cn('size-4 transition-transform duration-200', open && 'rotate-180')} />
				</CollapsibleTrigger>
			</div>

			{/* 중첩 Collapsible 대신 라벨+구분선으로 묶어, 한 번 펼치면 전체를 스캔할 수 있게 합니다 */}
			<CollapsibleContent className="flex flex-col pb-1 pl-3">
				{item.children.map((group, groupIndex) => (
					<div key={group.label ?? group.items.map((child) => child.href).join('|')} className="flex flex-col gap-0.5">
						{groupIndex > 0 ? <Separator className="my-1.5" /> : null}
						{group.label ? (
							<p className="text-grayscale-400 px-3 pt-1.5 pb-0.5 text-xs font-medium tracking-wide">{group.label}</p>
						) : null}
						{group.items.map((child) => {
							const childActive = pathname === child.href

							return (
								<Link
									key={child.href}
									href={child.href}
									onClick={() => closeSheetAfterNavigate(onNavigate)}
									className={cn(
										'hover:bg-grayscale-50 inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors',
										childActive
											? 'text-grayscale-900 bg-grayscale-50 font-semibold'
											: 'text-grayscale-600 hover:text-grayscale-900'
									)}
								>
									{child.label}
								</Link>
							)
						})}
					</div>
				))}
			</CollapsibleContent>
		</Collapsible>
	)
}

export { closeSheetAfterNavigate, isNavActive, MobileNavGroup }
export type { NavChildGroup, NavChildLink, NavComingSoonItem, NavItem, NavLinkItem }
