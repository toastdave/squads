import { describe, expect, test } from 'bun:test'
import { league, leaguePricing, paymentAccount, user } from './index'

describe('database schema', () => {
	test('user table exposes sports profile columns', () => {
		expect(user.homeCity.name).toBe('home_city')
		expect(user.phone.name).toBe('phone')
	})

	test('league table exposes publication columns', () => {
		expect(league.slug.name).toBe('slug')
		expect(league.status.name).toBe('status')
	})

	test('payments schema links pricing to sellers', () => {
		expect(leaguePricing.sellerPaymentAccountId.name).toBe(
			'seller_payment_account_id',
		)
		expect(paymentAccount.stripeAccountId.name).toBe('stripe_account_id')
	})
})
