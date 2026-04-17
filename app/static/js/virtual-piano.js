// Virtual Piano - Web Audio API

let audioContext;
const activeNotes = new Map();

// Piano key configuration (2 octaves)
const keys = [
    // Octave 4
    { note: 'C4', frequency: 261.63, color: 'white', key: 'A' },
    { note: 'C#4', frequency: 277.18, color: 'black', key: 'W' },
    { note: 'D4', frequency: 293.66, color: 'white', key: 'S' },
    { note: 'D#4', frequency: 311.13, color: 'black', key: 'E' },
    { note: 'E4', frequency: 329.63, color: 'white', key: 'D' },
    { note: 'F4', frequency: 349.23, color: 'white', key: 'F' },
    { note: 'F#4', frequency: 369.99, color: 'black', key: 'T' },
    { note: 'G4', frequency: 392.00, color: 'white', key: 'G' },
    { note: 'G#4', frequency: 415.30, color: 'black', key: 'Y' },
    { note: 'A4', frequency: 440.00, color: 'white', key: 'H' },
    { note: 'A#4', frequency: 466.16, color: 'black', key: 'U' },
    { note: 'B4', frequency: 493.88, color: 'white', key: 'J' },
    // Octave 5
    { note: 'C5', frequency: 523.25, color: 'white', key: 'K' }
];

// Initialize piano
function initPiano() {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    const keyboard = document.getElementById('pianoKeyboard');
    let whiteKeyIndex = 0;
    
    keys.forEach((keyData, index) => {
        const keyElement = document.createElement('div');
        keyElement.className = `piano-key ${keyData.color}-key`;
        keyElement.dataset.note = keyData.note;
        keyElement.dataset.frequency = keyData.frequency;
        
        // Position black keys
        if (keyData.color === 'black') {
            keyElement.style.left = `${(whiteKeyIndex * 60) - 20}px`;
        } else {
            keyElement.style.left = `${whiteKeyIndex * 60}px`;
            whiteKeyIndex++;
        }
        
        // Add label
        const label = document.createElement('div');
        label.className = 'key-label';
        label.textContent = keyData.key;
        keyElement.appendChild(label);
        
        // Mouse events
        keyElement.addEventListener('mousedown', () => playNote(keyData.frequency, keyElement));
        keyElement.addEventListener('mouseup', () => stopNote(keyData.frequency, keyElement));
        keyElement.addEventListener('mouseleave', () => stopNote(keyData.frequency, keyElement));
        
        keyboard.appendChild(keyElement);
    });
}

// Keyboard events
document.addEventListener('keydown', (e) => {
    const key = e.key.toUpperCase();
    const keyData = keys.find(k => k.key === key);
    
    if (keyData && !activeNotes.has(keyData.frequency)) {
        const keyElement = document.querySelector(`[data-note="${keyData.note}"]`);
        playNote(keyData.frequency, keyElement);
    }
});

document.addEventListener('keyup', (e) => {
    const key = e.key.toUpperCase();
    const keyData = keys.find(k => k.key === key);
    
    if (keyData) {
        const keyElement = document.querySelector(`[data-note="${keyData.note}"]`);
        stopNote(keyData.frequency, keyElement);
    }
});

// Play note
function playNote(frequency, keyElement) {
    if (activeNotes.has(frequency)) return;
    
    // Create oscillator
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    
    // ADSR envelope
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01); // Attack
    gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.1);  // Decay to sustain
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.start();
    
    activeNotes.set(frequency, { oscillator, gainNode });
    keyElement.classList.add('active');
}

// Stop note
function stopNote(frequency, keyElement) {
    const note = activeNotes.get(frequency);
    if (!note) return;
    
    // Release
    note.gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.1);
    note.oscillator.stop(audioContext.currentTime + 0.1);
    
    activeNotes.delete(frequency);
    keyElement.classList.remove('active');
}

// Play demo melody
async function playDemo() {
    const melody = [
        { note: 'C4', duration: 400 },
        { note: 'D4', duration: 400 },
        { note: 'E4', duration: 400 },
        { note: 'F4', duration: 400 },
        { note: 'G4', duration: 400 },
        { note: 'A4', duration: 400 },
        { note: 'B4', duration: 400 },
        { note: 'C5', duration: 800 }
    ];
    
    for (const { note, duration } of melody) {
        const keyData = keys.find(k => k.note === note);
        const keyElement = document.querySelector(`[data-note="${note}"]`);
        
        playNote(keyData.frequency, keyElement);
        await new Promise(resolve => setTimeout(resolve, duration));
        stopNote(keyData.frequency, keyElement);
        await new Promise(resolve => setTimeout(resolve, 50));
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initPiano);
