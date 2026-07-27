import { createJob } from './models/job.js';

const sampleJobs = [
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Senior Frontend Developer',
    Joblocation: 'Bangalore, India',
    companyname: 'google',
    salary: '₹20-26 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['React', 'JavaScript', 'TypeScript', 'Node.js'],
    numberofopenings: 3,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Angular Developer',
    Joblocation: 'Pune, India',
    companyname: 'micro',
    salary: '₹15-20 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['Angular', 'TypeScript', 'HTML', 'CSS'],
    numberofopenings: 2,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Full Stack Developer',
    Joblocation: 'Mumbai, India',
    companyname: 'amz',
    salary: '₹18-24 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['React', 'Node.js', 'MongoDB', 'AWS'],
    numberofopenings: 5,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Backend Developer',
    Joblocation: 'Hyderabad, India',
    companyname: 'flip',
    salary: '₹12-18 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['Java', 'Spring Boot', 'MySQL', 'Redis'],
    numberofopenings: 4,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'DevOps Engineer',
    Joblocation: 'Gurgaon, India',
    companyname: 'Uber',
    salary: '₹16-22 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
    numberofopenings: 2,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Data Scientist',
    Joblocation: 'Bangalore, India',
    companyname: 'swiggy',
    salary: '₹14-20 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
    numberofopenings: 3,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'UI/UX Designer',
    Joblocation: 'Delhi, India',
    companyname: 'zomato',
    salary: '₹10-15 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
    numberofopenings: 2,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Mobile App Developer',
    Joblocation: 'Chennai, India',
    companyname: 'phonePe',
    salary: '₹12-18 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['React Native', 'Flutter', 'iOS', 'Android'],
    numberofopenings: 4,
    recruiterId: null
  },
  {
    Jobcategory: 'Internship',
    jobdesignation: 'Software Development Intern',
    Joblocation: 'Remote',
    companyname: 'paytm',
    salary: '₹25k-40k per month',
    applyby: '2025-12-31',
    skillsrequired: ['JavaScript', 'React', 'Git', 'Problem Solving'],
    numberofopenings: 10,
    recruiterId: null
  },
  {
    Jobcategory: 'Full-time',
    jobdesignation: 'Cloud Architect',
    Joblocation: 'Pune, India',
    companyname: 'ibm',
    salary: '₹25-35 LPA',
    applyby: '2025-12-31',
    skillsrequired: ['AWS', 'Azure', 'GCP', 'Terraform'],
    numberofopenings: 1,
    recruiterId: null
  }
];

// Function to seed jobs
export function seedJobs() {
  console.log('Seeding sample jobs...');
  
  sampleJobs.forEach(jobData => {
    try {
      createJob(jobData);
      console.log(`Created job: ${jobData.jobdesignation} at ${jobData.companyname}`);
    } catch (error) {
      console.error(`Error creating job: ${jobData.jobdesignation}`, error.message);
    }
  });
  
  console.log('Sample jobs seeded successfully!');
}

// If running directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedJobs();
}