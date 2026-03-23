import { describe, expect, test } from 'bun:test'
import { siteConfig } from './site'

describe('site config', () => {
	test('describes the local leagues product', () => {
		expect(siteConfig.name).toBe('Squads')
		expect(siteConfig.description).toContain('local sports')
	})
})
