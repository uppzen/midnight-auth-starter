'use client'

import { MidnightAuthProvider } from '@uppzen/midnight-auth'
import '@uppzen/midnight-auth/styles.css'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MidnightAuthProvider
      sessionTimeout={24 * 60 * 60 * 1000}
      autoConnect={true}
      onConnect={(walletState) => console.log('Connected:', walletState)}
      onError={(error) => console.error('Error:', error)}
    >
      {children}
    </MidnightAuthProvider>
  )
}
