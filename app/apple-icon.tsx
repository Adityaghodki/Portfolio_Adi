import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0b0b0c',
          color: '#ecebe6',
          fontSize: 84,
          fontWeight: 600,
          letterSpacing: -4,
        }}
      >
        AG
        <div style={{ width: 18, height: 12, background: '#6cc4dc', marginLeft: 6, marginTop: 44 }} />
      </div>
    ),
    size,
  )
}
