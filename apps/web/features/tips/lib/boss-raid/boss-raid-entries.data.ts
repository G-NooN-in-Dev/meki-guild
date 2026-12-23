import type { BossRaidEntry } from '@/features/tips/types/boss-raid.type'

import { BOSS_RAID_ENTRIES_ARKAIRUM } from './boss-raid-entries-arkairum.data'
import { BOSS_RAID_ENTRIES_HORNTAIL } from './boss-raid-entries-horntail.data'
import { BOSS_RAID_ENTRIES_PINK_BEAN } from './boss-raid-entries-pink-bean.data'
import { BOSS_RAID_ENTRIES_ZAKUM } from './boss-raid-entries-zakum.data'

/**
 * 보스레이드 명중컷·보상 원본 데이터.
 * rewards 배열 순서는 입력 순서이며, UI에서 그룹·정렬합니다.
 */
const BOSS_RAID_ENTRIES: readonly BossRaidEntry[] = [
	...BOSS_RAID_ENTRIES_ZAKUM,
	...BOSS_RAID_ENTRIES_HORNTAIL,
	...BOSS_RAID_ENTRIES_PINK_BEAN,
	...BOSS_RAID_ENTRIES_ARKAIRUM
]

/** boss × difficulty 조회 */

export { BOSS_RAID_ENTRIES }
