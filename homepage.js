var Data = [];

function saveData(){
    let username = document.forms["therapist-form"]["username"].value;
    let score = document.forms["therapist-form"]["score"].value;

    let Datas = {
        item: username,
        score: score
    }

    Data.push(Datas);
    localStorage.setItem("Data", JSON.stringify(Data));

    let savedData = JSON.parse(localStorage.getItem("Data"));

    for(let i = 0; i < savedData.length; i++){
        console.log(savedData[i]);
    }
}
function printUsername(){
    console.log(Data);
}
