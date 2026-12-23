import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDirectory = dirname(fileURLToPath(import.meta.url))
const dataDirectory = join(scriptDirectory, '../apps/web/data')
const WEEK_SLOTS = ['week5', 'week4', 'week3', 'week2', 'week1']
const WEEK_FILE_NAMES = {
	week1: 'week-1.json',
	week2: 'week-2.json',
	week3: 'week-3.json',
	week4: 'week-4.json',
	week5: 'week-5.json'
}
const WEEK_PATHS = Object.fromEntries(WEEK_SLOTS.map((slot) => [slot, join(dataDirectory, WEEK_FILE_NAMES[slot])]))
const contentDatesPath = join(dataDirectory, 'guild-content-dates.json')

/** CLI 인자로 받는 이월 대상 */
const ROTATION_MODES = {
	all: ['combatPower', 'expedition', 'rivalry', 'training', 'guildBoss', 'bounty'],
	character: ['combatPower'],
	expedition: ['expedition'],
	rivalry: ['rivalry'],
	training: ['training'],
	'guild-boss': ['guildBoss'],
	bounty: ['bounty']
}

const CONTENT_DATE_KEYS = {
	combatPower: 'combatPower',
	expedition: 'expedition',
	rivalry: 'rivalry',
	training: 'training',
	guildBoss: 'guildBoss',
	bounty: 'bounty'
}

/** 멤버 필드 이월 시 함께 밀 길드 메타 (sync 의 GUILD_META_BY_FIELD 와 동일) */
const GUILD_META_BY_FIELD = {
	expedition: ['expeditionRank'],
	rivalry: ['rivalryRank'],
	training: ['trainingRank'],
	bounty: ['bountyRank', 'allBountyRank']
}

const GUILD_META_LOG_LABELS = {
	expedition: '길드 토벌전 순위',
	rivalry: '길드 대항전 순위',
	training: '길드 수련장 순위',
	bounty: '길드 현상수배 순위'
}

const MODE_LABELS = {
	all: '전체',
	character: '전투력·레벨·직업',
	expedition: '토벌전(등수·점수)',
	rivalry: '대항전',
	training: '수련장',
	'guild-boss': '길드보스',
	bounty: '현상수배'
}

/** previous 로 이월되는 항목 표시명 */
const CARRY_LABELS = {
	combatPower: '전투력·레벨·직업',
	expedition: '토벌전(등수·점수)',
	rivalry: '대항전',
	training: '수련장',
	guildBoss: '길드보스',
	bounty: '현상수배'
}

/** current 에서 초기화되는 항목 표시명 */
const CLEAR_LABELS = {
	combatPower: '전투력',
	expedition: '토벌전(등수·점수)',
	rivalry: '대항전',
	training: '수련장',
	guildBoss: '길드보스',
	bounty: '현상수배'
}

/** 필드 라벨 포맷 */
function formatFieldLabels(fields, labels) {
	return fields.map((field) => labels[field]).join(', ')
}

/** JSON 파일 읽기 */
function readJson(path) {
	return JSON.parse(readFileSync(path, 'utf8'))
}

/** JSON 파일 쓰기 */
function writeJson(path, data) {
	writeFileSync(path, `${JSON.stringify(data, null, '\t')}\n`, 'utf8')
}

/** 한국(Asia/Seoul) 기준 오늘 날짜(YYYY-MM-DD). UTC toISOString 은 새벽 KST에 하루 밀립니다. */
function getToday() {
	return new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Asia/Seoul',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit'
	}).format(new Date())
}

/** 이름별 멤버 찾기 */
function findMemberByName(members, name) {
	return members.find((member) => member.name === name)
}

/** 소스 멤버의 지정 필드를 대상 멤버로 복사합니다. */
function copyFieldsBetweenMembers(sourceMember, targetMember, fields) {
	for (const field of fields) {
		switch (field) {
			case 'combatPower':
				targetMember.level = sourceMember.level
				targetMember.job = sourceMember.job
				targetMember.combatPower = sourceMember.combatPower
				break
			case 'expedition':
				targetMember.expedition = {
					grade: sourceMember.expedition.grade,
					placement:
						typeof sourceMember.expedition.placement === 'number' && sourceMember.expedition.placement > 0
							? sourceMember.expedition.placement
							: null,
					score: sourceMember.expedition.score
				}
				break
			case 'rivalry':
				targetMember.rivalry = sourceMember.rivalry
				break
			case 'training':
				targetMember.training = sourceMember.training
				break
			case 'guildBoss':
				if (sourceMember.guildBoss !== undefined) {
					targetMember.guildBoss = sourceMember.guildBoss
				} else {
					delete targetMember.guildBoss
				}
				break
			case 'bounty':
				if (sourceMember.bounty !== undefined && sourceMember.bounty !== null) {
					targetMember.bounty = sourceMember.bounty
				} else {
					delete targetMember.bounty
				}
				break
			default:
				throw new Error(`알 수 없는 이월 필드: ${field}`)
		}
	}
}

