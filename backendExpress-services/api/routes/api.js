var express = require('express');
const router = express.Router();

const SiswaController = require('../controllers/siswaController');
/* GET home page. */
router.get("/", (req, res) => {
  res.json({ message: "API OK" });
});

router.get("/read", SiswaController.read)
router.get("/read/:id", SiswaController.readById)

module.exports = router;