import type { Profile } from "./engine";

const KEY = "cse_profile_v1";

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function clearProfile() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}

export const DEMO_PROFILE: Profile = {
  name: "Demo Student",
  gpa: 3.72,
  sat: 1380,
  interests: ["Tech", "Startups", "Surfing", "Business"],
  regions: ["California"],
  climate: "Warm",
  setting: "Urban",
  size: "Any",
  major: "Computer Science",
  maxCost: 65000,
};