/** current-week 에서 입력 대기 상태로 비울 필드만 초기화합니다. */
function clearFieldsInCurrent(member, fields) {
	const nextMember = { ...member }

	for (const field of fields) {
		switch (field) {
			case 'combatPower':
				// 레벨·직업은 current 에 유지하고, 전투력만 재입력 대기 상태로 비웁니다.
				nextMember.combatPower = ''
				break
			case 'expedition':
				nextMember.expedition = { grade: '', placement: null, score: '' }
				break
			case 'rivalry':
				nextMember.rivalry = ''
				break
			case 'training':
				nextMember.training = ''
				break
			case 'guildBoss':
				nextMember.guildBoss = ''
				break
			case 'bounty':
				nextMember.bounty = null
				break
			default:
				throw new Error(`알 수 없는 이월 필드: ${field}`)
		}
	}

	return nextMember
}

/**
 * 길드 메타를 week1 → week2 → week3 → week4 → week5 로 밀고, week1 은 재입력 대기로 비웁니다.
 */
function rotateGuildMetaFields(weeks, fieldNames) {
	for (const fieldName of fieldNames) {
		for (let index = 0; index < WEEK_SLOTS.length - 1; index += 1) {
			const targetSlot = WEEK_SLOTS[index]
			const sourceSlot = WEEK_SLOTS[index + 1]
			const sourceValue = weeks[sourceSlot].guild?.[fieldName] ?? null

			weeks[targetSlot].guild = {
				...(weeks[targetSlot].guild ?? {}),
				[fieldName]: sourceValue
			}
		}

		weeks.week1.guild = {
			...(weeks.week1.guild ?? {}),
			[fieldName]: null
		}
	}
}

/** 주차 파일이 없으면 직전 로스터를 복제해 생성합니다 (최초 1회). */
function ensureWeekSnapshot(slot, fallbackWeek) {
	if (existsSync(WEEK_PATHS[slot])) {
		return readJson(WEEK_PATHS[slot])
	}

	return structuredClone(fallbackWeek)
}

/** 길드 주차 이월 */
function rotateGuildWeek(mode) {
	const fields = ROTATION_MODES[mode]

	if (!fields) {
		console.error('❌ 사용법: pnpm guild:rotate <대상>')
		console.error('')
		console.error('대상:')
		for (const [key, label] of Object.entries(MODE_LABELS)) {
			console.error(`  ${key.padEnd(14)} ${label}`)
		}
		process.exit(1)
	}

	const week1 = readJson(WEEK_PATHS.week1)
	const week2 = readJson(WEEK_PATHS.week2)
	const week3 = ensureWeekSnapshot('week3', week2)
	const week4 = ensureWeekSnapshot('week4', week3)
	const week5 = ensureWeekSnapshot('week5', week4)
	const weeks = { week5, week4, week3, week2, week1 }
	const contentDates = readJson(contentDatesPath)
	const today = getToday()

	for (let index = 0; index < WEEK_SLOTS.length - 1; index += 1) {
		const targetSlot = WEEK_SLOTS[index]
		const sourceSlot = WEEK_SLOTS[index + 1]

		for (const sourceMember of weeks[sourceSlot].members) {
			const targetMember = findMemberByName(weeks[targetSlot].members, sourceMember.name)

			if (!targetMember) {
				throw new Error(`${WEEK_FILE_NAMES[targetSlot]} 에 "${sourceMember.name}" 멤버가 없습니다.`)
			}

			copyFieldsBetweenMembers(sourceMember, targetMember, fields)
		}
	}

	weeks.week1.members = weeks.week1.members.map((member) => clearFieldsInCurrent(member, fields))

	const rotatedGuildMetaFields = []
	for (const field of fields) {
		const metaFields = GUILD_META_BY_FIELD[field]
		if (!metaFields) continue
		rotateGuildMetaFields(weeks, metaFields)
		rotatedGuildMetaFields.push(field)
	}

	// 분야별 수집일: week5 ← week4 ← week3 ← week2 ← week1, week1 은 오늘(새 수집 시작일)
	for (const field of fields) {
		const dateKey = CONTENT_DATE_KEYS[field]
		const existing = contentDates[dateKey] ?? {
			week5: null,
			week4: null,
			week3: null,
			week2: null,
			week1: null
		}

		contentDates[dateKey] = {
			week5: existing.week4 ?? null,
			week4: existing.week3 ?? null,
			week3: existing.week2 ?? null,
			week2: existing.week1 ?? null,
			week1: today
		}
	}

	for (const slot of WEEK_SLOTS) {
		writeJson(WEEK_PATHS[slot], weeks[slot])
	}
	writeJson(contentDatesPath, contentDates)

	const carried = formatFieldLabels(fields, CARRY_LABELS)
	const cleared = formatFieldLabels(fields, CLEAR_LABELS)

	console.log(`✅ ${MODE_LABELS[mode]} 이월 완료`)
	console.log(`   week-5.json ← week-4.json ← week-3.json ← week-2.json ← week-1.json 의 ${carried}`)
	console.log(`   week-1.json ${cleared} 초기화`)
	for (const field of rotatedGuildMetaFields) {
		console.log(`   (${GUILD_META_LOG_LABELS[field]}도 함께 이월)`)
	}
	if (fields.includes('combatPower')) {
		console.log(`   (레벨·직업은 week-1.json 에 유지)`)
	}
	console.log(`   guild-content-dates.json week5←week4←week3←week2←week1, 최근=${today}`)
}

const mode = process.argv[2]

rotateGuildWeek(mode)
