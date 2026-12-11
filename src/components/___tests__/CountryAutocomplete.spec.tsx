import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'

import { CountryAutocomplete } from '../CountryAutocomplete'

describe('CountryAutocomplete', () => {
  const options = ['Angola', 'Brazil', 'Canada', "Côte d'Ivoire", 'São Tomé and Príncipe']

  it('opens on focus and shows all available options', () => {
    render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

    const input = screen.getByRole('combobox', { name: /selecione um país/i })
    fireEvent.focus(input)

    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Angola' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Brazil' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Canada' })).toBeInTheDocument()
  })

  it('filters options by contains match as the user types', () => {
    render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

    const input = screen.getByRole('combobox', { name: /selecione um país/i })
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'an' } })

    expect(screen.getByRole('option', { name: 'Angola' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Canada' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'Brazil' })).not.toBeInTheDocument()
  })

  it('matches country names without regard to accents or case', () => {
    render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

    const input = screen.getByRole('combobox', { name: /selecione um país/i })
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'sao' } })

    expect(screen.getByRole('option', { name: 'São Tomé and Príncipe' })).toBeInTheDocument()
  })

  it('selects a country with the mouse and reports the selected value', () => {
    const onChange = jest.fn()
    render(<CountryAutocomplete options={options} value="" onChange={onChange} />)

    const input = screen.getByRole('combobox', { name: /selecione um país/i })
    fireEvent.focus(input)
    fireEvent.mouseDown(screen.getByRole('option', { name: 'Brazil' }))

    expect(onChange).toHaveBeenCalledWith('Brazil')
  })
})
