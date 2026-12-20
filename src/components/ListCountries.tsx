import React, { useMemo } from 'react'

import { alphabeticalOrderData } from '../utils/alphabeticalOrder'
import { useDispatch, useSelector } from 'react-redux'
import { update } from '../feature/country/countrySlice'
import Loading from './Load'
import { CountryAutocomplete } from './CountryAutocomplete'

import { toRequestAll } from '../service/request'
import { useQuery } from '@tanstack/react-query'
import { Country } from '../interfaces'

export const ListCountries = () => {
  const dispatch = useDispatch()
  const selectedCountry = useSelector((state: any) => state.country?.country)
  const { data, isError, isPending } = useQuery({ queryKey: ['requestAll'], queryFn: toRequestAll })

  const resolvedCountries = Array.isArray(data)
    ? data
    : (data as { data?: Country[] } | undefined)?.data ?? []

  const countries = alphabeticalOrderData(resolvedCountries as Country[])

  const getDisplayName = (country: Country) => {
    const common = country?.name?.common
    const official = country?.name?.official
    const cca3 = country?.cca3

    if (typeof common === 'string' && common !== 'Unavailable' && common.trim() !== '') return common
    if (typeof official === 'string' && official !== 'Unavailable' && official.trim() !== '') return official
    if (typeof cca3 === 'string' && cca3.trim() !== '') return cca3
    return 'Unavailable'
  }

  const visibleCountries = useMemo(
    () =>
      countries
        .map((country) => getDisplayName(country))
        .filter((name) => name !== 'Unavailable'),
    [countries]
  )

  const handleCountryChange = (value: string) => {
    dispatch(update(value))
  }

  if (isError) {
    return <Loading type='danger'>Data not found, notify the administrator!</Loading>
  }

  return (
    <div className="container country-list-panel">
      {isPending && !data ? (
        <Loading type='info'>Waiting for list countries</Loading>
      ) : (
        <div className="country-selector-shell">
          <CountryAutocomplete
            id="country-select"
            options={visibleCountries}
            value={selectedCountry || ''}
            onChange={handleCountryChange}
          />
        </div>
      )}
    </div>
  )
}
