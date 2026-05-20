import {useState, useEffect} from 'react';
import {fetchIndustries, fetchJobs, fetchCompanies} from '../api/apiService';
import {Industry, Job, Company} from '../types';

interface LandingData {
  industries: Industry[];
  jobs: Job[];
  companies: Company[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useLandingData = (): LandingData => {
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [industriesData, jobsData, companiesData] = await Promise.allSettled([
        fetchIndustries(),
        fetchJobs(),
        fetchCompanies(),
      ]);

      if (industriesData.status === 'fulfilled') {
        setIndustries(industriesData.value);
      }
      if (jobsData.status === 'fulfilled') {
        setJobs(jobsData.value);
      }
      if (companiesData.status === 'fulfilled') {
        setCompanies(companiesData.value);
      }

      // Only set error if all failed
      if (
        industriesData.status === 'rejected' &&
        jobsData.status === 'rejected' &&
        companiesData.status === 'rejected'
      ) {
        setError('Failed to load data. Please check your connection.');
      }
    } catch (err: any) {
      setError(err?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {industries, jobs, companies, loading, error, refetch: loadData};
};
