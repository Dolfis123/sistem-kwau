// Galeri video pendek di Beranda — video dari YouTube kampung.
// Agar Beranda tetap ringan: yang dimuat awalnya HANYA gambar sampul dari YouTube;
// pemutar YouTube (iframe, cukup berat) baru dimuat saat pengunjung menekan play.
import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import useFetch from '../../../hooks/useFetch';
import { videoApi } from '../../../services/api';
import SectionHeading from '../../../components/common/SectionHeading';
import Modal from '../../../components/common/Modal';
import { useLang } from '../../../i18n/LanguageContext';

const sampul = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
// youtube-nocookie: mode privasi YouTube (tanpa cookie pelacak sebelum diputar)
const embed = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
const tonton = (v) => (v.format === 'shorts' ? `https://www.youtube.com/shorts/${v.youtube_id}` : `https://www.youtube.com/watch?v=${v.youtube_id}`);

export default function GaleriVideo() {
  const { t, pick } = useLang();
  const { data: video } = useFetch(() => videoApi.list(), []);
  const [putar, setPutar] = useState(null);

  if (!video?.length) return null;
  const tegak = putar?.format === 'shorts';

  return (
    <section className="bg-hutan-950 py-20 lg:py-28">
      <div className="wadah">
        <SectionHeading gelap eyebrow={t('beranda.video.eyebrow')} judul={t('beranda.video.judul')} teks={t('beranda.video.teks')} />
      </div>

      <div className="tanpa-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [-webkit-overflow-scrolling:touch]">
        {video.map((v) => {
          const judul = pick(v, 'judul');
          return (
            <button key={v.id} type="button" onClick={() => setPutar(v)}
              className="group relative aspect-[3/4] w-56 shrink-0 snap-start overflow-hidden rounded-3xl bg-hutan-900 text-left ring-1 ring-white/10 sm:w-64"
              aria-label={t('beranda.video.putar', { judul })}>
              <img src={sampul(v.youtube_id)} alt="" loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-hutan-950 shadow-lg transition group-hover:scale-110">
                <Play size={22} className="ml-0.5" fill="currentColor" aria-hidden="true" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="line-clamp-2 font-display text-[17px] leading-snug text-kabut">{judul}</span>
              </span>
            </button>
          );
        })}
      </div>

      <Modal buka={!!putar} onTutup={() => setPutar(null)} judul={putar ? pick(putar, 'judul') : ''} lebar={tegak ? 'max-w-md' : 'max-w-4xl'}>
        {putar && (
          <div>
            <div className={`mx-auto overflow-hidden rounded-2xl bg-black ${tegak ? 'aspect-[9/16] max-h-[68vh]' : 'aspect-video w-full'}`}>
              {/* key: memuat ulang pemutar saat berganti video; ditutup = pemutar dilepas & berhenti */}
              <iframe key={putar.id} src={embed(putar.youtube_id)} title={pick(putar, 'judul')}
                className="h-full w-full" loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
            </div>
            {pick(putar, 'deskripsi') && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-tinta/75">{pick(putar, 'deskripsi')}</p>
            )}
            <a href={tonton(putar)} target="_blank" rel="noreferrer" className="tautan mt-4 !text-xs">
              {t('beranda.video.diYoutube')} <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        )}
      </Modal>
    </section>
  );
}
