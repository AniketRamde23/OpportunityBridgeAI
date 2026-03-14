export const mockProfile = {
  name: 'Alex Johnson', degree: 'B.Tech Computer Science', field: 'Computer Science', cgpa: 8.2,
  experienceYears: 1, experience: '1 year internship at TechCorp',
  skills: ['React.js', 'Node.js', 'Python', 'MySQL', 'REST APIs'],
  certifications: ['AWS Cloud Practitioner', 'Google Analytics'],
  careerInterests: ['Full Stack Development', 'Data Science'],
  keywords: ['React', 'Node', 'Python', 'MySQL', 'JavaScript'], educationLevel: 'Undergraduate'
}

export const mockOpportunities = [
  { title: 'UN Youth Scholarship', organization: 'UN', type: 'Scholarship', location: 'Global', matchScore: 90, description: 'Funding for global learners.', applyLink: 'https://www.un.org', deadline: null, eligibility: 'Undergraduates', tags: ['Scholarship'] },
  { title: 'Commonwealth Scholarship', organization: 'Commonwealth', type: 'Scholarship', location: 'UK', matchScore: 85, description: 'Masters support in UK.', applyLink: 'https://cscuk.fcdo.gov.uk', deadline: null, eligibility: 'Graduates', tags: ['Scholarship'] },
  { title: 'MSCS at MIT', organization: 'MIT', type: 'University', location: 'USA', matchScore: 78, description: 'Advanced CS program.', applyLink: 'https://mit.edu', deadline: null, eligibility: 'Graduate', tags: ['University'] },
  { title: 'MSAI at University of Toronto', organization: 'University of Toronto', type: 'University', location: 'Canada', matchScore: 76, description: 'AI-focused graduate degree.', applyLink: 'https://utoronto.ca', deadline: null, eligibility: 'Graduate', tags: ['University'] },
  { title: 'Frontend Engineer', organization: 'GitHub', type: 'Job', location: 'Remote', matchScore: 94, description: 'Remote frontend role.', applyLink: 'https://github.com/about/careers', deadline: null, eligibility: '1+ years', tags: ['Remote'] },
  { title: 'Fullstack Engineer', organization: 'GitLab', type: 'Job', location: 'Remote', matchScore: 92, description: 'Build dev tools globally.', applyLink: 'https://about.gitlab.com/jobs', deadline: null, eligibility: '1+ years', tags: ['Remote'] },
  { title: 'Software Developer', organization: 'Automattic', type: 'Job', location: 'Remote', matchScore: 88, description: 'Distributed engineering work.', applyLink: 'https://automattic.com/work-with-us/', deadline: null, eligibility: 'Any', tags: ['Remote'] },
  { title: 'SWE Internship', organization: 'Google', type: 'Internship', location: 'Global', matchScore: 86, description: 'Internship program.', applyLink: 'https://careers.google.com', deadline: null, eligibility: 'Students', tags: ['Internship'] },
  { title: 'Explore Internship', organization: 'Microsoft', type: 'Internship', location: 'Global', matchScore: 84, description: 'Engineering internship.', applyLink: 'https://careers.microsoft.com', deadline: null, eligibility: 'Students', tags: ['Internship'] },
  { title: 'Leaders Fellowship', organization: 'Obama Foundation', type: 'Fellowship', location: 'Global', matchScore: 80, description: 'Leadership fellowship.', applyLink: 'https://www.obama.org', deadline: null, eligibility: 'Professionals', tags: ['Fellowship'] }
]

export const mockATSResults = [
  { candidateName: 'Riya Patel', overallScore: 88, matchedSkills: ['React', 'Node'], missingSkills: ['AWS'], aiRecommendation: 'Strong fit with immediate potential.', shortlistStatus: 'Shortlist' },
  { candidateName: 'James Kim', overallScore: 82, matchedSkills: ['React', 'SQL'], missingSkills: ['Docker'], aiRecommendation: 'Good fit for shortlist.', shortlistStatus: 'Shortlist' },
  { candidateName: 'Amina Yusuf', overallScore: 76, matchedSkills: ['Node', 'APIs'], missingSkills: ['Kubernetes'], aiRecommendation: 'Good candidate for review.', shortlistStatus: 'Review' },
  { candidateName: 'Carlos Diaz', overallScore: 61, matchedSkills: ['HTML', 'CSS'], missingSkills: ['Node'], aiRecommendation: 'Potential with upskilling.', shortlistStatus: 'Review' },
  { candidateName: 'Lina Chen', overallScore: 44, matchedSkills: ['Excel'], missingSkills: ['React'], aiRecommendation: 'Not aligned to role needs.', shortlistStatus: 'Reject' }
]

export const mockInsights = {
  skillsAnalysis: [
    { skill: 'React', userHas: true, marketDemand: 88, trend: 'rising' },
    { skill: 'Node.js', userHas: true, marketDemand: 83, trend: 'rising' },
    { skill: 'TypeScript', userHas: false, marketDemand: 82, trend: 'rising' },
    { skill: 'AWS', userHas: false, marketDemand: 79, trend: 'stable' },
    { skill: 'Python', userHas: true, marketDemand: 85, trend: 'rising' },
    { skill: 'Docker', userHas: false, marketDemand: 74, trend: 'stable' }
  ],
  skillGaps: [
    { skill: 'TypeScript', demandLevel: 82, reason: 'Strongly requested in frontend roles', freeResource: { name: 'YouTube', url: 'https://youtube.com' } },
    { skill: 'AWS', demandLevel: 79, reason: 'Cloud skills improve job reach', freeResource: { name: 'Coursera', url: 'https://coursera.org' } },
    { skill: 'Docker', demandLevel: 74, reason: 'Needed for deployment workflows', freeResource: { name: 'NPTEL', url: 'https://nptel.ac.in' } },
    { skill: 'System Design', demandLevel: 76, reason: 'Expected for higher-level roles', freeResource: { name: 'edX', url: 'https://edx.org' } }
  ],
  emergingIndustries: [
    { name: 'AI/ML', icon: '🤖', growthRate: '+32%', description: 'Growing demand for intelligent systems.' },
    { name: 'Green Energy', icon: '🌱', growthRate: '+24%', description: 'Sustainable tech opportunities increase.' },
    { name: 'Remote Healthcare', icon: '🩺', growthRate: '+20%', description: 'Digital healthcare expansion globally.' },
    { name: 'Cybersecurity', icon: '🔐', growthRate: '+28%', description: 'Security hiring remains strong.' }
  ],
  highDemandCareers: [
    { title: 'Full Stack Engineer', avgSalary: '$110k', growthRate: '+22%', topSkills: ['React', 'Node', 'SQL'] },
    { title: 'Data Engineer', avgSalary: '$125k', growthRate: '+26%', topSkills: ['Python', 'SQL', 'Cloud'] },
    { title: 'Cloud Engineer', avgSalary: '$130k', growthRate: '+24%', topSkills: ['AWS', 'Docker', 'CI/CD'] }
  ],
  careerSummary: 'Your profile aligns strongly with global tech roles. Prioritize cloud and TypeScript skills to increase competitiveness.'
}
