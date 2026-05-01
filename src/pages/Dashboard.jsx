import React, { useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import TransactionForm from '../components/TransactionForm';
import ExpenseChart from '../components/ExpenseChart';
import { useTransactions } from '../context/TransactionContext';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const { transactions, fetchTransactions, loading } = useTransactions();

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expenses;

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Dashboard Overview" />
        
        <div className="page-content animate-fade-in">
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>
                <DollarSign size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Total Balance</p>
                <h3 style={{ fontSize: '1.5rem' }}>${balance.toFixed(2)}</h3>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', borderRadius: '50%', background: 'var(--success-bg)', color: 'var(--success)' }}>
                <ArrowUpRight size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Total Income</p>
                <h3 style={{ fontSize: '1.5rem' }}>${income.toFixed(2)}</h3>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '1rem', borderRadius: '50%', background: 'var(--danger-bg)', color: 'var(--danger)' }}>
                <ArrowDownRight size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Total Expenses</p>
                <h3 style={{ fontSize: '1.5rem' }}>${expenses.toFixed(2)}</h3>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <TransactionForm />
            </div>
            <div>
              <ExpenseChart transactions={transactions} />
            </div>
          </div>

          {/* Recent Transactions Preview */}
          <div className="glass-card" style={{ marginTop: '2rem' }}>
            <div className="flex-between" style={{ marginBottom: '1rem' }}>
              <h3>Recent Transactions</h3>
              <a href="/transactions" style={{ fontSize: '0.875rem' }}>View All</a>
            </div>
            
            {loading ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Loading transactions...</p>
            ) : transactions.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No transactions yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {transactions.slice(0, 3).map(transaction => (
                  <div key={transaction.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-primary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ padding: '0.5rem', borderRadius: '50%', background: transaction.type === 'income' ? 'var(--success-bg)' : 'var(--danger-bg)', color: transaction.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                        {transaction.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                      </div>
                      <div>
                        <p style={{ fontWeight: '500' }}>{transaction.text}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{transaction.category} • {new Date(transaction.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p style={{ fontWeight: '600', color: transaction.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                    </p>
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

export default Dashboard;
