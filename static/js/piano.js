const audioContext = new (window.AudioContext || window.webkitAudioContext)();

// Full 88-key piano (A0 to C8)
const notes = [
    // Octave 0 (A0-B0)
    { note: 'A0', freq: 27.50, key: null, type: 'white' },
    { note: 'A#0', freq: 29.14, key: null, type: 'black' },
    { note: 'B0', freq: 30.87, key: null, type: 'white' },
    
    // Octave 1 (C1-B1)
    { note: 'C1', freq: 32.70, key: null, type: 'white' },
    { note: 'C#1', freq: 34.65, key: null, type: 'black' },
    { note: 'D1', freq: 36.71, key: null, type: 'white' },
    { note: 'D#1', freq: 38.89, key: null, type: 'black' },
    { note: 'E1', freq: 41.20, key: null, type: 'white' },
    { note: 'F1', freq: 43.65, key: null, type: 'white' },
    { note: 'F#1', freq: 46.25, key: null, type: 'black' },
    { note: 'G1', freq: 49.00, key: null, type: 'white' },
    { note: 'G#1', freq: 51.91, key: null, type: 'black' },
    { note: 'A1', freq: 55.00, key: null, type: 'white' },
    { note: 'A#1', freq: 58.27, key: null, type: 'black' },
    { note: 'B1', freq: 61.74, key: null, type: 'white' },
    
    // Octave 2 (C2-B2)
    { note: 'C2', freq: 65.41, key: null, type: 'white' },
    { note: 'C#2', freq: 69.30, key: null, type: 'black' },
    { note: 'D2', freq: 73.42, key: null, type: 'white' },
    { note: 'D#2', freq: 77.78, key: null, type: 'black' },
    { note: 'E2', freq: 82.41, key: null, type: 'white' },
    { note: 'F2', freq: 87.31, key: null, type: 'white' },
    { note: 'F#2', freq: 92.50, key: null, type: 'black' },
    { note: 'G2', freq: 98.00, key: null, type: 'white' },
    { note: 'G#2', freq: 103.83, key: null, type: 'black' },
    { note: 'A2', freq: 110.00, key: null, type: 'white' },
    { note: 'A#2', freq: 116.54, key: null, type: 'black' },
    { note: 'B2', freq: 123.47, key: null, type: 'white' },
    
    // Octave 3 (C3-B3) - Lower keyboard range
    { note: 'C3', freq: 130.81, key: 'Z', type: 'white' },
    { note: 'C#3', freq: 138.59, key: 'S', type: 'black' },
    { note: 'D3', freq: 146.83, key: 'X', type: 'white' },
    { note: 'D#3', freq: 155.56, key: 'D', type: 'black' },
    { note: 'E3', freq: 164.81, key: 'C', type: 'white' },
    { note: 'F3', freq: 174.61, key: 'V', type: 'white' },
    { note: 'F#3', freq: 185.00, key: 'G', type: 'black' },
    { note: 'G3', freq: 196.00, key: 'B', type: 'white' },
    { note: 'G#3', freq: 207.65, key: 'H', type: 'black' },
    { note: 'A3', freq: 220.00, key: 'N', type: 'white' },
    { note: 'A#3', freq: 233.08, key: 'J', type: 'black' },
    { note: 'B3', freq: 246.94, key: 'M', type: 'white' },
    
    // Octave 4 (C4-B4) - Middle C octave
    { note: 'C4', freq: 261.63, key: 'Q', type: 'white' },
    { note: 'C#4', freq: 277.18, key: '2', type: 'black' },
    { note: 'D4', freq: 293.66, key: 'W', type: 'white' },
    { note: 'D#4', freq: 311.13, key: '3', type: 'black' },
    { note: 'E4', freq: 329.63, key: 'E', type: 'white' },
    { note: 'F4', freq: 349.23, key: 'R', type: 'white' },
    { note: 'F#4', freq: 369.99, key: '5', type: 'black' },
    { note: 'G4', freq: 392.00, key: 'T', type: 'white' },
    { note: 'G#4', freq: 415.30, key: '6', type: 'black' },
    { note: 'A4', freq: 440.00, key: 'Y', type: 'white' },
    { note: 'A#4', freq: 466.16, key: '7', type: 'black' },
    { note: 'B4', freq: 493.88, key: 'U', type: 'white' },
    
    // Octave 5 (C5-B5)
    { note: 'C5', freq: 523.25, key: 'I', type: 'white' },
    { note: 'C#5', freq: 554.37, key: '9', type: 'black' },
    { note: 'D5', freq: 587.33, key: 'O', type: 'white' },
    { note: 'D#5', freq: 622.25, key: '0', type: 'black' },
    { note: 'E5', freq: 659.25, key: 'P', type: 'white' },
    { note: 'F5', freq: 698.46, key: null, type: 'white' },
    { note: 'F#5', freq: 739.99, key: null, type: 'black' },
    { note: 'G5', freq: 783.99, key: null, type: 'white' },
    { note: 'G#5', freq: 830.61, key: null, type: 'black' },
    { note: 'A5', freq: 880.00, key: null, type: 'white' },
    { note: 'A#5', freq: 932.33, key: null, type: 'black' },
    { note: 'B5', freq: 987.77, key: null, type: 'white' },
    
    // Octave 6 (C6-B6)
    { note: 'C6', freq: 1046.50, key: null, type: 'white' },
    { note: 'C#6', freq: 1108.73, key: null, type: 'black' },
    { note: 'D6', freq: 1174.66, key: null, type: 'white' },
    { note: 'D#6', freq: 1244.51, key: null, type: 'black' },
    { note: 'E6', freq: 1318.51, key: null, type: 'white' },
    { note: 'F6', freq: 1396.91, key: null, type: 'white' },
    { note: 'F#6', freq: 1479.98, key: null, type: 'black' },
    { note: 'G6', freq: 1567.98, key: null, type: 'white' },
    { note: 'G#6', freq: 1661.22, key: null, type: 'black' },
    { note: 'A6', freq: 1760.00, key: null, type: 'white' },
    { note: 'A#6', freq: 1864.66, key: null, type: 'black' },
    { note: 'B6', freq: 1975.53, key: null, type: 'white' },
    
    // Octave 7 (C7-B7)
    { note: 'C7', freq: 2093.00, key: null, type: 'white' },
    { note: 'C#7', freq: 2217.46, key: null, type: 'black' },
    { note: 'D7', freq: 2349.32, key: null, type: 'white' },
    { note: 'D#7', freq: 2489.02, key: null, type: 'black' },
    { note: 'E7', freq: 2637.02, key: null, type: 'white' },
    { note: 'F7', freq: 2793.83, key: null, type: 'white' },
    { note: 'F#7', freq: 2959.96, key: null, type: 'black' },
    { note: 'G7', freq: 3135.96, key: null, type: 'white' },
    { note: 'G#7', freq: 3322.44, key: null, type: 'black' },
    { note: 'A7', freq: 3520.00, key: null, type: 'white' },
    { note: 'A#7', freq: 3729.31, key: null, type: 'black' },
    { note: 'B7', freq: 3951.07, key: null, type: 'white' },
    
    // Octave 8 (C8 only - highest key on piano)
    { note: 'C8', freq: 4186.01, key: null, type: 'white' }
];

