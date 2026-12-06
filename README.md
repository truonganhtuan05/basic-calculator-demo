# Máy Tính Cơ Bản (Basic Calculator)

Dự án website **Máy tính cơ bản** phục vụ đồ án môn **Hệ phân tán** với đề tài: *Tìm hiểu GitHub và ứng dụng trong quản lý mã nguồn, triển khai website*.

---

## 1. Giới thiệu dự án

**Máy tính cơ bản (Basic Calculator)** là một ứng dụng web tĩnh đơn giản mô phỏng máy tính điện tử cầm tay, cho phép người dùng thực hiện các phép toán số học cơ bản ngay trên trình duyệt mà không cần cài đặt máy chủ hay cơ sở dữ liệu phức tạp.

Dự án được thiết kế gọn nhẹ, tách biệt rõ ràng giữa cấu trúc (`HTML`), giao diện (`CSS`) và xử lý logic (`JavaScript`), kết hợp với quy trình quản lý mã nguồn bằng `Git`, lưu trữ trên `GitHub`, kiểm tra tự động bằng `GitHub Actions` và triển khai miễn phí qua `GitHub Pages`.

---

## 2. Mục tiêu

- Xây dựng ứng dụng máy tính hoạt động chính xác với 4 phép tính: Cộng (`+`), Trừ (`-`), Nhân (`×`), Chia (`÷`).
- Thực hành quản lý phiên bản mã nguồn bằng Git (tạo repository, commit, branch, merge, Pull Request).
- Ứng dụng GitHub để lưu trữ, cộng tác và tự động hóa kiểm tra mã nguồn (CI) bằng GitHub Actions.
- Triển khai website công khai và miễn phí lên Internet bằng GitHub Pages (CD).

---

## 3. Công nghệ sử dụng

- **HTML5**: Xây dựng cấu trúc trang web và các thành phần nút bấm, màn hình hiển thị.
- **CSS3**: Thiết kế giao diện hiện đại, phân màu theo nhóm nút, hiệu ứng nhấn/di chuột và tương thích cả máy tính lẫn điện thoại.
- **JavaScript (ES6+)**: Xử lý sự kiện click, bàn phím, phân tích biểu thức và tính toán (không dùng `eval()`).
- **Git**: Quản lý lịch sử thay đổi mã nguồn trên máy cá nhân.
- **GitHub**: Lưu trữ mã nguồn trực tuyến và quản lý Pull Request.
- **GitHub Actions**: Tự động kiểm tra file, kiểm tra cú pháp JavaScript và triển khai khi cập nhật nhánh `main`.
- **GitHub Pages**: Dịch vụ lưu trữ và phát hành website tĩnh miễn phí từ GitHub.

---

## 4. Danh sách chức năng

1. Nhập số từ `0` đến `9` bằng chuột/cảm ứng trên màn hình.
2. Thực hiện 4 phép tính: Cộng (`+`), Trừ (`-`), Nhân (`×`), Chia (`÷`), hỗ trợ thứ tự ưu tiên phép tính (nhân/chia trước, cộng/trừ sau).
3. Hỗ trợ số thập phân (`.`) và số âm (ví dụ: `-5 + 3`).
4. Hiển thị biểu thức đang nhập và kết quả sau khi nhấn dấu bằng (`=`).
5. Cho phép thực hiện tiếp phép tính từ kết quả vừa tính được.
6. Nút `C` để xóa toàn bộ và nút `⌫` để xóa ký tự cuối.
7. Hỗ trợ nhập liệu nhanh bằng bàn phím máy tính (`0-9`, `+`, `-`, `*`, `/`, `.`, `Enter` hoặc `=`, `Backspace`, `Esc`/`Delete`/`C`).
8. Kiểm tra và báo lỗi rõ ràng khi chia cho `0` hoặc khi biểu thức không hợp lệ.
9. Không sử dụng `eval()` để đảm bảo an toàn và dễ kiểm soát logic tính toán.

