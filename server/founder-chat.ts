import crypto from 'node:crypto';
import fs from 'node:fs';
import type { Server as HttpServer } from 'node:http';
import path from 'node:path';
import { WebSocket, WebSocketServer } from 'ws';
import type {
  FounderChatMessage,
  FounderChatThreadSummary,
  UserRole,
} from '../src/types/academy.ts';

export const FOUNDER_EMAIL = 'sabirovadilnoza2005@gmail.com';
export const FOUNDER_DISPLAY_NAME = 'Dilnoza Sabirova';

export function isFounderEmail(email?: string | null): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === FOUNDER_EMAIL.toLowerCase();
}

interface ThreadMeta {
  threadUserId: string;
  studentName: string;
  studentEmail: string;
  updatedAt: string;
}

interface FounderChatStore {
  threads: Record<string, ThreadMeta>;
  messages: FounderChatMessage[];
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const CHAT_FILE = path.resolve(DATA_DIR, 'founder-chat.json');
const MAX_MESSAGE_LENGTH = 2000;
const MAX_MESSAGES_PER_LOAD = 200;

function readStore(): FounderChatStore {
  try {
    if (!fs.existsSync(CHAT_FILE)) {
      return { threads: {}, messages: [] };
    }
    const raw = fs.readFileSync(CHAT_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<FounderChatStore>;
    return {
      threads: parsed && typeof parsed.threads === 'object' && parsed.threads ? parsed.threads : {},
      messages: Array.isArray(parsed?.messages) ? parsed.messages : [],
    };
  } catch {
    return { threads: {}, messages: [] };
  }
}

function writeStore(state: FounderChatStore): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${CHAT_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf8');
  fs.renameSync(tmpFile, CHAT_FILE);
}

function sanitizeMessageBody(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.replace(/\r\n/g, '\n').trim();
  if (!trimmed || trimmed.length > MAX_MESSAGE_LENGTH) return null;
  return trimmed;
}

function sanitizeClientMsgId(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 100) return undefined;
  if (!/^[a-zA-Z0-9._:-]+$/.test(trimmed)) return undefined;
  return trimmed;
}

export function toPublicFounderMessage(msg: FounderChatMessage): FounderChatMessage {
  return msg.senderRole === 'founder' ? { ...msg, senderEmail: '' } : msg;
}

export function getFounderThreadMessages(threadUserId: string): {
  meta: ThreadMeta | null;
  messages: FounderChatMessage[];
} {
  const store = readStore();
  const meta = store.threads[threadUserId] || null;
  const messages = store.messages
    .filter((m) => m.threadUserId === threadUserId)
    .slice(-MAX_MESSAGES_PER_LOAD)
    .map(toPublicFounderMessage);
  return { meta, messages };
}

export function listFounderThreads(): FounderChatThreadSummary[] {
  const store = readStore();
  const grouped = new Map<string, FounderChatMessage[]>();

  for (const msg of store.messages) {
    const arr = grouped.get(msg.threadUserId) || [];
    arr.push(msg);
    grouped.set(msg.threadUserId, arr);
  }

  const summaries: FounderChatThreadSummary[] = [];
  for (const [threadUserId, msgs] of grouped.entries()) {
    if (msgs.length === 0) continue;
    const sorted = [...msgs].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const last = sorted[sorted.length - 1]!;
    const meta = store.threads[threadUserId];
    const firstStudentMsg = sorted.find((m) => m.senderRole === 'student');
    const unreadCount = sorted.filter((m) => m.senderRole === 'student' && !m.readByFounder).length;

    summaries.push({
      threadUserId,
      studentName: meta?.studentName || firstStudentMsg?.senderName || 'Talaba',
      studentEmail: meta?.studentEmail || firstStudentMsg?.senderEmail || '',
      lastMessage: last.body.slice(0, 140),
      lastSenderRole: last.senderRole,
      lastMessageAt: last.createdAt,
      unreadCount,
      totalMessages: sorted.length,
    });
  }

  summaries.sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));
  return summaries;
}

export function getUnreadCountForUser(userId: string, email: string): number {
  const store = readStore();
  if (isFounderEmail(email)) {
    return store.messages.filter((m) => m.senderRole === 'student' && !m.readByFounder).length;
  }
  return store.messages.filter(
    (m) => m.threadUserId === userId && m.senderRole === 'founder' && !m.readByStudent
  ).length;
}

