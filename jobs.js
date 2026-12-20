let jobs=[
    {
        description:"software developer",
        company:"Oracle",
        location:"Hyderabad",
        package:"12LPA",
        skills:"Web Technology",
        Experience:"0yrs to 2yrs"
    },
    {
        description:"Python developer",
        company:"Amazon",
        location:"Hyderabad",
        package:"15LPA",
        skills:"Python",
        Experience:"3yrs to 5yrs"
    },
    
    {
        description: "Python Backend Developer",
        company: "Microsoft",
        location: "Bangalore",
        package: "18 LPA",
        skills: "Python, Django, REST API, PostgreSQL",
        Experience: "2yrs to 4yrs"
    },
    {
        description: "Junior Python Developer",
        company: "Infosys",
        location: "Hyderabad",
        package: "6 LPA",
        skills: "Python, SQL, Flask",
        Experience: "0yrs to 2yrs"
    },
    {
        description: "Django Developer",
        company: "Accenture",
        location: "Pune",
        package: "10 LPA",
        skills: "Python, Django, MySQL, HTML, CSS",
        Experience: "2yrs to 3yrs"
    },
    {
        description: "Python Automation Engineer",
        company: "Wipro",
        location: "Chennai",
        package: "8 LPA",
        skills: "Python, Selenium, PyTest, Git",
        Experience: "1yr to 3yrs"
    },
    {
        description: "Senior Python Developer",
        company: "Google",
        location: "Bangalore",
        package: "25 LPA",
        skills: "Python, FastAPI, Microservices, AWS",
        Experience: "5yrs to 7yrs"
    },
    {
        description: "Python Full Stack Developer",
        company: "TCS",
        location: "Mumbai",
        package: "9 LPA",
        skills: "Python, React, Flask, MongoDB",
        Experience: "2yrs to 4yrs"
    },
    {
        description: "AI Python Developer",
        company: "IBM",
        location: "Hyderabad",
        package: "14 LPA",
        skills: "Python, Machine Learning, TensorFlow, SQL",
        Experience: "3yrs to 5yrs"
    },
    {
        description: "Python API Developer",
        company: "Capgemini",
        location: "Noida",
        package: "11 LPA",
        skills: "Python, FastAPI, REST API, PostgreSQL",
        Experience: "2yrs to 5yrs"
    },
    {
        description: "Python Software Engineer",
        company: "Oracle",
        location: "Hyderabad",
        package: "16 LPA",
        skills: "Python, Data Structures, SQL, Linux",
        Experience: "3yrs to 5yrs"
    },
    {
        description: "Machine Learning Engineer",
        company: "Flipkart",
        location: "Bangalore",
        package: "20 LPA",
        skills: "Python, Scikit-learn, Pandas, NumPy, ML",
        Experience: "4yrs to 6yrs"
    }
]



let jobscontainer=document.querySelector("#jobscontainer");
jobs.forEach((job)=>{
    let jobsCard=document.createElement("div");
    jobsCard.className="job-card"
    jobsCard.innerHTML=`
    <h2>${job.description}</h2>
    <p>${job.company}</p>
    <p>${job.location}</p>
    <p>${job.package}</p>
    <p>${job.skills}</p>
    <p>${job.Experience}</p>
    <button onclick="applyJob('${job.description}','${job.company}','${job.location}','${job.package}','${job.skills}','${job.Experience}')">Apply</button>
    `
    jobscontainer.appendChild(jobsCard)
})

window.applyJob=function(description,company,location,packageValue,skills,experience){
    let applications=JSON.parse(localStorage.getItem("applications"))||[];
    applications.push({
        description,
        company,
        location,
        package:packageValue,
        skills,
        Experience:experience
    });
    localStorage.setItem("applications",JSON.stringify(applications));
    alert("Applied successfully!");
}