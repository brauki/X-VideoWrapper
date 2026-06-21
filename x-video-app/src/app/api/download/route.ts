import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import { createReadStream } from 'fs';
import os from 'os';

export const maxDuration = 300; // Allows the function to run longer if supported (e.g. Vercel Pro), but for local network this doesn't matter much.

// Helper function to turn a Node.js Readable stream into a Web ReadableStream
function iteratorToStream(iterator: any) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next();

      if (done) {
        controller.close();
      } else {
        controller.enqueue(value);
      }
    },
  });
}

function nodeStreamToWebStream(nodeStream: import('stream').Readable) {
  return iteratorToStream(nodeStream[Symbol.asyncIterator]());
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Generate a unique temporary directory and output path
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'x-video-'));
    // yt-dlp uses a template. We tell it to output to this directory.
    const outputTemplate = path.join(tmpDir, '%(title)s_%(id)s.%(ext)s');

    console.log(`Starte Download für: ${url} ins Verzeichnis ${tmpDir}`);

    const args = [
      url,
      '--format', 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best',
      '--merge-output-format', 'mp4',
      '--output', outputTemplate,
      '--no-warnings'
    ];

    return new Promise<NextResponse>((resolve, reject) => {
      const child = spawn('yt-dlp', args);

      let stderrData = '';
      child.stderr.on('data', (data) => {
        stderrData += data.toString();
        console.error(`yt-dlp stderr: ${data}`);
      });

      child.stdout.on('data', (data) => {
        console.log(`yt-dlp stdout: ${data}`);
      });

      child.on('close', async (code) => {
        if (code !== 0) {
          console.error(`yt-dlp process exited with code ${code}`);
          resolve(NextResponse.json({ error: 'Failed to download video', details: stderrData }, { status: 500 }));
          // Cleanup
          try { await fs.rm(tmpDir, { recursive: true, force: true }); } catch (e) {}
          return;
        }

        try {
          // Find the generated file
          const files = await fs.readdir(tmpDir);
          const mp4File = files.find(f => f.endsWith('.mp4'));

          if (!mp4File) {
            resolve(NextResponse.json({ error: 'Video file not found after download' }, { status: 500 }));
            try { await fs.rm(tmpDir, { recursive: true, force: true }); } catch (e) {}
            return;
          }

          const filePath = path.join(tmpDir, mp4File);
          const stat = await fs.stat(filePath);

          // Create a read stream and convert to web stream for Next.js Response
          const nodeStream = createReadStream(filePath);
          const stream = nodeStreamToWebStream(nodeStream);

          // We want to delete the file after the stream closes, but we can't easily hook into the Web Stream completion from here simply.
          // Since it's in the OS tmpdir, the OS will clean it up eventually, or we could handle cleanup later.
          // For now, let's just send the file.
          
          const response = new NextResponse(stream as any, {
            headers: {
              'Content-Disposition': `attachment; filename="${encodeURIComponent(mp4File)}"`,
              'Content-Type': 'video/mp4',
              'Content-Length': stat.size.toString(),
            },
          });

          resolve(response);

        } catch (err: any) {
          console.error('Error serving file:', err);
          resolve(NextResponse.json({ error: 'Internal server error', details: err.message }, { status: 500 }));
        }
      });
    });

  } catch (error: any) {
    console.error('Download API error:', error);
    return NextResponse.json({ error: 'Internal Server Error', details: error.message }, { status: 500 });
  }
}
