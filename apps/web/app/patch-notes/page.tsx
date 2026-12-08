import type { Metadata } from 'next'

import PageShell from '@/components/page-shell'
import PatchNotesSection from '@/features/patch-notes/sections/patch-notes.section'

export const metadata: Metadata = {
	title: '패치노트',
	description: '메이플키우기 업데이트 내역을 일자·카테고리별로 확인합니다.'
}

function PatchNotesPage() {
	return (
		<PageShell>
			<PatchNotesSection />
		</PageShell>
	)
}

export default PatchNotesPage
