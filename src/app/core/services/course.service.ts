import { Injectable, computed, signal } from '@angular/core';
import { Course } from '../models/course.model';
const seed:Course[]=[
{id:1,slug:'angular-development',category:'Frontend Development',title:'Modern Angular Development',description:'Build responsive, maintainable applications with components, signals, routing and reactive forms.',level:'Intermediate',duration:'8 weeks',mode:'Live Online',featured:true,accent:'violet',skills:['TypeScript','Angular','RxJS','SCSS'],modules:[{title:'Angular foundations',topics:['Components and templates','Dependency injection','Standalone architecture']},{title:'Reactive applications',topics:['Signals and computed state','RxJS fundamentals','Reactive forms']},{title:'Production delivery',topics:['Routing and lazy loading','Testing and accessibility','Performance and deployment']}],outcomes:['Build a complete Angular application','Design reusable UI components','Connect applications to REST APIs'],prerequisites:['Basic JavaScript and HTML/CSS']},
{id:2,slug:'java-full-stack-development',category:'Full Stack Development',title:'Java Full Stack Engineering',description:'Connect robust Spring Boot services with modern web interfaces and relational data.',level:'Advanced',duration:'12 weeks',mode:'Live Online',featured:true,accent:'blue',skills:['Java','Spring Boot','REST APIs','SQL','React'],modules:[{title:'Java and backend',topics:['Core Java and collections','Spring Boot fundamentals','REST API design']},{title:'Data and integration',topics:['JPA and SQL','Validation and exception handling','Testing with JUnit']},{title:'Frontend and delivery',topics:['React integration','Authentication concepts','Docker and CI/CD']}],outcomes:['Create RESTful backend services','Integrate frontend and backend','Test and package an application'],prerequisites:['Programming fundamentals']},
{id:3,slug:'react-development',category:'React Development',title:'React Application Development',description:'Create fast, component-driven interfaces using hooks, routing and modern state patterns.',level:'Intermediate',duration:'6 weeks',mode:'Flexible',featured:true,accent:'cyan',skills:['React','Hooks','TypeScript','Testing'],modules:[{title:'React essentials',topics:['JSX and components','Props and state','Hooks']},{title:'Application patterns',topics:['Routing','Context and state management','API integration']},{title:'Quality',topics:['Testing components','Performance','Accessibility']}],outcomes:['Build reusable React interfaces','Manage application state','Test user workflows'],prerequisites:['JavaScript fundamentals']},
{id:4,slug:'python-development',category:'Python Development',title:'Python for Application Development',description:'Learn Python foundations and build practical APIs and automation workflows.',level:'Beginner',duration:'6 weeks',mode:'Classroom',featured:false,accent:'gold',skills:['Python','FastAPI','SQL','Git'],modules:[{title:'Python core',topics:['Data types and control flow','Functions and modules','Object-oriented Python']},{title:'Build APIs',topics:['HTTP and REST','FastAPI basics','Database integration']}],outcomes:['Write clean Python programs','Build a small API','Work with structured data'],prerequisites:['No prior Python experience required']},
{
  "id": 5,
  "slug": "cloud-computing-foundations",
  "category": "Cloud Computing",
  "title": "Cloud Computing Foundations",
  "description": "Plan, deploy and recover a cloud-hosted course catalogue.",
  "level": "Beginner",
  "duration": "5 weeks",
  "mode": "Live Online",
  "featured": false,
  "accent": "blue",
  "skills": [
    "Cloud concepts",
    "IAM",
    "Networking",
    "Storage",
    "Deployment"
  ],
  "modules": [
    {
      "title": "Cloud architecture and cost",
      "topics": [
        "A region is a geographic area. Availability zones within it let you separate workloads so a single site failure has less impact. Compare running your own virtual machine with using a managed service.",
        "Lab — Sketch a course catalogue with a web server, file storage and a database. Estimate a day of compute and a month of storage before creating resources. Use a sandbox with a budget alert.",
        "Checkpoint — Label each component with its owner, cost driver and cleanup step. An alert alone does not stop spending."
      ]
    },
    {
      "title": "Identity and access",
      "topics": [
        "A person signs in to manage resources. A workload uses a role to request access while it runs. Each needs only the permissions required for its task.",
        "Lab — Create a private lab bucket with a sample course file. Give a test role read access to that file. Try reading it and then uploading a replacement as that role.",
        "Checkpoint — Capture a successful read and a denied write. Remove account identifiers from your evidence."
      ]
    },
    {
      "title": "Networks and traffic",
      "topics": [
        "DNS resolves a name to an address. Routes determine where traffic goes. Firewall rules decide which connections are allowed. A load balancer can direct requests to healthy instances.",
        "Lab — Draw the route from a browser to an HTTPS endpoint and then to a private database. Label the port and permitted source at each hop.",
        "Checkpoint — Explain why the browser can load the catalogue without direct access to the database."
      ]
    },
    {
      "title": "Storage and recovery",
      "topics": [
        "Object storage suits course files. Block storage acts like a disk. A relational database can keep enrolment records consistent across linked tables.",
        "Lab — Enable versioning in a temporary bucket. Upload two versions of a sample syllabus under one key. Retrieve the first version and compare it with your original.",
        "Checkpoint — Record the version you restored. Remove all test versions and delete markers before deleting the bucket."
      ]
    },
    {
      "title": "Deploy a course catalogue",
      "topics": [
        "A deployment is ready when users can reach it and the team can detect a failure. A useful check verifies both the HTTP response and the expected page content.",
        "Lab — Deploy a static catalogue to a sandbox hosting service over HTTPS. Check the title, request a missing page and locate both requests in the access logs. Restore an earlier release.",
        "Checkpoint — Submit the architecture diagram, two log entries and a recovery note. Delete lab resources and review billing."
      ]
    }
  ],
  "outcomes": [
    "Estimate infrastructure costs",
    "Test role permissions",
    "Deploy and recover a catalogue over HTTPS"
  ],
  "prerequisites": [
    "Basic IT knowledge",
    "Cloud sandbox access"
  ]
},
{
  "id": 7,
  "slug": "devops-engineering",
  "category": "DevOps",
  "title": "DevOps Engineering",
  "description": "Learn how development and operations teams work together to deliver reliable software. Start with Linux and Git, then automate builds, tests and deployments, manage infrastructure as code and monitor applications in production.",
  "level": "Beginner to Advanced",
  "duration": "2–3 months",
  "mode": "Flexible",
  "featured": false,
  "accent": "cyan",
  "skills": [
    "Linux",
    "Git",
    "CI/CD",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Prometheus",
    "Grafana"
  ],
  "modules": [
    {
      "title": "DevOps introduction and AWS",
      "topics": [
        "1 · Introduction to DevOps",
        "2 · AWS account setup, EC2 fundamentals and launching a Windows instance",
        "3–4 · Linux and Windows web servers with load balancing",
        "5 · EC2 review and introductions",
        "6–7 · Auto Scaling, parts 1 and 2",
        "8 · Study and preparation strategies"
      ]
    },
    {
      "title": "Linux and Git",
      "topics": [
        "9–18 · Linux",
        "19–28 · Git"
      ]
    },
    {
      "title": "Docker, networking and Ansible",
      "topics": [
        "29–35 · Docker",
        "36–37 · Networking",
        "38–39 · Docker continued",
        "40–48 · Ansible"
      ]
    },
    {
      "title": "Jenkins, Maven and code quality",
      "topics": [
        "49–55 · Jenkins",
        "56 · Maven",
        "57 · Jenkins continued",
        "58–59 · SonarQube",
        "60 · JFrog Artifactory"
      ]
    },
    {
      "title": "Kubernetes and infrastructure automation",
      "topics": [
        "61–72 · Kubernetes",
        "73–74 · Amazon CloudWatch, SNS and AWS billing",
        "75 · AWS Identity and Access Management (IAM)",
        "76–86 · Terraform",
        "87 · Helm",
        "88–89 · Prometheus and Grafana"
      ]
    },
    {
      "title": "AWS networking, storage and services",
      "topics": [
        "90–92 · Amazon VPC",
        "93 · Amazon S3",
        "94 · Route 53",
        "95 · AWS Snow Family and Lambda",
        "96 · CloudFront",
        "97 · CloudFormation, CloudTrail and Elastic Beanstalk",
        "98 · Amazon SES, Trusted Advisor and Elastic Transcoder"
      ]
    },
    {
      "title": "Scripting, Azure and GitOps",
      "topics": [
        "99–104 · Python",
        "105–107 · Shell scripting",
        "108–114 · Microsoft Azure",
        "115 · GitLab",
        "116–117 · GitHub Actions",
        "118 · GitOps with Argo CD",
        "119 · Azure, Git, Docker and recovering access after losing a PEM key"
      ]
    },
    {
      "title": "Certification, interviews and AI",
      "topics": [
        "120 · Certification preparation",
        "121–122 · Mock interviews, parts 1 and 2",
        "123 · AI for DevOps"
      ]
    },
    {
      "title": "Six DevOps projects",
      "topics": [
        "124–127 · DevOps Project 1",
        "128–129 · DevOps Project 2",
        "130–131 · DevOps Project 3",
        "132–133 · DevOps Project 4",
        "134–138 · DevOps Project 5",
        "139–145 · DevOps Project 6"
      ]
    }
  ],
  "outcomes": [
    "Automate tests and image builds",
    "Deploy and monitor a Kubernetes service",
    "Demonstrate a rollback"
  ],
  "prerequisites": [
    "Basic HTML",
    "Access to a Linux terminal"
  ]
},
{id:6,slug:'artificial-intelligence-foundations',category:'Artificial Intelligence',title:'Applied AI Foundations',description:'Explore machine learning, generative AI, responsible use and practical AI workflows.',level:'Beginner',duration:'7 weeks',mode:'Flexible',featured:true,accent:'violet',skills:['AI fundamentals','Machine Learning','GenAI','Prompting'],modules:[{title:'AI foundations',topics:['AI and machine learning','Model evaluation','Responsible AI']},{title:'Generative AI',topics:['LLM concepts','Prompt design','Practical AI workflows']}],outcomes:['Understand AI terminology','Evaluate common AI use cases','Prototype a simple AI workflow'],prerequisites:['Comfort using a computer']}
];
@Injectable({providedIn:'root'}) export class CourseService {
 private readonly data=signal(seed); readonly courses=this.data.asReadonly();
 readonly categories=computed(()=>['All',...new Set(this.data().map(c=>c.category))]);
 getBySlug(slug:string){return this.data().find(c=>c.slug===slug);}
}
