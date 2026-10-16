// Promo videos (public objects in the project's object storage). A slot with no `src` shows a "coming soon" frame.
const BASE = 'https://s3.ir-thr-at1.arvanstorage.ir/imatrix/imatrix-promo';

export const media = {
    overview: { src: null, poster: null, title: 'iMatriX in one minute' },
    presentation: { src: `${BASE}/presentation_16x9_en_v3.mp4`, poster: '/posters/presentation.jpg', title: 'Presentation Panel in action' },
    engineer: { src: `${BASE}/ix-engineer_16x9_en_v3.mp4`, poster: '/posters/engineer.jpg', title: 'iX Engineer in action' },
    stories: { src: `${BASE}/stories_16x9_en_v3.mp4`, poster: '/posters/stories.jpg', title: 'Stories in action' },
    report: { src: `${BASE}/ix-report_16x9_en_v3.mp4`, poster: '/posters/report.jpg', title: 'iX Report in action' },
};
