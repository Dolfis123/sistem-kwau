// Membaca tautan YouTube yang ditempel admin → { id, format }.
// Mendukung: youtube.com/shorts/ID, youtu.be/ID, youtube.com/watch?v=ID,
// youtube.com/embed/ID, youtube.com/live/ID, m.youtube.com, music.youtube.com.
const POLA_ID = /^[A-Za-z0-9_-]{11}$/;

module.exports = function bacaTautanYoutube(teks) {
  let url;
  try {
    const s = String(teks || '').trim();
    url = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
  } catch { return null; }

  const host = url.hostname.replace(/^(www|m|music)\./, '');
  const bagian = url.pathname.split('/').filter(Boolean);
  let id = null;
  let format = 'video';

  if (host === 'youtu.be') {
    id = bagian[0];
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (bagian[0] === 'shorts') { id = bagian[1]; format = 'shorts'; }
    else if (['embed', 'live', 'v'].includes(bagian[0])) id = bagian[1];
    else if (bagian[0] === 'watch') id = url.searchParams.get('v');
  }

  return id && POLA_ID.test(id) ? { id, format } : null;
};
