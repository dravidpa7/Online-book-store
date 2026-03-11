import express from 'express'

const app = express();


app.get('/health',(req , res)=>{
    res.send('Server running')
})

export default app  