export function appendFounderMessage(params: {
  threadUserId: string;
  senderUserId: string;
  senderRole: 'student' | 'founder';
  senderName: string;
  senderEmail: string;
  body: string;
  clientMsgId?: string;
  studentName?: string;
  studentEmail?: string;
}): { message: FounderChatMessage; duplicate: boolean } {
  const cleanedBody = sanitizeMessageBody(params.body);
  if (!cleanedBody) {
    throw new Error('INVALID_MESSAGE_BODY');
  }
  const cleanClientMsgId = sanitizeClientMsgId(params.clientMsgId);
  const store = readStore();

  if (cleanClientMsgId) {
    const existing = store.messages.find(
      (m) =>
        m.threadUserId === params.threadUserId &&
        m.senderUserId === params.senderUserId &&
        m.clientMsgId === cleanClientMsgId
    );
    if (existing) {
      return { message: existing, duplicate: true };
    }
  }

  const now = new Date().toISOString();
  const existingMeta = store.threads[params.threadUserId];
  const threadStudentName =
    params.senderRole === 'student'
      ? params.senderName
      : params.studentName || existingMeta?.studentName || 'Talaba';
  const threadStudentEmail =
    params.senderRole === 'student'
      ? params.senderEmail
      : params.studentEmail || existingMeta?.studentEmail || '';

  store.threads[params.threadUserId] = {
    threadUserId: params.threadUserId,
    studentName: threadStudentName,
    studentEmail: threadStudentEmail,
    updatedAt: now,
  };

  const message: FounderChatMessage = {
    id: `fmsg_${crypto.randomUUID()}`,
    clientMsgId: cleanClientMsgId,
    threadUserId: params.threadUserId,
    senderUserId: params.senderUserId,
    senderRole: params.senderRole,
    senderName: params.senderRole === 'founder' ? FOUNDER_DISPLAY_NAME : params.senderName,
    senderEmail: params.senderRole === 'founder' ? '' : params.senderEmail,
    body: cleanedBody,
    createdAt: now,
    readByFounder: params.senderRole === 'founder',
    readByStudent: params.senderRole === 'student',
  };

  store.messages.push(message);
  writeStore(store);

  return { message, duplicate: false };
}

export function markFounderThreadRead(
  threadUserId: string,
  reader: 'founder' | 'student'
): { updatedCount: number; readAt: string } {
  const store = readStore();
  let updatedCount = 0;

  for (const msg of store.messages) {
    if (msg.threadUserId !== threadUserId) continue;
    if (reader === 'founder' && msg.senderRole === 'student' && !msg.readByFounder) {
      msg.readByFounder = true;
      updatedCount += 1;
    } else if (reader === 'student' && msg.senderRole === 'founder' && !msg.readByStudent) {
      msg.readByStudent = true;
      updatedCount += 1;
    }
  }

  if (updatedCount > 0) {
    writeStore(store);
  }
  return { updatedCount, readAt: new Date().toISOString() };
}

// ---------- Real-time WebSocket Hub ----------
export interface VerifiedWsUser {
  uid: string;
  role: UserRole;
  email: string;
  fullName: string;
}

type WsTokenResolver = (token: string) => Promise<VerifiedWsUser | null>;

interface ClientEntry {
  ws: WebSocket;
  user: VerifiedWsUser;
  isFounder: boolean;
}

const founderClients = new Set<ClientEntry>();
const studentClients = new Map<string, Set<ClientEntry>>();

function sendJson(ws: WebSocket, payload: unknown): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

function registerClient(entry: ClientEntry): void {
  if (entry.isFounder) {
    founderClients.add(entry);
  }
  const existing = studentClients.get(entry.user.uid) || new Set<ClientEntry>();
  existing.add(entry);
  studentClients.set(entry.user.uid, existing);
}

function unregisterClient(entry: ClientEntry): void {
  founderClients.delete(entry);
  const existing = studentClients.get(entry.user.uid);
  if (existing) {
    existing.delete(entry);
    if (existing.size === 0) {
      studentClients.delete(entry.user.uid);
    }
  }
}

export function broadcastFounderMessage(message: FounderChatMessage): void {
  const payload = { type: 'chat:message', message: toPublicFounderMessage(message) };

  // Deliver strictly to the thread owner's sockets
  const threadSockets = studentClients.get(message.threadUserId);
  if (threadSockets) {
    for (const client of threadSockets) {
      sendJson(client.ws, payload);
    }
  }

  // Deliver strictly to the founder's sockets (sabirovadilnoza2005@gmail.com)
  for (const client of founderClients) {
    if (client.user.uid !== message.threadUserId) {
      sendJson(client.ws, payload);
    }
    sendJson(client.ws, {
      type: 'chat:threads_updated',
      unreadTotal: getUnreadCountForUser(client.user.uid, client.user.email),
    });
  }
}

export function broadcastFounderRead(
  threadUserId: string,
  reader: 'founder' | 'student'
): void {
  const payload = { type: 'chat:read', threadUserId, reader };

  const threadSockets = studentClients.get(threadUserId);
  if (threadSockets) {
    for (const client of threadSockets) {
      sendJson(client.ws, payload);
    }
  }

  for (const client of founderClients) {
    if (client.user.uid !== threadUserId) {
      sendJson(client.ws, payload);
    }
    sendJson(client.ws, {
      type: 'chat:threads_updated',
      unreadTotal: getUnreadCountForUser(client.user.uid, client.user.email),
    });
  }
}

