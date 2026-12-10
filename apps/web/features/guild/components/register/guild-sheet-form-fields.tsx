'use client'

import { Input } from '@shared/ui/input'
import { Label } from '@shared/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@shared/ui/select'
import { cn } from '@shared/ui/utils'

import {
	GUILD_SHEET_FIELD_LABELS,
	GUILD_SHEET_KOREAN_NUMBER_PLACEHOLDERS,
	GUILD_SHEET_TAB_INPUT_FIELDS,
	type GuildSheetMemberTab,
	isGuildSheetKoreanNumberField
} from '@/features/guild/lib/register/sheet-form.schema'
import { GUILD_EXPEDITION_TIERS } from '@/features/guild/lib/shared/guild-expedition-tier.constants'
import { getContentGradeTextClass } from '@/libs/content-tier-band.constants'

const EXPEDITION_GRADE_OPTIONS = GUILD_EXPEDITION_TIERS.map((tier) => tier.rank)

type GuildSheetTabFieldInputsProps = {
	tab: GuildSheetMemberTab
	fields: Record<string, string>
	patchField: (field: string, value: string) => void
	isLoadingDefaults: boolean
}

/** 선택된 탭에 맞는 Sheet 입력 필드(grade Select, 숫자·한국어 숫자 Input) */
function GuildSheetTabFieldInputs({ tab, fields, patchField, isLoadingDefaults }: GuildSheetTabFieldInputsProps) {
	return (
		<>
			{GUILD_SHEET_TAB_INPUT_FIELDS[tab].map((field) => {
				const fieldId = `guild-sheet-field-${field}`
				const label = GUILD_SHEET_FIELD_LABELS[field as keyof typeof GUILD_SHEET_FIELD_LABELS]
				const value = fields[field] ?? ''

				if (field === 'grade') {
					return (
						<div key={field} className="flex flex-col gap-2">
							<Label htmlFor={fieldId}>{label}</Label>
							<input type="hidden" name={field} value={value} />
							<Select
								value={value || null}
								onValueChange={(next) => {
									if (next) {
										patchField(field, next)
									}
								}}
								disabled={isLoadingDefaults}
							>
								<SelectTrigger
									id={fieldId}
									className={cn('w-full', value ? getContentGradeTextClass(value) : undefined)}
								>
									<SelectValue placeholder="등급을 선택하세요" />
								</SelectTrigger>
								<SelectContent className="max-h-72">
									{EXPEDITION_GRADE_OPTIONS.map((grade) => (
										<SelectItem key={grade} value={grade} className={getContentGradeTextClass(grade)}>
											{grade}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					)
				}

				const inputType = field === 'placement' || field === 'bounty' ? 'number' : 'text'
				const isKoreanNumberField = isGuildSheetKoreanNumberField(field)
				const placeholder =
					field === 'bounty' ? '예: 35' : isKoreanNumberField ? GUILD_SHEET_KOREAN_NUMBER_PLACEHOLDERS[field] : label

				return (
					<div key={field} className="flex flex-col gap-2">
						<Label htmlFor={fieldId}>{label}</Label>
						<Input
							id={fieldId}
							name={field}
							type={inputType}
							inputMode={inputType === 'number' ? 'numeric' : undefined}
							min={inputType === 'number' ? 1 : undefined}
							max={field === 'bounty' ? 100 : undefined}
							value={value}
							placeholder={placeholder}
							onChange={(event) => patchField(field, event.target.value)}
							required
							disabled={isLoadingDefaults}
							autoComplete="off"
						/>
						{isKoreanNumberField ? (
							<p className="text-grayscale-500 text-xs">
								{field === 'training'
									? '게임에서 보여지는 형태 그대로 입력하세요.(예: 1000만 101, 9000000)'
									: '해/경/조/억/만 단위를 포함해 입력하세요. (예: 1234조 5678억, 1234억 5678만)'}
							</p>
						) : null}
					</div>
				)
			})}
		</>
	)
}

export default GuildSheetTabFieldInputs
