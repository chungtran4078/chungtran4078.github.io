---
draft: false
title: "Mình đã sút ObjectBox Admin ra chuồng gà"
date: 2026-12-26
category: Tools
image: objectbox-browser.png
tags:
- objectbox
- database
- docker
- opensource
- tool
---
Chuyện bắt đầu từ một câu hỏi rất đời thường của bạn QC công ty mình: "Anh ơi, muốn xem dữ liệu trong app thì làm sao?"

App bên mình lưu dữ liệu bằng [ObjectBox](https://objectbox.io). Mà muốn mở file database của nó trên máy tính thì có ObjectBox Admin, hàng chính chủ, chạy bằng Docker.

Thế là câu trả lời thành ra:

- Em cài Docker Desktop đi
- Máy Windows hả? Vậy bật WSL2 lên nữa
- Restart máy
- Mở Docker lên, chờ con cá voi hết bơi
- Rồi mở terminal, gõ câu này:

```bash
docker run --rm -it --volume /path/to/db:/db -u $(id -u):$(id -g) --publish 8081:8081 objectboxio/admin:latest
```

- À quên, đổi `/path/to/db` thành thư mục của em nhé
- Xong mở trình duyệt vào `localhost:8081`

Bạn QC chỉ muốn xem khách hàng tên An đã lưu chưa. **Có một cái tên thôi mà.**

Vậy là cả team QC có Docker trên máy, và chỉ dùng nó cho đúng một việc: mở ObjectBox Admin. Kiểu như thuê nguyên chiếc container để chở một ổ bánh mì.

Mình đi tìm thứ gì đơn giản với nhẹ hơn. Kiểu DB Browser for SQLite: tải về, mở file, xem. Tìm không ra cái nào ưng bụng.

Thôi thì tự làm. Và hôm nay ObjectBox Admin chính thức ra chuồng gà ở với mấy con gà.

## ObjectBox Browser

![ObjectBox Browser đang mở một file database](objectbox-browser.png)

Quy trình mới cho QC:

1. Mở app
2. Thả file `data.mdb` vào
3. Hết rồi

Không Docker, không terminal, không cá voi. File cài đặt chỉ tầm 4 tới 6 MB, nhẹ hơn khối tấm ảnh chụp ly trà sữa trong điện thoại bạn.

Bên trái là danh sách entity, ở giữa là dữ liệu. Lọc, sắp xếp, bấm vào từng dòng để xem chi tiết, trường nào chứa JSON thì được bung ra đẹp đẽ. Không biết file nằm đâu thì quét cả thư mục, nó tự lôi hết database ObjectBox bên trong ra.

## Viết SQL luôn, tại sao không

Món này dành cho anh em dev. Mỗi entity là một bảng, cứ SQL mà quất, JOIN cũng được luôn:

![Truy vấn JOIN hai entity bằng SQL](sql-join.png)

Để ý kết quả một chút: có khách tên `An`, lại có cả khách tên `an`. Dữ liệu test mà, ai nhập người đó biết :smirk:

Tiện thể dọn luôn:

![Chạy UPDATE, xem lại từng thay đổi rồi mới ghi vào file](sua-du-lieu.gif)

Chỗ này là chỗ mình cưng nhất. Lệnh `UPDATE` **không ghi gì vào file cả**. Nó chỉ gom thay đổi lại, liệt kê từng dòng cũ ra sao, mới ra sao. Bạn xem ưng rồi bấm **Ghi** thì nó mới ghi, và trước khi ghi còn tự sao lưu file.

Ai từng chạy `UPDATE` quên `WHERE` lúc 5 giờ chiều thứ Sáu sẽ hiểu vì sao mình làm vậy.

Không rành SQL thì double click vào ô rồi sửa như Excel. Cũng qua bước xem lại y hệt.

## Có nhanh không?

Mình đo trên máy Apple M4 Pro với file 676 MB, hơn 800 ngàn bản ghi:

| Việc | Thời gian |
|---|---|
| Mở app tới lúc thấy dữ liệu | 0,3 tới 0,5 giây |
| Mở một file | 0,05 giây |
| Sắp xếp 700.000 dòng | 0,2 giây |
| Lọc 700.000 dòng theo chữ | 0,15 giây |
| JOIN 700.000 với 120.000 dòng rồi gom nhóm | 0,8 giây |

RAM lúc làm mấy việc này khoảng 250 tới 300 MB, tính luôn phần hiển thị web của hệ thống.

Nó nhanh vì phần lõi viết bằng Rust, đọc thẳng file database. Định dạng file của ObjectBox không có tài liệu nào hết, nên mình phải mò từng byte rồi đối chiếu lại với chính ObjectBox Admin. Vâng, trước khi sút nó ra chuồng gà thì mình đã nhờ nó chấm bài giùm. Hơi bạc, mình biết.

## Rồi có an toàn không?

Hỏi đúng rồi đó, database chứ có phải giấy nháp đâu.

- App làm việc trên **bản sao riêng**. File gốc không đổi cho tới khi bạn tự tay bấm ghi.
- Ghi bằng **thư viện chính thức của ObjectBox**, có sẵn trong app, nên index với quan hệ không bị lệch.
- Trước mỗi lần ghi đều **sao lưu**, giữ 5 bản mới nhất, khôi phục được trong phần cài đặt.
- App chỉ lên mạng đúng một việc: mỗi ngày hỏi GitHub một lần xem có bản mới chưa. Không gửi gì về dữ liệu của bạn, không thích thì tắt.

## Công bằng với ObjectBox Admin một chút

Sút thì sút chứ vẫn phải nói cho đúng. Admin làm được những thứ app của mình không làm, như GraphQL hay xem trạng thái database. Trên Android bạn còn nhúng nó thẳng vào bản debug, khỏi cần Docker. Nếu bạn đang xài những thứ đó thì cứ giữ nó trong nhà.

Còn app của mình thì vẫn có giới hạn:

- File trong emulator hay điện thoại thì phải tự chép ra máy tính, sửa xong chép ngược vào
- Nhớ tắt app đang mở file đó trước khi ghi, hoặc ghi ra bản sao
- Entity dùng ObjectBox Sync thì chỉ xem được, không sửa được
- Chỉnh sửa mới được thử với ObjectBox 4.0 và 5.3, nên file quan trọng thì cứ tự giữ thêm một bản cho chắc

## Tải về

Miễn phí, mã nguồn mở, giấy phép MIT (riêng thư viện ObjectBox đi kèm thì theo giấy phép của họ). Có tiếng Việt, Anh, Trung, Nga, Nhật.

**[Tải bản mới nhất ở đây](https://github.com/chungtran4078/ObjectBoxBrowser/releases/latest)**, rồi chọn đúng file cho máy mình:

| Máy của bạn | Chọn file có đuôi |
|---|---|
| macOS 13 trở lên, chip Apple | `aarch64.dmg` |
| macOS 13 trở lên, chip Intel | `x64.dmg` |
| Windows | `x64-setup.exe` |
| Ubuntu 22.04, Debian 12 trở lên | `amd64.deb` hoặc `arm64.deb` |
| Fedora | `x86_64.rpm` hoặc `aarch64.rpm` |

App chưa ký chứng chỉ, nên lần đầu mở phải dỗ nó một chút:

- **Windows:** bấm **More info**, rồi **Run anyway**.
- **macOS:** kéo app vào Applications, rồi chạy:

```bash
xattr -dr com.apple.quarantine "/Applications/ObjectBox Browser.app"
```

Đúng, vẫn phải gõ một câu lệnh. Nhưng gõ đúng một lần trong đời, và không có con cá voi nào hết.

## Chốt lại

Giờ QC cần xem dữ liệu thì mở app, thả file, xem, đóng. Còn Docker thì được trả về đúng chỗ của nó: máy của mấy ông dev.

Code ở [chungtran4078/ObjectBoxBrowser](https://github.com/chungtran4078/ObjectBoxBrowser), gặp lỗi thì [báo mình](https://github.com/chungtran4078/ObjectBoxBrowser/issues). Nếu nó giúp bạn gỡ được Docker khỏi một chiếc máy tội nghiệp nào đó thì [mời mình ly cà phê](https://chungtran4078.github.io/donate/), mình chia cho mấy con gà một nửa.

*ObjectBox Browser là dự án cá nhân của mình, không liên quan gì tới công ty ObjectBox. Mấy anh ObjectBox có đọc được thì cho em xin lỗi vụ chuồng gà.*