---

## 5. Cấu trúc thư mục

```text
basic-calculator/
│
├── index.html                  # Cấu trúc giao diện máy tính
├── style.css                   # Định dạng giao diện, màu sắc, bố cục responsive
├── script.js                   # Xử lý sự kiện, kiểm tra lỗi và tính toán biểu thức
├── README.md                   # Tài liệu hướng dẫn dự án
├── .gitignore                  # Danh sách file/thư mục bỏ qua khi commit lên Git
└── .github/
    └── workflows/
        └── deploy.yml          # Quy trình GitHub Actions kiểm tra và triển khai Pages
```

---

## 6. Hướng dẫn chạy ứng dụng trên máy tính

Vì ứng dụng chỉ sử dụng HTML, CSS và JavaScript thuần, bạn có thể chạy theo 1 trong 2 cách sau:

- **Cách 1 (Đơn giản nhất):** Mở thư mục `basic-calculator` và nhấn đúp chuột vào file `index.html` để mở trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
- **Cách 2 (Dùng VS Code Live Server):** Mở thư mục `basic-calculator` trong VS Code, nhấn chuột phải vào `index.html` và chọn **Open with Live Server**.

---

## 7. Hướng dẫn sử dụng ứng dụng

- **Nhập phép tính:** Nhấn các nút số `0-9`, dấu thập phân `.` và các phép toán `+`, `-`, `×`, `÷`.
- **Xem kết quả:** Nhấn nút `=` (hoặc phím `Enter`).
- **Tính tiếp:** Sau khi có kết quả, nhấn trực tiếp một phép toán (`+`, `-`, `×`, `÷`) để dùng kết quả đó cho phép tính tiếp theo, hoặc nhấn một số mới để bắt đầu phép tính mới.
- **Xóa ký tự vừa nhập:** Nhấn nút `⌫` (hoặc phím `Backspace`).
- **Xóa toàn bộ:** Nhấn nút `C` (hoặc phím `Esc`, `Delete`, `c`).

---

## 8. Hướng dẫn Git cơ bản

Mở Terminal (Command Prompt / PowerShell / Git Bash) bên trong thư mục `basic-calculator` để thực hành các câu lệnh sau:

### Khởi tạo và tạo Commit đầu tiên

```bash
git init
git add .
git commit -m "Initial commit: xây dựng ứng dụng máy tính cơ bản"
git branch -M main
```

**Giải thích từng câu lệnh:**
- `git init`: Khởi tạo một kho chứa Git (Repository) mới ngay tại thư mục hiện tại.
- `git add .`: Đưa toàn bộ các file đã tạo/chỉnh sửa vào khu vực chuẩn bị (Staging Area) để sẵn sàng lưu lại.
- `git commit -m "..."`: Tạo một phiên bản lưu trữ (Commit) kèm theo thông điệp mô tả nội dung thay đổi.
- `git branch -M main`: Đổi tên nhánh mặc định hiện tại thành `main`.

### Thực hành tạo Branch, chỉnh sửa mã nguồn và tạo Pull Request

```bash
# Tạo và chuyển sang một nhánh mới để phát triển tính năng/chỉnh sửa
git checkout -b feature/cap-nhat-giao-dien

# (Sau khi chỉnh sửa mã nguồn xong, kiểm tra trạng thái các file đã thay đổi)
git status

# Đưa các thay đổi vào khu vực chuẩn bị và tạo commit trên nhánh mới
git add .
git commit -m "Cập nhật giao diện máy tính"

# Đẩy nhánh mới lên GitHub để tạo Pull Request
git push -u origin feature/cap-nhat-giao-dien
```

