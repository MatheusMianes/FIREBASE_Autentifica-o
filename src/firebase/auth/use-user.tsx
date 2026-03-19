'use client';

// This hook is now centralized in the provider to avoid redundant listeners.
// This file is kept to ensure existing imports continue to work.
export { useUser } from '@/firebase/provider';
