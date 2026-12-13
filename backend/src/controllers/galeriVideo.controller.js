// CRUD video pendek (tautan YouTube) untuk section "Video dari Hutan Kwau" di Beranda
const { GaleriVideo } = require('../models');
const { ok, fail } = require('../utils/apiResponse');
const bacaTautanYoutube = require('../utils/youtube');

const PESAN_TAUTAN = 'Tautan YouTube tidak dikenali. Contoh: https://youtube.com/shorts/xxxxxxxxxxx atau https://youtu.be/xxxxxxxxxxx';

// Ambil hanya kolom yang boleh diubah admin (bukan {...req.body} mentah)
const ambilData = (body) => {
  const data = {};
  ['judul', 'judul_en', 'deskripsi', 'deskripsi_en'].forEach((k) => {
    if (body[k] !== undefined) data[k] = body[k] === '' && k !== 'judul' ? null : body[k];
  });
  if (body.urutan !== undefined && body.urutan !== '') data.urutan = Number(body.urutan) || 0;
  if (body.status_aktif !== undefined && body.status_aktif !== '') {
    data.status_aktif = ['1', 'true', 'aktif'].includes(String(body.status_aktif));
  }
  // Bentuk video: otomatis dari tautan, atau dipilih admin (tautan youtu.be tidak menyebut Shorts)
  if (['shorts', 'video'].includes(body.format)) data.format = body.format;
  return data;
};

exports.listPublik = async (req, res, next) => {
  try {
    return ok(res, await GaleriVideo.findAll({
      where: { status_aktif: true },
      attributes: ['id', 'judul', 'judul_en', 'deskripsi', 'deskripsi_en', 'youtube_id', 'format'],
      order: [['urutan', 'ASC'], ['created_at', 'DESC']],
      limit: 30,
    }));
  } catch (err) { next(err); }
};

exports.listAdmin = async (req, res, next) => {
  try {
    return ok(res, await GaleriVideo.findAll({ order: [['urutan', 'ASC'], ['created_at', 'DESC']] }));
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const data = ambilData(req.body);
    if (!data.judul || !String(data.judul).trim()) return fail(res, 'Judul video wajib diisi.', 422);
    const yt = bacaTautanYoutube(req.body.url_youtube);
    if (!yt) return fail(res, PESAN_TAUTAN, 422);
    Object.assign(data, { url_youtube: String(req.body.url_youtube).trim(), youtube_id: yt.id, format: data.format || yt.format });
    return ok(res, await GaleriVideo.create(data), 'Video berhasil ditambahkan.', 201);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const item = await GaleriVideo.findByPk(req.params.id);
    if (!item) return fail(res, 'Video tidak ditemukan.', 404);
    const data = ambilData(req.body);
    if (req.body.url_youtube !== undefined && req.body.url_youtube !== item.url_youtube) {
      const yt = bacaTautanYoutube(req.body.url_youtube);
      if (!yt) return fail(res, PESAN_TAUTAN, 422);
      Object.assign(data, { url_youtube: String(req.body.url_youtube).trim(), youtube_id: yt.id, format: data.format || yt.format });
    }
    await item.update(data);
    return ok(res, item, 'Video berhasil diperbarui.');
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const item = await GaleriVideo.findByPk(req.params.id);
    if (!item) return fail(res, 'Video tidak ditemukan.', 404);
    await item.destroy(); // video di YouTube tidak ikut terhapus
    return ok(res, null, 'Video dihapus dari situs.');
  } catch (err) { next(err); }
};