**Giải thích từng câu lệnh:**
- `git checkout -b <ten-nhanh>`: Tạo một nhánh (Branch) mới tách ra từ nhánh hiện tại và chuyển sang làm việc trên nhánh đó, giúp không làm ảnh hưởng đến nhánh chính `main`.
- `git status`: Kiểm tra xem những file nào đã được thêm, sửa hoặc chưa được theo dõi.
- `git push -u origin <ten-nhanh>`: Đẩy nhánh cục bộ từ máy tính lên kho lưu trữ trực tuyến trên GitHub (`origin`).

Sau khi push nhánh mới lên GitHub, bạn vào trang Repository trên GitHub, chọn **Compare & pull request** -> **Create pull request** -> xem lại thay đổi và nhấn **Merge pull request** để gộp vào nhánh `main`.

Sau khi đã merge trên GitHub, cập nhật lại nhánh `main` trên máy tính bằng lệnh:

```bash
git checkout main
git pull origin main
```

---

## 9. Hướng dẫn đưa dự án lên GitHub

1. Đăng nhập tài khoản tại [https://github.com](https://github.com).
2. Nhấn nút **New** (hoặc dấu `+` ở góc trên bên phải -> **New repository**).
3. Đặt tên Repository (ví dụ: `basic-calculator`), chọn chế độ **Public** (bắt buộc để dùng GitHub Pages miễn phí cho tài khoản thường), **không** tích chọn thêm README/.gitignore vì dự án đã có sẵn, rồi nhấn **Create repository**.
4. Sao chép đường dẫn Repository (dạng `https://github.com/<ten-tai-khoan>/basic-calculator.git`).
5. Tại thư mục `basic-calculator` trên máy tính, chạy lần lượt các lệnh sau:

```bash
git init
git add .
git commit -m "Initial commit: dự án máy tính cơ bản"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/basic-calculator.git
git push -u origin main
```

**Giải thích lệnh liên kết và đẩy mã nguồn:**
- `git remote add origin <URL>`: Liên kết thư mục Git trên máy tính với kho chứa trực tuyến trên GitHub dưới tên gọi tắt là `origin`.
- `git push -u origin main`: Đẩy toàn bộ mã nguồn và lịch sử commit ở nhánh `main` lên GitHub. Tham số `-u` ghi nhớ nhánh mặc định cho các lần `git push` sau.

---

## 10. Hướng dẫn cấu hình GitHub Pages

Dự án đã có sẵn file `.github/workflows/deploy.yml` để triển khai bằng GitHub Actions. Bạn chỉ cần bật cấu hình trên GitHub như sau:

1. Mở Repository `basic-calculator` trên GitHub.
2. Vào tab **Settings** (Cài đặt).
3. Ở menu bên trái, chọn mục **Pages**.
4. Tại phần **Build and deployment** -> **Source**, chọn **GitHub Actions** (thay vì Deploy from a branch).
5. Sau khi cấu hình xong, mỗi lần bạn push code lên nhánh `main` (hoặc vào tab **Actions** chạy lại workflow), GitHub sẽ tự động build và cấp đường dẫn website dạng:
   `https://<ten-tai-khoan>.github.io/basic-calculator/`

---

## 11. Hướng dẫn kiểm tra GitHub Actions

1. Truy cập Repository trên GitHub và chọn tab **Actions**.
2. Bạn sẽ thấy workflow có tên **Kiểm tra và Triển khai GitHub Pages**.
3. Nhấn vào lần chạy mới nhất để xem chi tiết 2 bước (`verify-and-build` và `deploy`):
   - **Dấu tích xanh (Success):** Quá trình kiểm tra file, kiểm tra cú pháp JS và triển khai lên GitHub Pages đã thành công. Lúc này ở bước `deploy` sẽ hiển thị đường dẫn truy cập website của bạn.
   - **Dấu chéo đỏ (Failed):** Có lỗi xảy ra (ví dụ thiếu file hoặc sai cú pháp JS). Bạn có thể nhấn vào từng bước để đọc thông báo lỗi cụ thể và sửa lại trước khi push lại.
