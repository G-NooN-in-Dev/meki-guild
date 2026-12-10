import EmphasizedText from '@/features/tips/components/shared/emphasized-text'
import MonsterLabel, { type MonsterLabelProps } from '@/features/tips/components/shared/monster-label'

import {
	GUILD_TRAINING_NORMAL_MOB,
	GUILD_TRAINING_NORMAL_MOB_COUNT,
	GUILD_TRAINING_NORMAL_MOB_SPAWN_COOLDOWN_SEC,
	GUILD_TRAINING_SPECIAL_MOB_COUNT,
	GUILD_TRAINING_SPECIAL_MOB_SPAWN_COOLDOWN_SEC,
	GUILD_TRAINING_TIME_BONUS_KILL_INTERVAL,
	GUILD_TRAINING_TIME_BONUS_SEC,
	GUILD_TRAINING_TIME_LIMIT_SEC
} from '../../lib/guild-training/guild-training.constants'

const NORMAL_MOB_LABEL = {
	src: GUILD_TRAINING_NORMAL_MOB.imageSrc,
	name: GUILD_TRAINING_NORMAL_MOB.label,
	width: GUILD_TRAINING_NORMAL_MOB.imageWidth,
	height: GUILD_TRAINING_NORMAL_MOB.imageHeight
} as const satisfies MonsterLabelProps

/** 길드 수련장 일반 규칙 목록 — 제한시간·소환 수·처치 보너스·소환 주기·구슬 효과 */
function NormalMobSection() {
	return (
		<ul className="text-grayscale-600 list-disc space-y-1.5 pl-5 text-sm break-keep md:text-base">
			<li>
				기본 제한시간 <EmphasizedText>{GUILD_TRAINING_TIME_LIMIT_SEC}초</EmphasizedText>가 주어집니다.
			</li>
			<li>
				<MonsterLabel {...NORMAL_MOB_LABEL} /> <EmphasizedText>{GUILD_TRAINING_NORMAL_MOB_COUNT} 마리</EmphasizedText>
				와, 특수몹 <EmphasizedText>{GUILD_TRAINING_SPECIAL_MOB_COUNT} 마리</EmphasizedText>가 소환됩니다.
			</li>
			<li>
				<MonsterLabel {...NORMAL_MOB_LABEL} />을{' '}
				<EmphasizedText>{GUILD_TRAINING_TIME_BONUS_KILL_INTERVAL} 마리</EmphasizedText> 처치할 때마다 제한시간이{' '}
				<EmphasizedText>{GUILD_TRAINING_TIME_BONUS_SEC}초</EmphasizedText> 증가합니다.
			</li>
			<li>
				처치된 <MonsterLabel {...NORMAL_MOB_LABEL} />은{' '}
				<EmphasizedText>{GUILD_TRAINING_NORMAL_MOB_SPAWN_COOLDOWN_SEC}초</EmphasizedText>, 특수몹은{' '}
				<EmphasizedText>{GUILD_TRAINING_SPECIAL_MOB_SPAWN_COOLDOWN_SEC}초</EmphasizedText> 후 다음 레벨로 소환됩니다.
			</li>
			<li>
				맵 곳곳에 등장하는 구슬을 먹으면 <EmphasizedText>최종 데미지</EmphasizedText>가 증가합니다.
			</li>
		</ul>
	)
}

export { NormalMobSection }
