
import { NextRequest, NextResponse } from 'next/server';

function toOrgUrn(id?: string | null) {
  if (!id) return undefined;
  return id.startsWith('urn:li:organization:') ? id : `urn:li:organization:${id}`;
}

async function fetchViaLinkedInAPI() {
  const token = process.env.LINKEDIN_ACCESS_TOKEN as string | undefined;
  const orgUrn = toOrgUrn(process.env.LINKEDIN_ORG_ID || '');
  if (!token || !orgUrn) return null;

  const url = new URL('https://api.linkedin.com/v2/ugcPosts');
  url.searchParams.set('q', 'authors');
  url.searchParams.set('authors', `List(${orgUrn})`);
  url.searchParams.set('sortBy', 'LAST_MODIFIED');
  url.searchParams.set('count', '9');

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      'X-Restli-Protocol-Version': '2.0.0',
    },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`LinkedIn API ${res.status}`);
  const data = await res.json();

  const elements = Array.isArray((data as any)?.elements) ? (data as any).elements : [];
  const mapped = elements.map((el: any) => {
    const id = el?.id;
    const specific = el?.specificContent?.['com.linkedin.ugc.ShareContent'];
    const text = specific?.shareCommentary?.text || '';
    const firstMedia = specific?.media?.[0];
    const image = firstMedia?.thumbnails?.[0]?.url || firstMedia?.originalUrl || null;
    const url = el?.permalink || null;
    const lastModified = el?.lastModified?.time || el?.created?.time;

    return {
      id,
      url,
      title: text?.split('\\n')?.[0]?.slice(0, 120) || 'Publication LinkedIn',
      text,
      image,
      createdAt: lastModified ? new Date(lastModified).toISOString() : null,
    };
  });

  return mapped;
}

async function fetchViaJsonProxy() {
  const feedUrl = process.env.LINKEDIN_FEED_JSON_URL as string | undefined;
  if (!feedUrl) return null;
  const res = await fetch(feedUrl, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Feed JSON ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data)) return [];
  return data;
}

export async function GET(_req: NextRequest) {
  try {
    let posts = await fetchViaLinkedInAPI();
    if (!posts) posts = await fetchViaJsonProxy();

    if (!posts) {
      posts = [
        {
          id: 'demo-1',
          url: 'https://www.linkedin.com/',
          title: 'Bienvenue sur le fil LinkedIn',
          text: 'Connectez votre organisation LinkedIn pour afficher vos publications ici.',
          image: null,
          createdAt: new Date().toISOString(),
        },
      ];
    }

    return NextResponse.json(posts);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Erreur inconnue' }, { status: 500 });
  }
}
