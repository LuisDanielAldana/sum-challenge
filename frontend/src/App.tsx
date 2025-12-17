import { useState } from 'react'
import './App.css'

function App() {
    const [a, setA] = useState<number | ''>('')
    const [b, setB] = useState<number | ''>('')
    const [result, setResult] = useState<number | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const sum = async () => {
        setLoading(true)
        setError(null)
        setResult(null)

        try {
            const response = await fetch('http://localhost:8000/api/sum', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    a,
                    b,
                }),
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.error || 'Request failed')
            }

            const data = await response.json()
            setResult(data.sum)
        } catch (err: any) {
            setError(err.message)
        } finally {
            setTimeout(() => {
                setLoading(false)
            }, 5000)
        }
    }

    return (
        <>
            <h1>Sum two numbers</h1>

            <div className="card" style={{ display: 'flex', flexDirection: 'column'}}>
                <input
                    type="number"
                    placeholder="Number a"
                    value={a}
                    style={{ marginBottom: '10px', padding: '10px' }}
                    onChange={(e) => setA(e.target.value === '' ? '' : Number(e.target.value))}
                />

                <input
                    type="number"
                    placeholder="Number b"
                    value={b}
                    style={{ marginBottom: '10px', padding: '10px' }}
                    onChange={(e) => setB(e.target.value === '' ? '' : Number(e.target.value))}
                />

                <button onClick={sum} disabled={loading || a === '' || b === ''} style={{ marginTop: '10px' }}>
                    {loading ? 'Calculating...' : 'Sum'}
                </button>

                {result !== null && !loading && <p>Result: {result}</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}
            </div>
        </>
    )
}

export default App