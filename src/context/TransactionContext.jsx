import React, { createContext, useContext, useReducer, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const TransactionContext = createContext();

export const useTransactions = () => useContext(TransactionContext);

const initialState = {
  transactions: [],
  loading: false,
  error: null,
};

function transactionReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload, loading: false };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions], loading: false };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
        loading: false,
      };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

export const TransactionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(transactionReducer, initialState);
  const { user } = useAuth();

  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    dispatch({ type: 'SET_LOADING' });
    try {
      const response = await api.get(`/transactions?userId=${user.id}&_sort=date&_order=desc`);
      dispatch({ type: 'SET_TRANSACTIONS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch transactions' });
    }
  }, [user]);

  const addTransaction = async (transactionData) => {
    if (!user) return;
    try {
      const newTransaction = {
        ...transactionData,
        userId: user.id,
        date: new Date().toISOString(),
      };
      const response = await api.post('/transactions', newTransaction);
      dispatch({ type: 'ADD_TRANSACTION', payload: response.data });
      return true;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to add transaction' });
      return false;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete transaction' });
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions: state.transactions,
        loading: state.loading,
        error: state.error,
        fetchTransactions,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
