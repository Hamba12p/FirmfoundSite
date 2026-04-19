import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SchoolEvent {
  id?: string;
  title: string;
  date: string;
  description: string;
  category: "academic" | "cultural" | "sports" | "spiritual" | "other";
  imageUrl?: string;
  createdAt?: Timestamp;
}

export interface Timetable {
  id?: string;
  grade: string;
  schedule: { day: string; subject: string; time: string }[];
  term: string;
  updatedAt?: Timestamp;
}

export interface Quote {
  id?: string;
  text: string;
  author: string;
  period: "weekly" | "monthly";
  active: boolean;
  createdAt?: Timestamp;
}

export interface Announcement {
  id?: string;
  title: string;
  body: string;
  urgent: boolean;
  expiresAt: string;
  createdAt?: Timestamp;
}

export interface GalleryItem {
  id?: string;
  url: string;
  caption: string;
  category: string;
  createdAt?: Timestamp;
}

export interface NewsItem {
  id?: string;
  title: string;
  body: string;
  imageUrl?: string;
  publishedAt: string;
  createdAt?: Timestamp;
}

// ─── Events ───────────────────────────────────────────────────────────────────

export async function getEvents(): Promise<SchoolEvent[]> {
  const q = query(collection(db, "events"), orderBy("date", "asc"), limit(20));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SchoolEvent));
}

export async function addEvent(data: Omit<SchoolEvent, "id" | "createdAt">) {
  return addDoc(collection(db, "events"), { ...data, createdAt: serverTimestamp() });
}

export async function updateEvent(id: string, data: Partial<SchoolEvent>) {
  return updateDoc(doc(db, "events", id), data);
}

export async function deleteEvent(id: string) {
  return deleteDoc(doc(db, "events", id));
}

// ─── Quotes ───────────────────────────────────────────────────────────────────

export async function getActiveQuote(): Promise<Quote | null> {
  const snap = await getDocs(collection(db, "quotes"));
  const active = snap.docs.find((d) => d.data().active);
  return active ? ({ id: active.id, ...active.data() } as Quote) : null;
}

export async function getAllQuotes(): Promise<Quote[]> {
  const snap = await getDocs(collection(db, "quotes"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Quote));
}

export async function addQuote(data: Omit<Quote, "id" | "createdAt">) {
  return addDoc(collection(db, "quotes"), { ...data, createdAt: serverTimestamp() });
}

export async function updateQuote(id: string, data: Partial<Quote>) {
  return updateDoc(doc(db, "quotes", id), data);
}

export async function deleteQuote(id: string) {
  return deleteDoc(doc(db, "quotes", id));
}

// ─── Announcements ────────────────────────────────────────────────────────────

export async function getAnnouncements(): Promise<Announcement[]> {
  const snap = await getDocs(collection(db, "announcements"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Announcement));
}

export async function addAnnouncement(data: Omit<Announcement, "id" | "createdAt">) {
  return addDoc(collection(db, "announcements"), { ...data, createdAt: serverTimestamp() });
}

export async function deleteAnnouncement(id: string) {
  return deleteDoc(doc(db, "announcements", id));
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

export async function getGallery(): Promise<GalleryItem[]> {
  const q = query(collection(db, "gallery"), orderBy("createdAt", "desc"), limit(30));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as GalleryItem));
}

export async function addGalleryItem(data: Omit<GalleryItem, "id" | "createdAt">) {
  return addDoc(collection(db, "gallery"), { ...data, createdAt: serverTimestamp() });
}

export async function deleteGalleryItem(id: string) {
  return deleteDoc(doc(db, "gallery", id));
}

// ─── News ─────────────────────────────────────────────────────────────────────

export async function getNews(): Promise<NewsItem[]> {
  const q = query(collection(db, "news"), orderBy("publishedAt", "desc"), limit(10));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as NewsItem));
}

export async function addNews(data: Omit<NewsItem, "id" | "createdAt">) {
  return addDoc(collection(db, "news"), { ...data, createdAt: serverTimestamp() });
}

export async function deleteNews(id: string) {
  return deleteDoc(doc(db, "news", id));
}

// ─── Timetables ───────────────────────────────────────────────────────────────

export async function getTimetables(): Promise<Timetable[]> {
  const snap = await getDocs(collection(db, "timetables"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Timetable));
}

export async function addTimetable(data: Omit<Timetable, "id">) {
  return addDoc(collection(db, "timetables"), { ...data, updatedAt: serverTimestamp() });
}

export async function updateTimetable(id: string, data: Partial<Timetable>) {
  return updateDoc(doc(db, "timetables", id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteTimetable(id: string) {
  return deleteDoc(doc(db, "timetables", id));
}
