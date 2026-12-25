import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const HF = 'https://cbensimon-wan2-2-fp8da-aoti-preview2.hf.space';

const TOKENS = {
  '1': 'HF_TOKEN',
  '2': 'HF_TOKEN_2',
  '3': 'HF_TOKEN_3',
  '4': 'HF_TOKEN_4'
};

const AUTH = (account = '1') => {
  const envName = TOKENS[String(account)];
  if (!envName) throw new Error(`Cuenta desconocida: ${account}.`);

  const token = process.env[envName];
  if (!token) throw new Error(`Falta el token de la cuenta ${account} (${envName}).`);

  return { Authorization: `Bearer ${token}` };
};

const NEGATIVE =
  '色调艳丽, 过曝, 静态, 细节模糊不清, 字幕, 画作, 静止, ' +
  '低质量, 多余的手指, 畸形肢体, 手指融合, 杂乱背景, 背景人很多';

async function check(response, label) {
  if (!response.ok) {
    throw new Error(`${label}: HTTP ${response.status}`);
  }
  return response;
}

async function uploadImage(file, auth) {
  const form = new FormData();
  form.append(
    'files',
    new Blob([file.buffer], { type: file.mimetype }),
    file.originalname || 'input.png'
  );

  const response = await check(
    await fetch(`${HF}/gradio_api/upload`, {
      method: 'POST',
      headers: auth,
      body: form
    }),
    'Error subiendo imagen'
  );

  const paths = await response.json();
  if (!Array.isArray(paths) || !paths[0]) {
    throw new Error('Hugging Face no devolvió la ruta de imagen.');
  }

  return paths[0];
}

async function submitJob(imagePath, filename, params, auth, lastImagePath = null, lastFilename = 'last.png') {
  const image = {
    path: imagePath,
    url: `${HF}/gradio_api/file=${imagePath}`,
    orig_name: filename,
    size: null,
    mime_type: null,
    meta: { _type: 'gradio.FileData' }
  };

  const lastImage = lastImagePath ? {
    path: lastImagePath,
    url: `${HF}/gradio_api/file=${lastImagePath}`,
    orig_name: lastFilename,
    size: null,
    mime_type: null,
    meta: { _type: 'gradio.FileData' }
  } : null;

  const data = [
    image,
    lastImage,
    params.prompt || 'make this image come alive, cinematic motion, smooth animation',
    Math.max(1, Math.min(12, Math.round(Number(params.steps) || 6))),
    NEGATIVE,
    Math.max(0.5, Math.min(4.5, Number(params.duration) || 3.5)),
    1,
    1,
    42,
    true,
    6,
    'UniPCMultistep',
    3.0,
    16,
    false,
    true
  ];

  const response = await check(
    await fetch(`${HF}/gradio_api/call/generate_video`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...auth },
      body: JSON.stringify({ data })
    }),
    'No se pudo enviar el trabajo'
  );

  const result = await response.json();
  if (!result.event_id) throw new Error('Hugging Face no devolvió event_id.');
  return result.event_id;
}

function extractFile(payload) {
  const file = Array.isArray(payload) ? payload[0] : null;
  if (typeof file === 'string') {
    return `${HF}/gradio_api/file=${file}`;
  }
  if (file?.url) {
    return new URL(file.url, HF).href;
  }
  if (file?.path) {
    return `${HF}/gradio_api/file=${file.path}`;
  }
  throw new Error('La generación terminó sin URL de vídeo.');
}

async function waitForVideo(eventId, auth) {
  const response = await check(
    await fetch(`${HF}/gradio_api/call/generate_video/${eventId}`, {
      headers: { Accept: 'text/event-stream', ...auth }
    }),
    'No se pudo abrir el resultado'
  );

  if (!response.body) throw new Error('Stream vacío.');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const blocks = buffer.split(/\r?\n\r?\n/);
    buffer = blocks.pop() || '';

    for (const block of blocks) {
      const lines = block.split(/\r?\n/);
      const event = lines.find(line => line.startsWith('event:'))?.slice(6).trim();
      const data = lines
        .filter(line => line.startsWith('data:'))
        .map(line => line.slice(5).trim())
        .join('\n');

      if (event === 'error') {
        console.error('HF VIDEO ERROR EVENT:', block);
        let detail = data || 'sin detalles';
        try {
          const parsed = JSON.parse(data);
          detail = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
        } catch {}
        throw new Error(`Error del modelo HF: ${detail}`);
      }

      if (event === 'complete') {
        return extractFile(JSON.parse(data));
      }
    }
  }

  throw new Error('El stream terminó sin completar el vídeo.');
}

export async function generateVideo(file, params = {}) {
  const auth = AUTH(String(params.account || '1'));
  if (!file?.buffer) throw new Error('Falta la imagen.');
  if (file.size > 8 * 1024 * 1024) throw new Error('Máximo 8 MB por imagen.');

  const imagePath = await uploadImage(file, auth);
  let lastImagePath = null;

  if (params.lastImage) {
    if (params.lastImage.size > 8 * 1024 * 1024) {
      throw new Error('El fotograma final supera el límite de 8 MB.');
    }
    lastImagePath = await uploadImage(params.lastImage, auth);
  }

  const eventId = await submitJob(
    imagePath, file.originalname, params, auth,
    lastImagePath, params.lastImage?.originalname
  );
  const remoteUrl = await waitForVideo(eventId, auth);

  const videoResponse = await check(
    await fetch(remoteUrl, { headers: auth }),
    'No se pudo descargar el MP4'
  );

  const bytes = Buffer.from(await videoResponse.arrayBuffer());
  if (!bytes.length) throw new Error('El vídeo descargado está vacío.');

  const directory = path.resolve('public/videos');
  await fs.mkdir(directory, { recursive: true });

  const filename = `wan-${Date.now()}-${randomUUID().slice(0, 8)}.mp4`;
  await fs.writeFile(path.join(directory, filename), bytes);

  return {
    filename,
    url: `/Oficina/videos/${filename}`,
    bytes: bytes.length
  };
}
