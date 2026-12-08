import type { PatchNoteEntry } from '@/features/patch-notes/types/patch-note.type'

/**
 * 게임 패치노트 목록 (최신 일자가 앞).
 * 일자·카테고리별 UI는 이 배열을 기준으로 그립니다.
 */
const PATCH_NOTE_ENTRIES = [] as const satisfies readonly PatchNoteEntry[]

export { PATCH_NOTE_ENTRIES }
