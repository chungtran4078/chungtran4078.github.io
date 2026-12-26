---
draft: false
title: "CastSnap: Chụp nhân vật trong video để train AI mà không gãy tay"
date: 2026-12-25
category: Tools
image: castsnap.png
tags:
- ai
- dataset
- video
- opensource
- tool
---
Muốn dạy AI nhớ mặt một nhân vật thì phải cho nó xem ảnh. Nhiều ảnh. Đủ góc, đủ biểu cảm, đủ cảnh.

Mà ảnh ở đâu ra? Ở trong video chứ đâu. Mỗi giây có hai mấy tấm, một tập phim là cả một mỏ vàng. Việc còn lại chỉ là ngồi đào.

Và mình đã ngồi đào thật.

## Một ngày làm thợ đào ảnh

Quy trình thủ công nó như này:

1. Mở video, tua tới đoạn có nhân vật
2. Bấm dừng. Trễ mất rồi, nhân vật vừa nhắm mắt
3. Tua lại, bấm dừng. Lần này sớm quá
4. Tua lại lần nữa. Đẹp! Chụp màn hình
5. Ảnh dính luôn thanh điều khiển với con trỏ chuột
6. Cắt ảnh, đổi tên, kéo vào đúng thư mục
7. Lặp lại vài trăm lần

Tới tấm thứ 30 thì mình bắt đầu tự hỏi rốt cuộc là mình train AI hay AI đang train mình.

Có người sẽ bảo: dùng ffmpeg xuất hết frame ra là xong. Ừ thì xong, rồi mình có mấy chục ngàn tấm ảnh, trong đó một nửa là cảnh bầu trời, và một buổi tối ngồi lọc bằng tay xem tấm nào có ai. Đổi từ thợ đào sang thợ đãi cát, lương vẫn vậy.

Cái mình cần đơn giản hơn nhiều: **đang xem video, thấy nhân vật nào thì bấm một phím, ảnh tự chui vào thư mục của nhân vật đó**.

Tìm không ra app nào đúng ý, nên mình làm luôn. Tên nó là CastSnap: *cast* là dàn diễn viên, *snap* là tách một phát.

![CastSnap với ba nhân vật, mỗi người một khung chụp riêng](castsnap.png)

## Xem phim mà cũng là làm việc

Mỗi nhân vật được phát một con số. Mia là 1, Leo là 2, Nora là 3. Video cứ chạy, thấy ai thì bấm số người đó:

![Bấm phím để chụp cho từng nhân vật, sau đó bật tự chụp](chup-nhan-vat.gif)

Mỗi lần bấm là có thêm một vạch màu trên dòng thời gian, nên nhìn phát biết ngay ai đang bị bỏ đói ảnh, đoạn nào chưa chụp.

Các bước thì có vậy thôi:

1. Chọn một thư mục làm project
2. Mở video, nhập tên các nhân vật, bấm **Bắt đầu**
3. Bấm phím từ `1` tới `9`, chụp tới khi nào chán thì nghỉ

Ảnh lấy thẳng từ file video gốc chứ không phải chụp màn hình. Video 1080p thì ảnh toàn khung ra đúng 1920 × 1080, không dính thanh điều khiển, không dính con trỏ chuột, không dính luôn cái thông báo Zalo của sếp.

## Mỗi người một khung

Train AI thì thường chỉ cần cái mặt, đâu cần cả bầu trời phía sau. Nên mỗi nhân vật có thể có khung chụp riêng: bấm biểu tượng cắt cạnh tên, kéo chuột trên video là xong.

![Danh sách nhân vật, cạnh mỗi tên có nút vẽ khung chụp riêng](khung-rieng.png)

Còn đây là ảnh nó xuất ra. Mỗi hàng là một thư mục, mình chưa phải kéo thả hay đổi tên tấm nào:

![Ảnh xuất ra, mỗi hàng là một nhân vật](dataset.png)

Trong project nhìn gọn gàng như phòng mới dọn đón Tết:

```
Rooftop/
├── castsnap.toml
├── Mia/
│   ├── episode-01_00-00-00-560.png
│   └── episode-01_00-00-02-680.png
├── Leo/
│   └── episode-01_00-00-01-280.png
└── Nora/
    └── episode-01_00-00-01-960.png
```

Tên file có sẵn tên video với thời điểm chụp. Sau này thấy tấm nào kỳ kỳ thì biết đường quay lại xem.

## Lười hơn nữa: tự chụp

Bấm phím cũng mỏi tay chứ bộ. Bật **Tự chụp**, chọn mỗi frame hoặc theo khoảng thời gian, ví dụ 500 ms một tấm, rồi bấm play và đi pha cà phê.

