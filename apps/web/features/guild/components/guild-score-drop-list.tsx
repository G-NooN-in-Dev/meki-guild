'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shared/ui/table'

import GrowthDelta from '@/features/guild/components/growth-delta'
import MemberDisplayName from '@/features/guild/components/member-display-name'
import type { GuildScoreDropMember } from '@/features/guild/types/guild-contents-tab.type'

type GuildScoreDropListProps = {
	members: GuildScoreDropMember[]
}

/** 직전 대비 점수가 하락한 길드원 목록 (이름 · 점수 · 증감량/증감율) */
function GuildScoreDropList({ members }: GuildScoreDropListProps) {
	if (members.length === 0) {
		return (
			<div className="text-grayscale-500 flex h-24 items-center justify-center text-xs">
				점수가 하락한 길드원이 없습니다.
			</div>
		)
	}

	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead>이름</TableHead>
					<TableHead className="text-right">점수</TableHead>
					<TableHead className="text-right">변화량</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{members.map(({ diffLabel, diffPercentLabel, name, scoreLabel }) => (
					<TableRow key={name}>
						<TableCell>
							<MemberDisplayName name={name} />
						</TableCell>
						<TableCell className="text-right tabular-nums">{scoreLabel}</TableCell>
						<TableCell className="text-right">
							<GrowthDelta value={diffLabel} percentLabel={diffPercentLabel} />
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}

export default GuildScoreDropList
