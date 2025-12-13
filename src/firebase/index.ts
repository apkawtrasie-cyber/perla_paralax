'use client';

import { firebaseConfig } from './config';
import { initializeApp, getApp, getApps } from 'firebase/app';

function initializeFirebase() {
  if (getApps().length) {
    return getApp();
  }
  return initializeApp(firebaseConfig);
}

export { initializeFirebase };
