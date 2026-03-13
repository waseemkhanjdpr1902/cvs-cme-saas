'use client'
import { Toaster } from 'react-hot-toast'

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          fontFamily: 'var(--font-dm-sans)',
          fontSize: '14px',
          borderRadius: '10px',
          border: '1px solid rgba(11,20,38,0.08)',
          boxShadow: '0 4px 24px rgba(11,20,38,0.12)',
        },
        success: { iconTheme: { primary: '#00C2CB', secondary: '#FAF8F5' } },
        error:   { iconTheme: { primary: '#ef4444', secondary: '#FAF8F5' } },
      }}
    />
  )
}
