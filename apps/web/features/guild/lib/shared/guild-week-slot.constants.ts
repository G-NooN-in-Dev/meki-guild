import type { GuildWeekSlot } from '@/features/guild/types/guild-dashboard.type'

/**
 * 차트 X축·범례에 쓰는 주차 이름.
 * 수집일이 없을 때, 또는 항목마다 수집일이 달라 날짜를 대표로 쓸 수 없을 때 이 문구를 씁니다.
 */
const SLOT_LABELS = {
	week5: '4주 전',
	week4: '3주 전',
	week3: '2주 전',
	week2: '직전',
	week1: '최근'
} as const satisfies Record<GuildWeekSlot, string>

/** 수집일이 있으면 'MM.DD', 없으면 슬롯 이름 */
function formatWeekPointLabel(collectedAt: string | null, slot: GuildWeekSlot): string {
	if (collectedAt) {
		return collectedAt.slice(5).replace('-', '.')
	}

	return SLOT_LABELS[slot]
}

export { formatWeekPointLabel, SLOT_LABELS }
