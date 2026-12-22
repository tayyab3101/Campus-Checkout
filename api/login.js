// Public classroom demo only.
export default function login(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body || {}
  if (email !== 'student@example.com' || password !== 'Lab123') {
    return res.status(401).json({ error: 'Invalid email or password.' })
  }
  res.json({ token: 'campus-demo' })
}
