// create a user object that stores name and email and has login method which prints user logged in
// let user = {
//     name : "nandini",
//     age : 20,
//     email : "nandinisaini18@gmail.com",
//     login : function(){
//         console.log("user logged in");
//     }
// }
// user.login();
// write using class
// class User{
//     constructor(name , email){
//         this.name = name,
//         this.email = email
//     }
//     login(){
//         console.log("logged in")
//     }
// }
// let user1 = new User("nandini" , "nansjj@hjk.h");
// console.log(user1)
// let user2 = new User("nand" , "nand@hjk.h");
// console.log(user2)
// let user3 = new User("shuvani" , "shivani@hjk.h");
// console.log(user3)
// let user4 = new User("mehek" , "mehekj@hjk.h");
// console.log(user4)
// let user5 = new User("shruti" , "shruti@hjk.h");
// console.log(user5)

// let product = {
//     name : "mobile",
//     price : 10000,
//     discountedPrice : function(){
//         return this.price - 1000;
//     }
// }
// console.log(product.discountedPrice());


// create a car class with brand and speed
// class Car{
//     constructor(brand , speed){
//         this.brand = brand,
//         this.speed = speed;
//     }
//     drive(){
//         return(this.brand + "-" + this.speed)
//     }
// }
// let car = new Car('suzuki','200km/hr')
// let car1 = new Car('hyundai','100km/hr')


// create a studnet class whose constructor accepts name and rollno
// class Student{
//     constructor(name , roll){
//         this.name = name,
//         this.roll = roll;
//     }
//     introduce(){
//         return (this.name + "-" + this.roll)
//     }
// }
// let Stud = new Student('nandini' , 56)

// // create a student class whose constructor accepts the name and roll no
// class Student{
//     constructor(name , rollno){
//         this.name = name,
//         this.rollno = rollno
//     }
//     introduce(){
//         console.log(this.name +"-" + this.rollno)
//     }
// }
// let stud = new Student('nandini' , '56')


// let user = {
//     name : "nnandini saini",
//     email : "nandini@123",
//     login : function(){
//         return "user logged in";
//     }
// }

// class User{
//     constructor(){
//         this.name = "nandini";
//         this.email = "nandini@123";
//     }
//     login(){
//         console.log("user logged in");
//     }
// }
// let u1 = new User();
// console.log(u1.login)

// let product = {
//     name : "car",
//     price : 2000,
//     discountedPrice : function() {
//         return this.price - 200
//     }
// }

// class Car{
//     constructor(brand , speed){
//         this.brand = brand;
//         this.speed = speed;
//     }
//     drive(){
//         return (this.brand + "-" + this.speed)
//     }
// }
// let car = new Car('suzuki' , "200km/hr")
// let car1 = new Car('hyundai' , "180km/hr")


// class Student{
//     constructor(name , rollno){
//         this.name = name ;
//         this.rollno = rollno;
//     }
//     introduce(){
//         return (this.name +" "+ this.rollno)
//     }
// }
// let std = new Student("nandini" , 56)

// let obj = {
//     name : function (){
//         console.log(this);
//     },
//     class : () => {
//         console.log(this)
//     }
// }
// obj.name();
// obj.class();

// function user(){
//     this.name = "nandini"
// }
//     // this.login = function(){
//     //     console.log("hjhujjh")
//     // }
//     // };
// user.prototype.login = function(){
//     console.log("logged in")
// }
// let er1 = new user();

// let laptop = {
//     brand : "hp",
//     price : 100000,
//     start : function(){
//         console.log("started")
//     },
//     finalPrice : function(){
//         let total = this.price + this.price*0.1;
//         return total;
//     }
// }

// class Employee{
//     constructor(name , salary){
//         this.name = name ;
//         this.salary = salary ;
//     }
//     showDetails(){
//         return (this.name +"-"+ this.salary)
//     }
// }
// let em1 = new Employee('nandini' ,10000)
// let em2 = new Employee('shruti' ,1800)
// let em3 = new Employee('mehek' ,1080)        