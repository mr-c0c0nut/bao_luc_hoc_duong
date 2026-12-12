# Bản Tin Học Đường

Website Next.js theo phong cách báo điện tử: header chuyên mục, tiêu đề lớn, thông tin tác giả, bài viết dài, ảnh minh họa, cột tin bên cạnh và khối hồ sơ Morse ở cuối bài.

## Chạy trên máy

Yêu cầu Node.js 18.17 trở lên.

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Deploy lên Vercel

1. Tạo repository GitHub và đẩy toàn bộ thư mục này lên.
2. Vào https://vercel.com/new, import repository.
3. Framework tự nhận diện là Next.js. Giữ nguyên Build Command `next build` và nhấn Deploy.

Không cần database hay biến môi trường.

## API có sẵn

- `GET /api/article`: trả về nội dung bài viết và khối Morse ở dạng JSON.
- `GET /api/health`: kiểm tra trạng thái ứng dụng.

Nội dung bài viết nằm trong `lib/article.js`. Có thể chỉnh tiêu đề, đoạn văn, ảnh và Morse tại đó.

## Lưu ý nội dung

Khối Morse trong bản mẫu đã được chuyển thành câu đố hư cấu trung tính. Không đưa địa chỉ IP, thông tin cá nhân, cáo buộc chưa xác minh hoặc lời đe dọa nhắm vào người thật lên website công khai. Hai ảnh minh họa được tải từ các URL nguồn do người tạo nội dung cung cấp; nếu nguồn thay đổi hoặc chặn hotlink, hãy tải ảnh có quyền sử dụng vào `public/` rồi thay URL bằng đường dẫn `/ten-anh.jpg`.