export function attachFounderChatWs(
  httpServer: HttpServer,
  resolveUserByToken: WsTokenResolver
): WebSocketServer {
  const wss = new WebSocketServer({
    server: httpServer,
    path: '/ws/founder-chat',
    maxPayload: 16 * 1024,
  });

  wss.on('connection', (ws) => {
    let authedEntry: ClientEntry | null = null;
    let authInFlight = false;

    const authTimer = setTimeout(() => {
      if (!authedEntry && ws.readyState === WebSocket.OPEN) {
        sendJson(ws, { type: 'chat:error', error: 'Avtorizatsiya muddati tugadi.' });
        ws.close(4401, 'Auth timeout');
      }
    }, 8000);

    ws.on('message', async (rawData) => {
      let data: Record<string, unknown>;
      try {
        data = JSON.parse(String(rawData)) as Record<string, unknown>;
      } catch {
        sendJson(ws, { type: 'chat:error', error: 'Notoʻgʻri xabar formati.' });
        return;
      }

      if (data.type === 'ping') {
        sendJson(ws, { type: 'pong' });
        return;
      }

      // First frame MUST authenticate via Bearer token verified strictly on the server
      if (!authedEntry) {
        if (data.type !== 'auth' || typeof data.token !== 'string' || !data.token.trim()) {
          sendJson(ws, { type: 'chat:error', error: 'Iltimos, avval tizimga kiring.' });
          ws.close(4401, 'Auth required');
          return;
        }
        if (authInFlight) return;
        authInFlight = true;
        try {
          const verified = await resolveUserByToken(data.token.trim());
          if (!verified) {
            sendJson(ws, { type: 'chat:error', error: 'Sessiya yaroqsiz.' });
            ws.close(4401, 'Invalid token');
            return;
          }
          clearTimeout(authTimer);
          authedEntry = {
            ws,
            user: verified,
            isFounder: isFounderEmail(verified.email),
          };
          registerClient(authedEntry);
          sendJson(ws, {
            type: 'auth:ok',
            isFounder: authedEntry.isFounder,
            unreadCount: getUnreadCountForUser(verified.uid, verified.email),
          });
        } catch {
          sendJson(ws, { type: 'chat:error', error: 'Avtorizatsiya xatosi.' });
          ws.close(4401, 'Auth error');
        } finally {
          authInFlight = false;
        }
        return;
      }

      // Authenticated events
      if (data.type === 'chat:send') {
        const body = sanitizeMessageBody(data.body);
        if (!body) {
          sendJson(ws, {
            type: 'chat:error',
            error: `Xabar boʻsh boʻlmasligi va ${MAX_MESSAGE_LENGTH} belgidan oshmasligi kerak.`,
          });
          return;
        }
        const clientMsgId = sanitizeClientMsgId(data.clientMsgId);

        if (authedEntry.isFounder && typeof data.threadUserId === 'string' && data.threadUserId.trim()) {
          const targetThreadId = data.threadUserId.trim();
          const result = appendFounderMessage({
            threadUserId: targetThreadId,
            senderUserId: authedEntry.user.uid,
            senderRole: 'founder',
            senderName: FOUNDER_DISPLAY_NAME,
            senderEmail: authedEntry.user.email,
            body,
            clientMsgId,
          });
          if (!result.duplicate) {
            broadcastFounderMessage(result.message);
          } else {
            sendJson(ws, { type: 'chat:message', message: result.message });
          }
          return;
        }

        // Non-founders may NEVER write into another user's thread
        if (
          !authedEntry.isFounder &&
          typeof data.threadUserId === 'string' &&
          data.threadUserId.trim() &&
          data.threadUserId.trim() !== authedEntry.user.uid
        ) {
          sendJson(ws, {
            type: 'chat:error',
            error: 'Boshqa foydalanuvchi suhbatiga yozish taqiqlangan.',
          });
          return;
        }

        const result = appendFounderMessage({
          threadUserId: authedEntry.user.uid,
          senderUserId: authedEntry.user.uid,
          senderRole: 'student',
          senderName: authedEntry.user.fullName || authedEntry.user.email,
          senderEmail: authedEntry.user.email,
          body,
          clientMsgId,
        });
        if (!result.duplicate) {
          broadcastFounderMessage(result.message);
        } else {
          sendJson(ws, { type: 'chat:message', message: result.message });
        }
        return;
      }

      if (data.type === 'chat:read') {
        if (authedEntry.isFounder && typeof data.threadUserId === 'string' && data.threadUserId.trim()) {
          const targetId = data.threadUserId.trim();
          const res = markFounderThreadRead(targetId, 'founder');
          if (res.updatedCount > 0) broadcastFounderRead(targetId, 'founder');
          return;
        }
        const res = markFounderThreadRead(authedEntry.user.uid, 'student');
        if (res.updatedCount > 0) broadcastFounderRead(authedEntry.user.uid, 'student');
      }
    });

    ws.on('close', () => {
      clearTimeout(authTimer);
      if (authedEntry) {
        unregisterClient(authedEntry);
      }
    });

    ws.on('error', () => {
      clearTimeout(authTimer);
      if (authedEntry) {
        unregisterClient(authedEntry);
      }
    });
  });

  return wss;
}
