import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@shared/ui/empty'
import { ScrollTextIcon } from 'lucide-react'

import { PATCH_NOTE_ENTRIES } from '@/features/patch-notes/lib/patch-notes.constants'

/**
 * 게임 패치노트 — 일자·카테고리별 아카이브.
 * 항목이 쌓이면 타임라인·필터 UI를 이 섹션에 붙입니다.
 */
function PatchNotesSection() {
	const hasEntries = PATCH_NOTE_ENTRIES.length > 0

	return (
		<section className="flex w-full min-w-0 flex-col gap-6 md:gap-8">
			<header className="flex flex-col gap-2">
				<h1 className="text-grayscale-900 text-2xl font-semibold md:text-3xl">패치노트</h1>
				<p className="text-grayscale-600 max-w-2xl text-sm md:text-base lg:max-w-3xl">
					메이플키우기 업데이트 내역을 일자·카테고리별로 확인할 수 있습니다.
				</p>
			</header>

			{hasEntries ? null : (
				<Empty className="border-grayscale-200 bg-card/50 shadow-soft border border-dashed">
					<EmptyHeader>
						<EmptyMedia variant="icon">
							<ScrollTextIcon />
						</EmptyMedia>
						<EmptyTitle>아직 등록된 패치노트가 없습니다</EmptyTitle>
						<EmptyDescription>패치가 정리되면 이 목록에 일자·카테고리별로 쌓입니다.</EmptyDescription>
					</EmptyHeader>
				</Empty>
			)}
		</section>
	)
}

export default PatchNotesSection
