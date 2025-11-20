const db = require('../../database/db');

var siswaList = [
    { id: 1, nama: 'Andi', umur: 15, kelas: '10A' },
    { id: 2, nama: 'Budi', umur: 16, kelas: '11B' },
    { id: 3, nama: 'Citra', umur: 15, kelas: '10C' },
    { id: 4, nama: 'Dewi', umur: 17, kelas: '12A' },
    { id: 5, nama: 'Eka', umur: 16, kelas: '11C' }
]

module.exports.getAll = () => {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM siswas", (err, rows) => {
            if (err) return reject(err);

            resolve(rows.map(row => ({
                id: row.id,
                nama: row.nama,
                umur: row.umur,
                kelas: row.kelas
            })));
        });
    });
};