//Chapter 38-42

//Question1:
function func1 (a,b) {
    a = a + b
    console.log(a)
    
}
func1(5,8)

//Question2:
function func2 (year) {
   switch(year){
    case 2016: console.log("Leap year")
    break;
    case 2020: console.log("Leap year")
    break;
    case 2024: console.log("Leap year")
    break;
    case 2028: console.log("Leap year")
    break;
    case 2032: console.log("Leap year")
    break;
    case 2036: console.log("Leap year")
    break;
    default: console.log("Not leap year")
   }
}
func2(2024)
/*
//Question3:
function func3 (a,b,c) {
   var s = ( a + b + c ) / 2
   var area = s*(s - a)(s - b)(s - c)
   console.log(area)
}
func3(6,7,8) */

//Question4:
function func4 (a,b,c) {
   var avg = (a + b + c) / 3
   var persentage = ((a + b + c )/ 300) * 100
   console.log("Average-->",avg)
   console.log("Percentage-->",persentage+"%")
}
func4(78,89,91)