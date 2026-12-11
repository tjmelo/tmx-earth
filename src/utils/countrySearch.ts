export const normalizeCountryName = (name: string): string =>
    name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()

export const filterCountryNames = (names: readonly string[], term: string): string[] => {
    const normalizedTerm = normalizeCountryName(term)

    if (!normalizedTerm) {
        return [...names]
    }

    return names.filter((name) => normalizeCountryName(name).includes(normalizedTerm))
}
