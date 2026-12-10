import { GoogleAuth } from 'google-auth-library'

/** 탭 데이터 영역(헤더 제외). sheetRowNumber 는 1-based 시트 행 번호 */
type GuildSheetDataRow = {
	sheetRowNumber: number
	cells: string[]
}

function getGuildSheetId(): string {
	const sheetId = process.env.GOOGLE_SHEETS_SHEET_ID?.trim()

	if (!sheetId) {
		throw new Error('GOOGLE_SHEETS_SHEET_ID 환경 변수가 설정되지 않았습니다. apps/web/.env 를 확인하세요.')
	}

	return sheetId
}

function getServiceAccountCredentials() {
	const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL?.trim()
	const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n')

	if (!clientEmail || !privateKey) {
		throw new Error(
			'Google Sheets 쓰기 설정이 없습니다. GOOGLE_SHEETS_CLIENT_EMAIL, GOOGLE_SHEETS_PRIVATE_KEY 를 확인하세요.'
		)
	}

	return { clientEmail, privateKey }
}

async function getSheetsAccessToken(): Promise<string> {
	const { clientEmail, privateKey } = getServiceAccountCredentials()
	const auth = new GoogleAuth({
		credentials: {
			client_email: clientEmail,
			private_key: privateKey
		},
		scopes: ['https://www.googleapis.com/auth/spreadsheets']
	})
	const client = await auth.getClient()
	const tokenResponse = await client.getAccessToken()
	const accessToken = tokenResponse.token

	if (!accessToken) {
		throw new Error('Google Sheets 접근 토큰을 발급받지 못했습니다.')
	}

	return accessToken
}

function columnLetter(indexZeroBased: number): string {
	let remaining = indexZeroBased
	let letter = ''

	while (remaining >= 0) {
		letter = String.fromCharCode((remaining % 26) + 65) + letter
		remaining = Math.floor(remaining / 26) - 1
	}

	return letter
}

function normalizeSheetCell(value: string): string {
	return value.trim()
}

/** collectedAt·name 매칭용. 날짜 구분자는 무시합니다. */
function normalizeMatchKey(value: string): string {
	return normalizeSheetCell(value).replace(/[./]/g, '-').toLowerCase()
}

async function fetchGuildSheetDataRows(tab: string): Promise<GuildSheetDataRow[]> {
	const spreadsheetId = getGuildSheetId()
	const accessToken = await getSheetsAccessToken()
	const range = encodeURIComponent(`${tab}!A:Z`)
	const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`)
	url.searchParams.set('majorDimension', 'ROWS')
	url.searchParams.set('valueRenderOption', 'FORMATTED_VALUE')
	url.searchParams.set('dateTimeRenderOption', 'FORMATTED_STRING')

	const response = await fetch(url, {
		headers: {
			Authorization: `Bearer ${accessToken}`
		},
		cache: 'no-store'
	})

	if (!response.ok) {
		const detail = await response.text()
		throw new Error(`Sheet 조회 실패 (HTTP ${response.status}): ${detail.slice(0, 300)}`)
	}

	const payload = (await response.json()) as { values?: string[][] }
	const table = payload.values ?? []

	if (table.length === 0) {
		return []
	}

	// 1행 헤더, 데이터는 2행부터
	return table.slice(1).map((cells, index) => ({
		sheetRowNumber: index + 2,
		cells: cells.map((cell) => String(cell ?? ''))
	}))
}

function findDataRowByCollectedAtAndName(
	rows: GuildSheetDataRow[],
	collectedAt: string,
	name: string
): GuildSheetDataRow | null {
	const collectedAtKey = normalizeMatchKey(collectedAt)
	const nameKey = normalizeMatchKey(name)

	return (
		rows.find((row) => {
			const rowCollectedAt = normalizeMatchKey(row.cells[0] ?? '')
			const rowName = normalizeMatchKey(row.cells[1] ?? '')

			return rowCollectedAt === collectedAtKey && rowName === nameKey
		}) ?? null
	)
}

async function updateGuildSheetRow(tab: string, sheetRowNumber: number, values: string[]): Promise<void> {
	const spreadsheetId = getGuildSheetId()
	const accessToken = await getSheetsAccessToken()
	const lastColumn = columnLetter(values.length - 1)
	const range = encodeURIComponent(`${tab}!A${sheetRowNumber}:${lastColumn}${sheetRowNumber}`)
	const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`)
	url.searchParams.set('valueInputOption', 'USER_ENTERED')

	const response = await fetch(url, {
		method: 'PUT',
		headers: {
			Authorization: `Bearer ${accessToken}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ values: [values] })
	})

	if (!response.ok) {
		const detail = await response.text()
		throw new Error(`Sheet 수정 실패 (HTTP ${response.status}): ${detail.slice(0, 300)}`)
	}
}

async function appendGuildSheetRow(tab: string, values: string[]): Promise<void> {
	const spreadsheetId = getGuildSheetId()
	const accessToken = await getSheetsAccessToken()
	const range = encodeURIComponent(`${tab}!A:Z`)
	const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append`)
	url.searchParams.set('valueInputOption', 'USER_ENTERED')
	url.searchParams.set('insertDataOption', 'INSERT_ROWS')

	const response = await fetch(url, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${accessToken}`,
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ values: [values] })
	})

	if (!response.ok) {
		const detail = await response.text()
		throw new Error(`Sheet append 실패 (HTTP ${response.status}): ${detail.slice(0, 300)}`)
	}
}

export type { GuildSheetDataRow }
export {
	appendGuildSheetRow,
	fetchGuildSheetDataRows,
	findDataRowByCollectedAtAndName,
	normalizeMatchKey,
	normalizeSheetCell,
	updateGuildSheetRow
}
