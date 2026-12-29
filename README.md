# Dựng video bài học

Repo code dựng video bài học bằng Remotion (TypeScript + SVG), theo chuẩn bàn giao đã duyệt ngày 29/12/2026.

## Chuẩn

- Composition `LessonClip`, 1280×720, 30 fps, thời lượng theo props.
- Composition `HandwashingEp1` (Đọc truyện bé nghe — Kỹ năng sống tập 1: Rửa tay đúng cách), 1920×1080, 30 fps, 495 giây (8:15).
- Mỗi clip một file props JSON trong `props/`: `scene`, `boardParts` (chữ trên bảng tiếng Việt đúng nguyên văn, không tự sửa dấu), `subtitle` khớp nguyên văn lời dẫn, `narrationStart`, `params` của cảnh.
- Âm thanh: `public/narration.mp3` và `public/music.wav` đọc bằng `staticFile`, bật bằng `hasNarration` / `hasMusic` trong props. Không tự tạo giọng trong code.
- Không đường dẫn tuyệt đối, không API key, không gọi mạng khi render.
- Bên viết code tự render thử 1 clip và kiểm tra khung hình trước khi bàn giao. Không đưa `node_modules/` và video đã render vào repo/zip.

## Cài đặt

```bash
npm install
```

## Render (lệnh duy nhất)

### LessonClip (1280×720)

```bash
npx remotion render src/index.ts LessonClip out/clip.mp4 --props=props/example.json
```

Đổi clip: thay `props/example.json` bằng file props của clip cần render và đổi tên file xuất trong `out/`.

### HandwashingEp1 — Kỹ năng sống tập 1: Rửa tay đúng cách (1920×1080, 30 fps)

Render thử 10 giây đầu (300 frames):

```bash
npx remotion render src/index.ts HandwashingEp1 out/handwashing-ep1-preview-10s.mp4 --props=props/handwashing-ep1.json --frames=0-299
```

Render trọn tập (495 giây):

```bash
npx remotion render src/index.ts HandwashingEp1 out/handwashing-ep1.mp4 --props=props/handwashing-ep1.json
```

## Xem thử trong Studio

```bash
npm run studio
```
