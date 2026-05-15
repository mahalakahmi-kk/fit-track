/**
 * FitTrack Smartwatch Connectivity Engine
 * Powered by Web Bluetooth API
 */

class WatchSync {
    constructor() {
        this.device = null;
        this.server = null;
        this.heartRateChar = null;
        this.isConnected = false;
        this.heartRateCallback = null;
    }

    async connect() {
        try {
            console.log('Requesting Bluetooth Device...');
            this.device = await navigator.bluetooth.requestDevice({
                filters: [{ services: ['heart_rate'] }],
                optionalServices: ['battery_service']
            });

            this.device.addEventListener('gattserverdisconnected', () => this.onDisconnected());

            console.log('Connecting to GATT Server...');
            this.server = await this.device.gatt.connect();

            console.log('Getting Heart Rate Service...');
            const service = await this.server.getPrimaryService('heart_rate');

            console.log('Getting Heart Rate Measurement Characteristic...');
            this.heartRateChar = await service.getCharacteristic('heart_rate_measurement');

            await this.heartRateChar.startNotifications();
            this.heartRateChar.addEventListener('characteristicvaluechanged', (e) => this.handleHeartRate(e));

            this.isConnected = true;
            this.updateUI('Connected');
            return true;
        } catch (error) {
            console.error('Watch Sync Error:', error);
            this.updateUI('Failed', error.message || error);
            return false;
        }
    }

    handleHeartRate(event) {
        const value = event.target.value;
        const flags = value.getUint8(0);
        let heartRate;
        
        if (flags & 0x01) {
            heartRate = value.getUint16(1, true);
        } else {
            heartRate = value.getUint8(1);
        }

        console.log(`Live Heart Rate: ${heartRate} BPM`);
        
        // Vibrate phone slightly on heartbeat for haptic feel
        if (navigator.vibrate) navigator.vibrate(10);

        if (this.heartRateCallback) {
            this.heartRateCallback(heartRate);
        }

        // Global broadcast to any listening UI components
        window.dispatchEvent(new CustomEvent('heartRateUpdate', { detail: { bpm: heartRate } }));
    }

    onDisconnected() {
        console.log('Watch Disconnected');
        this.isConnected = false;
        this.updateUI('Disconnected');
    }

    updateUI(status, error = null) {
        const btn = document.getElementById('watchSyncBtn');
        const statusEl = document.getElementById('watchStatus');
        if (btn) {
            btn.innerHTML = status === 'Connected' ? '<i class="fas fa-link"></i> Linked' : '<i class="fas fa-satellite-dish"></i> Sync Watch';
        }
        if (statusEl) {
            if (error) {
                statusEl.innerText = `Error: ${error}`;
                statusEl.style.color = '#ff4444';
            } else {
                statusEl.innerText = status;
                statusEl.style.color = 'var(--text-muted)';
            }
        }
    }
}

const watchSync = new WatchSync();
window.watchSync = watchSync;
