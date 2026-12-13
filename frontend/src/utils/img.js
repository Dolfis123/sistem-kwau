const BASE = import.meta.env.VITE_API_BASE_URL || '';
// Path dari database berbentuk /uploads/xxx.webp -> gabungkan dengan base URL API
// Alamat lengkap (mis. sampul YouTube https://i.ytimg.com/...) dipakai apa adanya
export const imgUrl = (path) => (path ? (/^https?:\/\//.test(path) ? path : `${BASE}${path}`) : null);
