import type { APIRoute, GetStaticPaths } from 'astro';
import { listPhotos, renderHalftone } from '../../lib/halftone';

export const getStaticPaths: GetStaticPaths = async () =>
  (await listPhotos()).map((name) => ({ params: { name } }));

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await renderHalftone(params.name!)), {
    headers: { 'Content-Type': 'image/png' },
  });
