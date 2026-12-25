import { loadMeshAvatar, createVowelDetector } from 'mesh-avatar';

const BASE = import.meta.env.BASE_URL;

export function createPariaLive() {
  const panel = document.createElement('section');
  panel.id = 'paria-live';

  panel.innerHTML = `
    <div class="paria-top">
      <span class="paria-indicator"></span>
      <span class="paria-name">PARIA <b>LIVE</b></span>
      <span class="paria-status">EN ESPERA</span>
    </div>
    <div class="paria-stage">
      <canvas class="paria-canvas"></canvas>
      <div class="paria-loading">PARIA · INICIALIZANDO</div>
    </div>
    <div class="paria-controls">
      <button class="paria-power" type="button">ENCENDER</button>
      <button class="paria-mute" type="button" disabled>MUTE</button>
      <button class="paria-full" type="button" title="Pantalla completa">⛶</button>
    </div>
  `;

  document.body.appendChild(panel);

  const canvas = panel.querySelector('canvas');
  const video = document.createElement('video');
  video.autoplay = true;
  video.muted = true;
  video.playsInline = true;

  const power = panel.querySelector('.paria-power');
  const mute = panel.querySelector('.paria-mute');
  const full = panel.querySelector('.paria-full');
  const status = panel.querySelector('.paria-status');
  const loading = panel.querySelector('.paria-loading');
  const indicator = panel.querySelector('.paria-indicator');

  let avatar = null;
  let cameraStream = null;
  let micStream = null;
  let audioContext = null;
  let analyser = null;
  let audioSamples = null;
  let vowelDetector = createVowelDetector();

  let worker = null;
  let active = false;
  let muted = true;
  let busy = false;
  let lastVideoTime = -1;
  let animationId = 0;
  let previousTime = 0;
  let lastDebugAt = 0;

  let neutral = null;
  let currentParams = {};
  let targetParams = {};
  let lastFaceShapes = {};

  const clamp = (v, min = 0, max = 1) =>
    Math.max(min, Math.min(max, Number.isFinite(v) ? v : min));

  function setStatus(message, on = false) {
    status.textContent = message;
    indicator.classList.toggle('is-active', on);
  }

  function readFace(result) {
    const matrix = result.facialTransformationMatrixes?.[0]?.data;

    if (!result.faceLandmarks?.length || !matrix || matrix.length !== 16) {
      return null;
    }

    const m = [...matrix];

    for (const offset of [0, 4, 8]) {
      const length = Math.hypot(m[offset], m[offset + 1], m[offset + 2]);
      if (length < 0.000001) return null;
      for (let i = 0; i < 3; i++) m[offset + i] /= length;
    }

    const shapes = Object.fromEntries(
      (result.faceBlendshapes?.[0]?.categories ?? [])
        .map(item => [item.categoryName, clamp(item.score)])
    );

    return {
      yaw: Math.atan2(m[8], m[10]) * 180 / Math.PI,
      pitch: Math.asin(clamp(-m[9], -1, 1)) * 180 / Math.PI,
      roll: Math.atan2(m[1], m[5]) * 180 / Math.PI,
      shapes
    };
  }

  function mapFace(face) {
    if (!neutral) neutral = structuredClone(face);

    const s = key => face.shapes[key] ?? 0;
    const n = key => neutral.shapes[key] ?? 0;
    const d = key => s(key) - n(key);
    const mean = (a, b) => (d(a) + d(b)) / 2;

    const delta = (value, origin) =>
      ((value - origin + 540) % 360) - 180;

    const blink = side => {
      const value = s('eyeBlink' + side);
      return value >= 0.85 ? 0 : clamp((1 - value) / 0.8, 0, 1.25);
    };

    const smile = clamp(
      (mean('mouthSmileLeft', 'mouthSmileRight') +
       mean('cheekSquintLeft', 'cheekSquintRight')) * 0.45
    );

    return {
      angleX: clamp(delta(face.yaw, neutral.yaw) * 1.5, -38, 38),
      angleY: clamp(-delta(face.pitch, neutral.pitch) * 1.5, -38, 38),
      angleZ: clamp(delta(face.roll, neutral.roll) * 1.4, -38, 38),
      bodyAngleX: clamp(delta(face.yaw, neutral.yaw) * 0.3, -14, 14),
      bodyAngleZ: clamp(delta(face.roll, neutral.roll) * 0.3, -14, 14),
      eyeLOpen: blink('Left'),
      eyeROpen: blink('Right'),
      gazeX: clamp(
        (d('eyeLookOutRight') - d('eyeLookInRight') +
         d('eyeLookInLeft') - d('eyeLookOutLeft')) * 1.4, -1, 1
      ),
      gazeY: clamp(
        (mean('eyeLookUpLeft', 'eyeLookUpRight') -
         mean('eyeLookDownLeft', 'eyeLookDownRight')) * 1.4, -1, 1
      ),
      mouthOpen: clamp(
        ((d('jawOpen') - Math.max(0, d('mouthClose'))) /
        Math.max(0.2, 1 - n('jawOpen'))) * 1.25
      ),
      mouthForm: clamp(
        (d('mouthPucker') + d('mouthFunnel') -
         mean('mouthSmileLeft', 'mouthSmileRight') -
         mean('mouthStretchLeft', 'mouthStretchRight')) * 1.3,
        -1, 1
      ),
      browY: clamp(
        (d('browInnerUp') +
         mean('browOuterUpLeft', 'browOuterUpRight') -
         mean('browDownLeft', 'browDownRight')) * 1.4,
        -1, 1
      ),
      eyeSmile: smile,
      eyeSmileL: smile
    };
  }

  async function loadAvatar() {
    if (avatar) return;

    loading.textContent = 'CARGANDO AVATAR';

    avatar = await loadMeshAvatar(
      canvas,
      BASE + 'avatars/PARIA-symmetric.mavatar',
      {
        manual: true,
        fit: 'contain',
        preserveMouthForm: true
      }
    );

    avatar.setAutoIdle(true);
    avatar.setAutoMotion(true);

    loading.hidden = true;
  }

  function startWorker() {
    return new Promise((resolve, reject) => {
      worker = new Worker(BASE + 'mediapipe/tracking-worker.js');

      worker.onerror = () => reject(new Error('Error del motor facial'));

      worker.onmessage = event => {
        const data = event.data;

        if (data.type === 'ready') {
          setStatus('SEGUIMIENTO ACTIVO', true);
          resolve();
        }

        if (data.type === 'result') {
          const face = readFace(data.result);
          if (face) {
            lastFaceShapes = {
              eyeBlinkLeft: face.shapes.eyeBlinkLeft ?? null,
              eyeBlinkRight: face.shapes.eyeBlinkRight ?? null,
              count: Object.keys(face.shapes).length,
              names: Object.keys(face.shapes).slice(0, 12)
            };
            targetParams = mapFace(face);
          }
        }

        if (data.type === 'consumed') busy = false;

        if (data.type === 'error') {
          setStatus('ERROR DE SEGUIMIENTO');
        }
      };

      worker.postMessage({ type: 'init' });
    });
  }

  async function startCamera() {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: {
        facingMode: 'user',
        width: { ideal: 640 },
        height: { ideal: 480 },
        frameRate: { ideal: 30, max: 30 }
      }
    });

    video.srcObject = cameraStream;
    await video.play();

    await startWorker();
  }

  async function startMicrophone() {
    micStream = await navigator.mediaDevices.getUserMedia({
      video: false,
      audio: {
        echoCancellation: true,
        noiseSuppression: true
      }
    });

    audioContext = new AudioContext();
    await audioContext.resume();

    analyser = audioContext.createAnalyser();
    analyser.fftSize = 2048;

    audioSamples = new Float32Array(2048);

    audioContext.createMediaStreamSource(micStream).connect(analyser);

    muted = false;
    updateMute();
  }

  function updateMute() {
    mute.textContent = muted ? 'MIC OFF' : 'MIC ON';
    mute.classList.toggle('is-muted', muted);
  }

  function stopMicrophone() {
    micStream?.getTracks().forEach(track => track.stop());
    micStream = null;

    audioContext?.close().catch(() => {});
    audioContext = null;
    analyser = null;
    audioSamples = null;

    muted = true;
    updateMute();

    avatar?.setVoiceLevel(0);
    avatar?.setSpeaking(false);
  }

  function stopCamera() {
    cameraStream?.getTracks().forEach(track => track.stop());
    cameraStream = null;

    video.srcObject = null;

    worker?.terminate();
    worker = null;

    busy = false;
    neutral = null;
    targetParams = {};
    currentParams = {};
  }

  function stop() {
    active = false;
    stopMicrophone();
    stopCamera();

    power.textContent = 'ENCENDER';
    mute.disabled = true;

    setStatus('EN ESPERA');
  }

  async function start() {
    if (active) {
      stop();
      return;
    }

    power.disabled = true;
    power.textContent = 'INICIANDO';
    setStatus('PREPARANDO PARIA');

    try {
      await loadAvatar();
      await startCamera();

      active = true;
      mute.disabled = false;
      power.textContent = 'APAGAR';

      try {
        await startMicrophone();
      } catch (error) {
        muted = true;
        updateMute();
        setStatus('CÁMARA ACTIVA · MIC OFF', true);
      }
    } catch (error) {
      stop();
      loading.hidden = false;
      loading.textContent = error.message || 'NO SE PUDO INICIAR PARIA';
    } finally {
      power.disabled = false;
    }
  }

  async function toggleMute() {
    if (!active) return;

    if (!muted) {
      stopMicrophone();
      return;
    }

    try {
      await startMicrophone();
      setStatus('SEGUIMIENTO ACTIVO', true);
    } catch {
      muted = true;
      updateMute();
      setStatus('MICRÓFONO NO DISPONIBLE', true);
    }
  }

  function updateAudio() {
    if (!analyser || !audioSamples || muted || !avatar) return;

    analyser.getFloatTimeDomainData(audioSamples);

    let sum = 0;
    for (let i = 1024; i < 2048; i++) {
      sum += audioSamples[i] * audioSamples[i];
    }

    const level = clamp(Math.sqrt(sum / 1024) * 5, 0, 1);
    avatar.setVoiceLevel(level);
    avatar.setSpeaking(level > 0.075);

    if (level > 0.025) {
      const analysis = vowelDetector.analyze(
        audioSamples,
        audioContext.sampleRate
      );

      if (analysis?.vowel) {
        avatar.setVoiceVowel(analysis.vowel, analysis.confidence);
      }
    }
  }

  async function updateCamera() {
    if (!active || !worker || busy || video.readyState < 2) return;
    if (video.currentTime === lastVideoTime) return;

    lastVideoTime = video.currentTime;
    busy = true;

    try {
      const bitmap = await createImageBitmap(video);

      if (!active || !worker) {
        bitmap.close();
        busy = false;
        return;
      }

      worker.postMessage({
        type: 'frame',
        frame: bitmap,
        timestamp: video.currentTime * 1000
      }, [bitmap]);
    } catch {
      busy = false;
    }
  }

  function animate(now) {
    animationId = requestAnimationFrame(animate);

    const dt = previousTime
      ? Math.min((now - previousTime) / 1000, 0.05)
      : 1 / 60;

    previousTime = now;

    if (avatar) {
      if (active) {
        updateCamera();
        updateAudio();

        const alpha = 1 - Math.exp(-dt / 0.055);

        for (const [key, value] of Object.entries(targetParams)) {
          const current = currentParams[key] ?? value;
          currentParams[key] = current + (value - current) * alpha;
        }

        if (Object.keys(currentParams).length > 0) {
          avatar.setParameters(currentParams, 1);
        }
      }

      avatar.advance(dt, 1 / Math.max(dt, 0.001));
    }

    // Envía un informe cada dos segundos a la terminal de UserLAnd.
    if (now - lastDebugAt >= 2000) {
      lastDebugAt = now;

      const keys = ['angleX', 'angleY', 'angleZ',
                    'eyeLOpen', 'eyeROpen', 'mouthOpen'];

      const params = Object.fromEntries(
        keys
          .filter(key => Number.isFinite(currentParams[key]))
          .map(key => [key, Number(currentParams[key].toFixed(3))])
      );

      params.eyeBlinkLeftRaw = lastFaceShapes.eyeBlinkLeft;
      params.eyeBlinkRightRaw = lastFaceShapes.eyeBlinkRight;
      params.blendshapeCount = lastFaceShapes.count ?? 0;
      params.blendshapeNames = lastFaceShapes.names ?? [];

      fetch('/api/paria-debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loaded: !!avatar,
          active,
          camera: !!cameraStream,
          tracking: !!worker,
          microphone: !!analyser && !muted,
          canvas: { width: canvas.width, height: canvas.height },
          params
        })
      }).catch(() => {});
    }
  }

  power.addEventListener('click', start);
  mute.addEventListener('click', toggleMute);

  full.addEventListener('click', async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setStatus('PANTALLA COMPLETA NO DISPONIBLE');
    }
  });

  animationId = requestAnimationFrame(animate);

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(animationId);
    stop();
    avatar?.destroy();
  });

  return { stop };
}
