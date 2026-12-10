import { RELIC_EFFECT_DEFINITION_BY_ID_EPIC } from './relic-effects-epic.data'
import { RELIC_EFFECT_DEFINITION_BY_ID_LEGENDARY } from './relic-effects-legendary.data'
import { RELIC_EFFECT_DEFINITION_BY_ID_UNIQUE } from './relic-effects-unique.data'

/** 유물별 효과 정의. 숫자는 각성 단계(0~5)에 따라 증가합니다. */
const RELIC_EFFECT_DEFINITION_BY_ID = {
	...RELIC_EFFECT_DEFINITION_BY_ID_LEGENDARY,
	...RELIC_EFFECT_DEFINITION_BY_ID_UNIQUE,
	...RELIC_EFFECT_DEFINITION_BY_ID_EPIC
}

export { RELIC_EFFECT_DEFINITION_BY_ID }
