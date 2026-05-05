export default function handler(req, res) {
  if (req.method === 'GET') {
    const courses = [
      { id: 1, title: 'Intro to Python', description: 'Learn Python fundamentals and build simple data-driven projects.' },
      { id: 2, title: 'JavaScript Essentials', description: 'Master the core of web development with modern JS concepts.' },
      { id: 3, title: 'Full-Stack Web Dev', description: 'From frontend to backend, build a complete web app.' }
    ];
    res.status(200).json(courses)
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end('Method Not Allowed')
  }
}
