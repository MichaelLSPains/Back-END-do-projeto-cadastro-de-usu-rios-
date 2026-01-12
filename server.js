import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const app = express()
app.use(express.json())
app.use(cors())

app.get('/usuarios', async (req, res)  => {
    const users = await prisma.user.findMany()
    res.status(200).json(users)
})

app.post('/usuarios', async (req, res) => {
   const user = await prisma.user.create({

        data:{
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        },
    })

    res.status(201).json(user)
})

app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id:req.params.id,
        },
    })
    
    res.status(201).json({messade:"usuario deletado com sucesso"})
})

app.put('/usuarios', (req, res) => {
    res.send({})
})

app.patch('/usuarios', (req, res) => {
    console.log(req)
    res.send({})
})

app.listen(3000)