import sgMail from "@sendgrid/mail";
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function POST(req) {
  const { email } = await req.json();
  if (!email) return new Response(JSON.stringify({ error: "Email is required" }), { status: 400 });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return new Response(JSON.stringify({ error: "Invalid email address" }), { status: 400 });

  const token = Math.random().toString(36).substr(2, 10);
  const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const resetLink = `${origin}/reset?token=${token}`;

  const msg = {
    to: email,
    from: process.env.SENDGRID_FROM_EMAIL,
    subject: "Password Reset",
    text: `Click the link to reset your password: ${resetLink}`,
    html: `<p>Click the link to reset your password: <a href="${resetLink}">${resetLink}</a></p>`,
  };

  await sgMail.send(msg);

  return new Response(JSON.stringify({ message: "Reset link sent to your email", token }), { status: 200 });
}
