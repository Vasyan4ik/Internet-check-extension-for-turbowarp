class InternetCheckExtension {
    getInfo() {
        return {
            id: 'internetCheck',
            name: 'Internet Check',
            blocks: [
                {
                    opcode: 'isOnline',
                    blockType: Scratch.BlockType.BOOLEAN,
                    text: 'connected to internet?'
                }
            ]
        };
    }

    async isOnline() {
        if (!navigator.onLine) return false;

        const urls = [
            'https://example.com',
            'https://google.com',
            'https://cloudflare.com'
        ];

        const timeout = (ms) => new Promise((_, reject) =>
            setTimeout(() => reject('timeout'), ms)
        );

        for (let url of urls) {
            try {
                await Promise.race([
                    fetch(url, { method: 'HEAD', cache: 'no-cache', mode: 'no-cors' }),
                    timeout(3000)
                ]);
                return true; // success on any
            } catch (e) {
                // try next
            }
        }

        return false;
    }
}

Scratch.extensions.register(new InternetCheckExtension());