'use client'; // Indicate Client Component

import React, { createContext, useContext, ReactNode } from 'react';
import * as mockData from '@/lib/mock-data';

// Define the shape of your context data
interface MockDataContextType {
  kpiData: typeof mockData.kpiMockData;
  plotsData: typeof mockData.plotsMockData;
  revenueData: typeof mockData.revenueMockData;
  forecastData: typeof mockData.forecastMockData;
  agentsData: typeof mockData.agentsMockData;
  toursData: typeof mockData.toursMockData;
  alertsData: typeof mockData.alertsMockData;
  // Add other mock data sets as needed
}

// Create the context with a default value (can be null or default mock data)
const MockDataContext = createContext<MockDataContextType | null>(null);

// Create a provider component
interface MockDataProviderProps {
  children: ReactNode;
}

export function MockDataProvider({ children }: MockDataProviderProps) {
  // The value passed to the provider includes all your imported mock data
  const value: MockDataContextType = {
    kpiData: mockData.kpiMockData,
    plotsData: mockData.plotsMockData,
    revenueData: mockData.revenueMockData,
    forecastData: mockData.forecastMockData,
    agentsData: mockData.agentsMockData,
    toursData: mockData.toursMockData,
    alertsData: mockData.alertsMockData,
  };

  return (
    <MockDataContext.Provider value={value}>
      {children}
    </MockDataContext.Provider>
  );
}

// Create a custom hook to use the context
export function useMockData() {
  const context = useContext(MockDataContext);
  if (context === null) {
    throw new Error('useMockData must be used within a MockDataProvider');
  }
  return context;
}
