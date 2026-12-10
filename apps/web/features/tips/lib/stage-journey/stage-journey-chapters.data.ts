import type { StageJourneyChapter } from '@/features/tips/types/stage-journey.type'

import { STAGE_JOURNEY_CHAPTERS_20S } from './stage-journey-chapters-20s.data'
import { STAGE_JOURNEY_CHAPTERS_30S } from './stage-journey-chapters-30s.data'
import { STAGE_JOURNEY_CHAPTERS_40S } from './stage-journey-chapters-40s.data'

/**
 * 용사의 발자취 챕터 목록 (20~47).
 * 클리어 보상·보유 효과 3슬롯·특수 옵션을 챕터별로 둡니다.
 * 42~47은 공격력·최대 HP 추정값만 두고, 3번째 슬롯·보상·특수 옵션은 미확정입니다.
 */
const STAGE_JOURNEY_CHAPTERS: readonly StageJourneyChapter[] = [
	...STAGE_JOURNEY_CHAPTERS_20S,
	...STAGE_JOURNEY_CHAPTERS_30S,
	...STAGE_JOURNEY_CHAPTERS_40S
]

/** 표 기본 선택 챕터 */

export { STAGE_JOURNEY_CHAPTERS }
