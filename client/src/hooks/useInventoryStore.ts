import { useState, useEffect, useCallback } from 'react';
import { nanoid } from 'nanoid';

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  createdAt: string;
}

export interface SaleTransaction {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  totalAmount: number;
  timestamp: string;
}

const PRODUCTS_KEY = 'inventory_products';
const SALES_KEY = 'inventory_sales';

export function useInventoryStore() {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<SaleTransaction[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem(PRODUCTS_KEY);
    const savedSales = localStorage.getItem(SALES_KEY);

    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        console.error('Failed to parse products:', e);
      }
    }

    if (savedSales) {
      try {
        setSales(JSON.parse(savedSales));
      } catch (e) {
        console.error('Failed to parse sales:', e);
      }
    }

    setIsLoaded(true);
  }, []);

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    }
  }, [products, isLoaded]);

  // Save sales to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(SALES_KEY, JSON.stringify(sales));
    }
  }, [sales, isLoaded]);

  const addProduct = useCallback((name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: nanoid(),
      name,
      price,
      quantity,
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  const recordSale = useCallback((productId: string, quantity: number) => {
    let newSale: SaleTransaction | null = null;
    let error: Error | null = null;

    setProducts(prev => {
      const product = prev.find(p => p.id === productId);
      if (!product) {
        error = new Error('Product not found');
        return prev;
      }

      if (product.quantity < quantity) {
        error = new Error('Insufficient stock');
        return prev;
      }

      newSale = {
        id: nanoid(),
        productId,
        productName: product.name,
        quantity,
        totalAmount: product.price * quantity,
        timestamp: new Date().toISOString(),
      };

      return prev.map(p =>
        p.id === productId ? { ...p, quantity: p.quantity - quantity } : p
      );
    });

    if (error) {
      throw error;
    }

    if (newSale) {
      setSales(prev => [...prev, newSale!]);
      return newSale;
    }

    throw new Error('Failed to record sale');
  }, []);

  const getTodaysSales = useCallback(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return sales.filter(sale => {
      const saleDate = new Date(sale.timestamp);
      saleDate.setHours(0, 0, 0, 0);
      return saleDate.getTime() === today.getTime();
    });
  }, [sales]);

  const getTotalSalesToday = useCallback(() => {
    return getTodaysSales().reduce((sum, sale) => sum + sale.totalAmount, 0);
  }, [getTodaysSales]);

  const getLowStockProducts = useCallback((threshold: number = 5) => {
    return products.filter(p => p.quantity <= threshold);
  }, [products]);

  const getSalesHistory = useCallback((days: number = 7) => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return sales.filter(sale => new Date(sale.timestamp) >= cutoffDate);
  }, [sales]);

  return {
    products,
    sales,
    isLoaded,
    addProduct,
    updateProduct,
    deleteProduct,
    recordSale,
    getTodaysSales,
    getTotalSalesToday,
    getLowStockProducts,
    getSalesHistory,
  };
}
