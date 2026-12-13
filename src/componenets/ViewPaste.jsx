
import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

function ViewPaste() {
  const { id } = useParams()
  const navigate = useNavigate()

  const paste = useSelector((state) =>
    state.paste.pastes.find((p) => p._id === id)
  )

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(paste.content)
      toast.success('Copied to Clipboard')
    } catch {
      toast.error('Unable to copy')
    }
  }

  if (!paste) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0f172a',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
      }}>
        <h1 style={{ fontSize: '30px' }}>Paste Not Found!</h1>
        <button
          onClick={() => navigate('/pastes')}
          style={{
            padding: '12px 25px',
            background: '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          Back to Pastes
        </button>
      </div>
    )
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a, #111827, #312e81)',
      padding: '50px 20px',
      color: 'white',
    }}>
      <div style={{
        maxWidth: '850px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.07)',
        border: '1px solid rgba(167,139,250,0.3)',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      }}>

        <h1 style={{
          fontSize: '32px',
          fontWeight: '800',
          color: '#c4b5fd',
          marginBottom: '20px',
          overflowWrap: 'anywhere',
        }}>
          {paste.title}
        </h1>

        <div style={{
          background: '#0b1220',
          borderRadius: '10px',
          padding: '22px',
          minHeight: '200px',
          color: '#e2e8f0',
          fontSize: '16px',
          lineHeight: '1.8',
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
        }}>
          {paste.content}
        </div>

        <p style={{
          color: '#94a3b8',
          fontSize: '13px',
          marginTop: '18px',
        }}>
          Created: {new Date(paste.createdAt).toLocaleString()}
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '15px',
          marginTop: '25px',
        }}>
          <button
            onClick={handleCopy}
            style={{
              padding: '12px 25px',
              background: '#059669',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            📋 Copy Content
          </button>

          <button
            onClick={() => navigate('/pastes')}
            style={{
              padding: '12px 25px',
              background: '#7c3aed',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            ← Back to Pastes
          </button>
        </div>
      </div>
    </main>
  )
}

export default ViewPaste
