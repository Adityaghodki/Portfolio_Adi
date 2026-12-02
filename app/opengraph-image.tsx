import { ImageResponse } from 'next/og'
import { profile } from '@/data/profile'

export const alt = `${profile.name} — Building systems. Understanding how they work.`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: '#0b0b0c',
          color: '#ecebe6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, letterSpacing: 4, color: '#8e8e8a' }}>
          <span>{profile.name.toUpperCase()}</span>
          <span style={{ color: '#6cc4dc' }}>PORTFOLIO</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>
          <span>Building systems.</span>
          <span>Understanding how</span>
          <span style={{ color: '#8e8e8a' }}>they work.</span>
        </div>
        <div style={{ display: 'flex', gap: 32, fontSize: 20, letterSpacing: 3, color: '#8e8e8a' }}>
          {profile.focusAreas.map((a) => (
            <span key={a}>{a.toUpperCase()}</span>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
