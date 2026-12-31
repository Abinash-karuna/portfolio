import { Component } from '@angular/core';

interface PortfolioLink {
  label: string;
  href: string;
}

interface PortfolioImage {
  alt: string;
  src: string;
  title: string;
}

interface PortfolioProject {
  category: string;
  description: string;
  tags: string[];
  title: string;
}

interface TimelineEntry {
  category: string;
  organization: string;
  period: string;
  result?: string;
  summary?: string;
  title: string;
}

interface Certification {
  details: string[];
  issuer: string;
  title: string;
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
})
export class PortfolioPage {
  protected menuOpen = false;
  protected readonly year = new Date().getFullYear();
  protected readonly portfolioLetters = [...'PORTFOLIO'];

  protected readonly navigation = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Publication', id: 'publication' },
    { label: 'Contact', id: 'contact' },
  ];

  protected readonly careerHighlights = [
    { value: '100+', label: 'Quality issues resolved' },
    { value: 'Full-stack', label: 'Angular · Java · GCP' },
    { value: 'Building', label: 'Useful and reliable software' },
  ];

  protected readonly socialLinks: PortfolioLink[] = [
    { label: 'GitHub', href: 'https://github.com/Abinash-karuna' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abinash-k-618750227/',
    },
  ];

  protected readonly skillGroups = [
    {
      title: 'Languages',
      items: ['Java', 'Python', 'C', 'TypeScript', 'SQL'],
      icon: '01',
    },
    {
      title: 'Frontend',
      items: ['Angular', 'HTML', 'CSS'],
      icon: '02',
    },
    {
      title: 'Backend & data',
      items: ['Spring Boot', 'REST APIs', 'PostgreSQL'],
      icon: '03',
    },
    {
      title: 'Cloud, testing & tools',
      items: [
        'GCP',
        'Cloud Run',
        'Cloud Build',
        'Artifact Registry',
        'JUnit',
        'JMeter',
        'SonarQube',
        'Git',
        'GitHub',
        'VS Code',
        'Postman',
      ],
      icon: '04',
    },
    {
      title: 'Additional knowledge',
      items: [
        'Data Structures & Algorithms',
        'IoT',
        'Machine Learning',
        'Computer Vision',
        'OpenCV',
        'Sensors & actuators',
        'Web development',
      ],
      icon: '05',
    },
    {
      title: 'Other tools',
      items: ['PyCharm', 'Arduino Uno', 'Visual Studio', 'Excel'],
      icon: '06',
    },
  ];

  protected readonly timeline: TimelineEntry[] = [
    {
      period: 'Present',
      category: 'CURRENT ROLE',
      title: 'Junior Engineer',
      organization: 'Ford Motor Company',
      summary:
        'Full-stack development with Angular, Java, Spring Boot, PostgreSQL, and Google Cloud Platform.',
    },
    {
      period: 'INTERNSHIP',
      category: 'EXPERIENCE',
      title: 'Internship',
      organization: 'CodeSoft',
    },
    {
      period: 'INTERNSHIP',
      category: 'EXPERIENCE',
      title: 'Internship',
      organization: 'Zwilling Kitchen',
    },
    {
      period: '2021–2025',
      category: 'DEGREE',
      title: 'B.E. Electronics and Communication Engineering',
      organization: 'R.M.K. Engineering College',
      result: 'CGPA 8.42',
    },
  ];

  protected readonly responsibilities = [
    'Contribute to application development using Angular, TypeScript, Java, Spring Boot, PostgreSQL, and Google Cloud Platform.',
    'Resolve 100+ issues identified through SonarQube and API conformance scans, supporting code quality and standards.',
    'Write JUnit test cases for backend testing and JMeter test cases for performance testing.',
    'Validate REST API conformance, application functionality, and reliability.',
  ];

  protected readonly projects: PortfolioProject[] = [
    {
      category: '01 / ASSISTIVE TECHNOLOGY',
      title: 'AI Assistive System for Visually Impaired People',
      description:
        'Developed an AI-based assistive system using ESP32-CAM, object detection, OCR, and text-to-speech to make visual information accessible through audio.',
      tags: ['ESP32-CAM', 'Object Detection', 'OCR', 'Text-to-Speech'],
    },
    {
      category: '02 / FULL-STACK DEVELOPMENT',
      title: 'Wallet Application',
      description:
        'Developed a full-stack wallet application with a Spring Boot backend and PostgreSQL database.',
      tags: ['Spring Boot', 'PostgreSQL'],
    },
    {
      category: '03 / INTERNET OF THINGS',
      title: 'Smart Light Control Using Hand Gestures',
      description:
        'Built a hand-gesture-controlled lighting project combining gesture input with smart light control.',
      tags: ['Gesture Recognition', 'IoT'],
    },
    {
      category: '04 / COMPUTER VISION',
      title: 'Animal Detection Using Computer Vision and IoT',
      description:
        'Created an animal-detection project bringing together computer vision and IoT.',
      tags: ['Computer Vision', 'IoT'],
    },
  ];

  protected readonly certifications: Certification[] = [
    {
      issuer: 'GOOGLE · CLOUD',
      title: 'Associate Cloud Engineer Certification',
      details: ['Issued September 2026 · Expires September 2029'],
    },
    {
      issuer: 'BOARD INFINITY',
      title: 'Fundamentals of Java Programming',
      details: ['Issued July 2025', 'Credential ID: S8Y3EAI6CWEN'],
    },
    {
      issuer: 'LEARNQUEST',
      title: 'Spring MVC, Spring Boot and REST Controllers',
      details: ['Issued September 2025', 'Credential ID: SE5GK34LIEV4'],
    },
    {
      issuer: 'BOARD INFINITY',
      title: 'Frontend for Java Full Stack Development',
      details: [
        'Issued August 2025',
        'Credential ID: T61978TVHU5I',
        'Skill: Cascading Style Sheets (CSS)',
      ],
    },
    {
      issuer: 'GOOGLE CLOUD',
      title: 'Google Cloud Fundamentals: Core Infrastructure',
      details: ['Issued November 2025', 'Credential ID: YJP81LLHK3IA'],
    },
  ];

  protected readonly projectImages: PortfolioImage[] = [
    {
      src: 'images/animal-detection.png',
      alt: 'Animal detection classifier output shown in a development environment',
      title: 'Animal detection',
    },
    {
      src: 'images/gesture-output.jpg',
      alt: 'Hand gesture recognition and Arduino circuit setup',
      title: 'Web output',
    },
    {
      src: 'images/object-classification.jpg',
      alt: 'Hand gesture recognition output with a connected circuit',
      title: 'Object classification',
    },
    {
      src: 'images/real-time-output.jpg',
      alt: 'Real-time hand recognition controlling illuminated LEDs',
      title: 'Real-time output',
    },
  ];

  protected closeMenu(): void {
    this.menuOpen = false;
  }
}
