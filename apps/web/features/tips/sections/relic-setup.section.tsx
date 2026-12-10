import { Badge } from '@shared/ui/badge'

import TipsBackLink from '@/features/tips/components/hub/tips-back-link'
import RelicSetupTabs from '@/features/tips/components/relic/relic-setup-tabs.client'
import { getTipBadgeLabelsBySlug, getTipTitleBySlug } from '@/features/tips/lib/shared/tips-registry.constants'

/**
 * 유물 효과 정보 페이지.
 * 효과 표 / 세팅 보드 탭으로 장착·보유 효과와 잠재 정보를 비교할 수 있습니다.
 */
function RelicSetupSection() {
	const title = getTipTitleBySlug('relic-setup')
	const badges = getTipBadgeLabelsBySlug('relic-setup')

	return (
		<section className="flex w-full min-w-0 flex-col gap-6 md:gap-8">
			<div className="flex flex-col gap-3">
				<TipsBackLink href="/tips">정보 / 팁 목록</TipsBackLink>

				<header className="flex flex-col gap-2">
					<div className="flex flex-wrap gap-1.5">
						{badges.map((label) => (
							<Badge key={label} variant="secondary">
								{label}
							</Badge>
						))}
					</div>
					<h1 className="text-grayscale-900 text-2xl font-semibold md:text-3xl">{title}</h1>
					<p className="text-grayscale-600 max-w-2xl text-sm md:text-base lg:max-w-3xl">
						유물별 장착·보유 효과와 잠재 옵션을 확인하거나, 세팅 보드로 장착 합산을 시뮬레이션해 보세요.
					</p>
				</header>
			</div>

			<RelicSetupTabs />
		</section>
	)
}

export default RelicSetupSection
