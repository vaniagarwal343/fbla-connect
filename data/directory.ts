export interface RubricCategory {
  name: string;
  maxPoints: number;
  subcategories?: { name: string; maxPoints: number; description?: string }[];
}

export interface CompetitiveEvent {
  id: string;
  name: string;
  category: 'Individual' | 'Team' | 'Chapter';
  teamSize: string;
  type: 'Presentation' | 'Test' | 'Project' | 'Case Study';
  levels: ('Regionals' | 'State' | 'Nationals')[];
  description: string;
  totalPoints: number;
  rubric: RubricCategory[];
  resources?: string[];
}

export const competitiveEvents: CompetitiveEvent[] = [
  {
    id: 'ce1',
    name: 'Mobile Application Development',
    category: 'Team',
    teamSize: '1-3',
    type: 'Presentation',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Develop a mobile application using any platform. The app must address the annual topic and demonstrate technical skills, creativity, and business viability.',
    totalPoints: 110,
    rubric: [
      {
        name: 'Planning Process',
        maxPoints: 10,
        subcategories: [
          { name: 'Explanation of planning process using industry terminology', maxPoints: 5 },
          { name: 'Tangible planning documents (flowcharts, wireframes, timelines)', maxPoints: 5 },
        ],
      },
      {
        name: 'Design & Code Quality',
        maxPoints: 25,
        subcategories: [
          { name: 'Expert use of classes, modules, or components', maxPoints: 5 },
          { name: 'Demonstrates architectural patterns (MVC, MVVM, etc.)', maxPoints: 5 },
          { name: 'Innovation and creativity in code approach', maxPoints: 5 },
          { name: 'Code readability and documentation', maxPoints: 5 },
          { name: 'Error handling and edge cases', maxPoints: 5 },
        ],
      },
      {
        name: 'User Experience',
        maxPoints: 15,
        subcategories: [
          { name: 'Presentation of user journey and design rationale', maxPoints: 5 },
          { name: 'Intuitive interface requiring minimal instructions', maxPoints: 5 },
          { name: 'Effective use of icons, graphics, and visual design', maxPoints: 5 },
        ],
      },
      {
        name: 'Application Functionality',
        maxPoints: 25,
        subcategories: [
          { name: 'User input validated on syntactical and semantic levels', maxPoints: 5 },
          { name: 'Application addresses the prompt with all required features', maxPoints: 10 },
          { name: 'Social media integration (2+ platforms)', maxPoints: 5 },
          { name: 'Data handling, storage, and security', maxPoints: 5 },
        ],
      },
      {
        name: 'Documentation & Copyright',
        maxPoints: 10,
        subcategories: [
          { name: 'Sources cited and copyright compliance', maxPoints: 5 },
          { name: 'README with tech stack and attribution', maxPoints: 5 },
        ],
      },
      {
        name: 'Presentation Delivery',
        maxPoints: 25,
        subcategories: [
          { name: 'Professional appearance and demeanor', maxPoints: 5 },
          { name: 'Clear and confident delivery', maxPoints: 5 },
          { name: 'Demonstrates knowledge of technology used', maxPoints: 5 },
          { name: 'Ability to answer questions from judges', maxPoints: 5 },
          { name: 'Time management (within 5-minute limit)', maxPoints: 5 },
        ],
      },
    ],
  },
  {
    id: 'ce2',
    name: 'Business Plan',
    category: 'Team',
    teamSize: '1-3',
    type: 'Presentation',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Develop a comprehensive business plan for a new business venture. Present a viable business model including market analysis, financial projections, and operational strategy.',
    totalPoints: 100,
    rubric: [
      { name: 'Executive Summary', maxPoints: 10, subcategories: [{ name: 'Clear overview of business concept', maxPoints: 5 }, { name: 'Mission, vision, and value proposition', maxPoints: 5 }] },
      { name: 'Business Model & Strategy', maxPoints: 20, subcategories: [{ name: 'Market analysis and target audience', maxPoints: 10 }, { name: 'Competitive advantage and differentiation', maxPoints: 10 }] },
      { name: 'Financial Plan', maxPoints: 25, subcategories: [{ name: 'Revenue model and pricing strategy', maxPoints: 10 }, { name: 'Financial projections (3-year)', maxPoints: 10 }, { name: 'Startup costs and funding requirements', maxPoints: 5 }] },
      { name: 'Operations & Management', maxPoints: 15, subcategories: [{ name: 'Organizational structure', maxPoints: 5 }, { name: 'Operations plan and logistics', maxPoints: 5 }, { name: 'Growth strategy and milestones', maxPoints: 5 }] },
      { name: 'Presentation Delivery', maxPoints: 30, subcategories: [{ name: 'Professional appearance', maxPoints: 5 }, { name: 'Clarity and organization', maxPoints: 10 }, { name: 'Ability to answer judge questions', maxPoints: 10 }, { name: 'Time management', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce3',
    name: 'Coding & Programming',
    category: 'Individual',
    teamSize: '1',
    type: 'Test',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Demonstrate coding proficiency through a proctored exam covering programming concepts, algorithms, data structures, and problem-solving skills.',
    totalPoints: 100,
    rubric: [
      { name: 'Programming Fundamentals', maxPoints: 25, subcategories: [{ name: 'Variables, data types, operators', maxPoints: 10 }, { name: 'Control structures and loops', maxPoints: 10 }, { name: 'Functions and scope', maxPoints: 5 }] },
      { name: 'Data Structures & Algorithms', maxPoints: 25, subcategories: [{ name: 'Arrays, lists, stacks, queues', maxPoints: 10 }, { name: 'Sorting and searching algorithms', maxPoints: 10 }, { name: 'Time and space complexity', maxPoints: 5 }] },
      { name: 'Object-Oriented Programming', maxPoints: 25, subcategories: [{ name: 'Classes and objects', maxPoints: 10 }, { name: 'Inheritance and polymorphism', maxPoints: 10 }, { name: 'Design patterns', maxPoints: 5 }] },
      { name: 'Problem Solving', maxPoints: 25, subcategories: [{ name: 'Logical reasoning', maxPoints: 10 }, { name: 'Code debugging', maxPoints: 10 }, { name: 'Optimization', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce4',
    name: 'Public Speaking',
    category: 'Individual',
    teamSize: '1',
    type: 'Presentation',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Deliver a 4-minute speech on a selected business topic. Judged on content, delivery, organization, and professionalism.',
    totalPoints: 100,
    rubric: [
      { name: 'Content & Organization', maxPoints: 30, subcategories: [{ name: 'Topic relevance and thesis clarity', maxPoints: 10 }, { name: 'Supporting evidence and examples', maxPoints: 10 }, { name: 'Logical structure and flow', maxPoints: 10 }] },
      { name: 'Delivery & Poise', maxPoints: 30, subcategories: [{ name: 'Voice projection and clarity', maxPoints: 10 }, { name: 'Eye contact and gestures', maxPoints: 10 }, { name: 'Confidence and composure', maxPoints: 10 }] },
      { name: 'Language & Style', maxPoints: 20, subcategories: [{ name: 'Grammar and vocabulary', maxPoints: 10 }, { name: 'Persuasive techniques', maxPoints: 10 }] },
      { name: 'Professional Appearance', maxPoints: 10, subcategories: [{ name: 'Dress code compliance', maxPoints: 5 }, { name: 'Overall professionalism', maxPoints: 5 }] },
      { name: 'Time Management', maxPoints: 10, subcategories: [{ name: 'Within 4-minute time limit', maxPoints: 10 }] },
    ],
  },
  {
    id: 'ce5',
    name: 'Social Media Strategies',
    category: 'Team',
    teamSize: '1-3',
    type: 'Presentation',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Develop a social media campaign for a business or organization. Present strategy, content creation, analytics approach, and campaign results.',
    totalPoints: 100,
    rubric: [
      { name: 'Campaign Strategy', maxPoints: 25, subcategories: [{ name: 'Target audience identification', maxPoints: 10 }, { name: 'Platform selection and rationale', maxPoints: 10 }, { name: 'Campaign objectives and KPIs', maxPoints: 5 }] },
      { name: 'Content Creation', maxPoints: 25, subcategories: [{ name: 'Visual design quality', maxPoints: 10 }, { name: 'Copy and messaging', maxPoints: 10 }, { name: 'Content calendar and consistency', maxPoints: 5 }] },
      { name: 'Analytics & Results', maxPoints: 20, subcategories: [{ name: 'Data-driven insights', maxPoints: 10 }, { name: 'ROI and performance metrics', maxPoints: 10 }] },
      { name: 'Presentation Delivery', maxPoints: 30, subcategories: [{ name: 'Professional appearance', maxPoints: 5 }, { name: 'Clarity and engagement', maxPoints: 10 }, { name: 'Judge Q&A responses', maxPoints: 10 }, { name: 'Time management', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce6',
    name: 'Introduction to Business',
    category: 'Individual',
    teamSize: '1',
    type: 'Test',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'A 60-minute objective test covering fundamental business concepts including economics, finance, management, marketing, and business law.',
    totalPoints: 100,
    rubric: [
      { name: 'Economics & Finance', maxPoints: 25, subcategories: [{ name: 'Basic economic principles', maxPoints: 10 }, { name: 'Personal finance concepts', maxPoints: 10 }, { name: 'Banking and credit', maxPoints: 5 }] },
      { name: 'Management & Operations', maxPoints: 25, subcategories: [{ name: 'Management functions', maxPoints: 10 }, { name: 'Business operations', maxPoints: 10 }, { name: 'Human resources basics', maxPoints: 5 }] },
      { name: 'Marketing', maxPoints: 25, subcategories: [{ name: 'Marketing mix (4 Ps)', maxPoints: 10 }, { name: 'Consumer behavior', maxPoints: 10 }, { name: 'Digital marketing basics', maxPoints: 5 }] },
      { name: 'Business Law & Ethics', maxPoints: 25, subcategories: [{ name: 'Business law fundamentals', maxPoints: 10 }, { name: 'Ethics and social responsibility', maxPoints: 10 }, { name: 'Intellectual property', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce7',
    name: 'Entrepreneurship',
    category: 'Team',
    teamSize: '1-3',
    type: 'Case Study',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Analyze a business case study and develop an entrepreneurial solution. Present findings including market opportunity, innovation, and implementation strategy.',
    totalPoints: 100,
    rubric: [
      { name: 'Case Analysis', maxPoints: 25, subcategories: [{ name: 'Problem identification', maxPoints: 10 }, { name: 'Situational analysis', maxPoints: 10 }, { name: 'Root cause analysis', maxPoints: 5 }] },
      { name: 'Solution Development', maxPoints: 30, subcategories: [{ name: 'Innovation and creativity', maxPoints: 10 }, { name: 'Feasibility assessment', maxPoints: 10 }, { name: 'Implementation plan', maxPoints: 10 }] },
      { name: 'Financial Viability', maxPoints: 15, subcategories: [{ name: 'Cost-benefit analysis', maxPoints: 10 }, { name: 'Revenue projections', maxPoints: 5 }] },
      { name: 'Presentation Delivery', maxPoints: 30, subcategories: [{ name: 'Professional appearance', maxPoints: 5 }, { name: 'Persuasive arguments', maxPoints: 10 }, { name: 'Judge Q&A', maxPoints: 10 }, { name: 'Time management', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce8',
    name: 'Graphic Design',
    category: 'Individual',
    teamSize: '1',
    type: 'Project',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Create original graphic design pieces addressing the annual topic. Submit a portfolio of designs demonstrating technical skills and creative vision.',
    totalPoints: 100,
    rubric: [
      { name: 'Design Quality', maxPoints: 30, subcategories: [{ name: 'Visual composition and layout', maxPoints: 10 }, { name: 'Color theory and typography', maxPoints: 10 }, { name: 'Technical execution', maxPoints: 10 }] },
      { name: 'Creativity & Innovation', maxPoints: 25, subcategories: [{ name: 'Originality of concept', maxPoints: 15 }, { name: 'Creative problem solving', maxPoints: 10 }] },
      { name: 'Topic Relevance', maxPoints: 20, subcategories: [{ name: 'Addresses annual topic', maxPoints: 10 }, { name: 'Message clarity', maxPoints: 10 }] },
      { name: 'Portfolio Presentation', maxPoints: 25, subcategories: [{ name: 'Professional portfolio format', maxPoints: 10 }, { name: 'Design rationale explanation', maxPoints: 10 }, { name: 'Process documentation', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce9',
    name: 'Website Design',
    category: 'Team',
    teamSize: '1-3',
    type: 'Project',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Design and develop a website for a business or organization. The site must be functional, accessible, and demonstrate modern web development practices.',
    totalPoints: 100,
    rubric: [
      { name: 'Design & UX', maxPoints: 25, subcategories: [{ name: 'Visual design and branding', maxPoints: 10 }, { name: 'Navigation and usability', maxPoints: 10 }, { name: 'Responsive design', maxPoints: 5 }] },
      { name: 'Technical Implementation', maxPoints: 30, subcategories: [{ name: 'Code quality and structure', maxPoints: 10 }, { name: 'Functionality and features', maxPoints: 10 }, { name: 'Performance and optimization', maxPoints: 5 }, { name: 'Accessibility (WCAG compliance)', maxPoints: 5 }] },
      { name: 'Content & Organization', maxPoints: 20, subcategories: [{ name: 'Content quality and relevance', maxPoints: 10 }, { name: 'Information architecture', maxPoints: 10 }] },
      { name: 'Presentation', maxPoints: 25, subcategories: [{ name: 'Professional appearance', maxPoints: 5 }, { name: 'Technical knowledge demonstration', maxPoints: 10 }, { name: 'Judge Q&A', maxPoints: 10 }] },
    ],
  },
  {
    id: 'ce10',
    name: 'Data Analysis',
    category: 'Individual',
    teamSize: '1',
    type: 'Test',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Demonstrate proficiency in data analysis through a test covering spreadsheet skills, data visualization, statistical concepts, and business intelligence.',
    totalPoints: 100,
    rubric: [
      { name: 'Spreadsheet Skills', maxPoints: 25, subcategories: [{ name: 'Formulas and functions', maxPoints: 10 }, { name: 'Data manipulation', maxPoints: 10 }, { name: 'Pivot tables', maxPoints: 5 }] },
      { name: 'Data Visualization', maxPoints: 25, subcategories: [{ name: 'Chart selection and creation', maxPoints: 10 }, { name: 'Dashboard design', maxPoints: 10 }, { name: 'Visual storytelling', maxPoints: 5 }] },
      { name: 'Statistical Analysis', maxPoints: 25, subcategories: [{ name: 'Descriptive statistics', maxPoints: 10 }, { name: 'Trend analysis', maxPoints: 10 }, { name: 'Correlation and regression basics', maxPoints: 5 }] },
      { name: 'Business Intelligence', maxPoints: 25, subcategories: [{ name: 'Data-driven decision making', maxPoints: 10 }, { name: 'Report interpretation', maxPoints: 10 }, { name: 'KPI identification', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce11',
    name: 'Broadcast Journalism',
    category: 'Team',
    teamSize: '1-3',
    type: 'Project',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Produce a broadcast news segment or documentary covering a business-related topic. Demonstrate video production, storytelling, and journalism skills.',
    totalPoints: 100,
    rubric: [
      { name: 'Content & Storytelling', maxPoints: 30, subcategories: [{ name: 'Topic relevance and newsworthiness', maxPoints: 10 }, { name: 'Story structure and narrative', maxPoints: 10 }, { name: 'Research and accuracy', maxPoints: 10 }] },
      { name: 'Production Quality', maxPoints: 30, subcategories: [{ name: 'Video and audio quality', maxPoints: 10 }, { name: 'Editing and post-production', maxPoints: 10 }, { name: 'Graphics and lower thirds', maxPoints: 10 }] },
      { name: 'Journalism Standards', maxPoints: 20, subcategories: [{ name: 'Objectivity and balance', maxPoints: 10 }, { name: 'Interview techniques', maxPoints: 10 }] },
      { name: 'Presentation & Documentation', maxPoints: 20, subcategories: [{ name: 'Professional appearance', maxPoints: 5 }, { name: 'Process explanation', maxPoints: 10 }, { name: 'Copyright compliance', maxPoints: 5 }] },
    ],
  },
  {
    id: 'ce12',
    name: 'Parliamentary Procedure',
    category: 'Team',
    teamSize: '4-5',
    type: 'Presentation',
    levels: ['Regionals', 'State', 'Nationals'],
    description: 'Demonstrate knowledge and application of parliamentary procedure through a simulated business meeting. Team must conduct proper meeting proceedings.',
    totalPoints: 100,
    rubric: [
      { name: 'Knowledge of Procedures', maxPoints: 30, subcategories: [{ name: 'Correct use of motions', maxPoints: 10 }, { name: 'Proper order of business', maxPoints: 10 }, { name: 'Handling of amendments and debate', maxPoints: 10 }] },
      { name: 'Meeting Conduct', maxPoints: 25, subcategories: [{ name: 'Chair leadership and control', maxPoints: 10 }, { name: 'Member participation', maxPoints: 10 }, { name: 'Minutes and record keeping', maxPoints: 5 }] },
      { name: 'Teamwork', maxPoints: 20, subcategories: [{ name: 'Collaboration and coordination', maxPoints: 10 }, { name: 'Role understanding', maxPoints: 10 }] },
      { name: 'Professionalism', maxPoints: 25, subcategories: [{ name: 'Professional appearance', maxPoints: 5 }, { name: 'Speaking skills', maxPoints: 10 }, { name: 'Poise and confidence', maxPoints: 10 }] },
    ],
  },
];
