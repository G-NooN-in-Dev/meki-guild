import {
	getGuildBountyHuntingScore,
	isValidGuildBountyStage
} from '@/features/guild/lib/shared/guild-bounty-score.constants'
import { getGuildExpeditionGradeFromStats } from '@/features/guild/lib/shared/guild-expedition-tier.constants'
import type { GuildMemberInput, ParsedGuildMember } from '@/features/guild/types/guild-snapshot.type'
import { GUILD_EMPTY_VALUE_LABEL } from '@/features/guild/types/guild-snapshot.type'
import { formatLocaleNumber, formatPlacementRank, formatTrainingScore } from '@/utils/format-korean-number'
import { parseKoreanNumber } from '@/utils/parse-korean-number'

function isEmptyInput(value: string | number | undefined): boolean {
	if (value === undefined || value === null) {
		return true
	}

	if (typeof value === 'string') {
		return value.trim() === ''
	}

	return false
}

function toKoreanLabel(value: string | number): string {
	if (typeof value === 'number') {
		return formatLocaleNumber(value)
	}

	return value
}

/** 토벌전 등수 입력값을 정수로 파싱. null·0 이하는 미입력 */
function parsePlacementInput(value: number | null | undefined): { hasPlacement: boolean; placement: number } {
	if (value === null || value === undefined) {
		return { hasPlacement: false, placement: 0 }
	}

	if (!Number.isFinite(value) || value <= 0) {
		return { hasPlacement: false, placement: 0 }
	}

	return { hasPlacement: true, placement: Math.floor(value) }
}

/** 현상수배 클리어 단계 파싱. 유효 범위 밖·미입력은 hasBounty=false */
function parseBountyStageInput(value: number | null | undefined): { hasBounty: boolean; bounty: number } {
	if (value === null || value === undefined) {
		return { hasBounty: false, bounty: 0 }
	}

	if (!Number.isFinite(value)) {
		return { hasBounty: false, bounty: 0 }
	}

	const stage = Math.floor(value)

	if (!isValidGuildBountyStage(stage)) {
		return { hasBounty: false, bounty: 0 }
	}

	return { hasBounty: true, bounty: stage }
}

function formatBountyStageLabel(stage: number): string {
	return `${stage}단계`
}

function parseGuildMember(member: GuildMemberInput): ParsedGuildMember {
	const hasCombatPower = !isEmptyInput(member.combatPower)
	const hasLevel = member.level > 0
	const hasExpeditionScore = !isEmptyInput(member.expedition.score)
	const { hasPlacement, placement } = parsePlacementInput(member.expedition.placement)
	const hasRivalry = !isEmptyInput(member.rivalry)
	const hasTraining = !isEmptyInput(member.training)
	const hasGuildBoss = member.guildBoss !== undefined && !isEmptyInput(member.guildBoss)
	const { hasBounty, bounty } = parseBountyStageInput(member.bounty)
	const huntingScoreValue = hasBounty ? getGuildBountyHuntingScore(bounty) : null
	const huntingScore = huntingScoreValue === null ? 0n : BigInt(huntingScoreValue)

	const combatPower = hasCombatPower ? parseKoreanNumber(member.combatPower) : 0n
	const expeditionScore = hasExpeditionScore ? parseKoreanNumber(member.expedition.score) : 0n
	// Sheet·Form은 등급을 받지 않음. 등수·점수로 기준표에서 산출 (레거시 grade는 fallback)
	const computedExpeditionGrade = getGuildExpeditionGradeFromStats(hasPlacement ? placement : null, expeditionScore)
	const expeditionGrade =
		computedExpeditionGrade ?? (isEmptyInput(member.expedition.grade) ? '' : member.expedition.grade)
	const hasExpeditionGrade = !isEmptyInput(expeditionGrade)
	const rivalry = hasRivalry ? parseKoreanNumber(member.rivalry) : 0n
	const training = hasTraining ? parseKoreanNumber(member.training) : 0n
	const guildBossValue = member.guildBoss
	const guildBoss = hasGuildBoss && guildBossValue !== undefined ? parseKoreanNumber(guildBossValue) : 0n

	return {
		name: member.name,
		level: member.level,
		job: member.job,
		combatPower,
		combatPowerLabel: hasCombatPower ? toKoreanLabel(member.combatPower) : GUILD_EMPTY_VALUE_LABEL,
		hasCombatPower,
		hasLevel,
		expedition: {
			grade: expeditionGrade,
			score: expeditionScore,
			scoreLabel: hasExpeditionScore ? toKoreanLabel(member.expedition.score) : GUILD_EMPTY_VALUE_LABEL,
			hasGrade: hasExpeditionGrade,
			hasScore: hasExpeditionScore,
			placement,
			// 메인 테이블·1vs1·상세 Dialog가 같은 `N위` 표기를 쓰도록 여기서 통일
			placementLabel: hasPlacement ? formatPlacementRank(placement) : GUILD_EMPTY_VALUE_LABEL,
			hasPlacement
		},
		rivalry,
		rivalryLabel: hasRivalry ? toKoreanLabel(member.rivalry) : GUILD_EMPTY_VALUE_LABEL,
		hasRivalry,
		training,
		trainingLabel: hasTraining ? formatTrainingScore(training) : GUILD_EMPTY_VALUE_LABEL,
		hasTraining,
		guildBoss,
		guildBossLabel:
			hasGuildBoss && guildBossValue !== undefined ? toKoreanLabel(guildBossValue) : GUILD_EMPTY_VALUE_LABEL,
		hasGuildBoss,
		bounty,
		bountyLabel: hasBounty ? formatBountyStageLabel(bounty) : GUILD_EMPTY_VALUE_LABEL,
		hasBounty,
		huntingScore,
		huntingScoreLabel: huntingScoreValue === null ? GUILD_EMPTY_VALUE_LABEL : formatLocaleNumber(huntingScoreValue)
	}
}

export { parseGuildMember }
