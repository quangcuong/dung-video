# Phân việc các AI trong repo dung-video

Cường duyệt cuối và gộp pull request. Nhánh `main` đã khóa: không ai đẩy thẳng, mỗi việc một nhánh riêng + pull request.

## Muse (điều phối)
- Giữ ngữ cảnh, lịch đăng, chuẩn nội dung Vật lí theo SGK Kết nối tri thức.
- Soạn kịch bản gốc, kiểm chứng số liệu/công thức, kiểm tra clip đã render.
- Giao việc cho Claude/Antigravity qua issue hoặc file nhiệm vụ trong repo, rà pull request trước khi Cường gộp.

## Claude (tài khoản miễn phí — viết và rà soát chữ)
- Viết kịch bản clip, lời dẫn, chữ trên bảng, phụ đề; soạn props JSON dạng văn bản.
- Rà soát kịch bản/pull request: đọc link repo công khai, góp ý lỗi chữ, mạch bài, thuật ngữ.
- Không giao render, không giao sửa code dài (giới hạn lượt dùng bản miễn phí).

## Antigravity (trên máy Cường — code và render)
- Viết/sửa code Remotion, chạy render thử, sửa lỗi build trên máy Cường.
- Làm trên nhánh `antigravity/ten-viec`, mở pull request kèm kết quả render thử 1 clip.
- Chỉ làm trong repo này; không commit node_modules, video đã render, token hay file bí mật.

## ChatGPT (tài khoản thường — đọc và góp ý)
- Đọc repo công khai qua link để góp ý ý tưởng/kịch bản khi Cường dán link.
- Không giao ghi code hay mở pull request.

## Quy trình một clip
1. Muse chốt nội dung + kịch bản gốc.
2. Claude viết/trau chuốt lời dẫn, chữ bảng, phụ đề, props JSON.
3. Antigravity dựng code/props vào repo, render thử, mở pull request.
4. Muse kiểm tra clip và pull request, báo Cường.
5. Cường duyệt, gộp pull request, Muse hẹn giờ đăng theo lịch.
