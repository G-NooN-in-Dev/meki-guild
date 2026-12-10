'use client'

import { Button } from '@shared/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@shared/ui/sheet'
import { cn } from '@shared/ui/utils'
import { MenuIcon, XIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { GUILD_MEMBERS_PATH, GUILD_REGISTER_PATH } from '@/features/guild/lib/shared/guild-nav'
import { getTipsGroupedByCategory } from '@/features/tips/lib/shared/tips-registry.constants'

import type { NavChildGroup, NavItem } from './nav-mobile'
import { closeSheetAfterNavigate, isNavActive, MobileNavGroup } from './nav-mobile'

/** 길드 정보 — 대시보드·길드원 정보·등록 */
function buildGuildNavChildGroups(): readonly NavChildGroup[] {
	return [
		{
			items: [
				{ href: '/guild', label: '대시보드' },
				{ href: GUILD_MEMBERS_PATH, label: '길드원 정보' },
				{ href: GUILD_REGISTER_PATH, label: '데이터 등록' }
			]
		}
	]
}

/** 팁 허브 카테고리 순서·라벨과 동기화된 모바일 하위 메뉴 그룹 */
function buildTipsNavChildGroups(): readonly NavChildGroup[] {
	const tipGroups = getTipsGroupedByCategory()

	return tipGroups.map((group) => {
		const { category, tips } = group
		return {
			label: category.label,
			items: tips.map(({ href, title }) => ({
				href,
				label: title
			}))
		}
	})
}

/** 메뉴 추가 시 여기만 확장하면 인라인·모바일 Sheet에 함께 반영됩니다 */
const NAV_ITEMS: NavItem[] = [
	{
		type: 'link',
		href: '/guild',
		label: '길드 정보',
		children: buildGuildNavChildGroups()
	},
	{
		type: 'link',
		href: '/tips',
		label: '정보/팁',
		// 팁 허브 레지스트리와 동기화 — 새 팁 추가 시 모바일 하위 메뉴도 함께 갱신됩니다
		children: buildTipsNavChildGroups()
	}
]

type NavItemsProps = {
	items: NavItem[]
	/** horizontal: 데스크탑 헤더 / vertical: 모바일 Sheet */
	orientation: 'horizontal' | 'vertical'
	/** Sheet에서 링크 이동 후 패널을 닫을 때 사용 */
	onNavigate?: () => void
}

/** 인라인·Sheet 공용 메뉴 항목 렌더 */
function NavItems({ items, orientation, onNavigate }: NavItemsProps) {
	const pathname = usePathname()
	const isVertical = orientation === 'vertical'

	return (
		<>
			{items.map((item) => {
				if (item.type === 'coming-soon') {
					return (
						<button
							key={item.label}
							type="button"
							onClick={() => {
								window.alert('개발 예정입니다')
								onNavigate?.()
							}}
							className={cn(
								'hover:text-grayscale-900 cursor-pointer text-left transition-colors',
								isVertical && 'hover:bg-grayscale-50 w-full rounded-md px-3 py-2.5'
							)}
						>
							{item.label}
						</button>
					)
				}

				// 모바일 Sheet에서만 하위 메뉴를 펼칩니다
				if (isVertical && item.children && item.children.length > 0) {
					return <MobileNavGroup key={item.href} item={{ ...item, children: item.children }} onNavigate={onNavigate} />
				}

				const active = isNavActive(pathname, item.href)

				return (
					<Link
						key={item.href}
						href={item.href}
						onClick={() => {
							if (isVertical) {
								closeSheetAfterNavigate(onNavigate)
								return
							}
							onNavigate?.()
						}}
						className={cn(
							'relative inline-flex items-center gap-1.5 transition-colors',
							isVertical
								? cn(
										'hover:bg-grayscale-50 w-full rounded-md px-3 py-2.5',
										active ? 'text-grayscale-900 bg-grayscale-50 font-semibold' : 'hover:text-grayscale-900'
									)
								: cn(
										'whitespace-nowrap',
										active
											? 'text-grayscale-900 after:bg-grayscale-900 font-semibold after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:mt-1 after:block after:h-0.5 after:content-[""]'
											: 'hover:text-grayscale-900'
									)
						)}
					>
						{item.label}
					</Link>
				)
			})}
		</>
	)
}

/** 데스크탑 헤더용 가로 메뉴 (lg 이상 — 브랜드·유틸과 한 줄 충돌 방지) */
function Nav() {
	return (
		<nav className="text-grayscale-500 hidden items-center gap-6 text-base font-medium lg:flex lg:text-lg">
			<NavItems items={NAV_ITEMS} orientation="horizontal" />
		</nav>
	)
}

/** 햄버거 → 왼쪽 Sheet 메뉴 (lg 미만: 모바일·태블릿·좁은 창) */
function MobileNav() {
	const [open, setOpen] = useState(false)

	return (
		<>
			{/* 헤더(z-sticky)가 Sheet 오버레이보다 위에 있어, 같은 버튼으로 열고 닫을 수 있음 */}
			<Button
				type="button"
				variant="ghost"
				size="icon-sm"
				className="text-grayscale-700 shrink-0 lg:hidden"
				aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
				aria-expanded={open}
				onClick={() => setOpen((current) => !current)}
			>
				{open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
			</Button>

			<Sheet open={open} onOpenChange={setOpen}>
				<SheetContent side="left" className="w-[min(100%,20rem)] gap-0 sm:max-w-xs">
					<SheetHeader className="border-border border-b">
						<SheetTitle>메뉴</SheetTitle>
						<SheetDescription hidden />
					</SheetHeader>
					<nav className="text-grayscale-600 flex flex-1 flex-col gap-1 overflow-y-auto p-3 text-base font-medium">
						<NavItems items={NAV_ITEMS} orientation="vertical" onNavigate={() => setOpen(false)} />
					</nav>
				</SheetContent>
			</Sheet>
		</>
	)
}

export { MobileNav, Nav }
