const FIREBASE_URL = "https://basic-html-8966e-default-rtdb.asia-southeast1.firebasedatabase.app/users.json";

// 1. ฟังก์ชันดึงรายชื่อมาแสดงผล
function getData() {
  const datac = document.getElementById("con");
  datac.innerHTML = ""; // ล้างข้อมูลเก่าก่อนโหลดใหม่

  fetch(FIREBASE_URL)
    .then(response => response.json())
    .then(data => {
      if (!data) {
        datac.innerHTML = "<p>ยังไม่มีข้อมูลชื่อในระบบ</p>";
        return;
      }

      // แปลง Object จาก Firebase เป็น Array แล้วแสดงผล
      Object.values(data).forEach(post => {
        const p = document.createElement("p");
        p.textContent = `Name: ${post.name || 'No Name'}`;
        datac.appendChild(p);
      });
    })
    .catch(e => console.error("Error loading data:", e));
}

// 2. ฟังก์ชันแอดชื่อใหม่ (ยิงไปหา Express Server พอร์ต 3000)
function addName() {
  const nameInput = document.getElementById("nameInput");
  const nameValue = nameInput.value.trim();

  if (!nameValue) {
    alert("กรุณากรอกชื่อก่อนกดแอด!");
    return;
  }

  fetch("http://localhost:3000/add-name", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: nameValue })
  })
  .then(response => response.json())
  .then(result => {
    if (result.success) {
      alert("แอดชื่อเรียบร้อยแล้ว!");
      nameInput.value = ""; // เคลียร์ช่องพิมพ์
      getData(); // โหลดรายชื่อใหม่ทันที
    } else {
      alert("เกิดข้อผิดพลาด: " + result.message);
    }
  })
  .catch(e => console.error("Error adding name:", e));
}

// โหลดรายชื่อทันทีเมื่อเปิดหน้าเว็บ
getData();
