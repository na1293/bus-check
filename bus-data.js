// DỮ LIỆU VINBUS: sửa file này khi VinBus cập nhật, rồi tải lại trang.
// updatedAt: ngày tra cứu | anchorTime: giờ một chuyến bất kỳ làm mốc (HH:MM)
// startTime, endTime: giờ chuyến đầu, chuyến cuối | headway: số phút giữa 2 chuyến
// Phần sau dấu "=" là JSON: dùng ngoặc kép, không để dấu phẩy thừa.
window.VINBUS_DATA = {
  "updatedAt": "27/12/2026",
  "routes": {
    "E05": {
      "anchorTime": "17:10",
      "startTime": "05:00",
      "endTime": "21:30",
      "code": "E05",
      "name": "Long Biên – Cầu Giấy – KĐT Smart City",
      "direction": "Lượt về (từ Điểm đỗ xe buýt Smart City)",
      "url": "https://maps.vinbus.vn/hn/route/101102",
      "headway": 15,
      "tripsPerDay": 128,
      "lengthKm": 20,
      "durationText": "70–80p",
      "atHub": true,
      "stopsSmartCity": [
        "Điểm đỗ xe buýt Smart City (Đầu bến)",
        "Ngã 3 Quang Tiến",
        "Ngã 3 Sa Đôi",
        "Ngã 3 ĐL Thăng Long – Lê Quang Đạo",
        "KĐT Vinhomes Green Bay",
        "Đối diện TT Hội nghị Quốc gia",
        "Landmark 72",
        "Đối diện BX Mỹ Đình",
        "Ga Đại học Quốc gia",
        "Xuân Thủy / Cầu Giấy",
        "ĐH Giao thông – Điểm TC Cầu Giấy"
      ],
      "stopsBaDinh": [
        "Công viên Thủ Lệ (đường Bưởi)",
        "Ngõ 9 – Đào Tấn (Công viên Thủ Lệ)",
        "Đại sứ quán Nhật Bản – 27 Liễu Giai",
        "Viện Khoa học Xã hội VN – số 1 Liễu Giai",
        "Đối diện Cung thể thao Quần Ngựa – 73 Văn Cao",
        "239 Hoàng Hoa Thám",
        "Trường THCS Ba Đình",
        "Công viên Bách Thảo",
        "Trường THCS Chu Văn An",
        "Hồ Trúc Bạch – Trấn Vũ"
      ],
      "stopsEnd": [
        "Đối diện Chùa Trấn Quốc",
        "Trường Mạc Đĩnh Chi – Yên Phụ",
        "Nhà Máy Nước – Yên Phụ",
        "Dốc Hàng Than",
        "Điểm trung chuyển Long Biên (điểm E1.2)"
      ],
      "color": "#0f766e"
    },
    "E07": {
      "anchorTime": "17:12",
      "startTime": "05:00",
      "endTime": "21:30",
      "code": "E07",
      "name": "Long Biên – Cửa Nam – KĐT Smart City",
      "direction": "Lượt về (từ Điểm đỗ xe buýt Smart City)",
      "url": "https://maps.vinbus.vn/hn/route/101106",
      "headway": 12,
      "tripsPerDay": 152,
      "lengthKm": 16,
      "durationText": "70–80p",
      "atHub": true,
      "stopsSmartCity": [
        "Điểm đỗ xe buýt Smart City (Đầu bến)",
        "Ngã 3 Quang Tiến",
        "Ngã 3 Sa Đôi",
        "Ngã 3 ĐL Thăng Long – Lê Quang Đạo",
        "KĐT Vinhomes Green Bay",
        "Vincom Trần Duy Hưng",
        "Bộ Khoa học & Công nghệ",
        "ĐH Lao động & Xã hội",
        "99 Nguyễn Chí Thanh",
        "Đại học Luật Hà Nội",
        "Học viện Hành chính Quốc gia"
      ],
      "stopsBaDinh": [
        "Đối diện Hồ Ngọc Khánh",
        "Ngã 3 Vạn Bảo – Khu Ngoại giao đoàn",
        "211 Kim Mã",
        "Tòa nhà PTA – Số 1 Kim Mã",
        "Số 145 Nguyễn Thái Học",
        "Trường Tiểu học Lý Thường Kiệt – Ngã 3 Hoàng Diệu"
      ],
      "stopsEnd": [
        "Cửa Nam – Số 7 Nguyễn Thái Học",
        "Tháp Hà Nội – BV Phụ sản TW",
        "Tràng Tiền Plaza",
        "Nhà hát Lớn Hà Nội",
        "Ngân hàng Nhà nước",
        "23 Hàng Tre",
        "Hàng Muối – Cầu Chương Dương",
        "Điểm trung chuyển Long Biên (điểm E1.2)",
        "Long Biên (Điểm đỗ xe buýt Yên Phụ)"
      ],
      "color": "#0f172a"
    },
    "E07TC": {
      "anchorTime": "17:15",
      "startTime": "05:00",
      "endTime": "21:00",
      "code": "E07TC",
      "name": "Long Biên – Hòa Lạc",
      "direction": "Lượt về từ Hòa Lạc (không rẽ vào bến Smart City)",
      "url": "https://maps.vinbus.vn/hn/route/101123",
      "headway": 20,
      "tripsPerDay": 98,
      "lengthKm": 47,
      "durationText": "120–125p",
      "atHub": false,
      "stopsSmartCity": [
        "Đối diện Trụ sở Bộ Tư lệnh Cảnh sát biển (ĐL Thăng Long)",
        "Đối diện Bảo tàng Lịch sử Quân sự Việt Nam",
        "Ngã 3 Quang Tiến (gần Smart City)",
        "Ngã 3 Sa Đôi",
        "Ngã 3 ĐL Thăng Long – Lê Quang Đạo",
        "KĐT Vinhomes Green Bay",
        "Vincom Trần Duy Hưng",
        "Đại học Luật Hà Nội",
        "Học viện Hành chính Quốc gia"
      ],
      "stopsBaDinh": [
        "Đối diện Hồ Ngọc Khánh",
        "Ngã 3 Vạn Bảo – Khu Ngoại giao đoàn",
        "211 Kim Mã",
        "Tòa nhà PTA – Số 1 Kim Mã",
        "Số 145 Nguyễn Thái Học",
        "Trường Tiểu học Lý Thường Kiệt – Ngã 3 Hoàng Diệu"
      ],
      "stopsEnd": [
        "Cửa Nam",
        "Tháp Hà Nội – BV Phụ sản TW",
        "Tràng Tiền Plaza",
        "Nhà hát Lớn Hà Nội",
        "Ngân hàng Nhà nước",
        "Điểm trung chuyển Long Biên (điểm E1.2)",
        "Long Biên (Điểm đỗ xe buýt Yên Phụ)"
      ],
      "color": "#b45309",
      "durationSub": "Toàn tuyến Hòa Lạc – Long Biên 47 km"
    },
    "E09": {
      "anchorTime": "17:03",
      "startTime": "05:00",
      "endTime": "21:30",
      "code": "E09",
      "name": "KĐT Smart City – Khu Liên cơ quan Sở ngành HN",
      "direction": "Lượt đi (từ Điểm đỗ xe buýt Smart City)",
      "url": "https://maps.vinbus.vn/hn/route/101108",
      "headway": 15,
      "tripsPerDay": 128,
      "lengthKm": 22,
      "durationText": "80–90p",
      "atHub": true,
      "stopsSmartCity": [
        "Điểm đỗ xe buýt Smart City (Đầu bến)",
        "Ngã 3 Quang Tiến",
        "Ngã 3 Sa Đôi",
        "Ngã 3 ĐL Thăng Long – Lê Quang Đạo",
        "KĐT Vinhomes Green Bay",
        "Khuất Duy Tiến",
        "ĐH Khoa học Tự nhiên",
        "Ga Thượng Đình",
        "ĐH Thủy Lợi",
        "ĐH Công Đoàn",
        "Ô Chợ Dừa",
        "Tôn Đức Thắng",
        "Văn Miếu Quốc Tử Giám"
      ],
      "stopsBaDinh": [
        "Tượng đài Bắc Sơn",
        "Thành cổ Hà Nội – Đối diện 38 Phan Đình Phùng",
        "3A Phan Đình Phùng",
        "Điểm trung chuyển Long Biên (điểm E1.2)",
        "Dốc Hàng Than",
        "Nhà máy nước Yên Phụ"
      ],
      "stopsEnd": [
        "Đường Thanh Niên – Bãi An Dương",
        "Chợ Yên Phụ",
        "Chợ Tứ Liên",
        "Chợ hoa Quảng An",
        "Âu Cơ",
        "Lotte Mall Tây Hồ – 683 Lạc Long Quân",
        "Vườn hoa Lạc Long Quân"
      ],
      "color": "#475569"
    }
  },
  "modes": {
    "run": {
      "label": "Chạy bộ nhẹ",
      "minutes": 4,
      "note": "600 m (~8–9 km/h)"
    },
    "walk": {
      "label": "Đi bộ Google Maps",
      "minutes": 8,
      "note": "600 m qua Ngõ 8 Quang Tiến"
    },
    "moto": {
      "label": "Xe máy",
      "minutes": 2,
      "note": "650 m đường thoáng"
    }
  }
};
