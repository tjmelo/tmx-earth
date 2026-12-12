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

  describe('keyboard and ARIA', () => {
    it('exposes combobox semantics and tracks the expanded state', () => {
      render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })

      expect(input).toHaveAttribute('aria-autocomplete', 'list')
      expect(input).toHaveAttribute('aria-expanded', 'false')
      expect(input).not.toHaveAttribute('aria-activedescendant')

      fireEvent.focus(input)

      expect(input).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('listbox')).toHaveAttribute('aria-label', 'Países')
    })

    it('opens the list and activates the first option on ArrowDown', () => {
      render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.keyDown(input, { key: 'ArrowDown' })

      const firstOption = screen.getByRole('option', { name: 'Angola' })
      expect(screen.getByRole('listbox')).toBeInTheDocument()
      expect(input).toHaveAttribute('aria-expanded', 'true')
      expect(input).toHaveAttribute('aria-activedescendant', firstOption.id)
    })

    it('opens the list and activates the last option on ArrowUp', () => {
      render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.keyDown(input, { key: 'ArrowUp' })

      const lastOption = screen.getByRole('option', { name: 'São Tomé and Príncipe' })
      expect(input).toHaveAttribute('aria-activedescendant', lastOption.id)
    })

    it('moves the active option with ArrowDown and ArrowUp, wrapping at the edges', () => {
      render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.keyDown(input, { key: 'ArrowDown' })
      fireEvent.keyDown(input, { key: 'ArrowDown' })

      expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Brazil' }).id)

      fireEvent.keyDown(input, { key: 'ArrowUp' })
      expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Angola' }).id)

      fireEvent.keyDown(input, { key: 'ArrowUp' })
      expect(input).toHaveAttribute(
        'aria-activedescendant',
        screen.getByRole('option', { name: 'São Tomé and Príncipe' }).id
      )

      fireEvent.keyDown(input, { key: 'ArrowDown' })
      expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Angola' }).id)
    })

    it('commits the active option with Enter and closes the list', () => {
      const onChange = jest.fn()
      render(<CountryAutocomplete options={options} value="" onChange={onChange} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.keyDown(input, { key: 'ArrowDown' })
      fireEvent.keyDown(input, { key: 'ArrowDown' })
      fireEvent.keyDown(input, { key: 'Enter' })

      expect(onChange).toHaveBeenCalledWith('Brazil')
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(input).toHaveValue('Brazil')
      expect(input).toHaveAttribute('aria-expanded', 'false')
    })

    it('does not commit anything when Enter is pressed with no active option', () => {
      const onChange = jest.fn()
      render(<CountryAutocomplete options={options} value="" onChange={onChange} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)
      fireEvent.keyDown(input, { key: 'Enter' })

      expect(onChange).not.toHaveBeenCalled()
    })

    it('closes the list with Escape without changing the committed selection', () => {
      const onChange = jest.fn()
      render(<CountryAutocomplete options={options} value="Brazil" onChange={onChange} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)
      fireEvent.change(input, { target: { value: 'can' } })
      fireEvent.keyDown(input, { key: 'ArrowDown' })
      fireEvent.keyDown(input, { key: 'Escape' })

      expect(onChange).not.toHaveBeenCalled()
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(input).toHaveValue('Brazil')
      expect(input).toHaveAttribute('aria-expanded', 'false')
      expect(input).not.toHaveAttribute('aria-activedescendant')
    })

    it('moves the active option to the first and last filtered result with Home and End', () => {
      render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)
      fireEvent.change(input, { target: { value: 'a' } })

      fireEvent.keyDown(input, { key: 'End' })
      expect(input).toHaveAttribute(
        'aria-activedescendant',
        screen.getByRole('option', { name: 'São Tomé and Príncipe' }).id
      )

      fireEvent.keyDown(input, { key: 'Home' })
      expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Angola' }).id)
    })

    it('marks only the committed value as selected', () => {
      render(<CountryAutocomplete options={options} value="Brazil" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)

      expect(screen.getByRole('option', { name: 'Brazil' })).toHaveAttribute('aria-selected', 'true')
      expect(screen.getByRole('option', { name: 'Angola' })).toHaveAttribute('aria-selected', 'false')
    })
  })

  describe('empty and unmatched recovery', () => {
    it('shows a clear no-results message when the term matches no country', () => {
      render(<CountryAutocomplete options={options} value="Brazil" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)
      fireEvent.change(input, { target: { value: 'zzz' } })

      expect(screen.getByRole('listbox')).toBeInTheDocument()
      expect(screen.getByRole('status')).toHaveTextContent('Nenhum país encontrado')
      expect(screen.queryAllByRole('option')).toHaveLength(0)
      expect(input).toHaveAttribute('aria-expanded', 'true')
      expect(input).not.toHaveAttribute('aria-activedescendant')
    })

    it('restores the full option list when the unmatched text is cleared', () => {
      render(<CountryAutocomplete options={options} value="Brazil" onChange={jest.fn()} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)
      fireEvent.change(input, { target: { value: 'zzz' } })
      expect(screen.getByRole('status')).toBeInTheDocument()

      fireEvent.change(input, { target: { value: '' } })

      expect(screen.queryByRole('status')).not.toBeInTheDocument()
      expect(screen.getAllByRole('option')).toHaveLength(options.length)
    })

    it('clears the current selection, the typed text, and the open list via the clear action', () => {
      const onChange = jest.fn()
      const { rerender } = render(<CountryAutocomplete options={options} value="Brazil" onChange={onChange} />)

      const input = screen.getByRole('combobox', { name: /selecione um país/i })
      fireEvent.focus(input)
      fireEvent.change(input, { target: { value: 'can' } })

      fireEvent.click(screen.getByRole('button', { name: /limpar seleção/i }))

      expect(onChange).toHaveBeenCalledWith('')
      expect(input).toHaveValue('')
      expect(input).toHaveAttribute('placeholder', 'Selecione um país')
      expect(input).toHaveAttribute('aria-expanded', 'false')
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()

      rerender(<CountryAutocomplete options={options} value="" onChange={onChange} />)

      expect(screen.queryByRole('button', { name: /limpar seleção/i })).not.toBeInTheDocument()
    })

    it('keeps the clear action hidden when there is no selection or typed text', () => {
      render(<CountryAutocomplete options={options} value="" onChange={jest.fn()} />)

      expect(screen.queryByRole('button', { name: /limpar seleção/i })).not.toBeInTheDocument()
    })
  })
})
