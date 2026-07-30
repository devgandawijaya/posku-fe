import React from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { storageService } from '../services/storage.service';

/**
 * DashboardPage Component
 * - Main dashboard page using DashboardLayout
 */
const DashboardPage: React.FC = () => {
  const employee = storageService.getEmployee();

  // For demo purposes, show the layout
  if (!employee) {
    console.log('No employee data found - showing demo dashboard');
  }

  return <DashboardLayout />;
};

export default DashboardPage;
