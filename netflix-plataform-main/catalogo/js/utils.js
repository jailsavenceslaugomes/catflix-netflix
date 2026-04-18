export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";

    try {
        const parsedUrl = new URL(url);
        const hostname = parsedUrl.hostname.replace('www.', '');

        if (hostname === 'youtu.be') {
            return parsedUrl.pathname.slice(1);
        }

        if (hostname === 'youtube.com' || hostname === 'm.youtube.com') {
            if (parsedUrl.searchParams.has('v')) {
                return parsedUrl.searchParams.get('v');
            }

            const pathParts = parsedUrl.pathname.split('/').filter(Boolean);

            if (pathParts[0] === 'embed' || pathParts[0] === 'shorts') {
                return pathParts[1];
            }
        }
    } catch {
        if (url.includes('v=')) {
            return url.split('v=')[1].split('&')[0];
        }

        return url.split('/').pop().split('?')[0];
    }

    return url.split('/').pop().split('?')[0];
}

export function getYouTubeWatchUrl(url) {
    const videoId = getYouTubeId(url);
    return `https://www.youtube.com/watch?v=${videoId}`;
}

export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
