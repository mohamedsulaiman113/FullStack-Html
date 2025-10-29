// Number

var roll_number = 135;
console.log(roll_number);

//String

var emailId = "mojj77@gmail.com"
console.log(emailId);

//Boolean
var bool = false;
console.log(bool);

//undefined
var undefined_value;
console.log(undefined_value);

//object - Collection of key and value. It is a group of data(property)
var student_Details = {
    name : "Mohamed",
    age : 25,
    batch : "Morning",
    phone_no : 80989900,
    college : "Abc College",
    future_job : undefined
};

console.log(student_Details);

//there are 4 operation for object : Get object key value, Create new key value, update existing key value, delete existing key value

// To Get : object_variable_name.Key
console.log(student_Details.name);

//To create new key value : object_variable_name.newKey = value;
student_Details.last_name = "Sulaiman";

//To Update existing key value : object_variable_name.existingKey = value;
student_Details.future_job = "IT";

//To delete existing key value : delete object_variable_name.existingKey
delete student_Details.batch;

console.log(student_Details);

//Array: Collection of list of data with similar data type. It has a default index of zero(0)

//List of number
var student_rollnumber = [1,2,3,4,5,6,7];
//List od string
var student_name = ["Lukman", "Abu", "Karthik", "murali", "Siva"];

//List of object
var student_lists = [
    {
        name : "Siva",
        age : 26
    },
    {
        
        name : "Murali",
        age : 26
    },
    {
        name : "Sulaiman",
        age : 25
    }
];

console.log(student_rollnumber);
console.log(student_name);
console.log(student_lists);


//get the array by index
console.log(student_lists[1]);

//get the array's inside object property
console.log(student_lists[2].name);

//insert an array
//It has two ways which uses Push()  and Unshift() predefined function  --> Push add at last rather Unshift add at beginning
student_lists.push({name : "Lukman", age : 20}, {name : "Abu", age : 18})

student_lists.unshift({name : "Karthik", age : 27})

console.log(student_lists);


//update array list
student_lists[2] = {name : "Raj"}
student_lists[3] = {name : "Nazi", age : 26}

//Delete arra list
//it has three pre defined function used to remove an value from an array
//Pop() --> Remove the last value in the array
//Shift() --> Remove the first value in the array
//Splice() --> It is used to remove with the index and it's property is index and next no count(which will remove this given count after the given index)

 student_lists.pop();
 student_lists.shift();
 student_lists.splice(1, 2);


//Function: Block of code which work with the action(Event)
function alert_message(){
    var message = "High Alert";
    alert(message); //Alart is used for popup message
}


//Types of function creation

//Type - 1
// function function_name(){ //Global functiom
//     code
// }


// Type-2
// var function_name = function(){  //Local functiom
//     code
// }

// Type-3
// function(){  //Callback or annonymous functiom
//     code
// }

// Type-4
// const function_name = () => {  //Arrow function(Es 6 or ES2015)
//     code
// }

// Type-5
// () => {  //Annonymous arrow function(Es 6 or ES2015)
//     code
// }

// Type-6
// (function(){  //IIFE(Immediately invoked Function expression)
//     code
// })();

// (() => {  //IIFE(Es 6 or ES2015)
//     code
// })();

//if else
function validate_Voter_Age(){
    var age = prompt("Enter the Age");
    if(age >= 18)
    {
        alert(age + "- This is an Valid age for Voting");
    }
    else{
        alert(age + "- This is not an Valid age for Voting");
    }
}

//Multiple if else
function Age_Category(){
    var age = prompt("Enter the Age");
    const min_age = 18;
    if(age < min_age)
    {
        alert(age + "- Minor");
    }
    else if(age >= min_age && age < 60)
    {
        alert(age + "- Major");
    }
    else{
        alert(age + "- Super Citizen");
    }
}


//for(Intialization, condition, increment/decrement)
function find_Even_Number(){
    let last_Number = prompt("Enter last Number");
    for(var count = 0; count <= last_Number; count++)
    {
        if(count % 2 === 0)
        {
            console.log(count, "is an Even Number");
        }
    }
}

//While : Entry level check (Not recommended)
let count1 = 5;
while(count1 >= 0)
{
    console.log("While running with -", count1);
    count1--;
}

