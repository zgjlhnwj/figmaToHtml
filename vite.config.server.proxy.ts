const proxy = {
    '/__minimaxApi': {
        target: 'https://api.minimax.chat',
        ws: false,
        changeOrigin: true,
        cookieDomainRewrite: { '*': '' },
        rewrite: (path: string) => path.replace(/^\/minimaxApi/, ''),
    },
};

export default proxy;
