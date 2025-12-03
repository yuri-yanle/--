document.addEventListener('DOMContentLoaded', () => {
    // 1. เลือกองค์ประกอบแสดงชื่อ (กล่องด้านบน)
    const displayElement = document.getElementById('province-name-display');
    
    // 2. เลือกเขตการปกครองทั้งหมด: ค้นหาทุกแท็ก <path> ภายใน SVG ที่มี id="china-map"
    const provinces = document.querySelectorAll('#china-map path');

    const defaultText = "鼠标移到地图上，以便查看省份名称";
    displayElement.textContent = defaultText;

    // 3. วนลูปเพื่อกำหนด Listener ให้กับ path ทั้งหมด (34 แห่ง)
    provinces.forEach(province => {
        
        // 3.1. เหตุการณ์เมื่อเมาส์เข้า (mouseenter)
        province.addEventListener('mouseenter', () => {
            // ดึงชื่อมณฑลจากแอตทริบิวต์ 'data-name'
            const provinceName = province.getAttribute('data-name');
            
            if (provinceName) {
                // แสดงชื่อที่ดึงมาในกล่องแสดงผล
                displayElement.textContent = provinceName;
            }
        });

        // 3.2. เหตุการณ์เมื่อเมาส์ออก (mouseleave)
        province.addEventListener('mouseleave', () => {
            // เมื่อเมาส์ออก ให้แสดงข้อความเริ่มต้น
            displayElement.textContent = defaultText;
        });

    });
});