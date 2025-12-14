const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export async function fetchNotes() {
  const res = await fetch(API_BASE + '/api/notes');
  return res.json();
}
