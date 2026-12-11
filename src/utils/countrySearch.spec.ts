import { filterCountryNames, normalizeCountryName } from './countrySearch'

describe('country search normalization', () => {
    it('lowercases, trims, and strips diacritics from a country name', () => {
        expect(normalizeCountryName('  São Tomé and Príncipe  ')).toBe('sao tome and principe')
    })

    it('keeps plain ASCII names unchanged apart from casing', () => {
        expect(normalizeCountryName('BRAZIL')).toBe('brazil')
    })

    it('returns an empty string for an empty or whitespace-only name', () => {
        expect(normalizeCountryName('')).toBe('')
        expect(normalizeCountryName('   ')).toBe('')
    })
})

describe('country search filtering', () => {
    it('returns every option in its original order when the term is empty', () => {
        const options = ['Japan', 'Angola', 'Brazil']

        expect(filterCountryNames(options, '')).toEqual(options)
        expect(filterCountryNames(options, '   ')).toEqual(options)
    })

    it('matches case-insensitively using contains anywhere in the name', () => {
        expect(filterCountryNames(['Angola', 'Brazil', 'Canada', 'Japan'], 'AN')).toEqual([
            'Angola',
            'Canada',
            'Japan',
        ])
    })

    it('matches accent-insensitively', () => {
        expect(filterCountryNames(['Côte d\'Ivoire', 'São Tomé and Príncipe'], 'sao')).toEqual([
            'São Tomé and Príncipe',
        ])
        expect(filterCountryNames(['Côte d\'Ivoire', 'São Tomé and Príncipe'], 'cote')).toEqual([
            'Côte d\'Ivoire',
        ])
    })

    it('returns an empty list when no name matches the term', () => {
        expect(filterCountryNames(['Angola', 'Brazil'], 'zzz')).toEqual([])
    })

    it('does not mutate the supplied options', () => {
        const options = ['Brazil', 'Angola']

        filterCountryNames(options, 'bra')

        expect(options).toEqual(['Brazil', 'Angola'])
    })
})
