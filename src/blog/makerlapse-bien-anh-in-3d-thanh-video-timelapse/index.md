---
draft: false
title: "MakerLapse: Biến đống ảnh in 3D thành video timelapse"
date: 2026-12-24
category: Tools
image: makerlapse.png
tags:
- in-3d
- timelapse
- opensource
- tool
---
Mình có một chiếc máy in 3D.

Ai có máy in 3D rồi sẽ hiểu: 10% thời gian là in, 90% thời gian còn lại là đứng nhìn nó in. Nhìn cái đầu in chạy qua chạy lại nó cuốn một cách khó hiểu, y như hồi nhỏ ngồi xem máy giặt quay.

Nhưng mà rủ người khác xem chung thì không ai chịu. "Ê qua coi máy in nè, còn có 9 tiếng nữa thôi". Bạn bè nào chịu nổi.

Thế là mình nghĩ: hay là làm thành video? In xong mỗi layer thì chụp 1 tấm, cuối cùng ghép hết lại. Mấy tiếng đồng hồ gói gọn trong vài giây, món đồ cứ thế từ dưới bàn in mọc lên như nấm sau mưa. Nó ra như vầy:

![Món đồ in 3D mọc dần lên từ bàn in](thanh-pham.gif)

Đẹp đúng không? Mỗi tội từ lúc có ảnh tới lúc có video là cả một quãng đường.

## Có ảnh rồi, giờ sao nữa?

Chụp xong thì mình có một thư mục vài trăm tấm ảnh, tấm nào cũng giống tấm nào, chỉ khác nhau đúng 1 layer nhựa. Giờ ghép lại kiểu gì?

**Cách 1: phần mềm dựng phim.** Mở lên, chờ load, tạo project, import 300 tấm, chỉnh thời lượng từng tấm, đi tìm nút export. Mình chỉ muốn ghép ảnh thôi chứ có định đi tranh giải Cánh Diều Vàng đâu.

**Cách 2: ffmpeg.** Dân IT mà, gõ lệnh cho ngầu:

```bash
ffmpeg -framerate 30 -pattern_type glob -i '*.jpg' -c:v libx264 -pix_fmt yuv420p timelapse.mp4
```

Chạy ngon. Cho tới khi `img10.jpg` nhảy lên đứng trước `img2.jpg`, và món đồ của mình đang cao tự nhiên lùn xuống rồi lại cao lên. Tháng sau cần làm lại thì dĩ nhiên là quên sạch câu lệnh, lại đi google từ đầu.

**Cách 3: tự viết app.** Bỏ ra nhiều ngày để tiết kiệm vài phút. Quá hợp lý. Mình chọn cách này.

## MakerLapse

Và đây là thành quả:

![MakerLapse đang xem trước 50 tấm ảnh in 3D](makerlapse.png)

Cách dùng thì 3 bước, không có bước thứ 4:

1. Kéo thư mục ảnh thả vào cửa sổ
2. Chọn 24 hay 30 FPS, chọn HD, Full HD hay 2K
3. Bấm **Tạo video**

Xong. File `timelapse.mp4` nằm ngay trong thư mục ảnh, khỏi mất công đi tìm.

Tính nhẩm cho dễ hình dung: mỗi layer 1 tấm, 300 layer, 30 FPS thì ra đúng 10 giây. Vừa đẹp để đăng story.

## Mấy thứ mình thích ở nó

**Xem trước rồi mới xuất.** Bấm play là ảnh chạy đúng tốc độ thật của video. Muốn soi đoạn nào thì kéo trên dải phim ở dưới. Phát hiện có tấm dính bàn tay của mình thì xóa đi rồi làm lại, đỡ phải xuất xong mới biết.

**Biết đếm.** `img2` đứng trước `img10`. Nghe hiển nhiên vậy thôi chứ khối phần mềm ngoài kia vẫn chưa học tới lớp này.

**Thanh tiến trình có tâm.** Video ghép tới đâu thì dải phim sáng lên tới đó. Không giúp nó chạy nhanh hơn giây nào, nhưng nhìn sướng mắt.

