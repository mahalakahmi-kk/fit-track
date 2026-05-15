function startMeeting() {
    const domain = 'meet.jit.si';
    const options = {
        roomName: 'FitGenie_Coach_Session_' + Math.floor(Math.random() * 1000000),
        width: '100%',
        height: '100%',
        parentNode: document.querySelector('#meet-container'),
        userInfo: {
            displayName: localStorage.getItem('userName') || 'Athlete'
        },
        configOverwrite: {
            startWithAudioMuted: true,
            disableThirdPartyRequests: true,
            prejoinPageEnabled: false
        },
        interfaceConfigOverwrite: {
            TOOLBAR_BUTTONS: [
                'microphone', 'camera', 'closedcaptions', 'desktop', 'fullscreen',
                'fodeviceselection', 'hangup', 'profile', 'chat', 'recording',
                'livestreaming', 'etherpad', 'sharedvideo', 'settings', 'raisehand',
                'videoquality', 'filmstrip', 'invite', 'feedback', 'stats', 'shortcuts',
                'tileview', 'videobackgroundblur', 'download', 'help', 'mute-everyone',
                'security'
            ],
        }
    };
    
    // Clear the container
    document.querySelector('#meet-container').innerHTML = '';
    
    // Initialize Jitsi
    const api = new JitsiMeetExternalAPI(domain, options);
    
    // Handle events
    api.addEventListener('videoConferenceLeft', () => {
        location.reload(); // Reset to initial state
    });
}
