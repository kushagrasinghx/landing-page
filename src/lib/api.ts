// Placeholder API layer for form data. Replace API_BASE_URL and the fetch
// calls below once the real backend endpoints are available.
const API_BASE_URL = import.meta.env.PUBLIC_API_BASE_URL ?? 'https://api.hiringforms.com';

export interface FormSummary {
	slug: string;
	title: string;
	description: string;
	updatedAt: string;
}

export interface FormDetail extends FormSummary {
	// TODO: extend with the real field/question schema once the form
	// builder API is defined (e.g. fields, company, location, etc).
	fields: unknown[];
}

/**
 * Fetches every published form so getStaticPaths can pre-render one SEO'd
 * page per form at build time. Returns [] until the real API is wired up.
 */
export async function getAllForms(): Promise<FormSummary[]> {
	// TODO: replace with `await fetch(`${API_BASE_URL}/forms`)` once the
	// forms API exists, e.g.:
	// const res = await fetch(`${API_BASE_URL}/forms`);
	// if (!res.ok) throw new Error(`Failed to fetch forms: ${res.status}`);
	// return res.json();
	console.warn(`[api] getAllForms() is a placeholder — no forms API configured at ${API_BASE_URL} yet.`);
	return [];
}

export async function getFormBySlug(slug: string): Promise<FormDetail | null> {
	// TODO: replace with `await fetch(`${API_BASE_URL}/forms/${slug}`)`.
	console.warn(`[api] getFormBySlug("${slug}") is a placeholder — no forms API configured at ${API_BASE_URL} yet.`);
	return null;
}
