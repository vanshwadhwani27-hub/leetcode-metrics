document.addEventListener("DOMContentLoaded", function(){
    const searchbutton=document.getElementById("search-button");
    const usernameInput=document.getElementById("user-input");
    const statsContainer=document.querySelector(".stats-container");
    const easyProgressCircle=document.querySelector(".easy-progress");
    const mediumProgressCircle=document.querySelector(".medium-progress");
    const hardProgressCircle=document.querySelector(".hard-progress");
    const easyLabel=document.getElementById("easy-label");
    const mediumLabel=document.getElementById("medium-label");
    const hardLabel=document.getElementById("hard-label");
    const cardStatsContainer=document.querySelector(".stats-cards");

    function validateUsername(username){
        if(username.trim()===""){
            alert("please enter a valid username");
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,30}$/;
        const isMatching = regex.test(username);
        if(!isMatching){
            alert("invalid username");
        }
        return isMatching;
    }

    async function fetchUserDetails(username){
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
        try{
            searchbutton.textContent="Searching...";
            searchbutton.disabled=true;

            const response = await fetch(url);
            const parseData = await response.json();

            if (parseData.status === "error") {
                throw new Error("Username not found");
            }
            
            displayUserStats(parseData);
        }

        catch(error){
            statsContainer.innerHTML=`<p>${error.message}</p>`
        }
        finally{
            searchbutton.textContent="Search";
            searchbutton.disabled=false;
        }
    }

    function updateProgress(solved,total,label,circle){
        const progressPercent=(solved/total)*100;
        circle.style.setProperty("--progress-degree",`${progressPercent}%`);
        label.textContent=`${solved}/${total}`;
    }

    function displayUserStats(parseData){
        const totalEasyQues=parseData.totalEasy;
        const totalMediumQues=parseData.totalMedium;
        const totalHardQues=parseData.totalHard;

        const solvedEasyTotalQuestions=parseData.easySolved;
        const solvedMediumTotalQuestions=parseData.mediumSolved;
        const solvedHardTotalQuestions=parseData.hardSolved;

        updateProgress(solvedEasyTotalQuestions,totalEasyQues,easyLabel,easyProgressCircle);
        updateProgress(solvedMediumTotalQuestions,totalMediumQues,mediumLabel,mediumProgressCircle);
        updateProgress(solvedHardTotalQuestions,totalHardQues,hardLabel,hardProgressCircle);

        const cardsData = [
            { label: "Ranking:", value: parseData.ranking },
            { label: "Contribution Points:", value: parseData.contributionPoints },
            { label: "Acceptance Rate:", value: `${parseData.acceptanceRate}%` }
        ];

        cardStatsContainer.innerHTML = cardsData
        .map(data => `
            <div class="card">
                <h3>${data.label}</h3>
                <p>${data.value}</p>
            </div>
        `)
        .join("");

    }

    searchbutton.addEventListener('click',function(){
        const username = usernameInput.value;
        console.log("searchign for user:",username);
        if(validateUsername(username)){
            fetchUserDetails(username);
        }
    })
});

