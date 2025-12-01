import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
export interface PathfinderData {
  name: string;
  url: string;
  tradingMonth: string;
  tradingYear: string;
  businessGeneration: string[];
  businessGenerationOther: string;
  monthlyLeads: string;
  hasGMB: string;
  cms: string;
  industry: string;
  postcode: string;
  avgCTR: string;
  trackingConversions: string;
  avgCPC: string;
  costPerAcquisition: string;
  conversionRate: string;
  ctaVisibility: string;
  servicePages: string;
  leadManagementSystem: string;
  responseTime: string;
  clientName: string;
  contractSelected: string;
  recRev: string;
  websiteUsername: string;
  websitePassword: string;
  loginPageUrl: string;
}
const STORAGE_KEY = 'pathfinder_data';
const defaultData: PathfinderData = {
  name: '',
  url: '',
  tradingMonth: '',
  tradingYear: '',
  businessGeneration: [],
  businessGenerationOther: '',
  monthlyLeads: '',
  hasGMB: '',
  cms: '',
  industry: '',
  postcode: '',
  avgCTR: '',
  trackingConversions: '',
  avgCPC: '',
  costPerAcquisition: '',
  conversionRate: '',
  ctaVisibility: '',
  servicePages: '',
  leadManagementSystem: '',
  responseTime: '',
  clientName: '',
  contractSelected: '',
  recRev: '',
  websiteUsername: '',
  websitePassword: '',
  loginPageUrl: ''
};

// Route mapping - Updated with new Product Recommendation page
export const routes = [{
  path: '/',
  page: 1
}, {
  path: '/fact-finder',
  page: 2
}, {
  path: '/business-details',
  page: 3
}, {
  path: '/funnel-diagnostic',
  page: 4
}, {
  path: '/funnel-health',
  page: 5
}, {
  path: '/recommendation',
  page: 6
},
// NEW PAGE
{
  path: '/local-seo',
  page: 7
},
// Shifted from 6
{
  path: '/business-cycle',
  page: 8
},
// Shifted from 7
{
  path: '/value-proposition',
  page: 9
},
// Shifted from 8
{
  path: '/about',
  page: 10
},
// Shifted from 9
{
  path: '/pricing',
  page: 11
},
// Shifted from 10
{
  path: '/onboarding',
  page: 12
} // Shifted from 11
];
export function usePathfinderState() {
  const navigate = useNavigate();
  const location = useLocation();

  // Load data from localStorage on mount
  const [data, setData] = useState<PathfinderData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultData;
    } catch {
      return defaultData;
    }
  });

  // Get current page from URL
  const currentRoute = routes.find(r => r.path === location.pathname);
  const currentPage = currentRoute?.page || 1;

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);
  const updateData = (updates: Partial<PathfinderData>) => {
    setData(prev => ({
      ...prev,
      ...updates
    }));
  };
  const nextPage = () => {
    const nextPageNum = Math.min(currentPage + 1, 12);
    const nextRoute = routes.find(r => r.page === nextPageNum);
    if (nextRoute) {
      navigate(nextRoute.path);
    }
  };
  const prevPage = () => {
    const prevPageNum = Math.max(currentPage - 1, 1);
    const prevRoute = routes.find(r => r.page === prevPageNum);
    if (prevRoute) {
      navigate(prevRoute.path);
    }
  };
  const goToPage = (pageNum: number) => {
    const route = routes.find(r => r.page === pageNum);
    if (route) {
      navigate(route.path);
    }
  };
  return {
    currentPage,
    data,
    updateData,
    nextPage,
    prevPage,
    goToPage
  };
}