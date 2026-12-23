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
  "description": "Take a web page from a Git commit to a monitored Kubernetes release.",
  "level": "Intermediate",
  "duration": "8 weeks",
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
      "title": "Linux and shell scripting",
      "topics": [
        "A service runs as a process with a user, working directory and listening port. File permissions control which files that user can read or change.",
        "Lab — In a folder containing only a sample index.html run python3 -m http.server 8000 --bind 127.0.0.1. In another terminal run curl -fsS http://127.0.0.1:8000/ and then echo $?.",
        "Checkpoint — Wrap the check in a Bash script. Show a zero exit status while the server runs and a nonzero status after you stop it."
      ]
    },
    {
      "title": "Git and pull requests",
      "topics": [
        "A commit records a snapshot. A branch lets you make related changes together. A pull request gives reviewers a place to examine the difference and discuss risk.",
        "Lab — Create a branch with git switch -c catalogue-title. Update the heading, inspect git diff, stage the file and commit. Push the branch to GitHub and open a pull request.",
        "Checkpoint — Link the review to the commit. Explain how git revert can undo a merged change while retaining history."
      ]
    },
    {
      "title": "Continuous integration",
      "topics": [
        "A CI job checks every proposed change in a clean environment. A failing command must stop the job before it publishes a release.",
        "Lab — Use GitHub Actions or Jenkins to check out the repository and run grep -q 'AllscaleX' index.html on each proposed change. Remove the word once, then restore it.",
        "Checkpoint — Save both runs and identify the exact command that stopped the first build."
      ]
    },
    {
      "title": "Docker images and containers",
      "topics": [
        "An image packages files and runtime dependencies. A container runs an instance of that image. Port mapping connects a host port to a port inside the container.",
        "Lab — Use FROM nginx:alpine and COPY index.html /usr/share/nginx/html/ on separate Dockerfile lines. Run docker build -t catalogue:v1 . then docker run --rm -p 127.0.0.1:8080:80 catalogue:v1.",
        "Checkpoint — Open http://127.0.0.1:8080 and verify the heading. Stop the container and recreate it from the same image."
      ]
    },
    {
      "title": "Kubernetes rollouts",
      "topics": [
        "A Deployment maintains the desired number of pods. A Service gives clients a stable destination as pods change. Readiness probes control which pods receive traffic.",
        "Lab — Load the catalogue image into a local cluster. Deploy two replicas with an HTTP readiness probe on port 80. Expose them through a ClusterIP Service and test with port forwarding.",
        "Checkpoint — Delete one lab pod. Use kubectl get pods -w to observe its replacement and verify the page again."
      ]
    },
    {
      "title": "Terraform and Ansible",
      "topics": [
        "Terraform compares declared infrastructure with state and provider data. Ansible applies configuration tasks to selected hosts. Keep credentials and state out of Git.",
        "Lab — In a disposable lab, use Terraform to create a local directory-backed test file with the local provider. Use an Ansible playbook on localhost to copy it to a separate staging folder.",
        "Checkpoint — Run terraform plan again and repeat the playbook. Explain why the second run should show no changes. Clean up both files."
      ]
    },
    {
      "title": "Monitoring and logs",
      "topics": [
        "Metrics show when error rates rise. Logs help explain individual requests. A dashboard is useful when a team can connect a visible change to an action.",
        "Lab — Collect HTTP probe results with Prometheus and a blackbox exporter. Plot probe_success in Grafana. Request a missing page and find the matching 404 in Nginx logs or an ELK dashboard.",
        "Checkpoint — Show the time, path and status of the failed request. Explain why a check on the home page could still pass."
      ]
    },
    {
      "title": "Release and rollback",
      "topics": [
        "Continuous delivery keeps a tested build ready to release. A reliable rollout records the image version and gives operators a way to restore the last healthy build.",
        "Lab — Build a second catalogue image tagged with its Git commit. Roll it out locally and check the heading. In the lab, set a wrong readiness path, inspect the rollout and run kubectl rollout undo deployment/catalogue.",
        "Checkpoint — Present the pipeline, deployment manifest, dashboard and recovery timeline. Verify the restored heading and explain what a user experienced."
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
