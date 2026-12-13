import { db } from './firebase';
import { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  updateDoc, 
  query, 
  orderBy, 
  writeBatch 
} from 'firebase/firestore';
import { INITIAL_COA } from '../data/coasData';
import { 
  INITIAL_CABANG, 
  INITIAL_TAHUN_BUKU, 
  INITIAL_KAS_BANK, 
  INITIAL_MUZAKI, 
  INITIAL_MUSTAHIK, 
  INITIAL_TRANSAKSI, 
  INITIAL_JURNAL, 
  INITIAL_AUDIT_LOGS 
} from '../data/initialData';
import { Akun, Muzaki, Mustahik, Transaksi, Jurnal, AuditLog, Cabang, TahunBuku, KasBank } from '../types';

// Firestore Collection References
const COAS_COL = 'coas';
const MUZAKI_COL = 'muzakis';
const MUSTAHIK_COL = 'mustahiks';
const TRANSAKSI_COL = 'transaksis';
const JURNAL_COL = 'jurnals';
const AUDIT_LOGS_COL = 'audit_logs';

export async function initFirestoreDatabase(): Promise<{ success: boolean; message: string }> {
  try {
    const coaSnapshot = await getDocs(collection(db, COAS_COL));
    if (coaSnapshot.empty) {
      console.log('Seeding initial COA to Firebase Firestore...');
      for (const item of INITIAL_COA) {
        await setDoc(doc(db, COAS_COL, item.id), item);
      }
    }

    const muzakiSnapshot = await getDocs(collection(db, MUZAKI_COL));
    if (muzakiSnapshot.empty) {
      console.log('Seeding initial Muzaki to Firebase Firestore...');
      for (const item of INITIAL_MUZAKI) {
        await setDoc(doc(db, MUZAKI_COL, item.id), item);
      }
    }

    const mustahikSnapshot = await getDocs(collection(db, MUSTAHIK_COL));
    if (mustahikSnapshot.empty) {
      console.log('Seeding initial Mustahik to Firebase Firestore...');
      for (const item of INITIAL_MUSTAHIK) {
        await setDoc(doc(db, MUSTAHIK_COL, item.id), item);
      }
    }

    const transaksiSnapshot = await getDocs(collection(db, TRANSAKSI_COL));
    if (transaksiSnapshot.empty) {
      console.log('Seeding initial Transaksi to Firebase Firestore...');
      for (const item of INITIAL_TRANSAKSI) {
        await setDoc(doc(db, TRANSAKSI_COL, item.id), item);
      }
    }

    const jurnalSnapshot = await getDocs(collection(db, JURNAL_COL));
    if (jurnalSnapshot.empty) {
      console.log('Seeding initial Jurnal to Firebase Firestore...');
      for (const item of INITIAL_JURNAL) {
        await setDoc(doc(db, JURNAL_COL, item.id), item);
      }
    }

    const auditSnapshot = await getDocs(collection(db, AUDIT_LOGS_COL));
    if (auditSnapshot.empty) {
      console.log('Seeding initial Audit Logs to Firebase Firestore...');
      for (const item of INITIAL_AUDIT_LOGS) {
        await setDoc(doc(db, AUDIT_LOGS_COL, item.id), item);
      }
    }

    return { success: true, message: 'Firebase Firestore initialized & synced successfully' };
  } catch (error: any) {
    console.error('Error initializing Firestore:', error);
    return { success: false, message: error.message };
  }
}

// Fetch Functions
export async function getCOAsFirestore(): Promise<Akun[]> {
  try {
    const snapshot = await getDocs(collection(db, COAS_COL));
    if (snapshot.empty) return [...INITIAL_COA];
    return snapshot.docs.map(doc => doc.data() as Akun);
  } catch (e) {
    console.error('Firestore fallback for COAs:', e);
    return [...INITIAL_COA];
  }
}

export async function saveCOAFirestore(akun: Akun): Promise<void> {
  await setDoc(doc(db, COAS_COL, akun.id), akun);
}

export async function getMuzakisFirestore(): Promise<Muzaki[]> {
  try {
    const snapshot = await getDocs(collection(db, MUZAKI_COL));
    if (snapshot.empty) return [...INITIAL_MUZAKI];
    return snapshot.docs.map(doc => doc.data() as Muzaki);
  } catch (e) {
    console.error('Firestore fallback for Muzaki:', e);
    return [...INITIAL_MUZAKI];
  }
}

export async function saveMuzakiFirestore(muzaki: Muzaki): Promise<void> {
  await setDoc(doc(db, MUZAKI_COL, muzaki.id), muzaki);
}

export async function getMustahiksFirestore(): Promise<Mustahik[]> {
  try {
    const snapshot = await getDocs(collection(db, MUSTAHIK_COL));
    if (snapshot.empty) return [...INITIAL_MUSTAHIK];
    return snapshot.docs.map(doc => doc.data() as Mustahik);
  } catch (e) {
    console.error('Firestore fallback for Mustahik:', e);
    return [...INITIAL_MUSTAHIK];
  }
}

export async function saveMustahikFirestore(mustahik: Mustahik): Promise<void> {
  await setDoc(doc(db, MUSTAHIK_COL, mustahik.id), mustahik);
}

export async function getTransaksisFirestore(): Promise<Transaksi[]> {
  try {
    const snapshot = await getDocs(collection(db, TRANSAKSI_COL));
    if (snapshot.empty) return [...INITIAL_TRANSAKSI];
    return snapshot.docs.map(doc => doc.data() as Transaksi);
  } catch (e) {
    console.error('Firestore fallback for Transaksi:', e);
    return [...INITIAL_TRANSAKSI];
  }
}

export async function saveTransaksiFirestore(transaksi: Transaksi): Promise<void> {
  await setDoc(doc(db, TRANSAKSI_COL, transaksi.id), transaksi);
}

export async function getJurnalsFirestore(): Promise<Jurnal[]> {
  try {
    const snapshot = await getDocs(collection(db, JURNAL_COL));
    if (snapshot.empty) return [...INITIAL_JURNAL];
    return snapshot.docs.map(doc => doc.data() as Jurnal);
  } catch (e) {
    console.error('Firestore fallback for Jurnal:', e);
    return [...INITIAL_JURNAL];
  }
}

export async function saveJurnalFirestore(jurnal: Jurnal): Promise<void> {
  await setDoc(doc(db, JURNAL_COL, jurnal.id), jurnal);
}

export async function getAuditLogsFirestore(): Promise<AuditLog[]> {
  try {
    const snapshot = await getDocs(collection(db, AUDIT_LOGS_COL));
    if (snapshot.empty) return [...INITIAL_AUDIT_LOGS];
    const list = snapshot.docs.map(doc => doc.data() as AuditLog);
    return list.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  } catch (e) {
    console.error('Firestore fallback for Audit Logs:', e);
    return [...INITIAL_AUDIT_LOGS];
  }
}

export async function saveAuditLogFirestore(log: AuditLog): Promise<void> {
  await setDoc(doc(db, AUDIT_LOGS_COL, log.id), log);
}
