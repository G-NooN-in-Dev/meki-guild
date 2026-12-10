import {
	GUILD_SHEET_TAB_HEADERS,
	GUILD_SHEET_TAB_INPUT_FIELDS,
	type GuildSheetMemberTab
} from '@/features/guild/lib/register/sheet-form.schema'

import {
	appendGuildSheetRow,
	fetchGuildSheetDataRows,
	findDataRowByCollectedAtAndName,
	normalizeSheetCell,
	updateGuildSheetRow
} from './google-sheets.client.server'

type GuildSheetRowValues = string[]

type UpsertGuildSheetRowInput = {
	tab: GuildSheetMemberTab
	/** 헤더 순서와 동일한 셀 값 */
	values: GuildSheetRowValues
}

type UpsertGuildSheetRowResult = {
	mode: 'created' | 'updated'
}

type FindGuildSheetRowFieldsInput = {
	tab: GuildSheetMemberTab
	collectedAt: string
	name: string
}

/**
 * 동일 회차·길드원 행의 입력 필드 값. 없으면 null.
 */
async function findGuildSheetRowFields({
	tab,
	collectedAt,
	name
}: FindGuildSheetRowFieldsInput): Promise<Record<string, string> | null> {
	const headers = GUILD_SHEET_TAB_HEADERS[tab]
	const rows = await fetchGuildSheetDataRows(tab)
	const matched = findDataRowByCollectedAtAndName(rows, collectedAt, name)

	if (!matched) {
		return null
	}

	const record: Record<string, string> = {}

	for (const [index, header] of headers.entries()) {
		record[header] = normalizeSheetCell(matched.cells[index] ?? '')
	}

	return Object.fromEntries(GUILD_SHEET_TAB_INPUT_FIELDS[tab].map((field) => [field, record[field] ?? '']))
}

/**
 * collectedAt+name 이 같으면 해당 행을 덮어쓰고, 없으면 append.
 */
async function upsertGuildSheetRow({ tab, values }: UpsertGuildSheetRowInput): Promise<UpsertGuildSheetRowResult> {
	const headers = GUILD_SHEET_TAB_HEADERS[tab]

	if (values.length !== headers.length) {
		throw new Error(`${tab} 행 길이가 헤더(${headers.length})와 다릅니다.`)
	}

	const collectedAt = values[0] ?? ''
	const name = values[1] ?? ''
	const rows = await fetchGuildSheetDataRows(tab)
	const matched = findDataRowByCollectedAtAndName(rows, collectedAt, name)

	if (matched) {
		await updateGuildSheetRow(tab, matched.sheetRowNumber, values)
		return { mode: 'updated' }
	}

	await appendGuildSheetRow(tab, values)
	return { mode: 'created' }
}

export { findGuildSheetRowFields, upsertGuildSheetRow }
