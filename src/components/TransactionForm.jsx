import React, { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { Plus, Minus } from 'lucide-react';

const TransactionForm = () => {
  const { addTransaction } = useTransactions();
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const categories = {
    expense: ['Food', 'Utilities', 'Transportation', 'Entertainment', 'Housing', 'Other'],
    income: ['Salary', 'Freelance', 'Investments', 'Gift', 'Other']
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text || !amount || !category) return;

    setIsLoading(true);
    await addTransaction({
      text,
      amount: parseFloat(amount),
      type,
      category
    });
    
    setText('');
    setAmount('');
    setCategory('');
    setIsLoading(false);
  };

  return (
    <div className="glass-card">
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        Add Transaction
      </h3>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button
          type="button"
          onClick={() => setType('expense')}
          style={{
            flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid',
            background: type === 'expense' ? 'var(--danger-bg)' : 'transparent',
            borderColor: type === 'expense' ? 'var(--danger)' : 'var(--border-color)',
            color: type === 'expense' ? 'var(--danger)' : 'var(--text-secondary)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            transition: 'all 0.2s'
          }}
        >
          <Minus size={16} /> Expense
        </button>
        <button
          type="button"
          onClick={() => setType('income')}
          style={{
            flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid',
            background: type === 'income' ? 'var(--success-bg)' : 'transparent',
            borderColor: type === 'income' ? 'var(--success)' : 'var(--border-color)',
            color: type === 'income' ? 'var(--success)' : 'var(--text-secondary)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            transition: 'all 0.2s'
          }}
        >
          <Plus size={16} /> Income
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Description</label>
          <input 
            type="text" 
            placeholder="e.g. Groceries" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            required 
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ flex: 1 }}>
            <label>Amount</label>
            <input 
              type="number" 
              placeholder="0.00" 
              step="0.01" 
              min="0"
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              required 
            />
          </div>
          <div style={{ flex: 1 }}>
            <label>Category</label>
            <select 
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              required
            >
              <option value="" disabled>Select...</option>
              {categories[type].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
          {isLoading ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
