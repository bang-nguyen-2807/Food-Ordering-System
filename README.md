# 🍔 Food Ordering & Delivery Management System

Hệ thống đặt món và điều phối giao đồ ăn toàn diện (Full-stack Ecosystem) được xây dựng theo kiến trúc hiện đại, hỗ trợ **4 phân quyền độc lập** (Khách hàng, Nhà hàng, Tài xế, Quản trị viên), tích hợp **Bản đồ định vị thông minh (GIS/Leaflet)**, **Trợ lý ảo AI (Google Gemini)**, **Hệ thống đánh giá sản phẩm (Product Review & Rating)** và **Hệ thống bảo mật đa tầng**.

---

## 📑 Mục Lục
- [1. Tính Năng Nổi Bật](#1-tính-năng-nổi-bật)
- [2. Kiến Trúc & Công Nghệ Sử Dụng](#2-kiến-trúc--công-nghệ-sử-dụng)
- [3. Sơ Đồ Chức Năng 4 Phân Quyền](#3-sơ-đồ-chức-năng-4-phân-quyền)
- [4. Sơ Đồ Quan Hệ Cơ Sở Dữ Liệu (ERD)](#4-sơ-đồ-quan-hệ-cơ-sở-dữ-liệu-erd)
- [5. Hướng Dẫn Cài Đặt & Khởi Chạy](#5-hướng-dẫn-cài-đặt--khởi-chạy)
- [6. Cấu Trúc Thư Mục](#6-cấu-trúc-thư-mục)
- [7. Thiết kế tính năng QR Banking](#7-thiết-kế-tính-năng-qr-banking)
- [8. Realtime với Socket.IO](#8-realtime-với-socketio)
- [9. Trò chuyện giữa Shipper và Khách hàng](#9-trò-chuyện-giữa-shipper-và-khách-hàng)

---

## 🌟 1. Tính Năng Nổi Bật

### 🗺️ Bản Đồ Số & Định Vị Tọa Độ (Map & Geocoding)
* **Leaflet & OpenStreetMap**: Tích hợp bản đồ tương tác trực quan cho cả **Khách hàng** và **Tài xế (Shipper)**.
* **Định tuyến thông minh (Smart Routing)**: Tự động vẽ lộ trình di chuyển tối ưu cho Shipper:
  $$\text{Vị trí Shipper} \longrightarrow \text{Nhà hàng (Lấy món)} \longrightarrow \text{Địa chỉ Khách (Giao hàng)}$$
* **Thuật toán Fallback Geocoding (Photon API)**: Tự động phân tích và bóc tách địa chỉ văn bản của người dùng để tìm tọa độ (Kinh độ/Vĩ độ) chính xác ngay cả khi địa chỉ nhập vào bị thiếu hoặc viết tắt.
* **Theo dõi đơn hàng theo thời gian thực (Live Order Tracking)**: Khách hàng có thể theo dõi tiến độ di chuyển và vị trí của Shipper ngay trên giao diện trực quan.
* **Cập nhật đơn hàng realtime bằng Socket.IO**: Nhà hàng nhận thông báo đơn mới, shipper nhận thông báo khi có đơn sẵn sàng giao, và khách hàng theo dõi trạng thái giao hàng mà không cần tải lại trang.

### 💬 Trò Chuyện Giữa Shipper Và Khách Hàng
* **Chat theo đơn hàng**: Shipper và khách hàng trao đổi trực tiếp về đơn đang giao.
* **Quản lý trạng thái hội thoại**: Hội thoại được đánh dấu `online` khi bắt đầu và `offline` khi kết thúc.
* **Lưu lịch sử tin nhắn**: Tin nhắn lưu người gửi (`user` hoặc `shipper`), trạng thái gửi và thời gian tạo; danh sách tự cuộn đến tin nhắn mới nhất.
* **Kiểm tra quyền theo đơn**: API shipper dùng danh tính từ JWT và chỉ truy cập hội thoại gắn với đơn được giao cho shipper đó.

Các endpoint hội thoại:

| Vai trò | Method | Endpoint | Dữ liệu chính |
|---|---|---|---|
| Khách hàng | `POST` | `/user/conversation/CreateConversation` | `UserId`, `ShipperId`, `OrderId`, `Status` |
| Khách hàng | `GET` | `/user/conversation/getConversationMessenger?UserId={UserId}&ShipperId={ShipperId}&OrderId={OrderId}` | Tham số query xác định hội thoại |
| Khách hàng | `POST` | `/user/conversation/requestMessenger` | `ConversationId`, `Descriptions`, `Status`, `SenderType` |
| Shipper | `POST` | `/shipper/conversation/CreateConversation` | `OrderId`, `Status`; shipper được xác định từ JWT |
| Shipper | `GET` | `/shipper/conversation/getConversationMessenger?OrderId={OrderId}` | `OrderId`; shipper được xác định từ JWT |
| Shipper | `POST` | `/shipper/conversation/requestMessenger` | `ConversationId`, `Descriptions`, `Status`; backend gán người gửi là shipper |

### 🤖 Trợ Lý Trí Tuệ Nhân Tạo (Google Gemini AI)
* **AI Chatbot cho Khách hàng (Customer Support)**: Tư vấn chọn món ăn theo sở thích, gợi ý thực đơn phù hợp, giải đáp thông tin món ăn và trạng thái đơn hàng.
* **AI Chatbot cho Nhà hàng (Business Assistant)**: Tích hợp ngay trong **Dashboard** và **Manager Menu**:
  * Phân tích dữ liệu doanh thu và xu hướng món ăn bán chạy.
  * Đưa ra lời khuyên tối ưu hóa thực đơn và điều chỉnh chiến lược kinh doanh.

### ⭐ Hệ Thống Đánh Giá & Phản Hồi Món Ăn (Product Review & Rating)
* **Xác thực người mua thực tế (Verified Purchase Review)**: Chỉ cho phép khách hàng đánh giá những món ăn trong các đơn hàng đã được giao nhận thành công (`OrderStatus = 'COMPLETED'`), loại bỏ đánh giá ảo.
* **Cơ chế chống Spam bằng Unique Constraint**: Thiết lập ràng buộc duy nhất `UNIQUE(OrderId, MenuItemId)` tại CSDL, đảm bảo mỗi món trong đơn hàng chỉ được đánh giá duy nhất một lần.
* **Đánh giá đa chiều & Trực quan**:
  * Chấm điểm xếp hạng linh hoạt từ **1 đến 5 sao**.
  * Viết nhận xét chi tiết kèm hình ảnh thực tế của món ăn (`ImageUrl`).
* **Thống kê & Phân tích chất lượng món ăn**:
  * Tự động tổng hợp số lượt đánh giá theo quán ăn và từng món (`getSumReview`).
  * Phân tích phân bổ số lượng đánh giá theo từng mức sao từ 1★ đến 5★ (`getCountStarReview`), giúp thực khách an tâm đặt món và nhà hàng cải thiện chất lượng phục vụ.

### 🛡️ Bảo Mật Đa Tầng (Enterprise Security)
* **Bcrypt Password Hashing (10 Salt Rounds)**: Mã hóa mật khẩu an toàn chuẩn công nghiệp với cơ chế tự động nâng cấp (Auto-migration) cho tài khoản cũ khi đăng nhập.
* **Xác thực JWT (JSON Web Token)**: Phân quyền truy cập tài nguyên (Role-Based Access Control - RBAC) nghiêm ngặt cho từng vai trò người dùng.
* **Rate Limiting**: Tích hợp `express-rate-limit` trên toàn bộ API backend nhằm ngăn chặn các cuộc tấn công DDoS, Brute-force và Spam request.
* **SQL Injection Prevention**: Sử dụng Parameterized Queries với Connection Pooling trong Microsoft SQL Server (`mssql`).

---

## 💻 2. Kiến Trúc & Công Nghệ Sử Dụng

| Tầng | Công nghệ / Thư viện | Vai trò |
| :--- | :--- | :--- |
| **Frontend** | **Next.js 16 (App Router)** | Framework React 19 tối ưu SSR/CSR và SEO |
| | **Redux Toolkit (RTK)** | Quản lý State tập trung toàn ứng dụng |
| | **Tailwind CSS v4** | Hệ thống Styling hiện đại, responsive cao cấp |
| | **Leaflet & React-Leaflet** | Hiển thị bản đồ, marker, route chỉ đường |
| | **Lucide React** | Bộ icon giao diện trực quan |
| **Backend** | **Node.js & Express 5** | RESTful API Server hiệu năng cao |
| | **TypeScript** | Định kiểu tĩnh an toàn, hạn chế lỗi runtime |
| | **Socket.IO** | Giao tiếp realtime hai chiều; phân phối event qua các room |
| | **Controller - Service - Repository** | Kiến trúc Clean Architecture tách biệt logic rõ ràng |
| | **Google Generative AI SDK** | Kết nối Gemini AI Model (`gemini-3.5-flash-lite`) |
| | **Bcrypt & JWT** | Băm mật khẩu và cấp phát token phiên đăng nhập |
| | **Express Rate Limit** | Giới hạn tần suất gọi API bảo vệ hệ thống |
| **Database** | **Microsoft SQL Server (MS SQL)** | Cơ sở dữ liệu quan hệ, lưu trữ dữ liệu có cấu trúc |
| | **Spatial Geography Data** | Hỗ trợ kiểu dữ liệu địa lý lưu kinh độ/vĩ độ |

---

## 👥 3. Sơ Đồ Chức Năng 4 Phân Quyền

```mermaid
graph TD
    System((Hệ Thống Food Ordering))

    %% Phân quyền CUSTOMER
    System --> Customer[👤 Khách Hàng - Customer]
    Customer --> C1[Khám phá món ăn & Nhà hàng]
    Customer --> C2[Giỏ hàng & Áp dụng Mã giảm giá]
    Customer --> C3[Đặt hàng & Thanh toán COD/Banking]
    Customer --> C4[Theo dõi Shipper trên Bản đồ Leaflet]
    Customer --> C5[Quản lý thông tin & Sổ địa chỉ nhận]
    Customer --> C6[Trò chuyện cùng AI Chatbot tư vấn món]
    Customer --> C7[Đánh giá món ăn 1-5 sao & ảnh thực tế]
   Customer --> C8[Trò chuyện với Shipper theo đơn đang giao]

    %% Phân quyền SHIPPER
    System --> Shipper[🛵 Tài Xế - Shipper]
    Shipper --> S1[Bật/Tắt trạng thái Online nhận đơn]
    Shipper --> S2[Xem danh sách đơn hàng chờ giao]
    Shipper --> S3[Nhận đơn & Cập nhật trạng thái giao hàng]
    Shipper --> S4[Bản đồ chỉ đường: Shipper - Quán - Khách]
    Shipper --> S5[Lịch sử các chuyến giao & Thu nhập]
   Shipper --> S6[Trò chuyện với Khách hàng theo đơn đang giao]

    %% Phân quyền MERCHANT
    System --> Merchant[🏪 Nhà Hàng - Merchant]
    Merchant --> M1[Dashboard thống kê doanh thu & đơn]
    Merchant --> M2[Quản lý thực đơn: Thêm/Sửa/Xóa món ăn]
    Merchant --> M3[Xác nhận đơn, chuyển trạng thái chế biến]
    Merchant --> M4[AI Chatbot hỗ trợ phân tích menu & bán hàng]
    Merchant --> M5[Theo dõi điểm đánh giá sao & phản hồi món ăn]

    %% Phân quyền ADMIN
    System --> Admin[👑 Quản Trị Viên - Admin]
    Admin --> A1[Dashboard tổng quan toàn hệ thống]
    Admin --> A2[Báo cáo & Phân tích chuyên sâu Analytics]
    Admin --> A3[Quản lý Người dùng & Đối tác Nhà hàng/Shipper]
    Admin --> A4[Quản lý Đơn hàng toàn hệ thống]
    Admin --> A5[Tạo & Phân phối Mã giảm giá CodeSale]
```

### Chi tiết các phân quyền:

1. **Khách hàng (Customer / User)**:
   - Tìm kiếm quán ăn theo danh mục (Categories: Đồ ăn, Đồ uống, Món chay, Pizza, Lẩu, Sushi, v.v.).
   - Quản lý giỏ hàng (`Cart`, `CartItems`), lưu giữ nhiều món theo từng nhà hàng.
   - Áp dụng mã giảm giá (`AdminCode` / `CodeSale`) trừ theo % hoặc số tiền cố định.
   - Xem hóa đơn điện tử (`BILL`), chọn phương thức thanh toán (`CASH` hoặc `BANKING`).
   - Sổ địa chỉ (`UserAddress`): Thêm, sửa, xóa nhiều địa chỉ nhận hàng linh hoạt.
   - **Tương tác AI Chatbot**: Nhận đề xuất món ăn thông minh theo khẩu vị.
   - **Trò chuyện với shipper**: Mở hội thoại từ trang theo dõi giao hàng, gửi và xem tin nhắn theo đơn.
   - **Đánh giá món ăn (Product Review)**: Xem danh sách đơn hoàn thành, xếp hạng 1-5 sao, nhận xét và gửi kèm hình ảnh thực tế của món ăn.

2. **Tài xế (Shipper)**:
   - Dashboard theo dõi các đơn hàng ở trạng thái `READY_FOR_PICKUP` hoặc `FINDING_DRIVER`.
   - Nhận đơn và chuyển đổi mốc tiến độ giao nhận:
     $$\text{ACCEPTED} \rightarrow \text{ARRIVED\_AT\_STORE} \rightarrow \text{PICKED\_UP} \rightarrow \text{ARRIVED\_AT\_BUYER} \rightarrow \text{DELIVERED}$$
   - Xem tọa độ GPS và lộ trình đường đi trực tiếp trên bản đồ Leaflet.
    - **Trò chuyện với khách hàng**: Nhắn tin về đơn đang giao; danh tính shipper được xác thực bằng JWT.

3. **Nhà hàng (Merchant)**:
   - Quản lý thực đơn (`MenuItems`): Bật/tắt trạng thái còn món, đổi giá, hình ảnh, thứ tự hiển thị.
   - Quản lý nhóm món theo nhà hàng (`CategoriesRestaurant`).
   - Xử lý đơn hàng: Tiếp nhận (`CONFIRMED`), bắt đầu nấu (`PREPARING`), báo món xong (`READY_FOR_PICKUP`).
   - **AI Business Assistant**: Nhận hỗ trợ từ Gemini AI về thống kê và gợi ý món bán chạy.
   - **Quản lý uy tín & chất lượng**: Nắm bắt tổng số lượng đánh giá, bảng phân bổ sao từ 1★ đến 5★ để nâng cao chất lượng món ăn và dịch vụ.

4. **Quản trị viên (Admin)**:
   - Thống kê toàn diện về doanh thu, số lượng đơn đặt, tỷ lệ hoàn tất đơn.
   - Quản lý danh sách tài khoản, khóa hoặc phân quyền hệ thống (`SystemRole`).
   - Quản lý danh mục món ăn dùng chung toàn hệ thống.
   - Tạo mã khuyến mãi: Thiết lập ngày bắt đầu, ngày hết hạn, giới hạn số lượt dùng và số tiền giảm tối đa.

### Tài khoản ngân hàng của nhà hàng

Nhà hàng cần cấu hình tài khoản nhận tiền trước khi khách có thể thanh toán bằng QR:

- Chọn ngân hàng từ danh sách VietQR.
- Nhập mã ngân hàng/BIN (`BANK_ID`), số tài khoản và tên chủ tài khoản.
- Chọn mẫu QR (`TEMPLATE`).
- Xem, thêm, cập nhật hoặc xóa tài khoản nhận tiền.
- Không cho phép một nhà hàng lưu trùng cùng một số tài khoản.

Các API quản lý tài khoản ngân hàng:

| Method | Endpoint | Mô tả |
|---|---|---|
| `GET` | `/restaurant/infoRestaurant/getListBank` | Lấy danh sách ngân hàng từ VietQR |
| `GET` | `/restaurant/infoRestaurant/getInfoAccountBank?UserId={UserId}` | Xem tài khoản của nhà hàng |
| `POST` | `/restaurant/infoRestaurant/addAccountBank?UserId={UserId}` | Tạo tài khoản nhận tiền |
| `PUT` | `/restaurant/infoRestaurant/updateAccountBank?UserId={UserId}` | Cập nhật tài khoản |
| `DELETE` | `/restaurant/infoRestaurant/deleteAccountBank?UserId={UserId}` | Xóa tài khoản |

---

## 🗄️ 4. Sơ Đồ Quan Hệ Cơ Sở Dữ Liệu (ERD)

```mermaid
erDiagram
    Users ||--o{ UserAddress : "có nhiều"
    Users ||--o{ Orders : "đặt"
    Users ||--o{ CodeSale : "sở hữu"
    Restaurants ||--o{ CategoriesRestaurant : "có nhóm món"
    Restaurants ||--o{ Orders : "nhận"
    Restaurants ||--o{ RestaurantManagers : "thuộc quyền"
    Restaurants ||--o{ Cart : "chứa trong"

    Categories ||--o{ CategoriesRestaurant : "phân loại"
    CategoriesRestaurant ||--o{ MenuItems : "chứa"

    AdminCode ||--o{ CodeSale : "phát hành"
    CodeSale ||--o{ Orders : "áp dụng cho"

    Orders ||--|{ OrderItems : "bao gồm"
    Orders ||--o| BILL : "xuất"
    Orders ||--o{ Deliveries : "điều phối"
   Orders ||--o{ ConversationsShipperToUser : "có hội thoại giao hàng"
    Orders ||--o{ ProductReview : "có đánh giá"
    UserAddress ||--o{ Orders : "địa chỉ giao"

    MenuItems ||--o{ OrderItems : "được đặt"
    MenuItems ||--o{ CartItems : "thêm vào"
    MenuItems ||--o{ ProductReview : "nhận đánh giá"

    Cart ||--o{ CartItems : "chứa"

    Shipper ||--o{ Deliveries : "nhận giao"
   Shipper ||--o{ ConversationsShipperToUser : "tham gia"
   Users ||--o{ ConversationsShipperToUser : "khách tham gia"
   ConversationsShipperToUser ||--o{ MessengerShipperToUser : "chứa tin nhắn"

    Users ||--o{ ProductReview : "gửi đánh giá"

    Users {
        int UserId PK
        string FullName
        string UserName UK
        string Password "Bcrypt Hash"
        string NumberPhone UK
        string Email UK
        string SystemRole "CUSTOMER/MERCHANT/SHIPPER/ADMIN"
    }

    UserAddress {
        int UserAddressId PK
        string AddressName
        string Addresses
        int UserId FK
    }

    Restaurants {
        int RestaurantId PK
        string RestaurantName
        string Addresses
        decimal Latitude
        decimal Longitude
    }

    MenuItems {
        int MenuItemId PK
        string NameMenuItems
        decimal Price
        bit is_available
        int CategoriesRestaurantId FK
    }

    Orders {
        int OrderId PK
        int UserId FK
        int RestaurantId FK
        string OrderStatus
        decimal SubTotal
        decimal DiscountAmount
        decimal DeliveryFee
        decimal TotalPrice
        datetime2 CreatedAt
    }

    Deliveries {
        int DeliveriesId PK
        string DeliveriesCode
        int OrderId FK
        int ShipperId FK
        string DeliveryStatus
        datetime2 PickupTime
        datetime2 DeliveryTime
    }

    Shipper {
        int ShipperId PK
        int UserId FK
        decimal Latitude
        decimal Longitude
        bit IsOnline
    }

   ConversationsShipperToUser {
      int ConversationId PK
      int ShipperId FK
      int UserId FK
      int OrderId FK
      string Status "online/offline"
      datetime2 CreatedAt
   }

   MessengerShipperToUser {
      int MessengerId PK
      int ConversationId FK
      string Descriptions
      string Status "sent/received"
      string SenderType "user/shipper"
      datetime2 CreatedAt
   }

    BILL {
        int BillId PK
        string BillCode
        int OrderId FK
        string PaymentMethod
        string PaymentStatus
    }

    Restaurants ||--o{ InfoAccountBankInRestaurant : "nhận thanh toán QR"

    InfoAccountBankInRestaurant {
        int InfoAccountBankInRestaurantId PK
        int RestaurantId FK
        string BANK_ID "Mã BIN"
        string ACCOUNT_NO
        string ACCOUNT_NAME
        string TEMPLATE
    }

    ProductReview {
        int ProductReviewId PK
        int OrderId FK
        int MenuItemId FK
        int UserId FK
        int StarReview "1 đến 5 sao"
        string TextReview
        string ImageUrl
        datetime2 CreatedAt
    }
```

---

## 🚀 5. Hướng Dẫn Cài Đặt & Khởi Chạy

### Yêu cầu môi trường
* **Node.js**: >= 18.x
* **Microsoft SQL Server**: 2017 trở lên
* **Git**

---

### Bước 1: Clone dự án & Thiết lập Database
1. Clone mã nguồn về máy:
   ```bash
   git clone https://github.com/bang-nguyen-2807/Food-Ordering-System.git
   cd Food-Ordering-System
   ```
2. Mở **SQL Server Management Studio (SSMS)**:
   * Chạy script [foodOrderingSystemDB.sql](file:///d:/TuHocNextjs-Nangcao/Nextjs-express-product/FoodOrderingSystem/foodOrderingSystemDB.sql) để tạo bảng và quan hệ.
   * Chạy script [dataInsertValue.sql](file:///d:/TuHocNextjs-Nangcao/Nextjs-express-product/FoodOrderingSystem/dataInsertValue.sql) để nạp dữ liệu mẫu ban đầu.

---

### Bước 2: Cài đặt và cấu hình Backend
1. Truy cập thư mục `back-end`:
   ```bash
   cd back-end
   npm install
   ```
2. Cấu hình file `.env` tại thư mục `back-end/`:
   ```env
   DB_USER=sa
   DB_PASSWORD=your_sql_password
   DB_SERVER=localhost
   DB_PORT=1433
   DB_NAME=FoodOrderingSystem
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRES_IN=1d
   GEMINI_API_KEY=your_google_gemini_api_key
   GEMINI_MODAL=gemini-3.5-flash-lite
   ```
3. Chạy Backend ở chế độ Development:
   ```bash
   npm run dev
   ```
   *Server sẽ lắng nghe tại: `http://localhost:5000` (hoặc cổng cấu hình)*

---

### Bước 3: Cài đặt và cấu hình Frontend
1. Mở cửa sổ terminal mới và truy cập vào `front-end/my-app`:
   ```bash
   cd front-end/my-app
   npm install
   ```
2. Cấu hình file `.env.local`:
   ```env
   NEXT_PUBLIC_API_KEY=your_optional_public_key
   ```
3. Chạy giao diện Next.js:
   ```bash
   npm run dev
   ```
4. Mở trình duyệt và truy cập: **`http://localhost:3000`**

---

## 📂 6. Cấu Trúc Thư Mục

```
Food-Ordering-System/
├── back-end/                     # REST API Backend (Express + TypeScript)
│   ├── src/
│   │   ├── config/              # Kết nối Database MS SQL
│   │   ├── controller/          # Điều hướng nhận request và response
│   │   ├── services/            # Xử lý Business Logic nghiệp vụ
│   │   ├── repositories/        # Thao tác truy vấn Database SQL
│   │   ├── routes/              # Định nghĩa các endpoint API
│   │   ├── middleware/          # Rate limiter, Auth guard JWT
│   │   ├── utils/               # JWT token, Password Hash, Helper
│   │   └── server.ts            # Entrypoint Backend
│   ├── package.json
│   └── tsconfig.json
│
├── front-end/my-app/             # Next.js 16 Application
│   ├── app/                     # App Router đa phân quyền
│   │   ├── admin/               # Module Quản trị viên
│   │   ├── restaurant/          # Module Quán ăn/Nhà hàng
│   │   ├── shipper/             # Module Tài xế & Bản đồ giao hàng
│   │   ├── users/               # Module Khách hàng & Đặt món
│   │   └── authentication/      # Đăng nhập & Đăng ký
│   ├── components/              # Reusable UI Components, Chatbot, Leaflet Map
│   ├── store/                   # Redux Toolkit Slices & Store
│   └── package.json
│
├── foodOrderingSystemDB.sql     # Script khởi tạo cấu trúc CSDL
├── dataInsertValue.sql          # Script nạp dữ liệu mẫu ban đầu
├── queryDB.sql                  # Các câu lệnh truy vấn mẫu
└── README.md                    # Tài liệu hướng dẫn dự án
```

---

## 💳 7. Chức năng QR Banking

- Nhà hàng thêm, xem, sửa và xóa tài khoản ngân hàng nhận tiền.
- Nhà hàng chọn ngân hàng và mẫu QR VietQR.
- Khách hàng chọn phương thức thanh toán chuyển khoản.
- Hiển thị mã QR theo tài khoản ngân hàng và tổng tiền đơn hàng.
- Khách hàng xác nhận đã chuyển khoản.
- Lưu trạng thái thanh toán của hóa đơn.
- Hỗ trợ các trạng thái: `UNPAID`, `PENDING`, `PAID`, `FAILED`, `REFUNDED`
  và `PARTIALLY_REFUNDED`.
- Dự kiến tích hợp webhook hoặc cổng thanh toán để xác minh giao dịch tự động.

---

## ⚡ 8. Realtime với Socket.IO

Socket.IO được dùng để báo cho giao diện biết khi có sự kiện mới. Sau khi nhận event, frontend gọi API hiện có để tải dữ liệu mới nhất; database và API vẫn là nguồn dữ liệu chính. Nếu người dùng offline lúc event được gửi, event không được phát lại, vì vậy frontend vẫn cần tải dữ liệu ban đầu và có thể tải lại sau khi kết nối lại.

### Cấu trúc và trách nhiệm

| Thành phần | Vai trò |
|---|---|
| `back-end/src/server.ts` | Tạo HTTP server và khởi tạo Socket.IO trên cùng server. |
| `back-end/src/socket/socket.ts` | Xác thực JWT khi kết nối, đưa socket vào room theo vai trò và đăng ký các handler. |
| `back-end/src/socket/events.ts` | Khai báo tên event phía backend. Tên tương ứng phía frontend nằm trong `front-end/my-app/lib/socketEvent.ts`. Hai bên phải khớp nhau. |
| `back-end/src/socket/handlers/` (`*.handle.ts`) | Lắng nghe event client gửi lên, ví dụ tham gia hoặc rời room. |
| `back-end/src/socket/emit/` (`*.emit.ts`) | Phát event từ backend đến một room hoặc socket. Controller gọi emitter sau khi xử lý nghiệp vụ thành công. |
| `front-end/my-app/lib/socket.ts` | Tạo và tái sử dụng Socket.IO client; gửi access token qua `auth.token`. Kết nối được bật thủ công bằng `socket.connect()`. |
| Các React component | Đăng ký `socket.on(...)`, xử lý event, gọi API/dispatch để cập nhật giao diện và gỡ listener khi unmount. |

### Kết nối và room

Backend xác minh JWT trước khi chấp nhận kết nối. Khi kết nối thành công, socket được phân vào room theo vai trò:

| Vai trò | Room |
|---|---|
| Nhà hàng | `merchant:{UserId}` |
| Shipper | `shipper:{UserId}` và `shippers:available` |
| Khách hàng | `user:{UserId}` |
| Admin | `admin` |

Các luồng theo dõi một đơn cụ thể dùng room `order:{OrderId}`. Room `shippers:available` dùng để phát thông báo đơn mới tới shipper đang online; không cần shipper biết `OrderId` trước khi nhận thông báo.

Frontend lấy socket bằng `getSocket()`. Client hiện đặt `autoConnect: false`, vì vậy component cần gọi `socket.connect()` nếu socket chưa kết nối. Đăng ký listener trước khi kết nối để tránh bỏ lỡ event. Khi component unmount, gọi `socket.off(...)` để gỡ đúng listener.

### Luồng realtime hiện có

1. **Khách đặt đơn → nhà hàng nhận đơn mới**
   - Backend tạo đơn thành công rồi phát `order:create` vào room `restaurant:{RestaurantId}`.
   - Giao diện nhà hàng lắng nghe event và dispatch tải lại danh sách đơn.
2. **Nhà hàng chuẩn bị xong → shipper nhận thông báo đơn khả dụng**
   - Khi `Orders.OrderStatus` chuyển thành `READY_FOR_PICKUP`, backend tạo bản ghi giao hàng với `Deliveries.DeliveryStatus = FINDING_DRIVER`.
   - Backend phát `order:status-update-finding-driver` vào room `shippers:available`.
   - Dashboard shipper lắng nghe event rồi dispatch `getAvailableDeliveries`, gọi API `/shipper/dashboard/getAvailableDeliveries` và cập nhật Redux state.
3. **Shipper cập nhật trạng thái giao hàng → khách hàng thấy tiến độ mới**
   - Backend phát `order:delivery-status-update` vào room `order:{OrderId}` sau khi cập nhật trạng thái giao hàng.
   - Giao diện theo dõi đơn của khách hàng nhận event và gọi lại API lấy trạng thái mới.
4. **Cập nhật trạng thái đơn nhà hàng**
   - Backend phát `order:status-update` vào room `order:{OrderId}`; các giao diện đang theo dõi đơn đó có thể tải lại thông tin tương ứng.

### Các event chính

| Event | Hướng | Mục đích |
|---|---|---|
| `order:create` | Backend → nhà hàng | Báo có đơn mới được tạo. |
| `order:status-update` | Backend → room đơn hàng | Báo trạng thái đơn nhà hàng thay đổi. |
| `order:status-update-finding-driver` | Backend → `shippers:available` | Báo có đơn vừa sẵn sàng để shipper nhận. |
| `order:delivery-status-update` | Backend → room đơn hàng | Báo trạng thái giao hàng thay đổi. |
| `order:create-join` / `order:create-success` | Frontend → backend | Tham gia/rời room nhà hàng nhận thông báo đơn mới. |
| `order:status-update-join` / `order:status-update-success` | Frontend → backend | Tham gia/rời room theo dõi trạng thái đơn. |
| `order:delivery-status-update-join` / `order:delivery-status-update-success` | Frontend → backend | Tham gia/rời room theo dõi trạng thái giao hàng. |
| `socket:error` | Backend → frontend | Báo lỗi xử lý Socket.IO. |

### Cấu hình và kiểm tra

- Backend dùng `FRONTEND_URL` để cấu hình CORS cho Socket.IO; mặc định là `http://localhost:3000`.
- Frontend dùng `NEXT_PUBLIC_BACKEND_URL` làm địa chỉ Socket.IO/API backend; mặc định là `http://localhost:5000`.
- Socket cần access token hợp lệ khi client được tạo. Nếu token thay đổi sau khi socket singleton đã được tạo, hãy đảm bảo client được tạo/kết nối lại với token mới.
- Kiểm tra realtime bằng cách mở dashboard shipper đã đăng nhập, chuyển một đơn sang `READY_FOR_PICKUP`, rồi xác nhận:
  1. Socket shipper kết nối thành công và được server đưa vào `shippers:available`.
  2. Backend phát `order:status-update-finding-driver` sau khi tạo delivery thành công.
  3. Console dashboard nhận event.
  4. Network hiển thị request `getAvailableDeliveries` và API trả về đơn khả dụng.

Nếu event đã tới frontend nhưng đơn không xuất hiện, Socket đã hoạt động; cần kiểm tra response API và điều kiện lọc đơn (ví dụ vị trí và bán kính shipper).

---

## 💬 9. Chat realtime giữa Shipper và Khách hàng

Chat dùng HTTP để tạo hội thoại, tải lịch sử và lưu tin nhắn. Socket.IO dùng để thông báo cho người còn lại khi có tin mới. Room được xác định theo `conversation:{ConversationId}`; hai bên phải join cùng room. Room được Socket.IO tạo tự động khi socket đầu tiên join.

### Luồng gửi và nhận tin

1. Mở trang giao hàng và gọi API `CreateConversation` để lấy `ConversationId`; gọi API `getConversationMessenger` để tải lịch sử ban đầu.
2. Khi chat mở, client tham gia room `conversation:{ConversationId}`. Khi đóng chat hoặc unmount component, client gửi event rời room và gỡ listener.
3. Tin nhắn được gửi qua API `requestMessenger` và lưu vào database.
4. Sau khi xử lý request, backend phát event vào room. Phía nhận nghe event rồi gọi lại `getConversationMessenger` để lấy lịch sử mới nhất. Socket hiện là thông báo cập nhật; frontend chưa thêm trực tiếp payload event vào danh sách tin nhắn.

### Event chat

Tên event phải giống nhau giữa `back-end/src/socket/events.ts` và `front-end/my-app/lib/socketEvent.ts`.

| Hướng | Event | Tác dụng |
|---|---|---|
| Khách hàng → backend | `shipper:conversation-join` | Khách tham gia room chat; handler nhận `ConversationId` và `ShipperUserId`. |
| Shipper → backend | `user:conversation-join` | Shipper tham gia room chat; handler nhận `ConversationId`, `Descriptions` và `Status`. |
| Khách hàng → backend | `shipper:conversation-success` | Handler hiện dùng event này để rời room. |
| Shipper → backend | `user:conversation-success` | Handler hiện dùng event này để rời room. |
| Backend → shipper | `user:conversation` | Báo có tin nhắn từ phía khách; payload gồm `ConversationId`, `Descriptions`, `Status`. |
| Backend → khách hàng | `shipper:conversation` | Báo có tin nhắn từ phía shipper; payload gồm `ConversationId`, `ShipperUserId`, `Descriptions`, `Status`, `updatedAt`. |

Các tên `shipper:*` và `user:*` trong event join/nhận tin được đặt theo phía đối thoại, nên khách join bằng event `shipper:conversation-join`, còn shipper join bằng `user:conversation-join`.

### Kiểm tra chat

1. Đăng nhập bằng một tài khoản khách và một tài khoản shipper được gán cùng đơn hàng.
2. Mở trang giao hàng ở cả hai phía và xác nhận hai socket kết nối, join cùng `ConversationId`.
3. Gửi tin từ khách: backend phát `user:conversation`; shipper nhận event và tải lại lịch sử.
4. Gửi tin từ shipper: backend phát `shipper:conversation`; khách nhận event và tải lại lịch sử.
5. Xác nhận tin vẫn có trong lịch sử sau khi tải lại trang; database/API là nguồn dữ liệu chính.

### Lưu ý bảo mật và payload

- Socket xác thực JWT khi kết nối. Tuy nhiên, các handler join hiện chỉ kiểm tra một số trường đầu vào; cần xác minh người dùng thực sự thuộc `ConversationId` ở backend trước khi dùng trong môi trường production.
- Handler phía khách hiện yêu cầu `Descriptions` và `Status` khi join dù thao tác join room không cần nội dung tin nhắn. Nếu chưa có tin nhắn, các giá trị này có thể rỗng/không xác định và join sẽ bị từ chối.
- Giao diện hiện đọc `Status` từ tin nhắn, trong khi API trả field `StatusMessenger`; payload join có thể thiếu `Status` và bị handler từ chối.
- Event `...conversation-success` hiện có chức năng rời room, dù hậu tố `SUCCESS` nghe như xác nhận thành công. Khi đổi tên event, cần cập nhật đồng thời backend và frontend.

## 👨‍💻 Tác giả
* Dự án được xây dựng và phát triển bởi **Bang Nguyen** ([@bang-nguyen-2807](https://github.com/bang-nguyen-2807)).