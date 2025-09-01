var name = "MAMUN";
var roll = 1971;
var year = "1st";
var courses = ["physics", "chemistry", "math"];

var student1 = {
    name : "Mamun",
    roll : 1971,
    year : "1st",
    courses : ["physics", "chemistry", "math"]
}

document.writeln(student1.name + " " + student1.roll + " " + student1.year + " " +student1.courses);

function Student(name, roll, year, courses){
    this.name= name;
    this.roll = roll;
    this.year = year;
    this.courses = courses;

    this.display = function(){
        document.writeln(this.name + " " + this.roll + " " +
             this.year + " " +this.courses);
    }
}
var student2 = new Student("adil", 123, 2025, 
    ["science", "history", "bangla"]);
student2.display();
document.writeln(student1.courses[1]);

document.writeln("<br>");
var text = document.getElementById("header1").innerText;
document.writeln(text);
text.innerHTML = "<p style='color:red;'>Hello</p>";

var text1= document.getElementsByTagName("h3");
document.writeln(text1[0].innerText);
document.writeln(document.getElementsByClassName("header2")[0].innerText);

var text2=document.querySelector('.header3');
document.writeln(text2.innerText);

var text3=document.querySelectorAll('.header3')[1];
document.writeln(text3.innerText);

document.querySelector("li a").innerHTML = "newContact";
