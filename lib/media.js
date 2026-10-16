// Promo videos (public objects in the project's object storage). A slot with no `src` shows a "coming soon" frame.
const BASE = 'https://s3.ir-thr-at1.arvanstorage.ir/imatrix/imatrix-promo';

export const media = {
    overview: { src: null, poster: null, title: 'iMatriX in one minute' },
    presentation: { src: `${BASE}/presentation_16x9_en_v2.mp4`, poster: '/posters/presentation.jpg', title: 'Presentation Panel in action' },
    report: { src: `${BASE}/ix-report_16x9_en_v2.mp4`, poster: '/posters/report.jpg', title: 'iX Report in action' },
};
