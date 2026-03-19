import React, { createContext, useContext, useReducer, useEffect } from 'react';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
  rentalDays: number;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Omit<CartItem, 'quantity'> & { quantity?: number } }
  | { type: 'REMOVE_ITEM'; payload: { id: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'UPDATE_RENTAL_DAYS'; payload: { id: number; rentalDays: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartState };

import tableRound from "@/assets/table-round.jpg";
import gazeboWhite from "@/assets/gazebo-white.jpg";
import ledLights from "@/assets/led-lights.jpg";
import chiavariChairs from "@/assets/chiavari-chairs.jpg";

const sampleCartItems: CartItem[] = [
  {
    id: 1,
    title: "Round Dining Tables",
    price: 45,
    image: (tableRound as any).src || (tableRound as unknown as string),
    category: "TABLES",
    quantity: 2,
    rentalDays: 3
  },
  {
    id: 2,
    title: "White Wedding Gazebo",
    price: 350,
    image: (gazeboWhite as any).src || (gazeboWhite as unknown as string),
    category: "GAZEBOS",
    quantity: 1,
    rentalDays: 1
  },
  {
    id: 3,
    title: "LED String Lights",
    price: 85,
    image: (ledLights as any).src || (ledLights as unknown as string),
    category: "LIGHTING",
    quantity: 4,
    rentalDays: 2
  },
  {
    id: 4,
    title: "Chiavari Chairs",
    price: 12,
    image: (chiavariChairs as any).src || (chiavariChairs as unknown as string),
    category: "CHAIRS",
    quantity: 8,
    rentalDays: 2
  }
];

const calculateInitialState = (items: CartItem[]): CartState => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity * item.rentalDays), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { items, total, itemCount };
};

const initialState: CartState = calculateInitialState(sampleCartItems);
const emptyCartState: CartState = { items: [], total: 0, itemCount: 0 };

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      let newItems;
      
      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
            : item
        );
      } else {
        const newItem: CartItem = {
          ...action.payload,
          quantity: action.payload.quantity || 1,
          rentalDays: action.payload.rentalDays || 1,
        };
        newItems = [...state.items, newItem];
      }
      
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity * item.rentalDays), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return { items: newItems, total, itemCount };
    }
    
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload.id);
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity * item.rentalDays), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return { items: newItems, total, itemCount };
    }
    
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: { id: action.payload.id } });
      }
      
      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity * item.rentalDays), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return { items: newItems, total, itemCount };
    }
    
    case 'UPDATE_RENTAL_DAYS': {
      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, rentalDays: Math.max(1, action.payload.rentalDays) }
          : item
      );
      
      const total = newItems.reduce((sum, item) => sum + (item.price * item.quantity * item.rentalDays), 0);
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
      
      return { items: newItems, total, itemCount };
    }
    
    case 'CLEAR_CART':
      return emptyCartState;
    
    case 'LOAD_CART':
      return action.payload;
    
    default:
      return state;
  }
};

interface CartContextType {
  state: CartState;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  updateRentalDays: (id: number, rentalDays: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  // useEffect(() => {
  //   const savedCart = localStorage.getItem('cart');
  //   if (savedCart) {
  //     try {
  //       const parsedCart = JSON.parse(savedCart);
  //       dispatch({ type: 'LOAD_CART', payload: parsedCart });
  //     } catch (error) {
  //       console.error('Error loading cart from localStorage:', error);
  //     }
  //   }
  // }, []);

  // Save cart to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const addItem = (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id: number) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  };

  const updateQuantity = (id: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const updateRentalDays = (id: number, rentalDays: number) => {
    dispatch({ type: 'UPDATE_RENTAL_DAYS', payload: { id, rentalDays } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        updateRentalDays,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};