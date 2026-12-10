import type {
	GuildRivalryAttackEffectId,
	GuildRivalryAttackRangeId,
	GuildRivalryBoss,
	GuildRivalryBossId
} from '@/features/tips/types/guild-rivalry.type'

/** 단계별 보스 등장 순서. 1단계부터 이 순서를 반복합니다. */
export const GUILD_RIVALRY_BOSS_ORDER = ['azure', 'jayde', 'scarlet'] as const satisfies readonly GuildRivalryBossId[]

/**
 * 공격 범위 표시 문구.
 * 표 칸이 좁은 모바일을 위해 짧은 표현을 씁니다.
 */
export const GUILD_RIVALRY_ATTACK_RANGE_LABEL = {
	'player-direction': '좌 or 우',
	below: '아래'
} as const satisfies Record<GuildRivalryAttackRangeId, string>

/** 공격 효과 표시 문구·Badge 스타일 */
export const GUILD_RIVALRY_ATTACK_EFFECT_META = {
	'boss-damage-stack-loss': {
		label: '보스 데미지 스택 감소',
		badgeClassName: 'bg-grayscale-100 text-grayscale-700'
	},
	'hit-rate-down': {
		label: '명중 감소',
		badgeClassName: 'bg-pastel-navy-100 dark:bg-pastel-navy-200 text-pastel-navy-900'
	},
	'move-speed-down': {
		label: '이동속도 감소',
		badgeClassName: 'bg-pastel-purple-100 dark:bg-pastel-purple-200 text-pastel-purple-900'
	},
	stun: {
		label: '기절',
		badgeClassName: 'bg-pastel-yellow-100 dark:bg-pastel-yellow-200 text-pastel-yellow-900'
	},
	'incoming-damage-up': {
		label: '받는 피해 증가',
		badgeClassName: 'bg-pastel-orange-100 dark:bg-pastel-orange-200 text-pastel-orange-900'
	},
	burn: {
		label: '화상',
		badgeClassName: 'bg-red-100 dark:bg-red-200 text-red-900'
	}
} as const satisfies Record<GuildRivalryAttackEffectId, { label: string; badgeClassName: string }>

/**
 * 대항전 보스 표시 메타와 공격 패턴.
 * imageWidth/Height는 원본 GIF 픽셀이며, 화면 크기는 CSS로 맞춥니다.
 */
export const GUILD_RIVALRY_BOSSES = [
	{
		id: 'azure',
		label: '아주르 워로드',
		imageSrc: '/monsters/azure-warlord.gif',
		imageWidth: 548,
		imageHeight: 488,
		attacks: [
			{
				hit: 1,
				name: '구체 발사',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'hit-rate-down']
			},
			{
				hit: 2,
				name: '무기 휘두르기',
				range: 'below',
				effects: ['boss-damage-stack-loss']
			},
			{
				hit: 3,
				name: '위에서 아래로 무기 내려찍기',
				range: 'below',
				effects: ['boss-damage-stack-loss', 'move-speed-down']
			},
			{
				hit: 4,
				name: '전방으로 무기 내려찍기',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'stun']
			},
			{
				hit: 5,
				name: '구체 발사',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'hit-rate-down']
			}
		]
	},
	{
		id: 'jayde',
		label: '제이드 워로드',
		imageSrc: '/monsters/jayde-warlord.gif',
		imageWidth: 580,
		imageHeight: 546,
		attacks: [
			{
				hit: 1,
				name: '구체 발사',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'hit-rate-down']
			},
			{
				hit: 2,
				name: '전방으로 무기 내려찍기',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'stun']
			},
			{
				hit: 3,
				name: '무기 휘두르기',
				range: 'below',
				effects: ['boss-damage-stack-loss']
			},
			{
				hit: 4,
				name: '위에서 아래로 무기 내려찍기',
				range: 'below',
				effects: ['boss-damage-stack-loss', 'incoming-damage-up']
			},
			{
				hit: 5,
				name: '구체 발사',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'hit-rate-down']
			}
		]
	},
	{
		id: 'scarlet',
		label: '스칼렛 워로드',
		imageSrc: '/monsters/scarlet-warlord.gif',
		imageWidth: 572,
		imageHeight: 488,
		attacks: [
			{
				hit: 1,
				name: '구체 발사',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'hit-rate-down']
			},
			{
				hit: 2,
				name: '무기 휘두르기',
				range: 'below',
				effects: ['boss-damage-stack-loss']
			},
			{
				hit: 3,
				name: '위에서 아래로 무기 내려찍기',
				range: 'below',
				effects: ['boss-damage-stack-loss', 'burn']
			},
			{
				hit: 4,
				name: '전방으로 무기 내려찍기',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'stun']
			},
			{
				hit: 5,
				name: '위에서 아래로 무기 내려찍기',
				range: 'below',
				effects: ['boss-damage-stack-loss', 'burn']
			},
			{
				hit: 6,
				name: '구체 발사',
				range: 'player-direction',
				effects: ['boss-damage-stack-loss', 'hit-rate-down']
			}
		]
	}
] as const satisfies readonly GuildRivalryBoss[]

/** 보스 id → 메타. 단계 조회용으로 빠르게 찾습니다. */
export const GUILD_RIVALRY_BOSS_BY_ID = {
	azure: GUILD_RIVALRY_BOSSES[0],
	jayde: GUILD_RIVALRY_BOSSES[1],
	scarlet: GUILD_RIVALRY_BOSSES[2]
} as const satisfies Record<GuildRivalryBossId, GuildRivalryBoss>

/** 단계 → 해당 단계에 등장하는 보스 (1: 아주르 → 2: 제이드 → 3: 스칼렛 → 반복) */
function getGuildRivalryBossByStage(stage: number) {
	const bossCount = GUILD_RIVALRY_BOSS_ORDER.length
	const orderIndex = (((stage - 1) % bossCount) + bossCount) % bossCount
	const bossId = GUILD_RIVALRY_BOSS_ORDER[orderIndex] ?? 'azure'

	return GUILD_RIVALRY_BOSS_BY_ID[bossId]
}

export { getGuildRivalryBossByStage }
