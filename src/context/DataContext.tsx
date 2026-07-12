import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiClient } from '../api/client';
import { useAuth } from './AuthContext';

interface DataContextProps {
  quotes: any[];
  jobs: any[];
  requests: any[];
  customers: any[];
  equipment: any[];
  users: any[];
  laborRoles: any[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextProps>({} as DataContextProps);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  
  const [quotes, setQuotes] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [equipment, setEquipment] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [laborRoles, setLaborRoles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.get('/api/data');
      const d = res.data;
      
      setQuotes(d.quotes || []);
      setJobs(d.jobs || []);
      setRequests(d.requests || []);
      setCustomers(d.customers ? Object.values(d.customers) : []);
      setEquipment(d.equipment || []);
      setUsers(d.users || []);
      setLaborRoles(d.laborRoles || []);
    } catch (err: any) {
      console.error('Failed to load global data:', err);
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      refreshData();
    } else {
      setQuotes([]);
      setJobs([]);
      setRequests([]);
      setCustomers([]);
      setEquipment([]);
      setUsers([]);
      setLaborRoles([]);
    }
  }, [user, refreshData]);

  return (
    <DataContext.Provider value={{
      quotes, jobs, requests, customers, equipment, users, laborRoles,
      loading, error, refreshData
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
