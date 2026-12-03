import { queryByText, render, screen } from '@testing-library/react'
import App from './App.jsx'
import { describe, expect } from 'vitest'

describe('HU-01 · Mis prestamos', () => {
    it('muestra los prestamos activos con su libro y fechas de devolucion', () => 
{
    render(<App hoy="2026-11-18" />)
    expect(screen.getByText('Ingenieria de Software')).toBeTruthy()
    expect(screen.getByText('Devolucion: 23/11/2026')).toBeTruthy()
    expect(screen.getByText('Redes de Computadoras')).toBeTruthy()
    expect(screen.getByText('Clean Code')).toBeTruthy()
    })
    it('no muestra los prestamos de otras personas', () => {
        render(<App hoy="2026-11-18" />)
        expect(screen.queryByText('Scrum')).toBeNull()
    })
})