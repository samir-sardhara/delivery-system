const router = require('express').Router();
const controller = require('../controllers/orderController');

router.post('/', controller.create);
router.put('/:id/state',controller.updateState);
router.get('/:id',controller.getById);

module.exports = router;