Nhân vật nào không muốn tự chụp thì tắt riêng người đó. Lỡ chụp hố thì `Ctrl+Z` (Mac là `Cmd+Z`), cả loạt ảnh vừa rồi chui vào Thùng rác.

Cảnh báo nhẹ: chế độ mỗi frame ngốn ổ cứng rất kinh. Video 1080p mà lưu PNG toàn khung thì có thể lên tới vài GB cho mỗi phút. Dùng khung nhỏ lại hoặc chuyển sang JPG, đừng để tới lúc máy báo đầy ổ rồi đi xóa ảnh cưới.

## Mấy món nhỏ mà mình tâm đắc

**Bù trễ tay.** Mắt thấy, não xử lý, ngón tay bấm, tới nơi thì khoảnh khắc đẹp đã đi xa. Chỉnh **Bù trễ** thành số âm, app sẽ lấy frame trước lúc bạn bấm một chút. Tuổi tác không còn là rào cản.

**Đi từng frame.** Phím `,` lùi một frame, phím `.` tiến một frame. Săn đúng khoảnh khắc nhân vật mở mắt.

**Không lưu trùng.** Lỡ bấm 2 lần cùng một chỗ, cùng nhân vật, cùng khung thì chỉ có một tấm.

**Không động vào đồ của bạn.** Xóa nhân vật khỏi danh sách thì thư mục ảnh vẫn còn nguyên. Công đào cả buổi mà mất vì một cú click thì ai chịu nổi.

Đủ bộ phím tắt đây:

| Phím | Làm gì |
|---|---|
| `1` tới `9` | Chụp cho nhân vật tương ứng |
| `Space` | Phát, dừng |
| `,` và `.` | Lùi, tiến một frame |
| `←` và `→` | Lùi, tiến 5 giây |
| `[` và `]` | Phát chậm lại, nhanh lên |
| `M` | Tắt, bật tiếng |
| `Ctrl+Z` hoặc `Cmd+Z` | Hoàn tác |

## Nó không làm được gì?

- **Không tự nhận diện khuôn mặt.** Ai là ai thì bạn vẫn phải là người bấm.
- **Không mở được video có DRM**, tức là phim tải trong app của mấy dịch vụ xem phim trả tiền.
- **Không train giùm bạn.** Nó lo khúc gom ảnh, khúc sau là chuyện của bạn với cái card đồ họa.

Với lại nhớ để ý bản quyền video, và nếu là người thật thì hỏi ý người ta một tiếng nhé. AI học nhanh lắm, mà học bậy cũng nhanh.

## Tải về

Miễn phí, mã nguồn mở, giấy phép MIT. Giao diện có tiếng Việt, Anh, Nga, Nhật và Trung.

| Máy của bạn | Tải |
|---|---|
| macOS, chip Apple (M1 tới giờ) | [CastSnap-macos-arm64.zip](https://github.com/chungtran4078/CastSnap/releases/latest/download/CastSnap-macos-arm64.zip) |
| Windows x64 | [CastSnap-windows-x64.zip](https://github.com/chungtran4078/CastSnap/releases/latest/download/CastSnap-windows-x64.zip) |
| Linux x64 | [CastSnap-linux-x64.tar.gz](https://github.com/chungtran4078/CastSnap/releases/latest/download/CastSnap-linux-x64.tar.gz) |

App chưa ký chứng chỉ nên lần đầu mở máy sẽ nhìn nó với ánh mắt nghi ngờ:

- **Windows:** bấm **More info**, rồi **Run anyway**.
- **macOS:** giải nén xong thì chạy lệnh này rồi mở lại:

```bash
xattr -dr com.apple.quarantine CastSnap.app
```

Bạn nào xài Mac chip Intel, hoặc đơn giản là thích tự chạy từ code thì cài [uv](https://docs.astral.sh/uv/) rồi:

```bash
git clone https://github.com/chungtran4078/CastSnap.git
cd CastSnap
uv sync
uv run castsnap
```

## Chốt lại

App này mới ra lò, bản 0.1 còn nóng hổi, nên nếu nó dở chứng thì [báo mình ở đây](https://github.com/chungtran4078/CastSnap/issues). Code nằm ở [chungtran4078/CastSnap](https://github.com/chungtran4078/CastSnap).

Còn nếu nó cứu được cổ tay của bạn thì [mời mình ly cà phê](https://chungtran4078.github.io/donate/) nha. Rẻ hơn tiền đi vật lý trị liệu nhiều.
