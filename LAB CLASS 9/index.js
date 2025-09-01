var a = 15;
var a=14;
document.writeln(a);

let b=100;
document.writeln(b);
let c= "Meawrer";
let v = 73.346;

document.writeln(typeof(b));
document.writeln(typeof(c));
document.writeln(typeof(v));

let s = b.toString();
document.writeln(s);


let x="100.53";
let y=32.347;
x=parseFloat(x);
document.writeln("</br>"+ typeof(x));

document.writeln("</br>"+ Number("ASDDDF"));
document.writeln("</br>"+ Number("175646.99"));
document.writeln("</br>"+ y.toFixed(3));
document.writeln("</br>"+ y.toPrecision(5));

let studFirstName, studLastName  = prompt("Enter your First Name")+ prompt("Enter your Last Name");

document.writeln("</br> <p style='color:red;'>"+ 
    studFirstName + " " + studLastName +"</p>");


