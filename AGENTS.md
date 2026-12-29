# Quy tắc làm việc cho các agent AI (Muse, Claude, ChatGPT, Antigravity)

Repo này là khung dựng video bài học Remotion `LessonClip` của Cường.

## Phạm vi
- Chỉ làm việc trong repo `quangcuong/dung-video`.
- Không truy cập, không sửa repo khác của Cường khi chưa được Cường yêu cầu rõ.

## Nhánh và pull request
- Không đẩy trực tiếp lên nhánh `main`.
- Mỗi việc tạo một nhánh riêng, đặt tên theo agent và việc, ví dụ `claude/clip-nhiet-luong`, `antigravity/clip-mau`, `chatgpt/sua-readme`.
- Xong việc mở pull request vào `main`, mô tả rõ đã đổi gì, đã render thử chưa.
- Cường là người duyệt và gộp pull request.

## Chuẩn bàn giao code dựng video
- Mỗi clip một props JSON riêng trong `props/`: scene, boardParts (chữ trên bảng tiếng Việt nguyên văn), subtitle khớp lời dẫn, narrationStart, params.
- Composition `LessonClip` 1280x720, 30 fps.
- Âm thanh để trong `public/` (`narration.mp3`, `music.wav`), dùng staticFile; không tự tạo giọng đọc.
- Không dùng API key, không gọi mạng khi render.
- Trước khi mở pull request, tự render thử 1 clip bằng đúng một lệnh trong README và báo kết quả.
- Không commit `node_modules/`, video đã render, file bí mật hay token.
