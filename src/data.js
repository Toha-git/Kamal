export const profile = {
  name: 'Md. Kamal Ahmed Sayshob',
  shortName: 'Kamal Ahmed',
  university: 'American International University-Bangladesh',
  department: 'Electrical and Electronic Engineering',
  batch: '2024–2025',
  year: '3rd Year',
  semester: '7th Semester',
  cgpa: '3.09',
  goal: 'Power System Engineer',
  location: 'Dhaka, Bangladesh',
  // Replace these values when the contact details and links are ready.
  email: '',
  phone: '',
  linkedin: '',
  github: '',
  cvPath: '',
  portraitPath: `${import.meta.env.BASE_URL}kamal-portrait.jpg`,
}

export const skillGroups = [
  { title: 'Programming', icon: 'code', items: ['C', 'C++', 'Arduino C'] },
  { title: 'Engineering software', icon: 'terminal', items: ['MATLAB', 'Multisim', 'ETAP', 'Arduino IDE'] },
  { title: 'Core engineering', icon: 'zap', items: ['Circuit Analysis', 'Digital Electronics', 'Analog Electronics', 'Electrical Machines', 'Power Systems'] },
]

export const projects = [
  ['01', 'Soil Detector', 'A hands-on academic project exploring soil detection with electronic components.', ['Electronics', 'Sensors']],
  ['02', 'Automatic Street Light Controller', 'An academic project focused on automatic control of street lighting.', ['Control Systems', 'Electronics']],
  ['03', 'Smart Home Automation System', 'A project exploring automation concepts for a home environment.', ['Automation', 'Electronics']],
  ['04', 'Digital Energy Meter', 'An academic exploration of digital measurement of electrical energy.', ['Measurement', 'Power']],
  ['05', 'Automatic Room Temperature Controller', 'A project focused on monitoring and controlling room temperature.', ['Control Systems', 'Sensors']],
  ['06', 'Wireless Mobile Charger', 'An academic project exploring wireless energy transfer for mobile charging.', ['Electronics', 'Energy']],
  ['07', 'Fire Detection and Alarm System', 'A project exploring fire detection and alarm concepts.', ['Sensors', 'Safety']],
  ['08', 'Smart Solar Tracking System', 'An academic project exploring solar tracking for renewable energy applications.', ['Renewable Energy', 'Control']],
  ['09', 'Automatic Water Level Controller', 'A project focused on automatic water level monitoring and control.', ['Sensors', 'Automation']],
].map(([number, title, description, tags]) => ({ number, title, description, tags }))

export const interests = [
  ['01', 'Electrical power systems', 'Understanding how electrical power networks are designed and operated.'],
  ['02', 'Power generation & distribution', 'Exploring the path from generation to reliable electricity delivery.'],
  ['03', 'Renewable energy', 'Learning about clean energy technologies and their role in the power mix.'],
  ['04', 'Smart grid technology', 'Interested in intelligent, connected and resilient electrical grids.'],
  ['05', 'Sustainable energy solutions', 'Building knowledge around efficient and sustainable energy systems.'],
]
