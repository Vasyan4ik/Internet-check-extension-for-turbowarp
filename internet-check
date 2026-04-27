class InternetCheckExtension {
    getInfo() {
        return {
            id: 'internetCheck',
            name: 'Internet Check',

            blockIconURI: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 100 100">
                    <!-- red background -->
                    <rect width="100" height="100" rx="20" fill="#ff3b3b"/>

                    <!-- motion lines -->
                    <line x1="10" y1="30" x2="30" y2="30" stroke="white" stroke-width="4"/>
                    <line x1="5" y1="50" x2="25" y2="50" stroke="white" stroke-width="4"/>
                    <line x1="10" y1="70" x2="30" y2="70" stroke="white" stroke-width="4"/>

                    <!-- goose body -->
                    <ellipse cx="60" cy="60" rx="18" ry="14" fill="white"/>
                    
                    <!-- neck -->
                    <rect x="55" y="25" width="10" height="30" rx="5" fill="white"/>

                    <!-- head -->
                    <circle cx="60" cy="20" r="8" fill="white"/>

                    <!-- beak -->
                    <polygon points="68,20 80,24 68,28" fill="orange"/>

                    <!-- eye -->
                    <circle cx="62" cy="18" r="1.5" fill="black"/>

                    <!-- cursed arms -->
                    <line x1="45" y1="60" x2="30" y2="75" stroke="#f5c6a5" stroke-width="5"/>
                    <line x1="75" y1="60" x2="90" y2="75" stroke="#f5c6a5" stroke-width="5"/>
                </svg>
            `),

            menuIconURI: 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 100 100">
                    <rect width="100" height="100" rx="20" fill="#ff3b3b"/>
                    <ellipse cx="60" cy="60" rx="18" ry="14" fill="white"/>
                    <rect x="55" y="25" width="10" height="30" rx="5" fill="white"/>
                    <circle cx="60" cy="20" r="8" fill="white"/>
                    <polygon points="68,20 80,24 68,28" fill="orange"/>
                </svg>
            `),

            blocks: [
                {
                    opcode: 'isOnline',
                    blockType: Scratch.BlockType.BOOLEAN,
                    text: 'connected to internet?'
                },
                {
                    opcode: 'isVPN',
                    blockType: Scratch.BlockType.BOOLEAN,
                    text: 'vpn used?'
                }
            ]
        };
    }

    async isOnline() {
        if (!navigator.onLine) return false;
        try {
            await fetch('https://example.com', { method: 'HEAD', mode: 'no-cors' });
            return true;
        } catch {
            return false;
        }
    }

    async isVPN() {
        try {
            const res = await fetch('https://ipapi.co/json/');
            const data = await res.json();
            return data.proxy === true || data.vpn === true;
        } catch {
            return false;
        }
    }
}

Scratch.extensions.register(new InternetCheckExtension());
