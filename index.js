/*
let age = 25

if(age<18)
console.log("okk")
else if(age>=25)
console.log("its okk");
else
console.log("not okk")

let a=3

switch(a){
    case 1: console.log("hiii") 
            break;

    case 2: console.log("byee")
            break;

    default: console.log("not hi not bye")
}


let user = "xyz@gmail.com"
const pass ="123445"

if(user === "xyz@gmail.com"){
    if(pass == "123445"){
        console.log("Log in successfully")
    }
    else{
        console.log("Wrong pass")
    }
}
else{
    console.log("Invalid User ")
}
   


let grade = 75;

switch (true) {
    case grade >= 90 && grade <= 100:
        console.log("A");
        break;

    case grade >= 80 && grade < 90:
        console.log("B");
        break;

    case grade >= 60 && grade < 80:
        console.log("C");
        break;

    case grade >= 40 && grade < 60:
        console.log("D");
        break;

    default:
        console.log("Fail");
}


let a=3;
let count =0;

for(let i=1;i<=a/2;i++){
if(a%i==0){
    count++;
    
}
}
if(count == 1){
    console.log("prime")
}
else console.log("not prime")

let num=121
let rev=121
let sum=0
while(num>0){
    let d = num%10
    sum = d+ sum*10
    num=(num-d)/10
    
}
console.log(sum)
if(sum === rev){
    console.log("palindrome")
}
else console.log("not")

process.stdout.write("a")

process.stdout.write(" a")




for(let i= 1 ;i<=100;i++){
    if( i%5 == 0 && i %3 == 0){
        console.log("FizzBuzz")
    }
    else if(i%3 == 0){
        console.log("Fizz")
    }
    else if(i%5 == 0){
        console.log("Buzz")
    }
    else{ console.log(i)}
     
   
}

// declration function
    function add(a,b){
    return a+b
    
    }

    console.log(add(5,8))




// expression function
let x = function (a,b){
   
    return a+b;
}

console.log(x(10,7))




// arrow function mostly used now introduced in 2015
const arrow = (a,b) => a+b;

console.log(arrow(10,5))

let x=13
function add(a,b){
    console.log(x)
    return a+b
    
    }


    function my(){
        var x = 7
        console.log(x)
    }
my()
   
    


let num = 1234


console.log(rev(num))


function rev(num){
    let r=0
    while(num>0){
        let x = num%10
        r = r*10 + x

        num = (num-x)/10

    }
    return r
}



   */

//SELF CALLING FUNCTION I I F E (imediate invoke fun. expression)


// function sum(a){
//     sum=0
//  while(a>0){
//     let t = a%10;
//     let x=t
//     while(t > 0 && t>=2){
//         t=t-2;
//     }    
//     if(t == 0 ) sum+=x;
                                              
//     a = (a-x)/10
//  }
//  console.log(sum);
// }

// sum(22222)


// Js architecture   

//what is event loop ?

// js only have call stack 

// web api/node api have libuv

// console log is prited or executed first , then micro(promise func. , async ) and then macro (sttimeout(), set interval)

//example : 
//   console.log("A");
//   console.log("b");
//  setTimeout(() => {console.log("c")},1);
//   Promise.resolve().then(() => console.log("D"))  
//    output will be : A b D c

// let arr = new Array(1,2,3,4)
// let a = [1,2,3,4,5,6,7,8,99]
// console.log(arr.length)

// arr[10] =15

// for(let i=0;i<arr.length;i++){
// console.log(arr[i])
// }
// arr.length = 2
// console.log(arr)

//push() add element at the last index , pop() last element ko nikalega

 //let arr = new Array(1,2,3,4)
 
//let a = new Array(1,2,3,4)
// arr.push(5)
// console.log(arr)

// it removes 1st element
//arr.shift()

//it add element at first index
//arr.unshift(77)

// concat(a,b) adds two array
//arr =arr.concat(a)

//  let arr = new Array("this",2,"is" ,"okk",1,2)
 // joins all the elements and return them in string seprate with argument u pass in tthe array
//  a= arr.join("-->")
// console.log(a)

// arr.reverse()
//  console.log(arr);

//in slice(start , end) method elements are store from start to end -1 (must be store in new refrence) 
//b = arr.slice(0,3)

//splice(start index , count (of elements u want to dlete (0 if u want 0 deletion)), addelement )
// changes in original refrence
//arr.splice(0,3,"okkk")

// toString() convert array in to string seprated elements by (,) must be stored in new refrence to see changes 
//b = arr.toString();



// indexOf(10,start index) show index regarding value from L -> R
//console.log(arr.indexOf(1,0))


//lastIndexOf(value, start index) shows index from R->L 

//console.log(arr.lastIndexOf(2,2))

//  let arr = new Array(10,4,5,1,2)


 // for each loop its doesnot return anything and dont change original array not use continue and breaK KEY WORD
// // in function 1st var represnt value , 2nd index , 3rd array refrence
//  let x = arr.forEach( function(val ){
//     console.log(val);
//  });

//console.log(x); //  error dega undefined bcz for each doent return anything



//map()  return value as array  it is used for transform

// let a = arr.map((val)=>
//     val *2
// )

// console.log(a);

// filter is used when wee want to apply a condition on whole array it also return new arrayz
// let a = arr.filter((val) => val > 0 )

// console.log(a);

// find element in array if it  exsists then return true 
// let a = arr.includes("okk");

// Array.reduce((accumlator , current , index , array ) => acc + curr(ex :for doing sum,mul,div ) , 0 ) 
// return single value as sum or mul function 

// let x = arr.reduce((acc , cur , indx,arr)=> acc + cur , 0 (intialize acc as =0(any value)  else it will take 0th element as acc and curr as 1st element))
// console.log(x)

//can take 3 arguments or 1 and return element according to condition
 let arr = new Array(10,4,5,1,2)
// let a = arr.find((val , indx,arr) => indx >= 2 )
// console.log(a)


// same as find but return index instead of element
// let a = arr.findIndex((val , indx,arr) => val >= 2 )
// console.log(a)

// if u want to sort in acending array use this only for descending use b-a , for string dont need to write anything inside this : 
// let x =arr.sort((a,b) => a-b)
// console.log(arr)

// if all condition is true return true else false
// let c =arr.every((val , index,arr) => val >1)

// if  oneor more than one  value satisfy condition then it return true else false 

// let d = arr.some((val , i,arr) => val >=10)
// console.log(c,d)

