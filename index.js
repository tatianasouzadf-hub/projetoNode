const express = require('express')
const server = express()

server.get('/usuario', (request, response) => {
  return response.send('Esse é o seu usuario')
})

server.get('/morango', (request, response) => {
  return response.send('Esse é seu morango')
})

server.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
  
})
