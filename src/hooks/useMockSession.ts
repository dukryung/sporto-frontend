"use client";

import { useCallback, useSyncExternalStore } from "react";

import { mockUser } from "@/lib/mocks";
import type { User } from "@/types";

const STORAGE_KEY = "sporto:mock-session";
const SESSION_CHANGE_EVENT = "sporto:mock-session-change";

function readIsLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(STORAGE_KEY) === "true";
}

function getServerSnapshot(): boolean {
  return false;
}

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(SESSION_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(SESSION_CHANGE_EVENT, onStoreChange);
  };
}

function setIsLoggedIn(value: boolean) {
  window.localStorage.setItem(STORAGE_KEY, String(value));
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

export interface MockSession {
  user: User | null;
  isLoggedIn: boolean;
  login: () => void;
  signup: () => void;
  logout: () => void;
}

/**
 * Mock-only session backed by localStorage — no real backend/auth is
 * involved. Login and signup both just flip the flag and attach the
 * same mock user.
 */
export function useMockSession(): MockSession {
  const isLoggedIn = useSyncExternalStore(subscribe, readIsLoggedIn, getServerSnapshot);

  const login = useCallback(() => setIsLoggedIn(true), []);
  const signup = useCallback(() => setIsLoggedIn(true), []);
  const logout = useCallback(() => setIsLoggedIn(false), []);

  return {
    user: isLoggedIn ? mockUser : null,
    isLoggedIn,
    login,
    signup,
    logout,
  };
}
