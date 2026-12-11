import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'AirBook. Booking for salons, spas, and independent pros.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const background = await readFile(join(process.cwd(), 'public/ozone-social-background.png'), 'base64');

  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        backgroundColor: '#D7EDFC',
        backgroundImage: `linear-gradient(90deg, rgba(245, 251, 255, 0.6), rgba(245, 251, 255, 0) 86%), url(data:image/png;base64,${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '62px 76px',
        color: '#111111',
        fontFamily: 'sans-serif',
      }}>
        <div style={{ display: 'flex', fontSize: 42, fontWeight: 700, letterSpacing: -2 }}>AirBook</div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 68 }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 78, fontWeight: 700, lineHeight: 1.04, letterSpacing: -4 }}>
            <span>Booking for salons,</span>
            <span>spas & independent pros.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 26, fontSize: 27, color: '#304658' }}>
            Online booking, payments, and client records.
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 'auto', fontSize: 23, fontWeight: 700, color: '#304658' }}>
          getairbook.com
        </div>
      </div>
    ),
    size,
  );
}
