// ใน app.js ประกาศ Function ด้วยคำสั่ง function ชื่อ calculateTotal
// ให้ Function รับ parameter 1 ตัว ชื่อ price
// ภายใน Function ให้ใช้ console.log() แสดงข้อความ Total price: <price> THB
function calculateTotal(price) {
  console.log(`Total price: ${price} THB`); //Total price: <price> THB
}

// เรียกใช้ calculateTotal โดยส่ง argument เป็น 500
calculateTotal(500)

// ประกาศตัวแปร applyDiscount ด้วย const
// กำหนดค่าให้ applyDiscount เป็น Function ที่ ไม่มีชื่อ (anonymous function) และรับ parameter 1 ตัว ชื่อ discount
// ภายใน Function ให้ใช้ console.log() แสดงข้อความ You saved: <discount> THB ด้วย Template Literal
const applyDiscount = (discount) => {
  console.log(`You Saved: ${discount} THB`); //Total price after discount: <price - discount> THB
}
// เรียกใช้ applyDiscount โดยส่ง argument เป็น 50
applyDiscount(50)