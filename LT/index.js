//Object: thuoccj tính (key-tên thuoc tinh:value-gia tri thuoc tinh)

//khoi tao Ob
let person={

};

let person_v2={
    id:0,
    name: "Tai",
    age: 18,
    sex: "male",



};
console.log(person_v2);
//cach 1: dot notation
console.log(`ten cua m la:${person_v2.name}`);
//cach 2: bracket notation
console.log(`ten cua m la:${person_v2["name"]}`);

//create
person_v2.email = "nxtai@gmail.com";
console.log(person_v2);
//update
 person_v2.age=20;
 //delete
 delete person_v2.name;
 console.log(person_v2);
 