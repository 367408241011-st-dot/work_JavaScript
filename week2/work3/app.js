// ใน app.js ประกาศ Function ด้วยคำสั่ง function ชื่อ myFunction
// ห้ Function รับ parameter 2 ตัว ชื่อ p1 และ p2
// ภายใน Function ให้ใช้ return ส่งค่ากลับ เป็นผลคูณของ p1 กับ p2
function myFunction(np1, p2) {
     return np1 * p2;
}

// ประกาศตัวแปร x ด้วย let
// เรียกใช้ myFunction โดยส่ง argument เป็น 4 และ 3 แล้วเก็บค่าที่ได้ไว้ใน x
let x = myFunction(4, 3);
// แสดงผล x ด้วย console.log()
console.log(x);
