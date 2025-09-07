let students = [{
    rollnumber : 110,
    DOB: "2025-04-22",
    fname : "Aysha",
    college : "LBS College of Engineering",
    maths: 65,
    english: 80,
    physics: 75
},
{
    rollnumber : 111,
    fname : "Anoofa",
    DOB: "2025-04-23",
    college : "LBS College of Engineering",
    maths: 75,
    english: 30,
    physics: 65
},
{
    rollnumber : 112,
    fname : "Anara",
    DOB: "2025-04-23",
    college : "trikaripur College of Engineering",
    maths: 45,
    english: 90,
    physics: 25
},{
    rollnumber : 113,
    fname : "Afra",
    DOB: "2025-04-24",
    college : "LBS College of Engineering",
    maths: 15,
    english: 20,
    physics: 35
}
]

let text = document.querySelector("#rollno")
let date = document.querySelector("#dob")
let btn = document.querySelector("#submit")
let h4 = document.querySelector("h4")
let para = document.querySelectorAll("p")


btn.addEventListener("click",()=>{
    for(let i=0;i<students.length;i++){
        if (text.value == students[i].rollnumber) {
            if(date.value == students[i].DOB) {
               if (students[i].maths>=45 && students[i].physics>=45 && students[i].english>=45) {
                h4.textContent= "Congratulation, You are passed!!"
                para[0].textContent= `Rollnumber: ${students[i].rollnumber}`
                para[1].textContent=`Full Name : ${students[i].fname}`
                para[2].textContent= `DOB : ${students[i].DOB}`
                para[3].textContent= `College: ${students[i].college}`
                para[4].textContent= `maths: ${students[i].maths}`
                para[5].textContent= `physics: ${students[i].physics}`
                para[6].textContent= `English: ${students[i].english}` 
            


               } else {
                h4.textContent= "You are Failed"
                para[0].textContent= `Rollnumber: ${students[i].rollnumber}`
                para[1].textContent=`Full Name : ${students[i].fname}`
                para[2].textContent= `DOB : ${students[i].DOB}`
                para[3].textContent= `College: ${students[i].college}`
                para[4].textContent= `maths: ${students[i].maths}`
                para[5].textContent= `physics: ${students[i].physics}`
                para[6].textContent= `English: ${students[i].english}`                  
               }               
            } else {
                h4.textContent= "invalid dob number" 
                para[0].textContent= ""
                para[1].textContent= ""
                para[2].textContent= ""
                para[3].textContent= ""
                para[4].textContent= ""
                para[5].textContent= ""
                para[6].textContent= ""                  
               }                              
            
            break; 
         
        } else {
            h4.textContent= "invalid roll number"  
            para[0].textContent= ""
            para[1].textContent= ""
            para[2].textContent= ""
            para[3].textContent= ""
            para[4].textContent= ""
            para[5].textContent= ""
            para[6].textContent= ""         
        }
    }

})

let clear = document.querySelector("#reset")
clear.addEventListener("click",()=>{
    text.value = ""
    date.value = ""
    h4.textContent= ""  
    para[0].textContent= ""
    para[1].textContent= ""
    para[2].textContent= ""
    para[3].textContent= ""
    para[4].textContent= ""
    para[5].textContent= ""
    para[6].textContent= "" 
})