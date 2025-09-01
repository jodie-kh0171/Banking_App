"use server";

import { db } from "../db";
import { parseStringify } from "../utils";

export type Transaction = {
  id: string;
  name: string;
  amount: number;
  date: string;
  type: "debit" | "credit";
  senderBankId: string;
  receiverBankId?: string;
  channel?: string;
  category?: string;
};

// Create a new transaction
export const createTransaction = async (transaction: Omit<Transaction, "id">) => {
  try {
    const id = `tx_${Date.now()}`;

    await db.query(
      `INSERT INTO transactions 
        (id, name, amount, date, type, sender_bank_id, receiver_bank_id, channel, category) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        transaction.name,
        transaction.amount,
        transaction.date,
        transaction.type,
        transaction.senderBankId,
        transaction.receiverBankId || null,
        transaction.channel || "online",
        transaction.category || "Transfer",
      ]
    );

    return parseStringify({ id, ...transaction });
  } catch (error) {
    console.error("createTransaction error:", error);
    return null;
  }
};

// Get transactions by bankId
export const getTransactionsByBankId = async ({ bankId }: { bankId: string }) => {
  try {
    const [rows] = await db.query(
      `SELECT 
         id,
         name,
         amount,
         date,
         type,
         sender_bank_id AS senderBankId,
         receiver_bank_id AS receiverBankId,
         channel,
         category
       FROM transactions
       WHERE sender_bank_id = ? OR receiver_bank_id = ?
       ORDER BY date DESC`,
      [bankId, bankId]
    );

    const transactions = rows as Transaction[];

    return parseStringify({
      total: transactions.length,
      documents: transactions,
    });
  } catch (error) {
    console.error("getTransactionsByBankId error:", error);
    return { total: 0, documents: [] };
  }
};
