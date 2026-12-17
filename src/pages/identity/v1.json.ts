import type { APIRoute } from "astro";
import identity from "../../data/identity.v1.json";

export const prerender = true;

export const GET: APIRoute = () =>
	new Response(JSON.stringify(identity, null, 2) + "\n", {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});
