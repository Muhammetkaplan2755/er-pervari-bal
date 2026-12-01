/* Giriş videosunu siteye hazırlar (FFmpeg gerekir).
   node scripts/film/video.mjs YATAY.mp4 [DIKEY.mp4] [--start 2] [--dur 14] [--fps 60]
   Çıktı public/film/giris/:
     giris-1920.mp4  masaüstü 1920×1080 (16:9 ortadan kırpılır)
     giris-720.mp4   telefon 720×900 (4:5; dikey video verilirse ondan, yoksa yataydan ortadan kırpılır)
     poster.webp     ilk kare (video yüklenene kadar ve hareket azaltmada görünür)
   Ses atılır, dosya baştan oynayabilsin diye faststart; kare hızı kaynağınki (en çok --fps).
   Sonra src/data/site.js → HERO_VIDEO'yu doldurun. */
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d)
const files = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'))
const [wide, tall = wide] = files
if (!wide) { console.error('Kullanım: node scripts/film/video.mjs YATAY.mp4 [DIKEY.mp4] [--start 0] [--dur 14] [--fps 60]'); process.exit(1) }

const out = join(process.cwd(), 'public', 'film', 'giris')
mkdirSync(out, { recursive: true })
const trim = ['-ss', opt('--start', '0'), ...(opt('--dur') ? ['-t', opt('--dur')] : [])]
const fps = Number(opt('--fps', '60'))
// Bit hızı tavanı: arka plan videosu hızlı açılsın (masaüstü ~5 MB / 20 sn, telefon ~2,5 MB).
const enc = (crf, max) => ['-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-maxrate', max, '-bufsize', max.replace(/\d+/, (n) => 2 * n), '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
const fit = (w, h) => `scale=${w}:${h}:force_original_aspect_ratio=increase:flags=lanczos,crop=${w}:${h},fps='min(source_fps,${fps})'`
const run = (a) => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...a], { stdio: 'inherit' })

run([...trim, '-i', wide, '-vf', fit(1920, 1080), ...enc(24, '2000k'), join(out, 'giris-1920.mp4')])
run([...trim, '-i', tall, '-vf', fit(720, 900), ...enc(26, '1000k'), join(out, 'giris-720.mp4')])
run(['-ss', '0.4', '-i', join(out, 'giris-1920.mp4'), '-frames:v', '1', '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '78', join(out, 'poster.webp')])
console.log('Hazır: public/film/giris/ — şimdi src/data/site.js içinde HERO_VIDEO\'yu doldurun.')
