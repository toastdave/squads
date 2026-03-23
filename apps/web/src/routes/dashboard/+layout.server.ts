import { redirect } from '@sveltejs/kit'
import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = ({ locals, url }) => {
	if (!locals.user || !locals.session) {
		throw redirect(
			303,
			`/auth/sign-in?redirectTo=${encodeURIComponent(url.pathname)}`,
		)
	}

	return {
		session: locals.session,
		user: locals.user,
	}
}
