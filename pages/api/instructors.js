export default function handler(req, res) {
  if (req.method === 'GET') {
    const instructors = [
      { id: 'a1', initials: 'A', name: 'Alex Carter', title: 'Senior Software Engineer' },
      { id: 'm2', initials: 'M', name: 'Maria Lopez', title: 'Lead Frontend Developer' },
      { id: 'r3', initials: 'R', name: 'Ravi Singh', title: 'Data & Algorithms Expert' }
    ];
    res.status(200).json(instructors)
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end('Method Not Allowed')
  }
}