//do-While : Exit level check
var count2 = -1;
do{
    console.log("While running with -", count1);
    count1--;
}while(count1 >= 0);


//swith case
function find_Day_By_Number(){
    let day = parseInt(prompt("Enter Number of Day")); //Parseint used to convert the value from one datatype(string) to integer

    switch(day)
    {
        case 0:
            alert("Sunday");
            break;
        case 1:
            alert("Monday");
            break;
        case 2:
            alert("Tuesday");
            break;
        case 3:
            alert("Wednesday");
            break;
        case 4:
            alert("Thursday");
            break;
        case 5:
            alert("Friday");
            break;
        case 6:
            alert("saterday");
            break;
        default:
            alert("Out of range");
    }
}

//local scope - Variable declared inside a function. Which can only be accessable with in function
//global scope - variable declared with it's value outside the function. Which can accessable though the file
//Automatic global scope- varaiable declare without assigning it's value(undefined) then assigning value inside any function is taken as automatically global and it's value reflect as global

//Local storage - store data in local without communicating to server. And not clear even though we closed the session and there is no date to clear

localStorage.setItem("Name", "Sulaiman-Lukman");
localStorage.setItem("Id", 1)

//To get Local storage
console.log(localStorage.getItem("Name"));

//To remove particular item
localStorage.removeItem("Name");
console.log(localStorage.getItem("Id"));

//To clear all from localstorage
localStorage.clear();

//Object is not storable in localstorage. So to store we use json formatter

var my_information = {
    id : 1,
    name : "Sulaiman",
    age : 25
}

//Object to string to store in localstorage

var object_to_string = JSON.stringify(my_information);

localStorage.setItem("my_information", object_to_string);

var string_output = localStorage.getItem("my_information");

//back to object from string using json parse
var json_parse = JSON.parse(string_output);

console.log(string_output); // this retuirn string
console.log(json_parse); // this return json object

//session storage(temporary). Which store same as local storage but clear when the session window is closed
//All syntax of sessionstorage is same as local storage

sessionStorage.setItem("Age", 25);
sessionStorage.setItem("First_name", "Mohamed")

//To get Local storage
console.log(sessionStorage.getItem("First_name"));

//To remove particular item
sessionStorage.removeItem("Name");
console.log(sessionStorage.getItem("Age"));

//To clear all from localstorage
sessionStorage.clear();

//Timers
//setTimer - It is used to delay the code execution

function timeout_alert(){ //This is execute with button in html
    setTimeout(function(){
        //alert("timeout over")
    }, 3000);  //Time will be given in millisecond eg) 1000 ms equal 1 sec
}

(function(){
    timeout_alert(); // this is executed when browser session started without calling any function from html
})();

//setInterval - It is used to run a code on a given period of time in the loop. It will not stop if it is statrtrd top stop this we need to use inbuid function of clearinterval()

var timer_interval = setInterval(function(){
    console.log("timer interval")
}, 3000);

function stopTimerInterval(){
    clearInterval(timer_interval);
}

//class - It is same like C# coding which is an container consist of methods
//Method - placed inside the class for the functionality

class Authentication{ //Naming conversion should be in Pascal case
    loginPage(){ //Naming conversion should be in camel case like function and variable name
        //alert("This is login page");
    }

    registerPage(){
        //alert("This is register Page");
    }
}

let auth = new Authentication();
auth.loginPage();

console.log(auth);

//Inheritance - We can inherit the parent class using extend keyword
class ChildClass extends Authentication{

}

var child = new ChildClass();
child.registerPage(); // even though we don't have any coding in ChildClass we can inherit and use from it's parent class(Authorization)

//ES5 - Variable creation; // It will work all over the function irrespective of block
//var variableName = Value;

//ES6 - Variable creation;
// let variableName = value; //It is a block level scope which works under {} where it is created(conditional elements like (if,elseif), functions and methods)
// const variableName = value; // It is a constant value which cannot be change after assigned

function blockLevel(){
    if(true){
        var es5Variable = "Variable created with ES5";
        let es6Variable = "Variable created with ES6";
    }

    console.log(es5Variable);
    console.log(es6Variable);// It will throw error as it can be only used in if condition block level
}

//function with es6
// const functionName = () => {
//     //code
// }