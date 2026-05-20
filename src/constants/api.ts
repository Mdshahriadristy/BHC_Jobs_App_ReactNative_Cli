export const BASE_URL = 'https://dev.bhcjobs.com';
export const STORAGE_URL = 'https://dev.bhcjobs.com/storage';

export const ENDPOINTS = {
  GET_INDUSTRIES: '/api/industry/get',
  GET_JOBS: '/api/job/get',
  GET_COMPANIES: '/api/company/get',
  REGISTER: '/api/job_seeker/register',
  PHONE_VERIFY: '/api/job_seeker/phone_verify',
  LOGIN: '/api/job_seeker/login',
} as const;

export const IMAGE_FOLDERS = {
  INDUSTRY: 'industry-image',
  JOB: 'company-image',
  COMPANY: 'company-image',
} as const;

export const getImageUrl = (
  folder: keyof typeof IMAGE_FOLDERS,
  imageName: string,
): string | undefined => {
  if (!imageName) return undefined;  
  return `${STORAGE_URL}/${IMAGE_FOLDERS[folder]}/${imageName}`;
};