function createPiano() {
    const piano = document.getElementById('piano');
    piano.innerHTML = '';
    piano.style.position = 'relative';
    
    let whiteKeyIndex = 0;
    const keyWidth = 40; // Smaller keys to fit all 88
    const whiteKeyHeight = 200;
    const blackKeyHeight = 120;
    
    notes.forEach((noteData, index) => {
        const key = document.createElement('div');
        key.className = noteData.type === 'white' ? 'key white-key' : 'key black-key';
        key.dataset.note = noteData.note;
        key.dataset.freq = noteData.freq;
        if (noteData.key) {
            key.dataset.key = noteData.key;
        }
        
        // Add note label
        const label = document.createElement('span');
        label.className = 'key-label';
        label.textContent = noteData.key || noteData.note;
        key.appendChild(label);
        
        if (noteData.type === 'white') {
            key.style.width = keyWidth + 'px';
            key.style.height = whiteKeyHeight + 'px';
            key.style.position = 'relative';
            key.style.display = 'inline-block';
            piano.appendChild(key);
            whiteKeyIndex++;
        } else {
            // Position black key between white keys
            key.style.width = (keyWidth * 0.6) + 'px';
            key.style.height = blackKeyHeight + 'px';
            key.style.position = 'absolute';
            key.style.left = `${(whiteKeyIndex * keyWidth) - (keyWidth * 0.3)}px`;
            key.style.zIndex = '2';
            piano.appendChild(key);
        }
        
        key.addEventListener('mousedown', () => playNote(noteData.freq, key));
        key.addEventListener('mouseup', () => stopNote(key));
        key.addEventListener('mouseleave', () => stopNote(key));
    });
    
    console.log(`🎹 Full 88-key piano created (${notes.length} keys)`);
}

let currentOscillator = null;
let currentGain = null;

function playNote(frequency, keyElement) {
    if (currentOscillator) {
        currentOscillator.stop();
    }
    
    keyElement.classList.add('active');
    
    currentOscillator = audioContext.createOscillator();
    currentGain = audioContext.createGain();
    
    currentOscillator.type = 'sine';
    currentOscillator.frequency.value = frequency;
    
    currentGain.gain.setValueAtTime(0.3, audioContext.currentTime);
    currentGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);
    
    currentOscillator.connect(currentGain);
    currentGain.connect(audioContext.destination);
    
    currentOscillator.start();
    currentOscillator.stop(audioContext.currentTime + 1.5);
}

function stopNote(keyElement) {
    keyElement.classList.remove('active');
}

document.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    const noteData = notes.find(n => n.key === key);
    
    if (noteData && !e.repeat) {
        const keyElement = document.querySelector(`[data-key="${key}"]`);
        if (keyElement && !keyElement.classList.contains('active')) {
            playNote(noteData.freq, keyElement);
        }
    }
});

document.addEventListener('keyup', (e) => {
    const key = e.key.toUpperCase();
    const keyElement = document.querySelector(`[data-key="${key}"]`);
    if (keyElement) {
        stopNote(keyElement);
    }
});

document.addEventListener('DOMContentLoaded', createPiano);
