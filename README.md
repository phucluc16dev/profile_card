# Profile Web - Trang giới thiệu cá nhân

Một trang web giới thiệu cá nhân đẹp mắt với các hiệu ứng đặc biệt:

## Tính năng

- **Galaxy Background**: Hiệu ứng nền thiên hà với các hạt sao chuyển động
- **Blur Text**: Hiệu ứng chữ mờ dần cho tên
- **Skills Animation**: Hiệu ứng cho các kỹ năng (React, GitHub, Kotlin, Firebase)
- **Responsive Design**: Tương thích với mọi thiết bị
- **Single Page**: Không có scroll, tất cả nội dung trong một trang

## Cài đặt và chạy

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy ứng dụng:
```bash
npm start
```

3. Mở trình duyệt tại `http://localhost:3000`

## Cấu trúc dự án

```
src/
├── components/
│   ├── GalaxyBackground.tsx    # Component nền thiên hà
│   ├── BlurText.tsx           # Component hiệu ứng chữ mờ
│   └── SkillsAnimation.tsx    # Component hiệu ứng kỹ năng
├── App.tsx                    # Component chính
├── App.css                    # Styles chính
├── index.tsx                  # Entry point
└── index.css                  # Global styles
```

## Tùy chỉnh

Bạn có thể tùy chỉnh:
- Thông tin cá nhân trong `src/App.tsx`
- Màu sắc và hiệu ứng trong các file CSS
- Thêm/bớt kỹ năng trong `src/components/SkillsAnimation.tsx`

