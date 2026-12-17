import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { SITE } from '@/lib/site';
import { PROFILE } from '@/lib/profile';

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// ImageResponse uses Satori, which supports inline styles and hex colors.
const C = { bg: '#fff5d9', ink: '#102f20', accent: '#113f2b' };

export default async function OpengraphImage() {
  const [first, last] = PROFILE.name.split(' ');
  const icon = await readFile(join(process.cwd(), 'public', 'icon-512.png'), 'base64');
  // A static weight-900 Latin subset: Satori reads neither WOFF2 nor variable fonts.
  const nunito = await readFile(join(process.cwd(), 'src', 'app', 'og-nunito-900.ttf'));
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', padding: 58, background: C.bg, color: C.ink }}>
      <div style={{ display: 'flex', flex: 1, flexDirection: 'column', justifyContent: 'center' }}>
        <span style={{ fontSize: 29, color: C.accent, marginBottom: 25 }}>{PROFILE.role}</span>
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Nunito', fontSize: 120, fontWeight: 900, lineHeight: .95, letterSpacing: -7 }}>
          <span>{first}</span>
          <span>{last}</span>
        </div>
        <span style={{ fontSize: 25, marginTop: 38 }}>{PROFILE.locationShort}</span>
      </div>
      <img alt="" src={`data:image/png;base64,${icon}`} width={390} height={390} style={{ alignSelf: 'center' }} />
    </div>,
    { ...size, fonts: [{ name: 'Nunito', data: nunito, weight: 900, style: 'normal' }] },
  );
}
