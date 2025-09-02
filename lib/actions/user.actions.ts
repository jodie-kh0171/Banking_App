'use server'

import { cookies } from "next/headers"
import { db } from "../db"
import bcrypt from "bcrypt"

interface SignUpParams {
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  postalCode: string
  dateOfBirth: string
  ssn: string
  email: string
  password: string
}

interface SignInParams {
  email: string
  password: string
}

export async function signUp(userData: SignUpParams) {
  const hashedPassword = await bcrypt.hash(userData.password, 10)

  // 1. Store in MySQL
  const [result] = await db.query(
    `INSERT INTO users 
      (first_name, last_name, address, city, state, postal_code, date_of_birth, ssn, email, password) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      userData.firstName,
      userData.lastName,
      userData.address,
      userData.city,
      userData.state,
      userData.postalCode,
      userData.dateOfBirth,
      userData.ssn,
      userData.email,
      hashedPassword,
    ]
  )

  const insertId = (result as any).insertId

  // 2. Save session cookie
  ;(await
    // 2. Save session cookie
    cookies()).set("session_user", insertId.toString(), {
    httpOnly: true,
    sameSite: "strict",
    secure: true,
    path: "/",
  })

  return { id: insertId, ...userData, password: undefined }
}

// Sign In User
export async function signIn({ email, password }: SignInParams) {
  const [rows] = await db.query(`SELECT * FROM users WHERE email = ? LIMIT 1`, [
    email,
  ])

  const user = (rows as any)[0]
  if (!user) throw new Error("Invalid email or password")

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) throw new Error("Invalid email or password")

  // save session
  ;(await
    // save session
    cookies()).set("session_user", user.id.toString(), {
    httpOnly: true,
    sameSite: "strict",
    secure: true,
    path: "/",
  })

  delete user.password
  return user
}

// Get Logged-in User
export async function getLoggedInUser() {
  const session = (await cookies()).get("session_user")
  if (!session) return null

  const [rows] = await db.query(`SELECT * FROM users WHERE id = ?`, [
    session.value,
  ])
  const user = (rows as any)[0]
  if (!user) return null

  delete user.password
  return user
}

// Logout
export async function logoutAccount() {
  (await cookies()).delete("session_user")
  return { success: true }
}

// Save Bank Account (just store info in MySQL)
export async function createBankAccount({
  userId,
  bankName,
  accountNumber,
}: {
  userId: number
  bankName: string
  accountNumber: string
}) {
  const [result] = await db.query(
    `INSERT INTO bank_accounts (user_id, bank_name, account_number) VALUES (?, ?, ?)`,
    [userId, bankName, accountNumber]
  )

  return { id: (result as any).insertId, userId, bankName, accountNumber }
}

// Get Banks for a User
export async function getBanks(userId: number) {
  console.log("getBanks() received:", userId, typeof userId)

  const [rows] = await db.query(
    `SELECT * FROM bank_accounts WHERE user_id = ?`,
    [userId]
  )

  return rows as any[]
}

