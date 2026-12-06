import { useState } from 'react'
import Boton from './Boton.jsx'

export default function FormReserva ({ libros, onReservar }) {
    const [libroid, setLibroid] = useState('')

    function enviar(e) {
        e.preventDefault()
        if (!libroid) return
        onReservar(libroid)
        setLibroid('')
    }

    return (
        <form onSubmit={enviar} className="mb-6 space-y-3 rounded-lg bg-tarjeta p-4 shadow">
            <h2 className="text-xl font-semibold">Reservar un libro</h2>
            <label htmlFor="libro" className="block text-sm">
                Libro a reservar
            </label>
            <select
                id="libro"
                value={libroid}
                onChange={(e) => setLibroid(e.target.value)}
                className="min-h-11 w-full rounded-lg border border-primario/30 bg-tarjeta p-2"
            >
                <option value="">Elige un libro...</option>
                {libros.map((l) => (
                <option key={l.id} value={l.id}>
                    {l.titulo} - {l.autor}
                </option>
              ))}
            </select>
            <Boton type="submit">Reservar</Boton>
        </form>
    )
}