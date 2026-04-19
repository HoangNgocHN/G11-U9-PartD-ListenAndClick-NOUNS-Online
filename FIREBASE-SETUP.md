# Firebase Setup — Listen & Click Online

Hướng dẫn 5 phút để biến bản offline thành online realtime qua internet.

---

## 1. Tạo Firebase project (2 phút)

1. Vào **https://console.firebase.google.com/**
2. Đăng nhập bằng Google account
3. Click **"Add project"** → đặt tên (VD: `lnc-classroom`) → **Continue**
4. Disable Google Analytics (không cần) → **Create project**
5. Đợi 30 giây → **Continue**

---

## 2. Bật Realtime Database (1 phút)

1. Sidebar trái → **Build → Realtime Database**
2. Click **"Create Database"**
3. Chọn location: **Singapore** (gần VN nhất) → **Next**
4. Chọn **"Start in test mode"** → **Enable**

Bạn sẽ thấy màn hình database trống với URL dạng:
```
https://lnc-classroom-default-rtdb.asia-southeast1.firebasedatabase.app/
```

---

## 3. Lấy Firebase config (1 phút)

1. Click biểu tượng **⚙️ Settings** (góc trái trên) → **Project settings**
2. Scroll xuống mục **"Your apps"** → click biểu tượng **`</>`** (Web)
3. Đặt nickname (VD: `lnc-web`) → **Register app**
4. Copy đoạn config tương tự như sau:

```js
const firebaseConfig = {
  apiKey: "AIzaSyC....",
  authDomain: "lnc-classroom.firebaseapp.com",
  databaseURL: "https://lnc-classroom-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "lnc-classroom",
  storageBucket: "lnc-classroom.appspot.com",
  messagingSenderId: "12345...",
  appId: "1:12345..."
};
```

---

## 4. Paste vào file `js/sync.js`

Mở file `js/sync.js`, tìm block:

```js
const FIREBASE_CONFIG = {
  apiKey:            "YOUR_API_KEY",
  ...
};
```

Thay toàn bộ bằng config vừa copy.

---

## 5. (Khuyến nghị) Cấu hình security rules

Mặc định test mode mở public 30 ngày. Để siết chặt:

1. Realtime Database → tab **Rules**
2. Paste rules sau, click **Publish**:

```json
{
  "rules": {
    "rooms": {
      "$roomCode": {
        ".read":  "$roomCode.matches(/^[A-Z0-9]{6}$/)",
        ".write": "$roomCode.matches(/^[A-Z0-9]{6}$/)",
        "messages": {
          ".indexOn": ["timestamp"]
        }
      }
    }
  }
}
```

Rules này:
- Chỉ cho đọc/ghi vào path `/rooms/{6-ký-tự}`
- Index theo `timestamp` để truy vấn nhanh

---

## 6. Test

### Trên 1 máy (nhanh):
1. Mở `index.html` → chọn **TEACHER** → copy code
2. Mở tab mới, cùng URL → chọn **STUDENT** → paste code
3. Bấm Play Audio trên tab teacher → tab student phát âm thanh

### Giữa 2 máy (thực tế):
1. Deploy lên **GitHub Pages** (hoặc Netlify/Vercel)
2. GV mở link → TEACHER → share code qua Zoom
3. HS mở link → STUDENT → nhập code

---

## Giới hạn free tier

Firebase Spark (free):
- **100 kết nối đồng thời** → đủ cho 50 lớp × 2 người (GV + HS)
- **1 GB storage** → messages auto-prune sau 1 phút nên không bao giờ đầy
- **10 GB/tháng download** → xài vô tư

Nếu vượt giới hạn chuyển sang Blaze (pay-as-you-go) — thường ~0.5 USD/tháng.

---

## Troubleshooting

| Triệu chứng | Nguyên nhân | Fix |
|---|---|---|
| "Firebase SDK not loaded" | Chặn CDN | Check internet, refresh |
| "Permission denied" | Rules test mode hết hạn | Vào Rules, chỉnh lại |
| GV/HS không thấy nhau | Nhập sai code | Chữ IN HOA, 6 ký tự |
| Lag > 2s | Server xa | Đổi DB location sang Singapore |

---

## Mở rộng

- **Lớp có N học sinh (không chỉ 1):** Sửa `sync.js` để track từng HS bằng unique ID, presence map thành `{ student_1: {...}, student_2: {...} }`
- **Lưu điểm sau buổi:** Thêm `db.ref('history/{roomCode}').push(stats)` khi kết thúc
- **Teacher dashboard xem all students:** Query `rooms/{code}/students/*` và render list
