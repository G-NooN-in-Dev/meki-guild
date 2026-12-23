import type { BossRaidMaterialReward, BossRaidRewardTier } from '@/features/tips/types/boss-raid.type'

/** 재화·재료 이미지 — `public/items/` */
const BOSS_RAID_MATERIAL_IMAGE_SRC = {
	'시간 단축 티켓': '/items/time-reduce-ticket.png',
	'주문의 흔적': '/items/spell-trace.png',
	'무기 강화석': '/items/weapon-stone.png',
	'엘리트 몬스터 소환 포인트': '/items/elite-monster-point.png',
	메소: '/items/meso.png'
} as const satisfies Record<string, `/items/${string}.png`>

/** 장비 이미지 — `public/equipment/` */
const BOSS_RAID_EQUIPMENT_IMAGE_SRC = {
	'자쿰의 투구': '/equipments/zakum-helmet.png',
	'카오스 자쿰의 투구': '/equipments/zakum-helmet.png',
	'아쿠아틱 레터 눈장식': '/equipments/aquatic-letter-eye-accessory.png',
	'데아 시두스 이어링': '/equipments/dea-sidus-ear-ring.png',
	'혼테일의 목걸이': '/equipments/horntail-necklace.png',
	'카오스 혼테일의 목걸이': '/equipments/chaos-horntail-necklace.png',
	'핑크빛 성배': '/equipments/pink-bean-holy-grail.png',
	'블랙빈 마크': '/equipments/pink-bean-black-bean-mark.png',
	'카오스 핑크빈 마크': '/equipments/chaos-pink-bean-mark.png',
	'매커네이터 펜던트': '/equipments/mechanator-pendant.png',
	'도미네이터 펜던트': '/equipments/dominator-pendant.png'
} as const satisfies Record<string, `/equipments/${string}.png`>

/** 주문서 티어별 이미지 — `public/items/` */
const BOSS_RAID_SCROLL_TIER_IMAGE_SRC = {
	low: '/items/scroll-gray.png',
	mid: '/items/scroll-brown.png'
} as const satisfies Partial<Record<BossRaidRewardTier, `/items/${string}.png`>>

/** 훈장 이미지 — `public/medals/` */
const BOSS_RAID_MEDAL_IMAGE_SRC = {
	'팀플레이어 훈장': '/medals/team-player-medal.jpg',
	'혼테일 원정대 훈장': '/medals/horntail-expedition-medal.jpg',
	'핑크빈 슬레이어': '/medals/pink-bean-slayer.png'
} as const satisfies Record<string, `/medals/${string}.jpg` | `/medals/${string}.png`>

/** 대부분 난이도에 공통으로 나오는 재화·재료 */
const COMMON_BOSS_RAID_MATERIALS = [
	{
		kind: 'material',
		name: '시간 단축 티켓',
		quantity: 200,
		imageSrc: BOSS_RAID_MATERIAL_IMAGE_SRC['시간 단축 티켓'],
		ratePercent: 3
	},
	{
		kind: 'material',
		name: '주문의 흔적',
		quantity: 400,
		imageSrc: BOSS_RAID_MATERIAL_IMAGE_SRC['주문의 흔적'],
		ratePercent: 7
	},
	{
		kind: 'material',
		name: '무기 강화석',
		quantity: 20_000,
		imageSrc: BOSS_RAID_MATERIAL_IMAGE_SRC['무기 강화석'],
		ratePercent: 10
	},
	{
		kind: 'material',
		name: '엘리트 몬스터 소환 포인트',
		quantity: 400,
		imageSrc: BOSS_RAID_MATERIAL_IMAGE_SRC['엘리트 몬스터 소환 포인트'],
		ratePercent: 16
	},
	{
		kind: 'material',
		name: '메소',
		quantity: 100_000,
		imageSrc: BOSS_RAID_MATERIAL_IMAGE_SRC.메소,
		ratePercent: 35
	}
] as const satisfies readonly BossRaidMaterialReward[]

export {
	BOSS_RAID_EQUIPMENT_IMAGE_SRC,
	BOSS_RAID_MATERIAL_IMAGE_SRC,
	BOSS_RAID_MEDAL_IMAGE_SRC,
	BOSS_RAID_SCROLL_TIER_IMAGE_SRC,
	COMMON_BOSS_RAID_MATERIALS
}
