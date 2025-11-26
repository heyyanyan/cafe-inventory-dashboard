import { InventoryItem, StockStatus } from "@/types";

export const getStockStatus = (item: InventoryItem): StockStatus => {
  if (item.currentQuantity < item.reorderLevel) {
    return "Low Stock";
  } else if (item.currentQuantity === item.reorderLevel) {
    return "Out of Stock";
  }
  return "In Stock";
};

export const getStatusColor = (status: StockStatus): string => {
  switch (status) {
    case "In Stock":
      return "green";
    case "Low Stock":
      return "yellow";
    case "Out of Stock":
      return "red";
    default:
      return "gray";
  }
};

export const getStatusLabel = (status: StockStatus): string => {
  switch (status) {
    case "In Stock":
      return "In Stock";
    case "Low Stock":
      return "Low Stock";
    case "Out of Stock":
      return "Out of Stock";
    default:
      return "Unknown";
  }
};
