let applications=JSON.parse(localStorage.getItem("applications"))||[];
let applicationscontainer=document.querySelector("#applicationscontainer");

function renderApplications(){
    applicationscontainer.innerHTML="";
    if(applications.length===0){
        applicationscontainer.innerHTML="<p>No applications yet. Apply for jobs first.</p>";
        return;
    }
    applications.forEach((app,index)=>{
        let card=document.createElement("div");
        card.className="job-card";
        card.innerHTML=`
        <div>
            <h2>${app.description}</h2>
            <p>${app.company}</p>
            <p>${app.location}</p>
            <p>${app.package}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
            <label for="interviewTime_${index}">Schedule Interview</label>
            <input type="datetime-local" id="interviewTime_${index}">
            <button onclick="scheduleInterview(${index})">Schedule</button>
        </div>
        `;
        applicationscontainer.appendChild(card);
    });
}

window.scheduleInterview=function(index){
    let timeInput=document.getElementById(`interviewTime_${index}`);
    if(!timeInput.value){
        alert("Please select a date and time");
        return;
    }
    let interviews=JSON.parse(localStorage.getItem("interviews"))||[];
    interviews.push({
        company:applications[index].company,
        description:applications[index].description,
        time:timeInput.value
    });
    localStorage.setItem("interviews",JSON.stringify(interviews));
    alert("Interview scheduled!");
    timeInput.value="";
};

renderApplications();
