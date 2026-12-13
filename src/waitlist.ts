export type WaitlistEntry = {
  name: string;
  email: string;
  organisation: string;
  writes_in: string;
};

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const waitlistOpen = Boolean(url && key);

export async function joinWaitlist(entry: WaitlistEntry) {
  if (!url || !key) throw new Error("The waitlist is not set up.");
  const response = await fetch(`${url}/rest/v1/waitlist`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(entry),
  });
  if (response.ok || response.status === 409) return;
  throw new Error(`Could not join the waitlist (${response.status}).`);
}
