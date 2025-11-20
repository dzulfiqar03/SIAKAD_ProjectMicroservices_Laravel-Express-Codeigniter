const siswa = require('../models/Siswa');


module.exports.read = async (req, res) => {
    try {
        const data = await siswa.getAll();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports.readById = (req, res) => {
    const id = parseInt(req.params.id);
    siswa.getAll().then(siswas => {
        const siswa = siswas.find(s => s.id === id);
        if (!siswa) {
            res.status(404).send({ message: 'Siswa not found' });
        } else {
            res.status(200).send(siswa);
        }
    }).catch(err => {
        res.status(500).json({ error: err.message });
    });

};