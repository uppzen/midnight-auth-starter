'use client'

import { MidnightConnectButton, useMidnightAuth } from '@uppzen/midnight-auth'

export default function Page() {
  const { isConnected } = useMidnightAuth()

  return (
    <div>
      <MidnightConnectButton />
      {isConnected && <p>✅ Wallet Connected!</p>}
    </div>
  )
}