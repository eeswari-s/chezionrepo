import {
  Code, Server, Network, MonitorCog, CloudCog,
  HeartPulse, ShoppingCart, Landmark, GraduationCap, Factory, Truck, Rocket, Building2,
  Search, PenTool, Code as CodeIcon, ShieldCheck, Rocket as Launch, Headphones,
  Target, Eye, Gem, Handshake, Sparkles, Users, Zap, Lock,
} from 'lucide-react'

export const company = {
  name: 'Chezion Technologies & Services Pvt Ltd',
  short: 'Chezion',
  tagline: 'Technology that works smarter for your business',
  address: 'No. 3341, TNHB, 146th Street, Avadi, Chennai - 600054',
  phones: ['+91 97501 12326', '+91 94444 37326'],
  email: 'info@cheziontech.com',
  linkedin: 'https://www.linkedin.com/in/chezion-technologies-undefined-b450b6452/',
  mapQuery: '13.1135139,80.1022618',
  mapLink: 'https://maps.app.goo.gl/L5NZLjDofqFaqMYo9',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services', to: '/services',
    children: [
      { label: 'Server Support & Management', to: '/services#server-support' },
      { label: 'Networking Solutions & Support', to: '/services#networking' },
      { label: 'IT Infrastructure & Technical Support', to: '/services#it-infrastructure' },
      { label: 'Cybersecurity & Network Security', to: '/services#cybersecurity' },
      { label: 'Cloud & Data Center Services', to: '/services#cloud-datacenter' },
      { label: 'Software & Digital Solutions', to: '/services#software-digital' },
    ],
  },
  { label: 'Industries', to: '/industries' },
  { label: 'Technologies', to: '/technologies' },
  { label: 'Process', to: '/process' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export const servicesIntro = 'Reliable IT infrastructure, server management, and networking solutions to keep your business connected, secure, and running efficiently.'

export const services = [
  {
    id: 'server-support', banner: '/images/banners/server-support.png', icon: Server, image: '/images/services/server.png', title: 'Server Support & Management',
    short: 'Reliable server support with minimal downtime.',
    desc: 'We provide reliable server support and management to ensure your business systems operate smoothly, securely, and efficiently with minimal downtime.',
    points: [
      'Server installation, configuration, and maintenance',
      'Windows Server and Linux server support',
      'Active Directory and domain management',
      'File server and print server configuration',
      'Server monitoring, troubleshooting, and optimization',
      'Backup, recovery, and disaster recovery solutions',
      'Virtualization support — VMware, Hyper-V',
    ],
  },
  {
    id: 'networking', banner: '/images/banners/networking.png', icon: Network, image: '/images/services/networking.png', title: 'Networking Solutions & Support',
    short: 'Dependable networks that keep your business connected.',
    desc: 'We deliver dependable networking solutions that keep your business connected, enabling seamless communication, efficient connectivity, and smooth day-to-day operations.',
    points: [
      'LAN and WAN setup and maintenance',
      'Network design and implementation',
      'Router, switch, and firewall configuration',
      'Wi-Fi and wireless network deployment',
      'VPN setup and remote access solutions',
      'Network troubleshooting and performance optimization',
      'Structured cabling and network rack setup',
    ],
  },
  {
    id: 'it-infrastructure', banner: '/images/banners/it-infrastructure.png', icon: MonitorCog, image: '/images/services/infrastructure.png', title: 'IT Infrastructure & Technical Support',
    short: 'Professional technical support for uninterrupted operations.',
    desc: 'We help businesses maintain their IT infrastructure through professional technical support, ensuring reliable systems and uninterrupted business operations.',
    points: [
      'Desktop and laptop troubleshooting',
      'Hardware installation and maintenance',
      'IT helpdesk and remote support',
      'Office IT infrastructure setup',
      'System upgrades and migration',
      'IT asset and inventory management',
    ],
  },
  {
    id: 'cybersecurity', banner: '/images/banners/cybersecurity.png', icon: ShieldCheck, image: '/images/services/cybersecurity.png', title: 'Cybersecurity & Network Security',
    short: 'Protect your systems, networks and data.',
    desc: 'We help protect business systems and networks through security solutions that safeguard data, reduce risks, and support secure IT operations.',
    points: [
      'Firewall and endpoint security configuration',
      'Network access control',
      'Antivirus and endpoint protection management',
      'Security updates and patch management',
      'Network vulnerability assessment',
      'Data protection and access management',
    ],
  },
  {
    id: 'cloud-datacenter', banner: '/images/banners/cloud-datacenter.png', icon: CloudCog, image: '/images/services/cloud.png', title: 'Cloud & Data Center Services',
    short: 'Flexible cloud and infrastructure for growth.',
    desc: 'We provide cloud and infrastructure services that help businesses manage their IT resources efficiently, improve flexibility, and support business growth.',
    points: [
      'Cloud server deployment and management',
      'Cloud migration and configuration',
      'Hybrid cloud infrastructure',
      'Cloud backup and storage solutions',
      'Data center setup and maintenance',
      'Infrastructure monitoring',
    ],
  },
  {
    id: 'software-digital', banner: '/images/banners/software-digital.png', icon: Code, image: '/images/services/software.png', title: 'Software & Digital Solutions',
    short: 'Custom software that simplifies business processes.',
    desc: 'We develop customized software and digital solutions that simplify business processes, improve productivity, and support digital transformation.',
    points: [
      'Website development',
      'Web and mobile application development',
      'Custom software development',
      'SaaS product development',
      'AI and business automation',
    ],
  },
]

export const industries = [
  { icon: HeartPulse, title: 'Healthcare', desc: 'Secure networks, reliable servers and data protection for clinics and hospitals.' },
  { icon: ShoppingCart, title: 'Retail & E-commerce', desc: 'Store networks, system support, cloud backup and e-commerce websites.' },
  { icon: Landmark, title: 'Banking & Finance', desc: 'Security-first infrastructure with access control and data protection.' },
  { icon: GraduationCap, title: 'Education', desc: 'Campus Wi-Fi, computer lab setup, IT support and learning platforms.' },
  { icon: Factory, title: 'Manufacturing', desc: 'Plant networks, server uptime and IT asset and inventory management.' },
  { icon: Truck, title: 'Logistics', desc: 'Connected offices and warehouses with VPN and cloud-based systems.' },
  { icon: Building2, title: 'Real Estate', desc: 'Office IT setup, business software and property websites.' },
  { icon: Rocket, title: 'Startups & SMEs', desc: 'Complete office IT, cloud and software foundations from day one.' },
]

export const techGroups = [
  { title: 'Servers & Virtualization', items: ['Windows Server', 'Linux', 'Active Directory', 'VMware', 'Hyper-V', 'Backup & DR'] },
  { title: 'Networking', items: ['LAN / WAN', 'Routers & Switches', 'Wi-Fi', 'VPN', 'Structured Cabling', 'Network Racks'] },
  { title: 'Security', items: ['Firewalls', 'Endpoint Protection', 'Antivirus', 'Patch Management', 'Access Control', 'Vulnerability Assessment'] },
  { title: 'Cloud & Data Center', items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Hybrid Cloud', 'Cloud Backup', 'Monitoring'] },
  { title: 'Software Development', items: ['React', 'Next.js', 'Node.js', 'Python', '.NET', 'Flutter'] },
  { title: 'Databases', items: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Redis'] },
]

export const allTech = techGroups.flatMap(g => g.items)

export const processSteps = [
  { icon: Search, title: 'Discover', desc: 'We listen first: your goals, users, challenges and constraints.' },
  { icon: PenTool, title: 'Plan & Design', desc: 'A clear roadmap, architecture and UI/UX designed around your needs.' },
  { icon: CodeIcon, title: 'Develop', desc: 'Agile sprints with regular demos so you see progress every step.' },
  { icon: ShieldCheck, title: 'Test & Assure', desc: 'Rigorous quality checks for performance, security and usability.' },
  { icon: Launch, title: 'Deploy', desc: 'Smooth go-live on reliable, scalable infrastructure.' },
  { icon: Headphones, title: 'Support & Grow', desc: 'Ongoing maintenance, improvements and long-term partnership.' },
]

export const values = [
  { icon: Sparkles, title: 'Innovation', desc: 'Modern, forward-looking solutions that keep you ahead.' },
  { icon: Gem, title: 'Quality', desc: 'Reliable, well-engineered work you can depend on.' },
  { icon: Users, title: 'Customer First', desc: 'Every business is unique, so we tailor solutions to yours.' },
  { icon: Handshake, title: 'Partnership', desc: 'Long-term relationships built on trust and results.' },
]

export const whyUs = [
  { icon: Target, title: 'Tailored Solutions', desc: 'No one-size-fits-all. We build around your specific objectives.' },
  { icon: Zap, title: 'Efficiency Driven', desc: 'Technology that simplifies operations and saves time.' },
  { icon: Lock, title: 'Secure & Reliable', desc: 'Security and stability built in from day one.' },
  { icon: Handshake, title: 'Long-term Partner', desc: 'We stay with you beyond launch as your business grows.' },
]

export const mission = {
  mission: { icon: Target, title: 'Our Mission', text: 'To deliver customised, reliable technology solutions that simplify business operations, improve efficiency and create lasting value for our clients.' },
  vision: { icon: Eye, title: 'Our Vision', text: 'To be a trusted technology partner that empowers businesses of every size to embrace digital transformation with confidence.' },
}

export const faqCategories = ['General', 'Services', 'Support', 'Getting Started']

export const faqs = [
  // General
  { c: 'General', q: 'Who is Chezion Technologies?', a: 'Chezion Technologies & Services Private Limited is an emerging IT solutions and technology services company based in Avadi, Chennai. We help businesses grow through innovative, reliable and technology-driven solutions.' },
  { c: 'General', q: 'What services does Chezion Technologies offer?', a: 'We offer server support and management, networking solutions and support, IT infrastructure and technical support, cybersecurity and network security, cloud and data center services, and software and digital solutions.' },
  { c: 'General', q: 'Do you work with small businesses and startups?', a: 'Yes. We work with startups, SMEs and established businesses, and tailor every solution to the size, budget and goals of the business.' },
  { c: 'General', q: 'Which industries do you serve?', a: 'We support businesses across healthcare, retail, finance, education, manufacturing, logistics, real estate and more. Our solutions are adapted to the needs of each industry.' },
  // Services
  { c: 'Services', q: 'Do you support both Windows and Linux servers?', a: 'Yes. We provide installation, configuration, maintenance and monitoring for Windows Server and Linux servers, including Active Directory, file and print servers, and virtualization with VMware and Hyper-V.' },
  { c: 'Services', q: 'Can you set up a complete office network?', a: 'Yes. We handle network design, LAN and WAN setup, router, switch and firewall configuration, Wi-Fi deployment, VPN, structured cabling and network rack setup.' },
  { c: 'Services', q: 'How do you help protect our business from cyber threats?', a: 'We configure firewalls and endpoint security, manage antivirus and endpoint protection, apply security updates and patches, set up network access control, and carry out network vulnerability assessments.' },
  { c: 'Services', q: 'Can you help us move to the cloud?', a: 'Yes. We provide cloud server deployment, cloud migration and configuration, hybrid cloud infrastructure, cloud backup and storage, and infrastructure monitoring.' },
  { c: 'Services', q: 'Do you also build websites and software?', a: 'Yes. We develop websites, web and mobile applications, custom software, SaaS products, and AI and business automation solutions.' },
  // Support
  { c: 'Support', q: 'Do you provide remote IT support?', a: 'Yes. Our IT helpdesk provides remote support to resolve many issues quickly, along with on-site support for hardware and infrastructure work.' },
  { c: 'Support', q: 'Do you offer backup and disaster recovery?', a: 'Yes. We set up backup, recovery and disaster recovery solutions so your data is protected and your business can recover quickly from failures.' },
  { c: 'Support', q: 'Do you provide support after a project is completed?', a: 'Yes. We provide ongoing maintenance, monitoring, updates and improvements so your systems keep performing as your business grows.' },
  // Getting started
  { c: 'Getting Started', q: 'How do I get started with Chezion?', a: 'Reach out through our contact page, email or phone. We will set up a discussion to understand your needs and recommend the best approach.' },
  { c: 'Getting Started', q: 'How long does a typical project take?', a: 'It depends on scope. Network or server setups can often be completed in days, while websites and custom software take weeks to months. We share a clear timeline after understanding your requirements.' },
  { c: 'Getting Started', q: 'Can you assess our existing IT setup first?', a: 'Yes. We can review your current servers, network, security and systems, identify gaps, and recommend practical improvements before any work begins.' },
]

export const teamMessage = {
  title: 'Message from Our Team',
  intro: 'At Chezion Technologies & Services, we believe that strong technical expertise, teamwork, and a commitment to quality are the foundation of reliable IT solutions.',
  paragraphs: [
    'Our team brings a practical, problem-solving approach to every project, with expertise across server infrastructure, networking, system administration, IT support, and modern technology solutions. We focus on understanding each business’s technical requirements and delivering solutions that are secure, efficient, and dependable.',
    'We work together to simplify complex IT challenges, maintain reliable operations, and help businesses make the most of technology. Every solution we deliver reflects our shared commitment to quality, continuous learning, and customer satisfaction.',
  ],
  closing: 'Together, we are committed to building reliable technology that businesses can trust.',
  expertise: ['Server Infrastructure', 'Networking', 'System Administration', 'IT Support', 'Modern Technology Solutions'],
}
