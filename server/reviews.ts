import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { LevelCode, ReviewsSummaryResponse, StudentReview } from '../src/types/academy.ts';

interface StoredReview {
  id: string;
  userId: string;
  authorName: string;
  levelCode: LevelCode;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

interface ReviewsStore {
  reviews: StoredReview[];
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const REVIEWS_FILE = path.resolve(DATA_DIR, 'reviews.json');
const MAX_COMMENT_LENGTH = 800;
const MIN_COMMENT_LENGTH = 5;
const MAX_RETURNED_REVIEWS = 60;

function readStore(): ReviewsStore {
  try {
    if (!fs.existsSync(REVIEWS_FILE)) {
      return { reviews: [] };
    }
    const raw = fs.readFileSync(REVIEWS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ReviewsStore>;
    return {
      reviews: Array.isArray(parsed?.reviews) ? parsed.reviews : [],
    };
  } catch {
    return { reviews: [] };
  }
}

function writeStore(state: ReviewsStore): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${REVIEWS_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf8');
  fs.renameSync(tmpFile, REVIEWS_FILE);
}

function sanitizeComment(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, MAX_COMMENT_LENGTH);
}

function sanitizeAuthorName(raw: string): string {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  return cleaned ? cleaned.slice(0, 80) : 'Talaba';
}

export function buildReviewsSummary(studentCount: number, viewerUserId?: string): ReviewsSummaryResponse {
  const store = readStore();
  const sorted = [...store.reviews].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;
  for (const r of sorted) {
    const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[star] += 1;
    sum += star;
  }

  const totalReviews = sorted.length;
  const averageRating = totalReviews > 0 ? Math.round((sum / totalReviews) * 10) / 10 : 0;

  const publicReviews: StudentReview[] = sorted.slice(0, MAX_RETURNED_REVIEWS).map((r) => ({
    id: r.id,
    authorName: r.authorName,
    levelCode: r.levelCode,
    rating: Math.min(5, Math.max(1, Math.round(r.rating))),
    comment: r.comment,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
    ...(viewerUserId && r.userId === viewerUserId ? { isOwn: true } : {}),
  }));

  return {
    studentCount: Math.max(0, Math.floor(studentCount)),
    totalReviews,
    averageRating,
    distribution,
    reviews: publicReviews,
  };
}

export function upsertStudentReview(params: {
  userId: string;
  authorName: string;
  levelCode: LevelCode;
  rating: number;
  comment: string;
}): StudentReview {
  const rating = Math.round(params.rating);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    throw new Error('INVALID_RATING');
  }
  const comment = sanitizeComment(params.comment);
  if (comment.length < MIN_COMMENT_LENGTH) {
    throw new Error('COMMENT_TOO_SHORT');
  }

  const store = readStore();
  const now = new Date().toISOString();
  const authorName = sanitizeAuthorName(params.authorName);
  const existingIdx = store.reviews.findIndex((r) => r.userId === params.userId);

  let saved: StoredReview;
  if (existingIdx >= 0) {
    const prev = store.reviews[existingIdx]!;
    saved = {
      ...prev,
      authorName,
      levelCode: params.levelCode,
      rating,
      comment,
      updatedAt: now,
    };
    store.reviews[existingIdx] = saved;
  } else {
    saved = {
      id: `rev-${crypto.randomUUID()}`,
      userId: params.userId,
      authorName,
      levelCode: params.levelCode,
      rating,
      comment,
      createdAt: now,
      updatedAt: now,
    };
    store.reviews.unshift(saved);
  }

  writeStore(store);

  return {
    id: saved.id,
    authorName: saved.authorName,
    levelCode: saved.levelCode,
    rating: saved.rating,
    comment: saved.comment,
    createdAt: saved.createdAt,
    updatedAt: saved.updatedAt,
    isOwn: true,
  };
}

export function deleteStudentReview(params: {
  reviewId: string;
  requesterId: string;
  isAdmin: boolean;
}): boolean {
  const store = readStore();
  const idx = store.reviews.findIndex((r) => r.id === params.reviewId);
  if (idx < 0) return false;
  const target = store.reviews[idx]!;
  if (target.userId !== params.requesterId && !params.isAdmin) {
    throw new Error('FORBIDDEN');
  }
  store.reviews.splice(idx, 1);
  writeStore(store);
  return true;
}
