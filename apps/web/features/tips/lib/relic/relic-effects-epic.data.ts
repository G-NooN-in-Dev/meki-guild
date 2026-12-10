import { createRelicStat, stagePercent } from '@/features/tips/lib/relic/relic-stat.helpers'
import type {
	RelicAwakeningStage,
	RelicContent,
	RelicEffectCategory,
	RelicStatEffect,
	RelicTag
} from '@/features/tips/types/relic.type'

type RelicEffectDefinition = {
	activationCondition?: string
	contents?: readonly RelicContent[]
	tags?: readonly RelicTag[]
	extraEffectCategories?: readonly RelicEffectCategory[]
	resolveLines: (stage: RelicAwakeningStage) => readonly string[]
	resolveStats: (stage: RelicAwakeningStage) => readonly RelicStatEffect[]
}

/** 에픽 등급 유물 효과 정의. */
const RELIC_EFFECT_DEFINITION_BY_ID_EPIC: Record<string, RelicEffectDefinition> = {
	'epic-charm-of-the-dead': {
		resolveLines: (stage) => [`10초마다 5초간 공격력 ${stagePercent([10, 12, 14, 16, 18, 20], stage)} 증가`],
		resolveStats: (stage) => [createRelicStat('공격력', [10, 12, 14, 16, 18, 20], stage, 'percent', '10초마다 5초')]
	},
	'epic-pig-ribbon': {
		tags: ['cooldown'],
		resolveLines: (stage) => [
			`공격 시 20% 확률로 HP/MP ${stagePercent([1, 1.2, 1.4, 1.6, 1.8, 2], stage)} 회복 (재사용 대기시간 5초)`
		],
		resolveStats: (stage) => [createRelicStat('HP/MP 회복', [1, 1.2, 1.4, 1.6, 1.8, 2], stage, 'percent', '공격 시')]
	},
	'epic-shaman-orb': {
		resolveLines: (stage) => [`버프 지속시간 ${stagePercent([6, 7.2, 8.4, 9.6, 10.8, 12], stage)} 증가`],
		resolveStats: (stage) => [createRelicStat('버프 지속시간', [6, 7.2, 8.4, 9.6, 10.8, 12], stage, 'percent')]
	},
	'epic-dark-contract': {
		resolveLines: (stage) => [`보스 공격 시 크리티컬 확률 ${stagePercent([8, 9.6, 11.2, 12.8, 14.4, 16], stage)} 증가`],
		resolveStats: (stage) => [
			createRelicStat('크리티컬 확률', [8, 9.6, 11.2, 12.8, 14.4, 16], stage, 'percent', '보스 공격 시')
		]
	}
}

export { RELIC_EFFECT_DEFINITION_BY_ID_EPIC }
