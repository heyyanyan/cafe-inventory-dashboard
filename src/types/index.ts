// Inventory Item
export type InventoryItem = {
  id: string;
  name: string;
  category: "Dairy" | "Pastries" | "Coffee" | "Beverages" | "Supplies";
  currentQuantity: number;
  unit: "lbs" | "oz" | "gallons" | "litters" | "count" | "boxes";
  reorderLevel: number;
  supplier?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

// Transaction
export type Transaction = {
  id: string;
  itemId: string;
  itemName: string;
  action: "used" | "restocked";
  quantity: number;
  remainingStock: number;
  timestamp: string;
};

// Stock Status
export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

// Categories for filtering
export const CATEGORIES = [
  "Dairy",
  "Pastries",
  "Coffee",
  "Beverages",
  "Supplies"
] as const;
export const UNITS = [
  "lbs",
  "oz",
  "gallons",
  "liters",
  "count",
  "boxes"
] as const;
