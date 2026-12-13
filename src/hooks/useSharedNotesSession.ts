import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CommunityNote,
  CommunityNoteCategory,
  SubjectId,
} from '../types/curriculum';

const SESSION_ID_KEY = 'balbharati_std9_peer_session_id_v1';
const PEER_NAME_KEY = 'balbharati_std9_peer_name_v1';

export type WsConnectionStatus = 'connecting' | 'connected' | 'offline';

function getOrCreateSessionId(): string {
  try {
    const existing = window.localStorage.getItem(SESSION_ID_KEY);
    if (existing && existing.length >= 6) return existing;
    const created = `stu-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;
    window.localStorage.setItem(SESSION_ID_KEY, created);
    return created;
  } catch {
    return `stu-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function getInitialPeerName(): string {
  try {
    const saved = window.localStorage.getItem(PEER_NAME_KEY);
    if (saved && saved.trim()) return saved.trim().slice(0, 48);
  } catch {
    // Ignore storage read errors
  }
  return 'Std IX Student';
}

export interface PublishCommunityNotePayload {
  subjectId: SubjectId;
  chapterId: string;
  title: string;
  category: CommunityNoteCategory;
  content: string;
  keyTakeaways: string[];
}

export function useSharedNotesSession(activeChapterId: string | null) {
  const [sessionId] = useState<string>(getOrCreateSessionId);
  const [peerName, setPeerNameState] = useState<string>(getInitialPeerName);
  const [notes, setNotes] = useState<CommunityNote[]>([]);
  const [activeRooms, setActiveRooms] = useState<Record<string, number>>({});
  const [wsStatus, setWsStatus] = useState<WsConnectionStatus>('connecting');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const activeChapterRef = useRef<string | null>(activeChapterId);
  const peerNameRef = useRef<string>(peerName);

  activeChapterRef.current = activeChapterId;
  peerNameRef.current = peerName;

  const updatePeerName = useCallback((nextName: string) => {
    const trimmed = nextName.trim().slice(0, 48) || 'Std IX Student';
    setPeerNameState(trimmed);
    try {
      window.localStorage.setItem(PEER_NAME_KEY, trimmed);
    } catch {
      // Ignore storage write errors
    }
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({
          type: 'room:join',
          chapterId: activeChapterRef.current,
          peerName: trimmed,
        })
      );
    }
  }, []);

  // Initial REST fetch so community notes & counts appear immediately
  useEffect(() => {
    let cancelled = false;
    async function loadInitial() {
      try {
        const res = await fetch('/api/community-notes');
        if (!res.ok) throw new Error('Could not load community notes.');
        const data = (await res.json()) as {
          notes?: CommunityNote[];
          activeRooms?: Record<string, number>;
        };
        if (cancelled) return;
        if (Array.isArray(data.notes)) {
          setNotes(data.notes);
        }
        if (data.activeRooms && typeof data.activeRooms === 'object') {
          setActiveRooms(data.activeRooms);
        }
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to reach shared notes server.'
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    loadInitial();
    return () => {
      cancelled = true;
    };
  }, []);

  // Persistent WebSocket connection with automatic reconnect and idempotent handlers
  useEffect(() => {
    let disposed = false;
    let reconnectTimer: number | null = null;
    let attempt = 0;

    function connect() {
      if (disposed) return;
      setWsStatus('connecting');

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const socket = new WebSocket(
        `${protocol}//${window.location.host}/ws/shared-notes`
      );
      wsRef.current = socket;

      socket.onopen = () => {
        if (disposed) {
          socket.close();
          return;
        }
        attempt = 0;
        setWsStatus('connected');
        setError(null);
        socket.send(
          JSON.stringify({
            type: 'room:join',
            chapterId: activeChapterRef.current,
            peerName: peerNameRef.current,
          })
        );
      };

      socket.onmessage = (event) => {
        try {
          const msg = JSON.parse(String(event.data)) as {
            type?: string;
            notes?: CommunityNote[];
            note?: CommunityNote;
            deletedId?: string;
            activeRooms?: Record<string, number>;
          };

          if (msg.type === 'init') {
            if (Array.isArray(msg.notes)) {
              setNotes(msg.notes);
              setIsLoading(false);
            }
            if (msg.activeRooms) {
              setActiveRooms(msg.activeRooms);
            }
          } else if (msg.type === 'presence:updated' && msg.activeRooms) {
            setActiveRooms(msg.activeRooms);
          } else if (msg.type === 'note:created' && msg.note) {
            const incoming = msg.note;
            setNotes((prev) => {
              if (prev.some((n) => n.id === incoming.id)) return prev;
              return [incoming, ...prev];
            });
          } else if (msg.type === 'note:updated' && msg.note) {
            const updated = msg.note;
            setNotes((prev) =>
              prev.map((n) => (n.id === updated.id ? updated : n))
            );
          } else if (msg.type === 'note:deleted' && msg.deletedId) {
            const targetId = msg.deletedId;
            setNotes((prev) => prev.filter((n) => n.id !== targetId));
          }
        } catch {
          // Ignore malformed payloads
        }
      };

      socket.onclose = () => {
        if (wsRef.current === socket) {
          wsRef.current = null;
        }
        if (disposed) return;
        setWsStatus('offline');
        const delayMs = Math.min(10000, 1200 * Math.pow(1.6, attempt));
        attempt += 1;
        reconnectTimer = window.setTimeout(connect, delayMs);
      };

      socket.onerror = () => {
        // Browser will trigger onclose right after onerror
      };
    }

    connect();

    return () => {
      disposed = true;
      if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer);
      }
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);

  // Re-join room whenever active chapter changes
  useEffect(() => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({
          type: 'room:join',
          chapterId: activeChapterId,
          peerName: peerNameRef.current,
        })
      );
    }
  }, [activeChapterId]);

  const countsByChapter = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const note of notes) {
      counts[note.chapterId] = (counts[note.chapterId] ?? 0) + 1;
    }
    return counts;
  }, [notes]);

  const countsBySubject = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const note of notes) {
      counts[note.subjectId] = (counts[note.subjectId] ?? 0) + 1;
    }
    return counts;
  }, [notes]);

  const publishNote = useCallback(
    async (
      payload: PublishCommunityNotePayload
    ): Promise<{ note?: CommunityNote; error?: string }> => {
      try {
        const res = await fetch('/api/community-notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            authorName: peerNameRef.current,
            authorSessionId: sessionId,
          }),
        });
        const data = (await res.json()) as {
          note?: CommunityNote;
          error?: string;
        };
        if (!res.ok || !data.note) {
          return { error: data.error ?? 'Failed to publish community note.' };
        }
        const created = data.note;
        setNotes((prev) =>
          prev.some((n) => n.id === created.id) ? prev : [created, ...prev]
        );
        return { note: created };
      } catch {
        return { error: 'Network error while publishing community note.' };
      }
    },
    [sessionId]
  );

  const toggleUpvote = useCallback(
    async (noteId: string) => {
      // Optimistic update with server reconciliation
      setNotes((prev) =>
        prev.map((n) => {
          if (n.id !== noteId) return n;
          const has = n.upvotedBy.includes(sessionId);
          return {
            ...n,
            upvotedBy: has
              ? n.upvotedBy.filter((id) => id !== sessionId)
              : [...n.upvotedBy, sessionId],
          };
        })
      );

      try {
        const res = await fetch(`/api/community-notes/${noteId}/toggle-upvote`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });
        if (!res.ok) throw new Error('Upvote failed');
        const data = (await res.json()) as { note?: CommunityNote };
        if (data.note) {
          const confirmed = data.note;
          setNotes((prev) =>
            prev.map((n) => (n.id === confirmed.id ? confirmed : n))
          );
        }
      } catch {
        // Re-sync from server on failure
        const res = await fetch('/api/community-notes').catch(() => null);
        if (res?.ok) {
          const data = (await res.json()) as { notes?: CommunityNote[] };
          if (Array.isArray(data.notes)) setNotes(data.notes);
        }
      }
    },
    [sessionId]
  );

  const deleteNote = useCallback(
    async (noteId: string): Promise<{ error?: string }> => {
      try {
        const res = await fetch(`/api/community-notes/${noteId}`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });
        const data = (await res.json()) as {
          deletedId?: string;
          error?: string;
        };
        if (!res.ok) {
          return { error: data.error ?? 'Could not remove note.' };
        }
        setNotes((prev) => prev.filter((n) => n.id !== noteId));
        return {};
      } catch {
        return { error: 'Network error while deleting community note.' };
      }
    },
    [sessionId]
  );

  return {
    sessionId,
    peerName,
    updatePeerName,
    notes,
    countsByChapter,
    countsBySubject,
    activeRooms,
    wsStatus,
    isLoading,
    error,
    publishNote,
    toggleUpvote,
    deleteNote,
  };
}
