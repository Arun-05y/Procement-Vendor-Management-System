import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Printer, ExternalLink } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const endpoint = user?.roles?.includes('ROLE_VENDOR') && !user?.roles?.includes('ROLE_ADMIN') && !user?.roles?.includes('ROLE_PROCUREMENT_MANAGER')
        ? '/purchase-orders/vendor'
        : '/purchase-orders';
      const response = await api.get(endpoint);
      const payload = response.data?.data ?? response.data;
      const list = Array.isArray(payload) ? payload : (payload?.content || []);
      setOrders(list);
    } catch (err) {
      console.warn('Backend API connection failed, using local mock Purchase Orders.');
      setOrders([
        { id: 1, poNumber: 'PO-A92B3C', quotation: { vendor: { companyName: 'Global Supplies' }, totalAmount: 5400 }, issuedDate: '2026-03-12', status: 'SHIPPED' },
        { id: 2, poNumber: 'PO-F8E1D2', quotation: { vendor: { companyName: 'Tech Corp' }, totalAmount: 12500 }, issuedDate: '2026-03-10', status: 'DELIVERED' },
        { id: 3, poNumber: 'PO-3C2B1A', quotation: { vendor: { companyName: 'Office World' }, totalAmount: 850 }, issuedDate: '2026-03-13', status: 'ISSUED' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading Orders...</div>;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Purchase Orders</h1>
      </div>

      <div className="glass" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '15px 20px' }}>PO Number</th>
              <th style={{ padding: '15px 20px' }}>Vendor</th>
              <th style={{ padding: '15px 20px' }}>Date</th>
              <th style={{ padding: '15px 20px' }}>Amount</th>
              <th style={{ padding: '15px 20px' }}>Status</th>
              <th style={{ padding: '15px 20px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <td style={{ padding: '15px 20px', fontWeight: 'bold' }}>{order.poNumber}</td>
                <td style={{ padding: '15px 20px' }}>{order.vendorCompanyName || order.quotation?.vendor?.companyName || 'N/A'}</td>
                <td style={{ padding: '15px 20px' }}>{(order.orderDate || order.issuedDate) ? new Date(order.orderDate || order.issuedDate).toLocaleDateString() : 'N/A'}</td>
                <td style={{ padding: '15px 20px' }}>${(order.grandTotal ?? order.quotation?.totalAmount ?? 0).toLocaleString()}</td>
                <td style={{ padding: '15px 20px' }}>
                  <span style={{ 
                    padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem',
                    background: order.status === 'DELIVERED' ? '#10b98120' : order.status === 'SHIPPED' ? '#6366f120' : '#f59e0b20',
                    color: order.status === 'DELIVERED' ? '#10b981' : order.status === 'SHIPPED' ? '#6366f1' : '#f59e0b'
                  }}>{order.status}</span>
                </td>
                <td style={{ padding: '15px 20px' }}>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <button style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}><Printer size={18} /></button>
                    <button style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}><ExternalLink size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)' }}>
            No purchase orders found in the system.
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
