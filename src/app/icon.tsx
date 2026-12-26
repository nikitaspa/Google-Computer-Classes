import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default async function Icon() {
  const logo = await readFile(join(process.cwd(), 'public/google-computer-classes.png'));
  // Frame the orange G from the original wordmark at browser-tab size.
  return new ImageResponse(
    <div style={{ display: 'flex', ...size, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: 2,
          top: 3,
          width: 59,
          height: 54,
          backgroundImage: 'url(data:image/png;base64,' + logo.toString('base64') + ')',
          backgroundSize: '215px 73px',
          backgroundPosition: '-5px -1px',
          backgroundRepeat: 'no-repeat',
        }}
      />
    </div>,
    size,
  );
}
