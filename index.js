const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send("<h1>Malu</h1>")
})

app.listen(3000, () => {
    console.log('o servidor esta rodando na porta 3000')
})