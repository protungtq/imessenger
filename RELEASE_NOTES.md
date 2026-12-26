# VN Mess 1.5.0

Đồng bộ với fMess v0.1.43 của tác giả Toan Ho (gộp các bản v0.1.40–v0.1.43):

- **Giao diện Google Chat**: Cài đặt › Theme › Google Chat, có cả sáng lẫn tối, icon ứng dụng đổi theo kèm huy hiệu VN Mess.
- **Cửa sổ hẹp**: dưới 780 px chỉ hiện danh sách hoặc đoạn chat, có mũi tên quay lại; Ctrl+K (⌘K trên Mac) mở tìm kiếm.
- **Bảng phím tắt**: Ctrl+/ (⌘/ trên Mac).
- **Thông báo**: mỗi tin nhắn chỉ báo một lần — chat mã hoá không còn báo trùng, nhiều tin tới cùng một giây không tin nào bị bỏ sót, tin mã hoá mở chậm vẫn hiện nội dung trong thông báo.
- **Windows**: icon thanh tác vụ hiện số đoạn chat chưa đọc (tối đa 9+), đổi theo theme ngay; đóng cửa sổ xuống khay trả RAM nhanh hơn, mỗi tin chỉ kêu một lần.
- **Mac**: icon trên thanh menu một màu trắng/đen theo các icon bên cạnh.
- **Ẩn ảnh đại diện**: hiện hình người/nhóm có màu thay cho chữ cái đầu.
- **Giao diện WhatsApp** giống WhatsApp Desktop hiện tại; số tin chưa đọc thống nhất ở mọi giao diện và cỡ cửa sổ; file tải nhỏ hơn, đổi cài đặt không nạp lại cả giao diện.
- **Linux**: cài `.deb` bằng `apt` có luôn bộ giải mã xem video trong chat; AppImage/`.rpm` tự cài thêm `gstreamer1.0-libav` (Debian/Ubuntu).

Mã định danh, dữ liệu đăng nhập, cài đặt, khóa ký và cơ chế tự cập nhật giữ nguyên.

## Nguồn gốc & tác giả

VN Mess là bản đổi tên (rebrand) cá nhân từ **fMess** — phần mềm mã nguồn mở của tác giả **Toan Ho**: https://github.com/toanbku/fmess

Toàn bộ mã nguồn và công lao thuộc về tác giả gốc, phát hành theo giấy phép **MIT**. Bản này chỉ thay đổi: tên ứng dụng, icon, mã định danh, và trỏ cơ chế cập nhật về repo này (protungtq/imessenger) thay vì repo gốc. Xin cảm ơn tác giả Toan Ho đã mở mã nguồn.

## Tải về

- **Windows:** `iMessenger-windows-setup.exe` (bản cài đặt) hoặc `iMessenger-windows-portable.exe` (chạy luôn, không cần cài)
- **macOS:** `iMessenger-mac-apple-silicon.dmg` (chip Apple M) hoặc `iMessenger-mac-intel.dmg`
- **Linux:** `iMessenger-linux.AppImage` (chạy luôn), `.deb` (Ubuntu/Debian) hoặc `.rpm` (Fedora)

## Lưu ý

- Bản dựng chưa có chữ ký số cho Windows: nếu Windows hiện cảnh báo SmartScreen, bấm **More info → Run anyway**.
- Đăng nhập bằng tài khoản Facebook ngay trong ứng dụng (mở trang facebook.com/messages chính thức); ứng dụng không thu thập mật khẩu hay dữ liệu của bạn.
- VN Mess/fMess không liên kết với Meta Platforms, Inc. Messenger và Facebook là nhãn hiệu của Meta.
