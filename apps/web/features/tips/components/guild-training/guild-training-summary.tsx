import { NormalMobSection } from '@/features/tips/components/guild-training/guild-training-normal-mob-section'
import { SpecialMobSection } from '@/features/tips/components/guild-training/guild-training-special-mob-section'
import HitCutSummaryCard from '@/features/tips/components/shared/hit-cut-summary-card'

/** 길드 수련장 규칙 요약 카드. 표에 안 나오는 배경 규칙과 특수몹 효과를 모읍니다. */
function GuildTrainingSummary() {
	return (
		<HitCutSummaryCard>
			<div className="flex flex-col gap-4">
				<NormalMobSection />
				<SpecialMobSection />
			</div>
		</HitCutSummaryCard>
	)
}

export default GuildTrainingSummary
