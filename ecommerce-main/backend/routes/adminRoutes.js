const express = require("express");
const router = express.Router();
const { getAllSellersController, getAllUsersController, changeAccountStatusController, deleteProductController } = require("../controllers/adminController");
const verifyAdmin = require("../middlewares/adminMiddleware");


router.get('/get-all-sellers', verifyAdmin, getAllSellersController);
router.get('/get-all-users', verifyAdmin, getAllUsersController);
router.post('/change-account-status', verifyAdmin, changeAccountStatusController);
router.post('/delete-product', verifyAdmin, deleteProductController);

// quick ping to verify admin router is mounted
router.get('/ping', (req, res) => {
	res.status(200).send('admin route OK');
});
module.exports = router;