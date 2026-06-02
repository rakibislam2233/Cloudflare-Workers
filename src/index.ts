export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		if (request.method === 'GET') {
			return new Response('Welcome to the world of Cloudflare Workers!');
		}
		if (request.method === 'POST') {
			const data = await request.json();
			return new Response(`You sent: ${JSON.stringify(data)}`);
		}
		return new Response('Method not allowed', { status: 405 });
	},
} satisfies ExportedHandler<Env>;

declare const Response: any;
