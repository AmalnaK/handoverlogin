export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: "Email and password are required" }),
        { status: 400 }
      );
    }

    return new Response(null, { status: 200 });
  } catch {
    return new Response(
      JSON.stringify({ error: "Server error. Try again later." }),
      { status: 500 }
    );
  }
}
