// 10-Band Audio Equalizer for MelodyMind
// Uses Web Audio API with BiquadFilter nodes

class AudioEqualizer {
    constructor(audioElement) {
        this.audioElement = audioElement;
        this.audioContext = null;
        this.sourceNode = null;
        this.filters = [];
        this.isInitialized = false;
        
        // 10 frequency bands
        this.frequencies = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
        
        // Preset configurations (in dB for each band)
        this.presets = {
            flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bassBoost: [8, 6, 4, 2, 0, 0, 0, 0, 0, 0],
            pop: [0, 2, 4, 4, 2, 0, -2, -2, 0, 0],
            rock: [4, 3, 0, -2, -1, 1, 3, 4, 4, 4],
            classical: [0, 0, 0, 0, 0, 0, 2, 3, 4, 5],
            jazz: [3, 2, 1, 2, 0, 1, 2, 2, 1, 0],
            dance: [6, 4, 2, 0, 0, -2, 2, 4, 5, 6]
        };
        
        this.currentPreset = 'flat';
    }
    
    initialize() {
        if (this.isInitialized) return;
        
        try {
            // Create audio context
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Create source node from audio element
            this.sourceNode = this.audioContext.createMediaElementSource(this.audioElement);
            
            // Create 10 biquad filters
            this.filters = this.frequencies.map((freq, index) => {
                const filter = this.audioContext.createBiquadFilter();
                filter.type = 'peaking';
                filter.frequency.value = freq;
                filter.Q.value = 1.0; // Quality factor
                filter.gain.value = 0; // Start at 0dB
                return filter;
            });
            
            // Connect the audio chain: source → filters → destination
            this.sourceNode.connect(this.filters[0]);
            
            for (let i = 0; i < this.filters.length - 1; i++) {
                this.filters[i].connect(this.filters[i + 1]);
            }
            
            this.filters[this.filters.length - 1].connect(this.audioContext.destination);
            
            this.isInitialized = true;
            console.log('✅ Audio Equalizer initialized with 10 bands');
            
        } catch (error) {
            console.error('❌ Error initializing equalizer:', error);
        }
    }
    
    setGain(bandIndex, gainValue) {
        if (!this.isInitialized) this.initialize();
        
        if (bandIndex >= 0 && bandIndex < this.filters.length) {
            this.filters[bandIndex].gain.value = gainValue;
        }
    }
    
    getGain(bandIndex) {
        if (!this.isInitialized) return 0;
        
        if (bandIndex >= 0 && bandIndex < this.filters.length) {
            return this.filters[bandIndex].gain.value;
        }
        return 0;
    }
    
    applyPreset(presetName) {
        if (!this.presets[presetName]) {
            console.error('Preset not found:', presetName);
            return;
        }
        
        const presetValues = this.presets[presetName];
        presetValues.forEach((gain, index) => {
            this.setGain(index, gain);
        });
        
        this.currentPreset = presetName;
        console.log(`🎚️ Applied preset: ${presetName}`);
    }
    
    reset() {
        this.applyPreset('flat');
    }
    
    getAllGains() {
        return this.filters.map(filter => filter.gain.value);
    }
}

// Global equalizer instance
let globalEqualizer = null;

// Initialize equalizer when audio element is ready
function initializeEqualizer() {
    const audioElement = document.getElementById('globalAudio');
    
    if (!audioElement) {
        console.error('Audio element not found');
        return null;
    }
    
    if (!globalEqualizer) {
        globalEqualizer = new AudioEqualizer(audioElement);
    }
    
    return globalEqualizer;
}

// Show/hide equalizer panel
function toggleEqualizer() {
    const panel = document.getElementById('equalizerPanel');
    
    if (!panel) {
        console.error('Equalizer panel not found');
        return;
    }
    
    const isVisible = panel.classList.contains('show');
    
    if (isVisible) {
        panel.classList.remove('show');
    } else {
        // Initialize equalizer if not already done
        const eq = initializeEqualizer();
        if (eq && !eq.isInitialized) {
            eq.initialize();
        }
        
        // Update sliders to current values
        updateSlidersFromEqualizer();
        
        panel.classList.add('show');
    }
}

// Update slider UI from equalizer values
function updateSlidersFromEqualizer() {
    if (!globalEqualizer || !globalEqualizer.isInitialized) return;
    
    globalEqualizer.filters.forEach((filter, index) => {
        const slider = document.getElementById(`eq-slider-${index}`);
        const valueDisplay = document.getElementById(`eq-value-${index}`);
        
        if (slider && valueDisplay) {
            const gain = filter.gain.value;
            slider.value = gain;
            valueDisplay.textContent = gain >= 0 ? `+${gain.toFixed(1)}dB` : `${gain.toFixed(1)}dB`;
        }
    });
}

// Handle slider change
function handleSliderChange(bandIndex, value) {
    const eq = initializeEqualizer();
    if (!eq) return;
    
    const gainValue = parseFloat(value);
    eq.setGain(bandIndex, gainValue);
    
    // Update value display
    const valueDisplay = document.getElementById(`eq-value-${bandIndex}`);
    if (valueDisplay) {
        valueDisplay.textContent = gainValue >= 0 ? `+${gainValue.toFixed(1)}dB` : `${gainValue.toFixed(1)}dB`;
    }
    
    // Mark as custom preset
    const presetSelect = document.getElementById('eq-preset-select');
    if (presetSelect) {
        presetSelect.value = 'custom';
    }
}

// Apply preset
function applyEQPreset(presetName) {
    const eq = initializeEqualizer();
    if (!eq) return;
    
    if (presetName === 'custom') return;
    
    eq.applyPreset(presetName);
    updateSlidersFromEqualizer();
}

// Reset equalizer
function resetEqualizer() {
    const eq = initializeEqualizer();
    if (!eq) return;
    
    eq.reset();
    updateSlidersFromEqualizer();
    
    const presetSelect = document.getElementById('eq-preset-select');
    if (presetSelect) {
        presetSelect.value = 'flat';
    }
}

// Export functions for global access
window.toggleEqualizer = toggleEqualizer;
window.handleSliderChange = handleSliderChange;
window.applyEQPreset = applyEQPreset;
window.resetEqualizer = resetEqualizer;
window.initializeEqualizer = initializeEqualizer;

console.log('🎚️ Equalizer module loaded');
