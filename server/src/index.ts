import 'dotenv/config'
import { Prisma, PrismaClient } from '../db/generated/client'
import { PrismaPg } from '@prisma/adapter-pg'
import express from 'express'

import dotenv from "dotenv";
dotenv.config({ path: "../.env" });
console.log("DATABASE_URL =", process.env.DATABASE_URL);

const pool = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter: pool })

const app = express()

app.use(express.json())

// ******************** TABLE USER ********************

/**
 * CREATE
 * 
 * returns : created user
 */
app.post(`/user`, async (req, res) => {
  const { first_name, last_name, personal_email, school_email, password, type } = req.body

  const result = await prisma.user.create({
    data: {
      first_name,
      last_name,
      personal_email,
      school_email,
      password,
      type,
    },
  })
  res.json(result)
})

/**
 * READ
 * 
 * returns : all the users in the User table
 */
app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

/**
 * READ
 * 
 * returns : user matching the id from the request in the User table
 */
app.get('/user/:id', async (req, res) => {

  const {id} = req.params

  try{
    const user = await prisma.user.findFirstOrThrow({
        where:{
          id: Number(id)
        }
    });
    res.json(user);
  } catch (error) {
    res.json({ error: `User with ID ${id} does not exist in the database` })
  }

});

/**
 * UPDATE
 * 
 * returns : updated user
 */
app.put('/user/:id', async (req, res) => {
  const { first_name, last_name, personal_email, school_email, password, type } = req.body
  const { id } = req.params

  try {
    const userData = await prisma.user.findUnique({
      where: { id: Number(id) }
    })

    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: {
      first_name,
      last_name,
      personal_email,
      school_email,
      password,
      type,
    },
    })
    res.json(updatedUser)
  } catch (error) {
    res.json({ error: `Post with ID ${id} does not exist in the database` })
  }
})

/**
 * DELETE
 * 
 * returns : user matching the id from the request in the User table
 */
app.delete('/user/:id', async (req, res) => {

  const {id} = req.params

  try{
    const user = await prisma.user.delete({
        where:{
          id: Number(id)
        }
    });
    res.json(user);
  } catch (error) {
    res.json({ error: `User with ID ${id} does not exist in the database` })
  }

});

const server = app.listen(3000, () =>
  console.log(`SAE API running at : http://localhost:3000`),
)