// Galeri video pendek (mis. rekaman burung di habitat aslinya) — tampil di Beranda.
// Video disimpan di YouTube (kanal kampung); di sini hanya tautannya, agar VPS tetap ringan.
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('GaleriVideo', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  judul: { type: DataTypes.STRING(150), allowNull: false },
  judul_en: { type: DataTypes.STRING(150) },
  deskripsi: { type: DataTypes.TEXT },
  deskripsi_en: { type: DataTypes.TEXT },
  url_youtube: { type: DataTypes.STRING(255), allowNull: false },   // tautan asli yang ditempel admin
  youtube_id: { type: DataTypes.STRING(20), allowNull: false },     // ID 11 karakter, mis. dQw4w9WgXcQ
  format: { type: DataTypes.ENUM('shorts', 'video'), allowNull: false, defaultValue: 'video' }, // shorts = tegak
  urutan: { type: DataTypes.INTEGER, defaultValue: 0 },
  status_aktif: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'galeri_video' });
