/** 패치노트 본문 한 줄. children이 있으면 하위 설명으로 들여 씁니다. */
type PatchNoteItem = {
	text: string
	children?: readonly PatchNoteItem[]
}

/** 일자 안 카테고리 구역 (밸런스 · 컨텐츠 · 버그 수정 등) */
type PatchNoteCategory = {
	id: string
	label: string
	items: readonly PatchNoteItem[]
}

/**
 * 패치노트 1건.
 * date는 YYYY-MM-DD. 새 항목은 상수 배열 앞에 둡니다.
 */
type PatchNoteEntry = {
	id: string
	date: string
	/** 일자 헤더 아래 한 줄 요약 (선택) */
	summary?: string
	categories: readonly PatchNoteCategory[]
}

export type { PatchNoteCategory, PatchNoteEntry, PatchNoteItem }
