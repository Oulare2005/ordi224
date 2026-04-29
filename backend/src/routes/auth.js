const router = require('express').Router()
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const auth = require('../middleware/auth')

const prisma = new PrismaClient()

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    const admin = await prisma.admin.findUnique({ where: { username } })
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(401).json({ message: 'Identifiants incorrects' })
    }
    const token = jwt.sign(
      { id: admin.id, username },
      process.env.JWT_SECRET || 'ordi224secret2024',
      { expiresIn: '24h' }
    )
    res.json({ token })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/change-password', auth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body
    const admin = await prisma.admin.findUnique({ where: { id: req.admin.id } })
    if (!admin || !(await bcrypt.compare(currentPassword, admin.password))) {
      return res.status(401).json({ message: 'Mot de passe actuel incorrect' })
    }
    const hashed = await bcrypt.hash(newPassword, 10)
    await prisma.admin.update({ where: { id: admin.id }, data: { password: hashed } })
    res.json({ message: 'Mot de passe modifié' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
