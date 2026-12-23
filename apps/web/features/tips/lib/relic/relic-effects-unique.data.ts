import { createRelicStat, stageFlat, stagePercent, stageValue } from '@/features/tips/lib/relic/relic-stat.helpers'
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

/** 유니크 등급 유물 효과 정의. */
const RELIC_EFFECT_DEFINITION_BY_ID_UNIQUE: Record<string, RelicEffectDefinition> = {
	'unique-rainbow-snail-shell': {
		resolveLines: (stage) => [
			`전투 시작 후 15초간 크리티컬 확률 ${stagePercent([15, 18, 21, 24, 27, 30], stage)} 증가`,
			`전투 시작 후 15초간 크리티컬 데미지 ${stagePercent([20, 24, 28, 32, 36, 40], stage)} 증가`
		],
		resolveStats: (stage) => [
			createRelicStat('크리티컬 확률', [15, 18, 21, 24, 27, 30], stage, 'percent', '전투 시작 15초'),
			createRelicStat('크리티컬 데미지', [20, 24, 28, 32, 36, 40], stage, 'percent', '전투 시작 15초')
		]
	},
	'unique-hex-crystal-necklace': {
		tags: ['stackable'],
		resolveLines: (stage) => [
			`20초마다 30초간 현재 데미지의 ${stagePercent([15, 18, 21, 24, 27, 30], stage)}만큼 증가`,
			'효과 최대 3중첩'
		],
		resolveStats: (stage) => [
			createRelicStat('현재 데미지', [15, 18, 21, 24, 27, 30], stage, 'percent', '중첩당'),
			createRelicStat('현재 데미지', [45, 54, 63, 72, 81, 90], stage, 'percent', '3중첩 최대')
		]
	},
	'unique-arwen-glass-slipper': {
		tags: ['companion'],
		resolveLines: (stage) => [`동료 소환 지속시간 ${stagePercent([20, 24, 28, 32, 36, 40], stage)} 증가`],
		resolveStats: (stage) => [createRelicStat('동료 소환 지속시간', [20, 24, 28, 32, 36, 40], stage, 'percent')]
	},
	'unique-mushmom-hat': {
		resolveLines: (stage) => [
			`명중 ${stageFlat([5, 6, 7, 8, 9, 10], stage)} 증가`,
			`대상 회피보다 명중이 높으면 차이 1마다 데미지 ${stagePercent([1, 1.2, 1.4, 1.6, 1.8, 2], stage)} 증가`,
			`추가 데미지 최대 ${stagePercent([20, 24, 28, 32, 36, 40], stage)}`
		],
		resolveStats: (stage) => [
			createRelicStat('명중', [5, 6, 7, 8, 9, 10], stage, 'flat'),
			createRelicStat('데미지', [1, 1.2, 1.4, 1.6, 1.8, 2], stage, 'percent', '명중 차이 1당'),
			createRelicStat('데미지', [20, 24, 28, 32, 36, 40], stage, 'percent', '명중 차이 최대')
		]
	},
	'unique-clear-spring-water': {
		activationCondition: '성장 던전',
		contents: ['growth-dungeon'],
		resolveLines: (stage) => [`전투 시 최종 데미지 ${stagePercent([10, 12, 14, 16, 18, 20], stage)} 증가`],
		resolveStats: (stage) => [createRelicStat('최종 데미지', [10, 12, 14, 16, 18, 20], stage, 'percent', '성장 던전')]
	},
	'unique-helenas-old-gloves': {
		resolveLines: (stage) => [
			`공격 속도 ${stagePercent([8, 9.6, 11.2, 12.8, 14.4, 16], stage)} 증가`,
			`공격 속도의 ${stagePercent([25, 30, 35, 40, 45, 50], stage)}만큼 최대 데미지 배율 증가`
		],
		resolveStats: (stage) => [
			createRelicStat('공격 속도', [8, 9.6, 11.2, 12.8, 14.4, 16], stage, 'percent'),
			createRelicStat('최대 데미지 배율 (공속 연동)', [25, 30, 35, 40, 45, 50], stage, 'percent')
		]
	},
	'unique-zakum-stone-fragment': {
		activationCondition: '자쿰',
		contents: ['zakum'],
		resolveLines: (stage) => [
			`전투 시 최종 데미지 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 증가`,
			`HP 물약 재사용 대기시간 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 감소`,
			`디버프 내성 ${stageFlat([15, 18, 21, 24, 27, 30], stage)} 증가`
		],
		resolveStats: (stage) => [
			createRelicStat('최종 데미지', [20, 28, 36, 44, 52, 60], stage, 'percent', '자쿰'),
			createRelicStat('HP 물약 재사용 대기시간 감소', [20, 28, 36, 44, 52, 60], stage, 'percent', '자쿰'),
			createRelicStat('디버프 내성', [15, 18, 21, 24, 27, 30], stage, 'flat', '자쿰')
		]
	},
	'unique-horntail-scale': {
		activationCondition: '혼테일',
		contents: ['horntail'],
		tags: ['cooldown'],
		resolveLines: (stage) => [
			`전투 시 최종 데미지 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 증가`,
			`HP 물약 재사용 대기시간 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 감소`,
			`'허약/유혹/물약 봉인/암흑' 즉시 제거 (재사용 대기시간 ${stageValue([60, 54, 48, 42, 36, 30], stage)}초)`
		],
		resolveStats: (stage) => [
			createRelicStat('최종 데미지', [20, 28, 36, 44, 52, 60], stage, 'percent', '혼테일'),
			createRelicStat('HP 물약 재사용 대기시간 감소', [20, 28, 36, 44, 52, 60], stage, 'percent', '혼테일'),
			createRelicStat('특정 디버프 제거 쿨타임(초)', [60, 54, 48, 42, 36, 30], stage, 'flat', '혼테일')
		]
	},
	'unique-pink-bean-rib': {
		activationCondition: '핑크빈',
		contents: ['pink-bean'],
		resolveLines: (stage) => [
			`전투 시 최종 데미지 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 증가`,
			`HP 물약 재사용 대기시간 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 감소`,
			`석상을 처치하여 획득하는 특수 효과의 지속시간 ${stagePercent([25, 35, 45, 55, 65, 75], stage)} 증가`
		],
		resolveStats: (stage) => [
			createRelicStat('최종 데미지', [20, 28, 36, 44, 52, 60], stage, 'percent', '핑크빈'),
			createRelicStat('HP 물약 재사용 대기시간 감소', [20, 28, 36, 44, 52, 60], stage, 'percent', '핑크빈'),
			createRelicStat('석상 특수 효과 지속시간', [25, 35, 45, 55, 65, 75], stage, 'percent', '핑크빈')
		]
	},
	'unique-arkairum-statue': {
		activationCondition: '아카이럼',
		contents: ['arkairum'],
		resolveLines: (stage) => [
			`전투 시 최종 데미지 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 증가`,
			`HP 물약 재사용 대기시간 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 감소`,
			`비약 사용 시 액티브 스킬 재사용 대기시간 ${stagePercent([20, 28, 36, 44, 52, 60], stage)} 감소`
		],
		resolveStats: (stage) => [
			createRelicStat('최종 데미지', [20, 28, 36, 44, 52, 60], stage, 'percent', '아카이럼'),
			createRelicStat('HP 물약 재사용 대기시간 감소', [20, 28, 36, 44, 52, 60], stage, 'percent', '아카이럼'),
			createRelicStat(
				'스킬 재사용 대기시간 감소',
				[20, 28, 36, 44, 52, 60],
				stage,
				'percent',
				'아카이럼 · 비약 사용 시'
			)
		]
	}
}

export { RELIC_EFFECT_DEFINITION_BY_ID_UNIQUE }
