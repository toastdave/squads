import { env } from '$env/dynamic/private'
import { createDb } from '@squads/db'

const globalForDb = globalThis as typeof globalThis & {
	__squadsDb?: ReturnType<typeof createDb>
}

export const db = globalForDb.__squadsDb ?? createDb(env.DATABASE_URL)

if (!globalForDb.__squadsDb) {
	globalForDb.__squadsDb = db
}
