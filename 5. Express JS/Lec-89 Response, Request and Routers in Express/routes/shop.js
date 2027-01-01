const express = require('express')
const router = express.Router()

router.get('/', (req, res)=>{
    res.send("I will handle /shop page")
})

router.get('/about', (req, res)=>{
    res.send('I will handle /shop/about page')
})

module.exports = router