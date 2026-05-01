import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useTransactions } from '../context/TransactionContext';
import { ArrowUpRight, ArrowDownRight, Trash2, Search, Filter } from 'lucide-react';

const Transactions = () => {
  const { transactions, fetchTransactions, loading, deleteTransaction } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Transaction History" />
        
        <div className="page-content animate-fade-in">
          <div className="glass-card">
            <div className="flex-between" style={{ marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ position: 'relative', minWidth: '250px' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  placeholder="Search transactions..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                />
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Filter size={18} color="var(--text-muted)" />
                <select 
                  value={filterType} 
                  onChange={(e) => setFilterType(e.target.value)}
                  style={{ width: 'auto', background: 'var(--bg-primary)' }}
                >
                  <option value="all">All Types</option>
                  <option value="income">Income Only</option>
                  <option value="expense">Expense Only</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                Loading transactions...
              </div>
            ) : filteredTransactions.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border-color)', borderRadius: '8px' }}>
                No transactions found.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredTransactions.map(transaction => (
                  <div key={transaction.id} style={{ 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                    padding: '1.25rem', background: 'var(--bg-primary)', borderRadius: '12px', 
                    border: '1px solid var(--border-color)', transition: 'transform 0.2s',
                    ':hover': { transform: 'translateX(4px)' }
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                      <div style={{ 
                        padding: '0.75rem', borderRadius: '50%', 
                        background: transaction.type === 'income' ? 'var(--success-bg)' : 'var(--danger-bg)', 
                        color: transaction.type === 'income' ? 'var(--success)' : 'var(--danger)' 
                      }}>
                        {transaction.type === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                      </div>
                      <div>
                        <p style={{ fontWeight: '500', fontSize: '1.05rem', marginBottom: '0.25rem' }}>{transaction.text}</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                          <span style={{ display: 'inline-block', padding: '0.1rem 0.5rem', background: 'var(--bg-secondary)', borderRadius: '4px', marginRight: '0.5rem' }}>
                            {transaction.category}
                          </span>
                          {new Date(transaction.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <p style={{ fontWeight: '600', fontSize: '1.1rem', color: transaction.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                      </p>
                      <button 
                        onClick={() => deleteTransaction(transaction.id)}
                        className="btn-icon" 
                        style={{ color: 'var(--danger)', opacity: 0.7 }}
                        title="Delete transaction"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Transactions;
