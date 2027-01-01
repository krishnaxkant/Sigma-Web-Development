const express = require('express')
const router = express.Router()

router.get('/', (req, res)=>{
    res.send('I will handle /blog page')
})

router.get('/about', (req, res)=>{
    res.send('I will handle /blog/about page')
})

router.get('/blogpost/:slug', (req, res)=>{
    res.send(' I will handle /blog/blogpost/"anything" ')
})

module.exports = router