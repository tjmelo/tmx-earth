import React, { useEffect, useId, useMemo, useRef, useState } from 'react'

import { filterCountryNames } from '../utils/countrySearch'

interface CountryAutocompleteProps {
  options: string[]
  value: string
  onChange: (value: string) => void
  label?: string
  placeholder?: string
  id?: string
  disabled?: boolean
}

export const CountryAutocomplete = ({
  options,
  value,
  onChange,
  label = 'SELECIONE UM PAÍS',
  placeholder = 'Selecione um país',
  id,
  disabled = false,
}: CountryAutocompleteProps) => {
  const generatedId = useId()
  const inputId = id ?? `country-autocomplete-${generatedId}`
  const listboxId = `${inputId}-listbox`
  const containerRef = useRef<HTMLDivElement>(null)

  const [inputValue, setInputValue] = useState(value)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  useEffect(() => {
    if (!isOpen) {
      setInputValue(value)
    }
  }, [value, isOpen])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
        setInputValue(value)
        setActiveIndex(-1)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [value])

  const filteredOptions = useMemo(() => filterCountryNames(options, isOpen ? inputValue : ''), [options, inputValue, isOpen])

  const openList = () => {
    if (disabled) return
    if (!isOpen) {
      setInputValue('')
      setActiveIndex(-1)
    }
    setIsOpen(true)
  }

  const commitSelection = (selectedValue: string) => {
    onChange(selectedValue)
    setInputValue(selectedValue)
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const clearSelection = () => {
    onChange('')
    setInputValue('')
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const activeOptionId = activeIndex >= 0 ? `${inputId}-option-${activeIndex}` : undefined

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          setActiveIndex(filteredOptions.length > 0 ? 0 : -1)
          return
        }
        if (filteredOptions.length === 0) return
        setActiveIndex((current) => (current + 1) % filteredOptions.length)
        return
      }
      case 'ArrowUp': {
        event.preventDefault()
        if (!isOpen) {
          setIsOpen(true)
          setActiveIndex(filteredOptions.length > 0 ? filteredOptions.length - 1 : -1)
          return
        }
        if (filteredOptions.length === 0) return
        setActiveIndex((current) => (current <= 0 ? filteredOptions.length - 1 : current - 1))
        return
      }
      case 'Enter': {
        if (isOpen && activeIndex >= 0 && filteredOptions[activeIndex]) {
          event.preventDefault()
          commitSelection(filteredOptions[activeIndex])
        }
        return
      }
      case 'Escape': {
        if (isOpen) {
          event.preventDefault()
          setIsOpen(false)
          setInputValue(value)
          setActiveIndex(-1)
        }
        return
      }
      case 'Home': {
        if (isOpen && filteredOptions.length > 0) {
          event.preventDefault()
          setActiveIndex(0)
        }
        return
      }
      case 'End': {
        if (isOpen && filteredOptions.length > 0) {
          event.preventDefault()
          setActiveIndex(filteredOptions.length - 1)
        }
        return
      }
      case 'Tab': {
        setIsOpen(false)
        setInputValue(value)
        setActiveIndex(-1)
        return
      }
      default:
        return
    }
  }

  return (
    <div className="country-autocomplete" ref={containerRef}>
      <label className="country-selector-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="country-autocomplete-field">
        <input
          id={inputId}
          className="country-autocomplete-input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          autoComplete="off"
          placeholder={placeholder}
          value={inputValue}
          disabled={disabled}
          onFocus={openList}
          onClick={openList}
          onChange={(event) => {
            setInputValue(event.target.value)
            setIsOpen(true)
            setActiveIndex(-1)
          }}
          onKeyDown={handleKeyDown}
        />

        {(inputValue || value) && !disabled ? (
          <button
            type="button"
            className="country-autocomplete-clear"
            aria-label="Limpar seleção"
            onMouseDown={(event) => event.preventDefault()}
            onClick={clearSelection}
          >
            ×
          </button>
        ) : null}

        {isOpen ? (
          <ul id={listboxId} className="country-autocomplete-listbox" role="listbox" aria-label="Países">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={option}
                  id={`${inputId}-option-${index}`}
                  role="option"
                  aria-selected={option === value}
                  className={`country-autocomplete-option${index === activeIndex ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => {
                    event.preventDefault()
                    commitSelection(option)
                  }}
                >
                  {option}
                </li>
              ))
            ) : (
              <li className="country-autocomplete-no-results" role="status" aria-live="polite">
                Nenhum país encontrado
              </li>
            )}
          </ul>
        ) : null}
      </div>
    </div>
  )
}
