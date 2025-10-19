const express = require('express');
const router = express.Router();

const {signUp,logIn}= require('../controller/authController');


router.post('/login',logIn);
router.post('/signUp',signUp);

module.exports = router;