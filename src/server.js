

import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

app.get('/events', async (req, res) => {
  const events = await prisma.event.findMany();
  res.json(events);
});