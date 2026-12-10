// ====== EDIT HERE: replace every YOUR_... value with your real link ======
export const links = {
  github: 'https://github.com/User05-G',
  linkedin: 'https://www.linkedin.com/in/pramod-reddy-gejjali-50494b31a/',
  email: 'gejjalipramod2207@gmail.com',
  certificate1: 'D:\\College\\Mini_Projects\\FSD\\pramod-portfolio\\portfolio\\src\\AWS Certified Cloud Practitioner certificate.pdf',
  certificate2: 'D:\\College\\Mini_Projects\\FSD\\pramod-portfolio\\portfolio\\src\\Internship Certificate.pdf',
}
export const isSet = v => Boolean(v) && !v.startsWith('YOUR_')

export const navItems = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Certifications', 'Contact']

export const skills = [
  { group: 'Programming Languages', items: ['Java', 'JavaScript'] },
  { group: 'Frontend Development', items: ['HTML', 'CSS', 'React.js'] },
  { group: 'Backend Development', items: ['Node.js', 'Flask'] },
  { group: 'Database', items: ['MySQL'] },
  { group: 'Cloud and Tools', items: ['AWS', 'Git', 'GitHub'] },
]

export const projects = [
  {
    title: 'MediCare – Hospital Patient Navigation System',
    description:
      'A hospital navigation web application that helps visitors find departments and navigate between hospital locations using BFS and A* search algorithms. It also uses rule-based Default Reasoning to identify suitable departments from user-described symptoms.',
    tech: ['React.js', 'Python', 'Flask', 'BFS', 'A* Algorithm', 'Default Reasoning'],
    github: 'https://github.com/User05-G/Medicare_Navigation_Portal.git',
    live: null, // add a deployment URL here to show a Live Demo button
  },
  {
    title: 'MediTrack – Medicine Expiry Management System',
    description:
      'A web-based application designed to manage medicine inventory and track expiry dates. It helps users monitor medicines, identify expiring stock, and manage inventory efficiently.',
    tech: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/User05-G/Meditrack',
    live: null,
  },
]