![MakerLapse đang tạo video, dải phim sáng dần theo tiến độ](dang-tao-video.png)

**Nói được tiếng Việt.** Và thêm 5 thứ tiếng nữa: Anh, Trung, Nhật, Hàn, Nga. Có cả giao diện sáng và tối, tự chỉnh theo máy.

![MakerLapse giao diện tiếng Việt](tieng-viet.png)

## Khoan, nó có chụp ảnh giùm không?

Không :sweat_smile:

MakerLapse chỉ lo khúc ghép ảnh thành video. Chụp thế nào là chuyện giữa bạn và cái máy in. Nhưng có vài kinh nghiệm xương máu:

- **Cố định máy ảnh.** Lỡ tay đụng một cái là nguyên video giật như động đất.
- **Giữ ánh sáng ổn định.** In từ chiều tới tối mà không bật đèn thì video sẽ có luôn cảnh hoàng hôn.
- **Đưa đầu in về một chỗ trước khi chụp.** Không thì nó sẽ nhảy múa loạn xạ trong video, giành hết spotlight của món đồ.

Mà cũng không bắt buộc phải là in 3D. Cây nảy mầm, xây nhà, lắp LEGO, vẽ tranh, miễn là có một thư mục ảnh PNG hoặc JPG theo thứ tự thì nó ghép tuốt.

## Tải về

Miễn phí, mã nguồn mở, giấy phép MIT. Không quảng cáo, không đòi đăng ký, không đóng logo vào giữa video của bạn.

| Máy của bạn | Tải |
|---|---|
| macOS 12 trở lên, chip Apple (M1 tới giờ) | [MakerLapse-macos-arm64.zip](https://github.com/chungtran4078/MakerLapse/releases/latest/download/MakerLapse-macos-arm64.zip) |
| macOS 12 trở lên, chip Intel | [MakerLapse-macos-x64.zip](https://github.com/chungtran4078/MakerLapse/releases/latest/download/MakerLapse-macos-x64.zip) |
| Windows 10 trở lên | [MakerLapse-windows-x64.exe](https://github.com/chungtran4078/MakerLapse/releases/latest/download/MakerLapse-windows-x64.exe) |
| Linux x64 | [MakerLapse-linux-x64.tar.gz](https://github.com/chungtran4078/MakerLapse/releases/latest/download/MakerLapse-linux-x64.tar.gz) |
| Linux ARM64 | [MakerLapse-linux-arm64.tar.gz](https://github.com/chungtran4078/MakerLapse/releases/latest/download/MakerLapse-linux-arm64.tar.gz) |

Có 2 điều cần biết trước khi bạn vô chửi mình:

**Lần đầu mở app cần có mạng**, vì nó phải tải ffmpeg về. Đúng rồi, bên trong vẫn là ffmpeg đó, mình chỉ nhớ câu lệnh giùm bạn thôi.

**Máy sẽ cảnh báo app lạ.** Chứng chỉ ký app tốn tiền, mà tiền thì mình mua nhựa in hết rồi. Cách qua cửa:

- **macOS:** mở app một lần cho nó chặn, rồi vào **System Settings → Privacy & Security** bấm **Open Anyway**. Vẫn lì thì chạy lệnh này:

```bash
xattr -rd com.apple.quarantine MakerLapse.app
```

- **Windows:** SmartScreen hiện lên thì bấm **More info**, rồi **Run anyway**.

Bạn nào cẩn thận thì cứ vào đọc code trước, mình để hết trên GitHub: [chungtran4078/MakerLapse](https://github.com/chungtran4078/MakerLapse).

## Chốt lại

Mình làm app này vì lười. Lười mở phần mềm dựng phim, lười nhớ câu lệnh ffmpeg. Hóa ra lười đúng chỗ cũng đẻ ra được sản phẩm.

Bạn có máy in 3D thì tải về thử nhé. Thấy lỗi thì [báo ở đây](https://github.com/chungtran4078/MakerLapse/issues), thấy hay thì cho repo một sao, còn thấy quá hay thì [mời mình ly cà phê](https://chungtran4078.github.io/donate/). Cà phê hay cuộn nhựa đều được, mình không kén.
