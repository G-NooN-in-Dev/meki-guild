import type { GuildContentId } from '@/features/guild/types/guild-contents-tab.type'

/** '길드 컨텐츠' 탭의 컨텐츠 선택 버튼. 배열 순서가 곧 표시 순서입니다. */
const GUILD_CONTENT_OPTIONS = [
	{ id: 'bounty', label: '현상수배' },
	{ id: 'expedition', label: '토벌전' },
	{ id: 'rivalry', label: '대항전' },
	{ id: 'training', label: '수련장' },
	{ id: 'guild-boss', label: '길드보스' }
] as const satisfies ReadonlyArray<{ id: GuildContentId; label: string }>

const DEFAULT_GUILD_CONTENT_ID: GuildContentId = GUILD_CONTENT_OPTIONS[0].id

export { DEFAULT_GUILD_CONTENT_ID, GUILD_CONTENT_OPTIONS }
