import { InventoryItem, Transaction } from "@/types";

const ITEM_KEY = "cafe_inventory_items";
const TRANSACTION_KEY = "cafe_inventory_transactions";

// Inventory Items
export const getItems = (): InventoryItem[] => {
  const items = localStorage.getItem(ITEM_KEY);
  return items ? JSON.parse(items) : [];
};

export const saveItems = (items: InventoryItem[]): void => {
  localStorage.setItem(ITEM_KEY, JSON.stringify(items));
};

export const addItem = (item: InventoryItem): void => {
  const items = getItems();
  items.push(item);
  saveItems(items);
};

export const updateItem = (
  id: string,
  updates: Partial<InventoryItem>
): void => {
  const items = getItems();
  const index = items.findIndex((item) => item.id === id);
  if (index !== -1) {
    items[index] = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    saveItems(items);
  }
};

export const deleteItem = (id: string): void => {
  const items = getItems().filter((item) => item.id !== id);
  saveItems(items);
};

// Transactions
export const getTransactions = (): Transaction[] => {
  const transactions = localStorage.getItem(TRANSACTION_KEY);
  return transactions ? JSON.parse(transactions) : [];
};

export const saveTransactions = (transactions: Transaction[]): void => {
  localStorage.setItem(TRANSACTION_KEY, JSON.stringify(transactions));
};

export const addTransaction = (transaction: Transaction): void => {
  const transactions = getTransactions();
  transactions.unshift(transaction); // Add to the beginning
  saveTransactions(transactions);
  // Keep only the latest 50 transactions
  const limitedTransactions = transactions.slice(0, 50);
  saveTransactions(limitedTransactions);
};
