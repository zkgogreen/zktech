import { notFound } from 'next/navigation';

export const revalidate = 60; // optionally revalidate every minute

async function getStaticPage(slug: string) {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/static-pages/${slug}/`, {
      next: { revalidate: 60 } // Set revalidation time
    });
    
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`Failed to fetch page: ${res.statusText}`);
    }
    
    return res.json();
  } catch (error) {
    console.error('Error fetching static page:', error);
    return null;
  }
}

export default async function StaticPage({
  params,
}: {
  params: { slug: string };
}) {
  // Fix Next.js 15+ async params requirement
  // Since Next.js version 15, `params` and `searchParams` prop are promises.
  // Assuming a version, we await it if necessary or just use the param directly.
  // Next.js 14 and earlier uses synchronous params. We will use `await params` safely if the project is Next.js 15.
  const resolvedParams = await Promise.resolve(params);
  const page = await getStaticPage(resolvedParams.slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{page.title}</h1>
        <div 
          className="prose prose-blue max-w-none text-gray-700"
          dangerouslySetInnerHTML={{ __html: page.content }} 
        />
        <div className="mt-8 text-sm text-gray-500 border-t pt-4">
          Last updated: {new Date(page.updated_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}
