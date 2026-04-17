// Guitar Tuner - Real-time frequency detection

let audioContext;
let analyser;
let microphone;
let isRunning = false;

// Guitar string frequencies
const strings = [
    { note: 'E2', frequency: 82.41 },
    { note: 'A2', frequency: 110.00 },
    { note: 'D3', frequency: 146.83 },
    { note: 'G3', frequency: 196.00 },
    { note: 'B3', frequency: 246.94 },
    { note: 'E4', frequency: 329.63 }
];

async function toggleTuner() {
    if (isRunning) {
        stopTuner();
    } else {
        await startTuner();
    }
}

async function startTuner() {
    try {
        // Request microphone access
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        // Create audio context
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);
        
        analyser.fftSize = 4096;
        microphone.connect(analyser);
        
        isRunning = true;
        document.getElementById('startBtn').innerHTML = '<i class="fas fa-stop"></i> Stop Tuner';
        document.getElementById('tuningStatus').textContent = 'Listening...';
        
        // Start detection loop
        detectPitch();
    } catch (error) {
        alert('Microphone access denied. Please allow microphone access to use the tuner.');
        console.error('Error:', error);
    }
}

function stopTuner() {
    if (microphone) {
        microphone.disconnect();
    }
    if (audioContext) {
        audioContext.close();
    }
    
    isRunning = false;
    document.getElementById('startBtn').innerHTML = '<i class="fas fa-microphone"></i> Start Tuner';
    document.getElementById('noteDisplay').textContent = '-';
    document.getElementById('frequencyDisplay').textContent = '0 Hz';
    document.getElementById('tuningStatus').textContent = 'Tuner stopped';
}

function detectPitch() {
    if (!isRunning) return;
    
    const bufferLength = analyser.fftSize;
    const buffer = new Float32Array(bufferLength);
    analyser.getFloatTimeDomainData(buffer);
    
    // Autocorrelation algorithm
    const frequency = autoCorrelate(buffer, audioContext.sampleRate);
    
    if (frequency > 0) {
        updateDisplay(frequency);
    }
    
    // Continue detection
    requestAnimationFrame(detectPitch);
}

function autoCorrelate(buffer, sampleRate) {
    // Find the peak in the autocorrelation
    let size = buffer.length;
    let maxSamples = Math.floor(size / 2);
    let bestOffset = -1;
    let bestCorrelation = 0;
    let rms = 0;
    
    // Calculate RMS (root mean square)
    for (let i = 0; i < size; i++) {
        let val = buffer[i];
        rms += val * val;
    }
    rms = Math.sqrt(rms / size);
    
    // Not enough signal
    if (rms < 0.01) return -1;
    
    // Find the best correlation
    let lastCorrelation = 1;
    for (let offset = 0; offset < maxSamples; offset++) {
        let correlation = 0;
        
        for (let i = 0; i < maxSamples; i++) {
            correlation += Math.abs(buffer[i] - buffer[i + offset]);
        }
        
        correlation = 1 - (correlation / maxSamples);
        
        if (correlation > 0.9 && correlation > lastCorrelation) {
            let foundGoodCorrelation = false;
            
            if (correlation > bestCorrelation) {
                bestCorrelation = correlation;
                bestOffset = offset;
                foundGoodCorrelation = true;
            }
            
            if (foundGoodCorrelation) {
                let shift = (buffer[bestOffset + 1] - buffer[bestOffset - 1]) / buffer[bestOffset];
                return sampleRate / (bestOffset + (8 * shift));
            }
        }
        
        lastCorrelation = correlation;
    }
    
    if (bestCorrelation > 0.01) {
        return sampleRate / bestOffset;
    }
    
    return -1;
}

function updateDisplay(frequency) {
    // Find closest string
    let closestString = strings[0];
    let minDiff = Math.abs(frequency - closestString.frequency);
    
    for (let string of strings) {
        let diff = Math.abs(frequency - string.frequency);
        if (diff < minDiff) {
            minDiff = diff;
            closestString = string;
        }
    }
    
    // Calculate cents (100 cents = 1 semitone)
    const cents = 1200 * Math.log2(frequency / closestString.frequency);
    
    // Update display
    document.getElementById('noteDisplay').textContent = closestString.note;
    document.getElementById('frequencyDisplay').textContent = frequency.toFixed(2) + ' Hz';
    
    // Update needle position (-50 to +50 cents)
    const needlePosition = Math.max(-50, Math.min(50, cents));
    const needlePercent = 50 + needlePosition; // 0-100%
    document.getElementById('tunerNeedle').style.left = needlePercent + '%';
    
    // Update status
    let status = '';
    let color = '';
    
    if (Math.abs(cents) < 5) {
        status = '✓ In Tune!';
        color = 'var(--accent)';
    } else if (cents < 0) {
        status = '↓ Too Flat';
        color = '#ff4444';
    } else {
        status = '↑ Too Sharp';
        color = '#ff4444';
    }
    
    const statusEl = document.getElementById('tuningStatus');
    statusEl.textContent = status;
    statusEl.style.color = color;
}
