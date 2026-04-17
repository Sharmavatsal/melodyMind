let audioContext;
let analyser;
let microphone;
let isRunning = false;

const guitarStrings = [
    { note: 'E2', frequency: 82.41 },
    { note: 'A2', frequency: 110.00 },
    { note: 'D3', frequency: 146.83 },
    { note: 'G3', frequency: 196.00 },
    { note: 'B3', frequency: 246.94 },
    { note: 'E4', frequency: 329.63 }
];

document.getElementById('startTuner').addEventListener('click', startTuner);
document.getElementById('stopTuner').addEventListener('click', stopTuner);

async function startTuner() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 4096;
        
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        microphone = audioContext.createMediaStreamSource(stream);
        microphone.connect(analyser);
        
        isRunning = true;
        document.getElementById('startTuner').style.display = 'none';
        document.getElementById('stopTuner').style.display = 'block';
        
        detectPitch();
    } catch (error) {
        alert('Microphone access denied or not available');
        console.error(error);
    }
}

function stopTuner() {
    isRunning = false;
    if (microphone) {
        microphone.disconnect();
        microphone.mediaStream.getTracks().forEach(track => track.stop());
    }
    if (audioContext) {
        audioContext.close();
    }
    
    document.getElementById('startTuner').style.display = 'block';
    document.getElementById('stopTuner').style.display = 'none';
    document.getElementById('noteDisplay').textContent = '--';
    document.getElementById('frequencyDisplay').textContent = '0 Hz';
}

function detectPitch() {
    if (!isRunning) return;
    
    const buffer = new Float32Array(analyser.fftSize);
    analyser.getFloatTimeDomainData(buffer);
    
    const frequency = autoCorrelate(buffer, audioContext.sampleRate);
    
    if (frequency > 0) {
        const closestString = findClosestString(frequency);
        const cents = getCents(frequency, closestString.frequency);
        
        document.getElementById('noteDisplay').textContent = closestString.note;
        document.getElementById('frequencyDisplay').textContent = `${frequency.toFixed(2)} Hz`;
        
        updateNeedle(cents);
    }
    
    requestAnimationFrame(detectPitch);
}

function autoCorrelate(buffer, sampleRate) {
    const SIZE = buffer.length;
    const MAX_SAMPLES = Math.floor(SIZE / 2);
    let best_offset = -1;
    let best_correlation = 0;
    let rms = 0;
    
    for (let i = 0; i < SIZE; i++) {
        const val = buffer[i];
        rms += val * val;
    }
    rms = Math.sqrt(rms / SIZE);
    
    if (rms < 0.01) return -1;
    
    let lastCorrelation = 1;
    for (let offset = 1; offset < MAX_SAMPLES; offset++) {
        let correlation = 0;
        
        for (let i = 0; i < MAX_SAMPLES; i++) {
            correlation += Math.abs(buffer[i] - buffer[i + offset]);
        }
        
        correlation = 1 - (correlation / MAX_SAMPLES);
        
        if (correlation > 0.9 && correlation > lastCorrelation) {
            const foundGoodCorrelation = correlation > best_correlation;
            if (foundGoodCorrelation) {
                best_correlation = correlation;
                best_offset = offset;
            }
        }
        
        lastCorrelation = correlation;
    }
    
    if (best_correlation > 0.01) {
        return sampleRate / best_offset;
    }
    return -1;
}

function findClosestString(frequency) {
    let closest = guitarStrings[0];
    let minDiff = Math.abs(frequency - closest.frequency);
    
    for (const string of guitarStrings) {
        const diff = Math.abs(frequency - string.frequency);
        if (diff < minDiff) {
            minDiff = diff;
            closest = string;
        }
    }
    
    return closest;
}

function getCents(frequency, targetFrequency) {
    return 1200 * Math.log2(frequency / targetFrequency);
}

function updateNeedle(cents) {
    const needle = document.getElementById('tunerNeedle');
    const maxCents = 50;
    const clampedCents = Math.max(-maxCents, Math.min(maxCents, cents));
    const percentage = 50 + (clampedCents / maxCents) * 50;
    
    needle.style.left = `${percentage}%`;
    
    if (Math.abs(cents) < 5) {
        needle.style.background = '#1db954';
    } else if (Math.abs(cents) < 20) {
        needle.style.background = '#ffa500';
    } else {
        needle.style.background = '#ff4444';
    }
}
