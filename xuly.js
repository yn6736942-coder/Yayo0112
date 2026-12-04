const products = [
    {
        id: 1,
        name: "Đèn chiếu sáng ngoài trời cố định Govee Pro, dài 200ft với 120 đèn LED RGBIC",
        nameEn: "Govee Pro Permanent Outdoor Lights, 200ft with 120 RGBIC LEDs",
        category: "do-gia-dung",
        sub: null,
        image: "anh/denmattroi.webp",
        rating: 4.8,
        reviewCount: 320,
        originalPrice: 2500000,
        finalPrice: 1875000,
        discountPercent: 25,
        sold: 1420,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trắng", "Đen"],
                optionsEn: ["White", "Black"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["100ft", "200ft"],
                optionsEn: ["100ft", "200ft"]
            }
        ],
        specs: {
            "Thương hiệu": "Govee",
            "Chiều dài & số đèn": "200ft · 120 mắt đèn LED RGBIC",
            "Chống nước": "Chuẩn ngoài trời IP67, nguồn IP65",
            "Điều khiển": "Ứng dụng điện thoại, giọng nói",
            "Màu sắc": "Đa sắc RGBIC"
        },
        specsEn: {
            "Brand": "Govee",
            "Length & LEDs": "200ft · 120 RGBIC LED lights",
            "Waterproof": "IP67 outdoor rating, IP65 power supply",
            "Control": "Mobile app, voice control",
            "Color": "RGBIC multicolor"
        },
        fullDesc: "Hệ thống đèn LED RGBIC ngoài trời cố định dài 200ft gồm 120 mắt đèn, điều khiển đổi màu theo từng phân đoạn, chống nước bền bỉ và dễ lắp đặt dọc mái hiên hoặc sân vườn.",
        fullDescEn: "Permanent 200ft outdoor RGBIC LED light system with 120 LEDs, segment color control, weather-resistant build, and easy mounting along eaves or gardens."
    },
    {
        id: 2,
        name: "Áo Thun Yayo Basic chất liệu cotton thoáng mát co giãn nhẹ",
        nameEn: "Yayo Basic T-Shirt in Breathable Stretch Cotton",
        category: "quan-ao",
        sub: null,
        image: "anh/ao.avif",
        rating: 4.7,
        reviewCount: 215,
        originalPrice: 320000,
        finalPrice: 240000,
        discountPercent: 25,
        sold: 1420,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trắng", "Đen", "Xanh ngọc"],
                optionsEn: ["White", "Black", "Teal"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["S", "M", "L", "XL"],
                optionsEn: ["S", "M", "L", "XL"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo",
            "Chất liệu": "Cotton co giãn 4 chiều thoáng mát",
            "Kiểu dáng": "Form suông basic dễ phối đồ",
            "Màu sắc": "Trắng / Đen / Xanh ngọc",
            "Hướng dẫn giặt": "Giặt nhẹ, tránh tẩy mạnh"
        },
        specsEn: {
            "Brand": "Yayo",
            "Material": "Breathable 4-way stretch cotton",
            "Fit": "Relaxed basic fit easy to style",
            "Colors": "White / Black / Teal",
            "Care": "Gentle wash, avoid harsh bleach"
        },
        fullDesc: "Áo thun form thoải mái dễ phối đồ hằng ngày, đường may chắc chắn, giữ dáng tốt sau nhiều lần giặt.",
        fullDescEn: "Comfortable everyday tee with neat stitching that holds its shape well after repeated washes."
    },
    {
        id: 3,
        name: "Áo Khoác Gió Yayo cản gió nhẹ mặc bốn mùa",
        nameEn: "Yayo All-Season Lightweight Windbreaker Jacket",
        category: "quan-ao",
        sub: null,
        image: "anh/aokhoac.jpg",
        rating: 4.5,
        reviewCount: 148,
        originalPrice: 420000,
        finalPrice: 420000,
        discountPercent: 0,
        sold: 890,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Xanh rêu", "Xám khói"],
                optionsEn: ["Moss Green", "Smoke Gray"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["S", "M", "L", "XL"],
                optionsEn: ["S", "M", "L", "XL"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo",
            "Chất liệu": "Vải gió nhẹ trượt nước nhẹ",
            "Tính năng": "Cản gió, chống nắng nhẹ, dễ gấp gọn",
            "Màu sắc": "Xanh rêu / Xám khói",
            "Phù hợp": "Đi học, đi làm, dạo phố"
        },
        specsEn: {
            "Brand": "Yayo",
            "Material": "Lightweight water-repellent wind fabric",
            "Features": "Wind-resistant, light sun shield, packable",
            "Colors": "Moss green / Smoke gray",
            "Best for": "School, work, casual outings"
        },
        fullDesc: "Áo khoác gió thiết kế gọn nhẹ, phù hợp đi nắng, đi làm hoặc đi học, không nhăn và dễ gấp gọn.",
        fullDescEn: "Lightweight windbreaker suited for sunny days, work, or school; wrinkle-resistant and easy to fold."
    },
    {
        id: 4,
        name: "Giày Sneaker Êm Chân đế đàn hồi đi bộ cả ngày",
        nameEn: "Cushioned All-Day Walking Sneaker with Flexible Sole",
        category: "giay-dep",
        sub: null,
        image: "anh/giay.avif",
        rating: 4.9,
        reviewCount: 512,
        originalPrice: 790000,
        finalPrice: 590000,
        discountPercent: 25,
        sold: 2150,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trắng", "Đen", "Kem"],
                optionsEn: ["White", "Black", "Cream"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["36", "37", "38", "39", "40", "41", "42", "43"],
                optionsEn: ["36", "37", "38", "39", "40", "41", "42", "43"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Footwear",
            "Đế giày": "Đế đàn hồi chống trơn trượt",
            "Thân giày": "Lưới dệt thoáng khí kết hợp da tổng hợp",
            "Trọng lượng": "Nhẹ, êm chân khi di chuyển lâu",
            "Size": "36 - 43"
        },
        specsEn: {
            "Brand": "Yayo Footwear",
            "Sole": "Flexible non-slip outsole",
            "Upper": "Breathable knit mesh with synthetic leather",
            "Weight": "Lightweight, comfortable for long walks",
            "Sizes": "36 - 43"
        },
        fullDesc: "Giày sneaker cổ thấp nhẹ chân, lót êm hỗ trợ bàn chân khi di chuyển đường dài, dễ vệ sinh.",
        fullDescEn: "Low-top lightweight sneaker with soft cushioning for long walks and easy cleaning."
    },
    {
        id: 5,
        name: "Serum Dưỡng Ẩm Phục Hồi cấp nước chuyên sâu cho da",
        nameEn: "Deep Hydrating & Barrier Recovery Serum",
        category: "cham-soc-ca-nhan",
        sub: "my-pham",
        image: "anh/serum.avif",
        rating: 4.8,
        reviewCount: 405,
        originalPrice: 380000,
        finalPrice: 285000,
        discountPercent: 25,
        sold: 1840,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trong suốt", "Xanh nhạt"],
                optionsEn: ["Clear", "Light Teal"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["30ml", "50ml"],
                optionsEn: ["30ml", "50ml"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Care",
            "Dung tích": "50ml",
            "Kết cấu": "Tinh chất lỏng nhẹ, thấm nhanh không bết",
            "Công dụng": "Cấp ẩm, làm dịu da, hỗ trợ phục hồi da",
            "Loại da phù hợp": "Mọi loại da, đặc biệt da thiếu ẩm"
        },
        specsEn: {
            "Brand": "Yayo Care",
            "Volume": "50ml",
            "Texture": "Lightweight fluid, fast-absorbing, non-sticky",
            "Benefits": "Hydrates, soothes, supports skin recovery",
            "Skin types": "All skin types, especially dehydrated skin"
        },
        fullDesc: "Kết cấu mỏng nhẹ thấm nhanh, hỗ trợ cấp ẩm, làm dịu da và củng cố hàng rào bảo vệ da hằng ngày.",
        fullDescEn: "Lightweight formula that absorbs quickly to hydrate, calm skin, and support the daily moisture barrier."
    },
    {
        id: 6,
        name: "Hạt Dinh Dưỡng Mix Hộp 500g rang mộc giữ vị tự nhiên",
        nameEn: "Roasted Mixed Nut Box 500g Natural Flavor",
        category: "cham-soc-ca-nhan",
        sub: "thuc-pham",
        image: "anh/hatdd.avif",
        rating: 4.6,
        reviewCount: 189,
        originalPrice: 240000,
        finalPrice: 195000,
        discountPercent: 19,
        sold: 1260,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Rang mộc", "Rang muối nhẹ"],
                optionsEn: ["Natural Roast", "Light Salted"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["250g", "500g"],
                optionsEn: ["250g", "500g"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Foods",
            "Khối lượng tịnh": "500g",
            "Thành phần": "Hạnh nhân, óc chó, hạt điều, hạt bí rang mộc",
            "Bảo quản": "Đậy kín nắp, nơi khô ráo thoáng mát",
            "Hạn sử dụng": "12 tháng kể từ ngày sản xuất"
        },
        specsEn: {
            "Brand": "Yayo Foods",
            "Net weight": "500g",
            "Ingredients": "Roasted almonds, walnuts, cashews, pumpkin seeds",
            "Storage": "Keep lid tightly closed in a cool, dry place",
            "Shelf life": "12 months from production date"
        },
        fullDesc: "Hỗn hợp hạt dinh dưỡng chọn lọc, đóng gói kín giữ độ giòn thơm, tiện dùng cho bữa phụ hoặc ăn sáng.",
        fullDescEn: "Selected mixed nuts sealed for crunch and aroma, great for snacks or breakfast."
    },
    {
        id: 7,
        name: "Sữa Rửa Mặt Dịu Nhẹ làm sạch sâu không gây khô căng",
        nameEn: "Gentle Deep-Cleansing Facial Wash Without Tightness",
        category: "cham-soc-ca-nhan",
        sub: "my-pham",
        image: "anh/ruamat.webp",
        rating: 4.7,
        reviewCount: 274,
        originalPrice: 170000,
        finalPrice: 170000,
        discountPercent: 0,
        sold: 650,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trắng sữa", "Xanh bạc hà"],
                optionsEn: ["Milky White", "Mint"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["100ml", "150ml"],
                optionsEn: ["100ml", "150ml"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Care",
            "Dung tích": "150ml",
            "Độ pH": "Cân bằng dịu nhẹ",
            "Công dụng": "Làm sạch bụi bẩn, bã nhờn, giữ ẩm tự nhiên",
            "Cách dùng": "Dùng 2 lần/ngày sáng và tối"
        },
        specsEn: {
            "Brand": "Yayo Care",
            "Volume": "150ml",
            "pH level": "Balanced & gentle",
            "Benefits": "Clears dirt and excess oil while keeping moisture",
            "Usage": "Use twice daily, morning and night"
        },
        fullDesc: "Công thức dịu nhẹ cân bằng độ ẩm tự nhiên, phù hợp dùng sáng và tối cho nhiều loại da.",
        fullDescEn: "Gentle formula that balances natural moisture, suitable for morning and evening routines."
    },
    {
        id: 8,
        name: "Dây Chuyền Bạc Tối Giản mặt tròn thanh lịch",
        nameEn: "Minimalist Silver Round Pendant Necklace",
        category: "trang-suc",
        sub: null,
        image: "anh/daychuyen.avif",
        rating: 4.6,
        reviewCount: 132,
        originalPrice: 400000,
        finalPrice: 310000,
        discountPercent: 23,
        sold: 760,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Bạc sáng", "Ánh vàng"],
                optionsEn: ["Bright Silver", "Gold Tone"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["42cm", "45cm"],
                optionsEn: ["42cm", "45cm"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Jewelry",
            "Chất liệu": "Bạc sáng bóng chống xỉn nhẹ",
            "Thiết kế": "Dây mảnh, mặt tròn tối giản",
            "Chiều dài dây": "42cm + đoạn tăng chỉnh 5cm",
            "Bảo quản": "Tránh tiếp xúc hóa chất mạnh"
        },
        specsEn: {
            "Brand": "Yayo Jewelry",
            "Material": "Bright silver finish with tarnish resistance",
            "Design": "Delicate chain with minimalist round pendant",
            "Chain length": "42cm + 5cm extender",
            "Care": "Avoid contact with harsh chemicals"
        },
        fullDesc: "Thiết kế mảnh nhẹ tinh tế, dễ kết hợp với áo sơ mi, đầm hoặc trang phục thường ngày.",
        fullDescEn: "Delicate and refined design that pairs easily with shirts, dresses, or everyday outfits."
    },
    {
        id: 9,
        name: "Túi Đeo Chéo Vải Bền nhiều ngăn tiện lợi",
        nameEn: "Durable Multi-Pocket Canvas Crossbody Bag",
        category: "phu-kien",
        sub: null,
        image: "anh/tui.avif",
        rating: 4.7,
        reviewCount: 198,
        originalPrice: 275000,
        finalPrice: 220000,
        discountPercent: 20,
        sold: 1120,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Kem", "Đen", "Nâu"],
                optionsEn: ["Cream", "Black", "Brown"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["Tiêu chuẩn", "Lớn"],
                optionsEn: ["Standard", "Large"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Accessories",
            "Chất liệu": "Vải canvas dày dặn bền bỉ",
            "Ngăn chứa": "1 ngăn chính rộng + ngăn phụ khóa kéo",
            "Dây đeo": "Điều chỉnh độ dài linh hoạt",
            "Màu sắc": "Kem / Đen / Nâu"
        },
        specsEn: {
            "Brand": "Yayo Accessories",
            "Material": "Sturdy thick canvas fabric",
            "Pockets": "1 spacious main compartment + zippered pocket",
            "Strap": "Adjustable length",
            "Colors": "Cream / Black / Brown"
        },
        fullDesc: "Chất vải dày dặn chống bám bụi nhẹ, dây đeo điều chỉnh linh hoạt, đựng vừa điện thoại và ví.",
        fullDescEn: "Sturdy fabric with light dust resistance and adjustable strap, fits phone and wallet."
    },
    {
        id: 10,
        name: "Nồi Chiên Không Dầu Mini dung tích 3.5L tiết kiệm điện",
        nameEn: "3.5L Mini Energy-Saving Air Fryer",
        category: "do-gia-dung",
        sub: null,
        image: "anh/noichien.jpg",
        rating: 4.8,
        reviewCount: 364,
        originalPrice: 1250000,
        finalPrice: 890000,
        discountPercent: 29,
        sold: 1630,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trắng", "Đen"],
                optionsEn: ["White", "Black"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["3.5L", "5L"],
                optionsEn: ["3.5L", "5L"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Home",
            "Dung tích": "3.5L",
            "Lòng nồi": "Phủ chống dính dễ vệ sinh",
            "Điều khiển": "Núm xoay chỉnh nhiệt độ và hẹn giờ",
            "Nguồn điện": "220V - 50Hz"
        },
        specsEn: {
            "Brand": "Yayo Home",
            "Capacity": "3.5L",
            "Basket": "Non-stick coating for easy cleaning",
            "Controls": "Rotary dials for temperature and timer",
            "Power": "220V - 50Hz"
        },
        fullDesc: "Lòng nồi phủ chống dính dễ vệ sinh, núm vặn chỉnh nhiệt độ và thời gian trực quan.",
        fullDescEn: "Easy-to-clean non-stick basket with intuitive rotary temperature and timer knobs."
    },
    {
        id: 11,
        name: "Bộ Xếp Hình Gỗ Cho Bé phát triển tư duy sáng tạo",
        nameEn: "Wooden Building Blocks Set for Creative Thinking",
        category: "do-choi-cho-be",
        sub: null,
        image: "anh/xephinh.avif",
        rating: 4.5,
        reviewCount: 94,
        originalPrice: 260000,
        finalPrice: 210000,
        discountPercent: 19,
        sold: 540,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Đa sắc", "Gỗ tự nhiên"],
                optionsEn: ["Multicolor", "Natural Wood"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["36 khối", "60 khối"],
                optionsEn: ["36 Blocks", "60 Blocks"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Kids",
            "Chất liệu": "Gỗ tự nhiên sơn an toàn cho bé",
            "Độ tuổi phù hợp": "Từ 2 tuổi trở lên",
            "Đặc điểm": "Bo tròn góc cạnh, màu sắc nhận diện hình khối",
            "Thành phần": "Bộ khối gỗ nhiều hình dạng"
        },
        specsEn: {
            "Brand": "Yayo Kids",
            "Material": "Natural wood with child-safe paint",
            "Age": "2 years and up",
            "Features": "Rounded edges, bright colors for shape recognition",
            "Includes": "Assorted wooden shape blocks"
        },
        fullDesc: "Gỗ tự nhiên bo tròn góc cạnh an toàn, màu sắc tươi sáng giúp bé nhận biết hình khối.",
        fullDescEn: "Natural wood with smooth rounded edges and bright colors to help kids learn shapes."
    },
    {
        id: 12,
        name: "Tai Nghe Không Dây Nhỏ Gọn chống ồn đàm thoại rõ",
        nameEn: "Compact Wireless Earbuds with Clear Call Noise Reduction",
        category: "do-cong-nghe",
        sub: null,
        image: "anh/tainghe.avif",
        rating: 4.9,
        reviewCount: 620,
        originalPrice: 650000,
        finalPrice: 460000,
        discountPercent: 29,
        sold: 2410,
        variants: [
            {
                labelVi: "Màu sắc",
                labelEn: "Color",
                optionsVi: ["Trắng", "Đen"],
                optionsEn: ["White", "Black"]
            },
            {
                labelVi: "Kích cỡ",
                labelEn: "Size",
                optionsVi: ["Tiêu chuẩn", "Kèm ốp"],
                optionsEn: ["Standard", "With Case"]
            }
        ],
        specs: {
            "Thương hiệu": "Yayo Tech",
            "Kết nối": "Bluetooth không dây ổn định",
            "Tính năng": "Hỗ trợ giảm ồn đàm thoại rõ nét",
            "Hộp sạc": "Nhỏ gọn, sạc qua cổng Type-C",
            "Tương thích": "Điện thoại, máy tính bảng, laptop"
        },
        specsEn: {
            "Brand": "Yayo Tech",
            "Connectivity": "Stable wireless Bluetooth",
            "Features": "Clear call noise reduction",
            "Charging case": "Pocket-sized with Type-C charging",
            "Compatibility": "Phones, tablets, laptops"
        },
        fullDesc: "Kết nối Bluetooth ổn định, hộp sạc nhỏ gọn bỏ túi, thời lượng nghe liên tục nhiều giờ.",
        fullDescEn: "Stable Bluetooth connection, pocket-friendly charging case, and hours of continuous playback."
    }
];

const uiText = {
    vi: {
        pageTitle: "Yayo - Mua sắm trực tuyến",
        searchPlaceholder: "Tìm kiếm sản phẩm trên Yayo...",
        searchAria: "Tìm kiếm",
        searchBtnAria: "Tìm",
        cartAria: "Giỏ hàng",
        account: "Tài khoản",
        categories: "Danh mục sản phẩm",
        dealsTab: "Khuyến mãi hôm nay",
        ordersTab: "Đơn hàng của tôi",
        supportTab: "Lắng nghe & Hỗ trợ",
        dealsTitle: "Khuyến mãi hôm nay",
        dealsDesc: "Ưu tiên sản phẩm đang giảm giá và có lượt bán cao trên Yayo.",
        listDesc: "Ưu tiên sản phẩm đang giảm giá và có lượt bán cao trên Yayo.",
        noProducts: "Không tìm thấy sản phẩm phù hợp.",
        noImage: "Chỗ chừa ảnh sản phẩm<br>(thêm link vào trường image)",
        cartNoImage: "Chưa có ảnh",
        originalPricePrefix: "Giá gốc:",
        savePrefix: "tiết kiệm đến",
        selectQty: "Chọn số lượng",
        closeLabel: "Đóng",
        cancelSelectTitle: "Hủy chọn",
        qtyLabel: "Số lượng:",
        variantPrefix: "Phân loại:",
        addToCart: "Thêm vào giỏ",
        confirmAdd: "Xác nhận thêm",
        addedText: "✓ Đã thêm",
        buyNow: "Mua ngay",
        detailTitle: "Chi tiết sản phẩm",
        detailDesc: "Xem thông tin sản phẩm, chọn phân loại, số lượng hoặc đặt mua nhanh trên Yayo.",
        backToList: "← Quay lại danh sách mua tiếp",
        ratingPrefix: "Đánh giá:",
        reviewsSuffix: "lượt đánh giá",
        soldPrefix: "Lượt bán:",
        detailAddCart: "Thêm vào giỏ hàng",
        specsHeading: "Thông tin về sản phẩm",
        defaultBrandLabel: "Thương hiệu",
        defaultBrandValue: "Yayo",
        defaultStockLabel: "Tình trạng",
        defaultStockValue: "Còn hàng",
        cartTitle: "Giỏ hàng",
        cartDesc: (count) => `Hiện đang có ${count} sản phẩm trong giỏ hàng của bạn.`,
        emptyCart: "Giỏ hàng hiện đang trống. Hãy chọn sản phẩm để thêm vào giỏ.",
        viewProductTitle: "Xem chi tiết sản phẩm",
        unitPricePrefix: "Đơn giá:",
        extraInfoPrefix: "Thông tin kèm theo:",
        lineTotalLabel: "Thành tiền",
        removeFromCart: "Gỡ khỏi giỏ",
        totalQtyLabel: "Tổng số lượng:",
        itemsUnit: "sản phẩm",
        subtotalLabel: "Tổng tiền tạm tính:",
        addressLabel: "Địa chỉ nhận hàng:",
        placeOrderBtn: "Đặt hàng",
        statusAdd: "Đã thêm vào giỏ · Sẵn sàng đặt",
        statusBuyNow: "Đặt mua ngay · Chờ thanh toán",
        noteAdd: "Tích lũy trong giỏ hàng Yayo · Miễn phí kiểm hàng trước khi nhận",
        noteBuyNow: "Ưu tiên xử lý đơn mua nhanh · Hỗ trợ giao tiêu chuẩn",
        feedbackAdded: (qty, name) => `Đã thêm ${qty} × "${name}" vào giỏ hàng.`,
        feedbackRemoved: (name) => `Đã gỡ "${name}" khỏi giỏ hàng.`,
        feedbackQtyUpdated: (name, qty) => `Đã cập nhật "${name}" còn ${qty} sản phẩm.`,
        feedbackQtyIncreased: (name, qty) => `Đã tăng "${name}" lên ${qty} sản phẩm.`,
        orderPlacedNotice: (code) => `Đã đặt đơn ${code} thành công!`,
        searchResultPrefix: "Kết quả tìm kiếm:",
        allProductsTitle: "Tất cả sản phẩm",
        ordersTitle: "Đơn hàng của tôi",
        ordersDesc: "Đơn hàng đặt sau hiển thị ở trên, đơn đặt trước hiển thị ở dưới.",
        noOrders: "Bạn chưa có đơn hàng nào. Hãy thêm sản phẩm vào giỏ và nhấn Đặt hàng.",
        orderCodePrefix: "Mã đơn:",
        orderTimePrefix: "Thời gian đặt:",
        orderStatusPrefix: "Trạng thái:",
        orderStatusValue: "Đã tiếp nhận đơn",
        orderItemsPrefix: "Sản phẩm:",
        orderTotalPrefix: "Tổng tiền:",
        orderAddressPrefix: "Địa chỉ:",
        accountTitle: "Tài khoản",
        accountDesc: "Quản lý thông tin cá nhân, địa chỉ giao hàng và đơn hàng của bạn trên Yayo.",
        accountBody: "Khách hàng đang xem khu vực tài khoản Yayo."
    },
    en: {
        pageTitle: "Yayo - Online Shopping",
        searchPlaceholder: "Search products on Yayo...",
        searchAria: "Search",
        searchBtnAria: "Search",
        cartAria: "Shopping cart",
        account: "Account",
        categories: "Product Categories",
        dealsTab: "Today's Deals",
        ordersTab: "My Orders",
        supportTab: "Listen & Support",
        dealsTitle: "Today's Deals",
        dealsDesc: "Prioritizing discounted items and top sellers on Yayo.",
        listDesc: "Prioritizing discounted items and top sellers on Yayo.",
        noProducts: "No matching products found.",
        noImage: "Product image placeholder<br>(add link to image field)",
        cartNoImage: "No image",
        originalPricePrefix: "Original:",
        savePrefix: "save up to",
        selectQty: "Select quantity",
        closeLabel: "Close",
        cancelSelectTitle: "Cancel selection",
        qtyLabel: "Quantity:",
        variantPrefix: "Options:",
        addToCart: "Add to cart",
        confirmAdd: "Confirm add",
        addedText: "✓ Added",
        buyNow: "Buy now",
        detailTitle: "Product Details",
        detailDesc: "View product details, choose options, quantity, or place a quick order on Yayo.",
        backToList: "← Back to list to keep shopping",
        ratingPrefix: "Rating:",
        reviewsSuffix: "reviews",
        soldPrefix: "Sold:",
        detailAddCart: "Add to cart",
        specsHeading: "Product Information",
        defaultBrandLabel: "Brand",
        defaultBrandValue: "Yayo",
        defaultStockLabel: "Availability",
        defaultStockValue: "In stock",
        cartTitle: "Shopping Cart",
        cartDesc: (count) => `You currently have ${count} item(s) in your cart.`,
        emptyCart: "Your cart is currently empty. Select products to add to your cart.",
        viewProductTitle: "View product details",
        unitPricePrefix: "Unit price:",
        extraInfoPrefix: "Included info:",
        lineTotalLabel: "Total",
        removeFromCart: "Remove",
        totalQtyLabel: "Total quantity:",
        itemsUnit: "item(s)",
        subtotalLabel: "Estimated subtotal:",
        addressLabel: "Shipping address:",
        placeOrderBtn: "Place order",
        statusAdd: "Added to cart · Ready to order",
        statusBuyNow: "Buy now · Pending checkout",
        noteAdd: "Saved in your Yayo cart · Free inspection upon delivery",
        noteBuyNow: "Priority quick-order flow · Standard shipping available",
        feedbackAdded: (qty, name) => `Added ${qty} × "${name}" to cart.`,
        feedbackRemoved: (name) => `Removed "${name}" from cart.`,
        feedbackQtyUpdated: (name, qty) => `Updated "${name}" to ${qty} item(s).`,
        feedbackQtyIncreased: (name, qty) => `Increased "${name}" to ${qty} item(s).`,
        orderPlacedNotice: (code) => `Order ${code} placed successfully!`,
        searchResultPrefix: "Search results for:",
        allProductsTitle: "All Products",
        ordersTitle: "My Orders",
        ordersDesc: "Newer orders appear at the top, older orders appear below.",
        noOrders: "You have no orders yet. Add products to your cart and click Place order.",
        orderCodePrefix: "Order ID:",
        orderTimePrefix: "Ordered at:",
        orderStatusPrefix: "Status:",
        orderStatusValue: "Order received",
        orderItemsPrefix: "Items:",
        orderTotalPrefix: "Total:",
        orderAddressPrefix: "Address:",
        accountTitle: "Account",
        accountDesc: "Manage your personal info, shipping address, and orders on Yayo.",
        accountBody: "Viewing the Yayo customer account area."
    }
};

const categoryNames = {
    "quan-ao": { vi: "Quần áo", en: "Clothing" },
    "giay-dep": { vi: "Giày dép", en: "Footwear" },
    "cham-soc-ca-nhan": { vi: "Chăm sóc cá nhân", en: "Personal Care" },
    "trang-suc": { vi: "Trang sức", en: "Jewelry" },
    "phu-kien": { vi: "Phụ kiện", en: "Accessories" },
    "do-gia-dung": { vi: "Đồ gia dụng", en: "Home Appliances" },
    "do-choi-cho-be": { vi: "Đồ chơi cho bé", en: "Kids Toys" },
    "do-cong-nghe": { vi: "Đồ công nghệ", en: "Tech & Electronics" }
};

const subCategoryNames = {
    "my-pham": { vi: "Mỹ phẩm", en: "Cosmetics" },
    "thuc-pham": { vi: "Thực phẩm", en: "Food & Nutrition" }
};

const SUPPORT_POLICIES = {
    "doi-tra": {
        vi: {
            bannerTitle: "Hỗ trợ đổi trả",
            bannerDesc: "Minh bạch, rõ ràng trong vòng 07 ngày kể từ khi nhận sản phẩm.",
            title: "CHÍNH SÁCH ĐỔI TRẢ HÀNG HÓA – YAYO",
            leads: [
                "Yayo luôn mong muốn khách hàng có được trải nghiệm mua sắm hài lòng nhất. Vì vậy, chúng tôi xây dựng chính sách đổi trả minh bạch, đơn giản nhằm bảo vệ quyền lợi khách hàng trong quá trình mua sắm."
            ],
            sections: [
                {
                    heading: "1. Thời gian hỗ trợ đổi trả",
                    type: "bullet",
                    items: [
                        "Yayo tiếp nhận yêu cầu đổi trả trong vòng <strong>07 ngày</strong> kể từ ngày khách hàng nhận được sản phẩm.",
                        "Đối với sản phẩm có chính sách riêng, thời hạn đổi trả sẽ được áp dụng theo thông tin công bố tại trang sản phẩm."
                    ]
                },
                {
                    heading: "2. Các trường hợp được hỗ trợ đổi trả",
                    type: "bullet",
                    intro: "Yayo hỗ trợ khách hàng đổi hoặc trả sản phẩm trong những trường hợp sau:",
                    items: [
                        "Sản phẩm bị lỗi kỹ thuật hoặc lỗi từ nhà sản xuất.",
                        "Sản phẩm bị hư hỏng trong quá trình vận chuyển.",
                        "Sản phẩm nhận được không đúng mẫu mã, màu sắc hoặc chủng loại đã đặt hàng.",
                        "Sản phẩm bị thiếu phụ kiện hoặc không đúng với thông tin đơn hàng.",
                        "Các trường hợp khác được Yayo xem xét và chấp thuận."
                    ]
                },
                {
                    heading: "3. Điều kiện đổi trả",
                    type: "bullet",
                    intro: "Để quá trình đổi trả được thuận tiện, khách hàng vui lòng đảm bảo:",
                    items: [
                        "Sản phẩm còn đầy đủ phụ kiện, tem nhãn và bao bì đi kèm (nếu có).",
                        "Có thông tin đơn hàng hoặc hóa đơn mua hàng để đối chiếu.",
                        "Sản phẩm chưa bị hư hỏng do quá trình sử dụng hoặc bảo quản không đúng cách từ phía khách hàng.",
                        "<strong>Khuyến khích khách hàng quay video hoặc chụp ảnh quá trình mở gói hàng</strong> để làm căn cứ đối chiếu nhanh khi phát sinh thiếu sót, giao sai hoặc hư hỏng do vận chuyển.",
                        "Đối với sản phẩm lỗi hoặc giao sai, Yayo sẽ xem xét hỗ trợ theo tình trạng thực tế, không áp dụng điều kiện nguyên vẹn đối với những hư hỏng vốn có từ khi nhận hàng."
                    ]
                },
                {
                    heading: "4. Các trường hợp hạn chế hoặc không áp dụng đổi trả",
                    type: "bullet",
                    items: [
                        "Sản phẩm đã qua sử dụng, bị hư hỏng do lỗi từ phía khách hàng.",
                        "Sản phẩm bị thay đổi, sửa chữa hoặc can thiệp không đúng hướng dẫn.",
                        "Sản phẩm thuộc nhóm hàng có điều kiện đổi trả riêng đã được thông báo rõ trước khi mua.",
                        "Yêu cầu đổi trả không đáp ứng điều kiện áp dụng và không thuộc trường hợp lỗi sản phẩm hoặc trách nhiệm của Yayo.",
                        "<strong>Các trường hợp này không làm mất quyền khiếu nại hoặc quyền lợi hợp pháp của khách hàng theo quy định pháp luật.</strong>"
                    ]
                },
                {
                    heading: "5. Quy trình đổi trả",
                    type: "bullet",
                    items: [
                        "<strong>Bước 1:</strong> Khách hàng liên hệ bộ phận chăm sóc khách hàng của Yayo và cung cấp mã đơn hàng.",
                        "<strong>Bước 2:</strong> Gửi hình ảnh hoặc video mô tả tình trạng sản phẩm (bao gồm video mở gói hàng nếu có).",
                        "<strong>Bước 3:</strong> Yayo tiếp nhận, kiểm tra và phản hồi về phương án xử lý.",
                        "<strong>Bước 4:</strong> Khách hàng gửi sản phẩm theo hướng dẫn và Yayo tiến hành đổi sản phẩm hoặc hoàn tiền theo trường hợp cụ thể."
                    ]
                },
                {
                    heading: "6. Chi phí đổi trả",
                    type: "bullet",
                    items: [
                        "<strong>Yayo chịu chi phí vận chuyển đổi trả</strong> nếu nguyên nhân xuất phát từ lỗi sản phẩm, giao sai hàng hoặc trách nhiệm của Yayo.",
                        "Đối với yêu cầu đổi trả xuất phát từ nhu cầu cá nhân của khách hàng, chi phí phát sinh sẽ được thông báo trước khi thực hiện."
                    ]
                }
            ],
            footer: "Yayo luôn sẵn sàng lắng nghe và hỗ trợ để mỗi trải nghiệm mua sắm của khách hàng đều trở nên an tâm và thuận tiện hơn."
        },
        en: {
            bannerTitle: "Returns & Exchanges",
            bannerDesc: "Transparent and clear within 07 days of receiving your order.",
            title: "RETURN & EXCHANGE POLICY – YAYO",
            leads: [
                "Yayo always wants customers to have the most satisfying shopping experience. Therefore, we build a transparent and simple return and exchange policy to protect customer rights throughout the shopping process."
            ],
            sections: [
                {
                    heading: "1. Return & Exchange Timeframe",
                    type: "bullet",
                    items: [
                        "Yayo accepts return and exchange requests within <strong>07 days</strong> from the date the customer receives the product.",
                        "For products with a separate policy, the return and exchange period will follow the information published on the product page."
                    ]
                },
                {
                    heading: "2. Eligible Cases for Return or Exchange",
                    type: "bullet",
                    intro: "Yayo supports customers in returning or exchanging products in the following cases:",
                    items: [
                        "The product has a technical defect or a manufacturing defect.",
                        "The product is damaged during shipping.",
                        "The product received does not match the ordered model, color, or variant.",
                        "The product is missing accessories or does not match order details.",
                        "Other cases reviewed and approved by Yayo."
                    ]
                },
                {
                    heading: "3. Return & Exchange Conditions",
                    type: "bullet",
                    intro: "To make the return and exchange process smooth, please ensure:",
                    items: [
                        "The product retains all included accessories, tags, and packaging (if any).",
                        "Order details or purchase invoice are available for verification.",
                        "The product has not been damaged due to improper use or storage by the customer.",
                        "<strong>Customers are encouraged to record a video or take photos of the unboxing process</strong> as a quick reference if missing items, wrong delivery, or shipping damage occurs.",
                        "For defective or wrongly delivered items, Yayo will review support based on actual condition and will not enforce intact-condition rules for pre-existing issues upon delivery."
                    ]
                },
                {
                    heading: "4. Restricted or Non-Eligible Cases",
                    type: "bullet",
                    items: [
                        "Used products or products damaged due to customer fault.",
                        "Products altered, repaired, or tampered with against instructions.",
                        "Products in categories with specific return conditions clearly announced prior to purchase.",
                        "Requests that do not meet eligibility conditions and are not due to product defects or Yayo’s responsibility.",
                        "<strong>These cases do not affect a customer’s right to complain or legal rights under applicable laws.</strong>"
                    ]
                },
                {
                    heading: "5. Return & Exchange Process",
                    type: "bullet",
                    items: [
                        "<strong>Step 1:</strong> Contact Yayo customer support and provide the order code.",
                        "<strong>Step 2:</strong> Send photos or videos describing the product condition (including unboxing video if available).",
                        "<strong>Step 3:</strong> Yayo receives, inspects, and responds with a handling plan.",
                        "<strong>Step 4:</strong> Send the item as instructed and Yayo proceeds with replacement or refund depending on the specific case."
                    ]
                },
                {
                    heading: "6. Return & Exchange Shipping Fees",
                    type: "bullet",
                    items: [
                        "<strong>Yayo covers return shipping costs</strong> if the cause stems from a product defect, wrong item delivery, or Yayo’s responsibility.",
                        "For return requests based on personal preference, any applicable fees will be communicated in advance before proceeding."
                    ]
                }
            ],
            footer: "Yayo is always ready to listen and support so every shopping experience becomes safer and more convenient."
        }
    },

    "thanh-toan": {
        vi: {
            bannerTitle: "Thanh toán trực tuyến",
            bannerDesc: "Đa dạng phương thức thanh toán an toàn, minh bạch trên Yayo.",
            title: "CHÍNH SÁCH THANH TOÁN – YAYO",
            leads: [
                "Nhằm mang đến trải nghiệm mua sắm thuận tiện, Yayo cung cấp nhiều phương thức thanh toán linh hoạt để khách hàng dễ dàng lựa chọn hình thức phù hợp."
            ],
            sections: [
                {
                    heading: "1. Các phương thức thanh toán",
                    type: "subblocks",
                    subblocks: [
                        {
                            title: "Thanh toán khi nhận hàng (COD)",
                            text: "Khách hàng thanh toán trực tiếp cho nhân viên giao hàng sau khi nhận sản phẩm. Đây là phương thức phù hợp với khách hàng muốn kiểm tra thông tin đơn hàng trước khi thanh toán."
                        },
                        {
                            title: "Thanh toán chuyển khoản ngân hàng",
                            text: "Khách hàng có thể chuyển khoản vào tài khoản ngân hàng được Yayo cung cấp trong quá trình đặt hàng. Vui lòng ghi đúng nội dung chuyển khoản để hệ thống dễ dàng xác nhận giao dịch."
                        },
                        {
                            title: "Thanh toán qua ví điện tử",
                            text: "Yayo hỗ trợ thanh toán qua các ví điện tử phổ biến như MoMo, ZaloPay khi phương thức này được tích hợp trên hệ thống."
                        },
                        {
                            title: "Thanh toán bằng thẻ ngân hàng",
                            text: "Khách hàng có thể sử dụng thẻ ATM nội địa hoặc thẻ thanh toán quốc tế thông qua cổng thanh toán được tích hợp trên website (nếu có)."
                        }
                    ]
                },
                {
                    heading: "2. Quy trình thanh toán",
                    type: "ordered",
                    items: [
                        "Khách hàng lựa chọn sản phẩm và thêm vào giỏ hàng.",
                        "Kiểm tra số lượng, giá sản phẩm và thông tin giao hàng.",
                        "Lựa chọn phương thức thanh toán mong muốn.",
                        "Xác nhận đơn hàng và thực hiện thanh toán theo hướng dẫn.",
                        "Yayo tiếp nhận, xác nhận đơn hàng và tiến hành chuẩn bị giao hàng."
                    ]
                },
                {
                    heading: "3. Lưu ý khi thanh toán",
                    type: "bullet",
                    items: [
                        "Khách hàng vui lòng kiểm tra kỹ thông tin đơn hàng trước khi xác nhận.",
                        "<strong>Không chia sẻ mật khẩu, mã OTP hoặc thông tin bảo mật ngân hàng cho bất kỳ cá nhân nào.</strong>",
                        "Đối với giao dịch chuyển khoản, khách hàng nên lưu lại biên lai để thuận tiện đối chiếu.",
                        "Nếu giao dịch bị trừ tiền nhưng đơn hàng chưa được xác nhận, vui lòng liên hệ Yayo để được kiểm tra.",
                        "Mọi khoản phí phát sinh (nếu có) sẽ được thông báo rõ ràng trước khi khách hàng hoàn tất thanh toán."
                    ]
                },
                {
                    heading: "4. Hỗ trợ các vấn đề thanh toán",
                    type: "bullet",
                    items: [
                        "Nếu gặp khó khăn trong quá trình thanh toán hoặc cần kiểm tra giao dịch, khách hàng có thể liên hệ bộ phận chăm sóc khách hàng của Yayo để được hỗ trợ."
                    ]
                }
            ],
            footer: "Yayo cam kết minh bạch trong mọi giao dịch, giúp khách hàng an tâm mua sắm và thanh toán một cách thuận tiện nhất."
        },
        en: {
            bannerTitle: "Online Payment",
            bannerDesc: "Flexible, safe, and transparent payment options on Yayo.",
            title: "PAYMENT POLICY – YAYO",
            leads: [
                "To deliver a convenient shopping experience, Yayo offers multiple flexible payment methods so customers can easily choose the option that best fits them."
            ],
            sections: [
                {
                    heading: "1. Payment Methods",
                    type: "subblocks",
                    subblocks: [
                        {
                            title: "Cash on Delivery (COD)",
                            text: "Customers pay directly to the delivery courier upon receiving the product. This suits customers who prefer checking order details before paying."
                        },
                        {
                            title: "Bank Transfer",
                            text: "Customers can transfer funds to the bank account provided by Yayo during checkout. Please enter the exact transfer note so the system can easily verify the transaction."
                        },
                        {
                            title: "E-Wallets",
                            text: "Yayo supports popular e-wallets such as MoMo and ZaloPay when integrated on the system."
                        },
                        {
                            title: "Bank Cards",
                            text: "Customers can use domestic ATM cards or international payment cards via the integrated payment gateway on the website (if available)."
                        }
                    ]
                },
                {
                    heading: "2. Payment Process",
                    type: "ordered",
                    items: [
                        "Select products and add them to the shopping cart.",
                        "Review quantity, product pricing, and delivery information.",
                        "Choose the preferred payment method.",
                        "Confirm the order and complete payment according to instructions.",
                        "Yayo receives, confirms the order, and prepares shipment."
                    ]
                },
                {
                    heading: "3. Payment Notes",
                    type: "bullet",
                    items: [
                        "Please double-check order details carefully before confirming.",
                        "<strong>Never share passwords, OTP codes, or banking security credentials with anyone.</strong>",
                        "For bank transfers, customers should keep the receipt for easy verification.",
                        "If funds are deducted but the order is not yet confirmed, please contact Yayo for verification.",
                        "Any additional fees (if applicable) will be clearly disclosed before payment is finalized."
                    ]
                },
                {
                    heading: "4. Payment Support",
                    type: "bullet",
                    items: [
                        "If you encounter payment issues or need transaction verification, please contact Yayo customer support for assistance."
                    ]
                }
            ],
            footer: "Yayo is committed to transparency in every transaction, helping customers shop and pay with peace of mind and convenience."
        }
    },

    "bao-hiem": {
        vi: {
            bannerTitle: "Bảo hiểm & Quyền lợi khách hàng",
            bannerDesc: "Cam kết sản phẩm, quyền lợi mua sắm, bảo hành và tiếp nhận khiếu nại.",
            title: "BẢO VỆ QUYỀN LỢI KHÁCH HÀNG – YAYO",
            leads: [
                "Tại Yayo, chúng tôi tin rằng một trải nghiệm mua sắm tốt không chỉ nằm ở sản phẩm mà còn ở sự an tâm và hài lòng của khách hàng.",
                "Vì vậy, Yayo luôn chú trọng đến chất lượng sản phẩm, dịch vụ hậu mãi và quyền lợi của khách hàng trong suốt quá trình mua sắm."
            ],
            sections: [
                {
                    heading: "1. Cam kết về sản phẩm",
                    type: "bullet",
                    items: [
                        "Cung cấp sản phẩm đúng thông tin, hình ảnh và mô tả được công bố trên website.",
                        "Thông tin về giá bán, nguồn gốc, đặc điểm và tính năng sản phẩm được trình bày rõ ràng theo thông tin có sẵn.",
                        "Kiểm tra sản phẩm trước khi đóng gói và bàn giao cho đơn vị vận chuyển.",
                        "Tiếp nhận phản hồi và hỗ trợ xử lý khi sản phẩm phát sinh vấn đề."
                    ]
                },
                {
                    heading: "2. Quyền lợi khi mua sắm tại Yayo",
                    type: "bullet",
                    intro: "Khi mua hàng tại Yayo, khách hàng được hưởng các quyền lợi:",
                    items: [
                        "Được cung cấp thông tin rõ ràng về sản phẩm trước khi quyết định mua.",
                        "Được lựa chọn phương thức thanh toán phù hợp.",
                        "Được hỗ trợ đổi trả theo chính sách của Yayo.",
                        "Được hưởng chính sách bảo hành đối với những sản phẩm có áp dụng bảo hành.",
                        "Được bảo vệ thông tin cá nhân theo chính sách bảo mật.",
                        "Được hỗ trợ giải đáp thắc mắc và tiếp nhận khiếu nại trong quá trình mua hàng."
                    ]
                },
                {
                    heading: "3. Chính sách bảo hành sản phẩm",
                    type: "bullet",
                    intro: "Do Yayo kinh doanh nhiều nhóm hàng hóa khác nhau, chính sách bảo hành sẽ được áp dụng tùy theo từng loại sản phẩm.",
                    items: [
                        "Những sản phẩm có bảo hành sẽ được công bố thời hạn và điều kiện bảo hành cụ thể.",
                        "Khách hàng có thể kiểm tra thông tin bảo hành tại trang chi tiết sản phẩm hoặc tài liệu đi kèm.",
                        "Việc tiếp nhận và xử lý bảo hành được thực hiện theo điều kiện của từng sản phẩm và nhà sản xuất.",
                        "Đối với sản phẩm không có chính sách bảo hành, Yayo vẫn hỗ trợ tiếp nhận phản hồi nếu sản phẩm phát sinh lỗi thuộc trách nhiệm của người bán."
                    ]
                },
                {
                    heading: "4. Tiếp nhận và giải quyết khiếu nại",
                    type: "bullet",
                    intro: "Yayo luôn tôn trọng ý kiến đóng góp của khách hàng và cam kết tiếp nhận các phản ánh liên quan đến:",
                    items: [
                        "Chất lượng và tình trạng sản phẩm.",
                        "Quá trình giao nhận hàng hóa.",
                        "Thanh toán và thông tin đơn hàng.",
                        "Chính sách đổi trả, bảo hành.",
                        "Thái độ phục vụ và chất lượng dịch vụ.",
                        "Sau khi tiếp nhận, Yayo sẽ kiểm tra thông tin, xác minh vấn đề và phản hồi phương án giải quyết phù hợp <strong>trong vòng 24 – 48 giờ làm việc</strong>."
                    ]
                },
                {
                    heading: "5. Thông tin liên hệ hỗ trợ",
                    type: "bullet",
                    items: [
                        "<strong>Đơn vị:</strong> Yayo",
                        "<strong>Hotline:</strong> 1900 86 88 29",
                        "<strong>Thời gian hỗ trợ:</strong> 08:00 – 21:00, từ Thứ Hai đến Chủ Nhật.",
                        "<strong>Email:</strong> hotro@yayo.vn"
                    ]
                }
            ],
            footer: "Yayo luôn trân trọng sự tin tưởng của khách hàng và không ngừng cải thiện chất lượng dịch vụ để mang đến trải nghiệm mua sắm tốt hơn mỗi ngày."
        },
        en: {
            bannerTitle: "Buyer Protection & Benefits",
            bannerDesc: "Product commitments, buyer rights, warranty terms, and complaint resolution.",
            title: "CUSTOMER RIGHTS & PROTECTION – YAYO",
            leads: [
                "At Yayo, we believe a great shopping experience lies not only in the products themselves, but also in customers’ peace of mind and satisfaction.",
                "Therefore, Yayo always focuses on product quality, after-sales service, and customer rights throughout the shopping journey."
            ],
            sections: [
                {
                    heading: "1. Product Commitments",
                    type: "bullet",
                    items: [
                        "Provide products matching the information, images, and descriptions published on the website.",
                        "Present pricing, origin, specifications, and features clearly based on available product details.",
                        "Inspect products before packing and handing over to the shipping carrier.",
                        "Receive feedback and support resolution when issues arise with a product."
                    ]
                },
                {
                    heading: "2. Rights When Shopping at Yayo",
                    type: "bullet",
                    intro: "When shopping at Yayo, customers are entitled to:",
                    items: [
                        "Receive clear product information before making a purchase decision.",
                        "Choose a suitable payment method.",
                        "Receive return and exchange support under Yayo’s policy.",
                        "Benefit from warranty coverage for products eligible for warranty.",
                        "Have personal information protected under the privacy policy.",
                        "Receive inquiry support and complaint handling during the purchase process."
                    ]
                },
                {
                    heading: "3. Product Warranty Policy",
                    type: "bullet",
                    intro: "Because Yayo offers various product categories, warranty terms apply depending on each product type.",
                    items: [
                        "Products with warranty will have specific warranty periods and conditions disclosed.",
                        "Customers can check warranty details on the product detail page or included documentation.",
                        "Warranty intake and processing follow the terms of each product and manufacturer.",
                        "For items without a warranty policy, Yayo still accepts feedback if a defect falls under seller responsibility."
                    ]
                },
                {
                    heading: "4. Complaint Intake & Resolution",
                    type: "bullet",
                    intro: "Yayo values customer feedback and commits to receiving reports regarding:",
                    items: [
                        "Product quality and condition.",
                        "Order delivery and receiving process.",
                        "Payment and order information.",
                        "Return, exchange, and warranty policies.",
                        "Service attitude and service quality.",
                        "Upon receiving a report, Yayo will review details, verify the issue, and respond with a suitable resolution <strong>within 24 – 48 working hours</strong>."
                    ]
                },
                {
                    heading: "5. Support Contact Information",
                    type: "bullet",
                    items: [
                        "<strong>Organization:</strong> Yayo",
                        "<strong>Hotline:</strong> 1900 86 88 29",
                        "<strong>Support Hours:</strong> 08:00 – 21:00, Monday to Sunday.",
                        "<strong>Email:</strong> hotro@yayo.vn"
                    ]
                }
            ],
            footer: "Yayo always appreciates customer trust and continuously improves service quality to deliver a better shopping experience every day."
        }
    },

    "bao-mat": {
        vi: {
            bannerTitle: "Chính sách bảo mật",
            bannerDesc: "Cam kết bảo vệ dữ liệu cá nhân và quyền riêng tư của khách hàng.",
            title: "CHÍNH SÁCH BẢO MẬT THÔNG TIN – YAYO",
            leads: [
                "Yayo hiểu rằng thông tin cá nhân là yếu tố quan trọng đối với mỗi khách hàng. Chúng tôi cam kết tôn trọng quyền riêng tư, bảo vệ dữ liệu cá nhân và sử dụng thông tin một cách có trách nhiệm trong quá trình cung cấp dịch vụ."
            ],
            sections: [
                {
                    heading: "1. Thông tin được thu thập",
                    type: "bullet",
                    intro: "Khi khách hàng truy cập, đăng ký tài khoản hoặc đặt hàng trên website, Yayo có thể thu thập các thông tin sau:",
                    items: [
                        "Họ và tên khách hàng.",
                        "Số điện thoại liên hệ.",
                        "Địa chỉ nhận hàng.",
                        "Địa chỉ email.",
                        "Thông tin tài khoản (nếu khách hàng đăng ký).",
                        "Lịch sử mua hàng và thông tin giao dịch.",
                        "Các thông tin khác do khách hàng tự nguyện cung cấp khi sử dụng dịch vụ.",
                        "<strong>Yayo chỉ thu thập những thông tin cần thiết và có cơ sở xử lý phù hợp.</strong>"
                    ]
                },
                {
                    heading: "2. Mục đích sử dụng thông tin",
                    type: "bullet",
                    intro: "Thông tin khách hàng được sử dụng cho các mục đích sau:",
                    items: [
                        "Xác nhận và xử lý đơn hàng.",
                        "Hỗ trợ giao nhận sản phẩm.",
                        "Cung cấp thông tin về tình trạng đơn hàng.",
                        "Hỗ trợ đổi trả, bảo hành và giải quyết khiếu nại.",
                        "Gửi thông báo về chương trình khuyến mãi khi khách hàng đồng ý nhận thông tin tiếp thị.",
                        "Cải thiện chất lượng sản phẩm và trải nghiệm mua sắm.",
                        "Thực hiện các nghĩa vụ theo quy định pháp luật."
                    ]
                },
                {
                    heading: "3. Cam kết bảo mật thông tin",
                    type: "bullet",
                    intro: "Yayo thực hiện các biện pháp phù hợp nhằm bảo vệ thông tin cá nhân của khách hàng:",
                    items: [
                        "Hạn chế quyền truy cập dữ liệu đối với những cá nhân không có trách nhiệm.",
                        "Áp dụng các biện pháp kỹ thuật nhằm giảm thiểu nguy cơ rò rỉ hoặc mất mát dữ liệu.",
                        "<strong>Không mua bán, trao đổi hoặc sử dụng thông tin khách hàng trái với mục đích đã thông báo và quy định pháp luật.</strong>",
                        "Có biện pháp xử lý phù hợp khi phát hiện nguy cơ mất an toàn thông tin."
                    ]
                },
                {
                    heading: "4. Chia sẻ thông tin với bên thứ ba",
                    type: "bullet",
                    intro: "Trong một số trường hợp cần thiết, Yayo có thể chia sẻ thông tin liên quan với:",
                    items: [
                        "<strong>Đơn vị vận chuyển:</strong> Để thực hiện việc giao hàng đến khách hàng.",
                        "<strong>Đơn vị thanh toán:</strong> Để xác nhận và xử lý giao dịch.",
                        "<strong>Đơn vị cung cấp dịch vụ kỹ thuật:</strong> Để duy trì và vận hành website.",
                        "<strong>Cơ quan nhà nước có thẩm quyền:</strong> Khi có yêu cầu hợp pháp theo quy định.",
                        "Việc chia sẻ chỉ được thực hiện trong phạm vi cần thiết và phù hợp với mục đích xử lý đã thông báo."
                    ]
                },
                {
                    heading: "5. Quyền của khách hàng đối với thông tin cá nhân",
                    type: "bullet",
                    intro: "Khách hàng có quyền:",
                    items: [
                        "Yêu cầu xem và kiểm tra thông tin cá nhân đã cung cấp.",
                        "Yêu cầu cập nhật hoặc chỉnh sửa thông tin không chính xác.",
                        "Yêu cầu xóa hoặc hạn chế xử lý dữ liệu trong những trường hợp được pháp luật cho phép.",
                        "Rút lại sự đồng ý đối với các hoạt động xử lý dữ liệu dựa trên sự đồng ý, theo quy định áp dụng.",
                        "Gửi phản ánh hoặc khiếu nại nếu phát hiện thông tin cá nhân bị sử dụng không đúng mục đích.",
                        "Khách hàng có thể liên hệ Yayo để thực hiện các quyền trên."
                    ]
                },
                {
                    heading: "6. Thời gian lưu trữ thông tin",
                    type: "bullet",
                    items: [
                        "Yayo lưu trữ thông tin cá nhân trong khoảng thời gian cần thiết để phục vụ mục đích thu thập, xử lý giao dịch và thực hiện nghĩa vụ pháp lý.",
                        "Khi thông tin không còn cần thiết, Yayo sẽ thực hiện xóa, hủy hoặc xử lý dữ liệu theo quy định pháp luật hiện hành, trừ trường hợp cần tiếp tục lưu trữ theo quy định."
                    ]
                },
                {
                    heading: "7. Thông tin liên hệ",
                    type: "bullet",
                    intro: "Nếu có bất kỳ thắc mắc hoặc yêu cầu nào liên quan đến việc thu thập và bảo vệ thông tin cá nhân, khách hàng vui lòng liên hệ:",
                    items: [
                        "<strong>Đơn vị:</strong> Yayo",
                        "<strong>Hotline:</strong> 1900 86 88 29",
                        "<strong>Email:</strong> hotro@yayo.vn",
                        "<strong>Thời gian hỗ trợ:</strong> 08:00 – 21:00, từ Thứ Hai đến Chủ Nhật."
                    ]
                }
            ],
            footer: "Yayo có thể cập nhật chính sách bảo mật khi cần thiết. Những thay đổi sẽ được công bố trên website để khách hàng tiện theo dõi. Sự tin tưởng của khách hàng là nền tảng cho sự phát triển của Yayo. Chúng tôi luôn nỗ lực bảo vệ quyền riêng tư và mang đến môi trường mua sắm an toàn, minh bạch."
        },
        en: {
            bannerTitle: "Privacy Policy",
            bannerDesc: "Commitment to protecting personal data and customer privacy.",
            title: "PRIVACY POLICY – YAYO",
            leads: [
                "Yayo understands that personal information is important to every customer. We are committed to respecting privacy, protecting personal data, and using information responsibly while providing our services."
            ],
            sections: [
                {
                    heading: "1. Information Collected",
                    type: "bullet",
                    intro: "When customers visit, register an account, or place an order on the website, Yayo may collect the following information:",
                    items: [
                        "Customer full name.",
                        "Contact phone number.",
                        "Delivery address.",
                        "Email address.",
                        "Account details (if registered).",
                        "Purchase history and transaction records.",
                        "Other information voluntarily provided by customers when using services.",
                        "<strong>Yayo only collects necessary information with an appropriate legal/processing basis.</strong>"
                    ]
                },
                {
                    heading: "2. Purposes of Using Information",
                    type: "bullet",
                    intro: "Customer information is used for the following purposes:",
                    items: [
                        "Confirming and processing orders.",
                        "Supporting product delivery and receiving.",
                        "Providing order status updates.",
                        "Supporting returns, warranty, and complaint resolution.",
                        "Sending promotional updates when customers opt in to marketing communications.",
                        "Improving product quality and shopping experience.",
                        "Fulfilling legal obligations."
                    ]
                },
                {
                    heading: "3. Information Security Commitments",
                    type: "bullet",
                    intro: "Yayo applies appropriate safeguards to protect customer personal information:",
                    items: [
                        "Restricting data access to unauthorized personnel.",
                        "Applying technical measures to minimize data leakage or loss.",
                        "<strong>Never selling, trading, or using customer data outside disclosed purposes and applicable laws.</strong>",
                        "Taking appropriate response measures if an information security risk is detected."
                    ]
                },
                {
                    heading: "4. Sharing Information with Third Parties",
                    type: "bullet",
                    intro: "When necessary, Yayo may share relevant information with:",
                    items: [
                        "<strong>Shipping carriers:</strong> To deliver orders to customers.",
                        "<strong>Payment providers:</strong> To verify and process transactions.",
                        "<strong>Technical service providers:</strong> To maintain and operate the website.",
                        "<strong>Competent state authorities:</strong> When legally required under regulations.",
                        "Sharing is strictly limited to necessary scope and aligned with disclosed processing purposes."
                    ]
                },
                {
                    heading: "5. Customer Rights Over Personal Information",
                    type: "bullet",
                    intro: "Customers have the right to:",
                    items: [
                        "Request to view and review provided personal information.",
                        "Request updates or corrections to inaccurate information.",
                        "Request deletion or restriction of data processing where permitted by law.",
                        "Withdraw consent for consent-based processing activities under applicable rules.",
                        "Submit feedback or complaints if personal information is used improperly.",
                        "Contact Yayo to exercise these rights."
                    ]
                },
                {
                    heading: "6. Data Retention Period",
                    type: "bullet",
                    items: [
                        "Yayo retains personal information for as long as needed to fulfill collection purposes, process transactions, and meet legal obligations.",
                        "When no longer needed, Yayo deletes, destroys, or handles data in accordance with current laws, unless retention is required by regulation."
                    ]
                },
                {
                    heading: "7. Contact Information",
                    type: "bullet",
                    intro: "For any questions or requests regarding personal data collection and protection, please contact:",
                    items: [
                        "<strong>Organization:</strong> Yayo",
                        "<strong>Hotline:</strong> 1900 86 88 29",
                        "<strong>Email:</strong> hotro@yayo.vn",
                        "<strong>Support Hours:</strong> 08:00 – 21:00, Monday to Sunday."
                    ]
                }
            ],
            footer: "Yayo may update this privacy policy when needed. Updates will be published on the website for easy reference. Customer trust is the foundation of Yayo’s growth. We continually strive to protect privacy and provide a safe, transparent shopping environment."
        }
    }
};

function renderSupportPolicyContent(sectionKey, lang = "vi") {
    const policyGroup = SUPPORT_POLICIES[sectionKey];
    if (!policyGroup) return "";

    const doc = policyGroup[lang] || policyGroup.vi;

    const leadsHtml = (doc.leads || [])
        .map((text) => `<p class="policy-lead">${text}</p>`)
        .join("");

    const sectionsHtml = (doc.sections || [])
        .map((sec) => {
            const introHtml = sec.intro
                ? `<p class="policy-lead">${sec.intro}</p>`
                : "";

            let bodyHtml = "";
            if (sec.type === "subblocks" && Array.isArray(sec.subblocks)) {
                bodyHtml = sec.subblocks
                    .map((sb) => `
                        <div class="policy-subblock">
                            <div class="policy-subblock-title">${sb.title}</div>
                            <ul class="policy-list bullet-list">
                                <li>${sb.text}</li>
                            </ul>
                        </div>
                    `)
                    .join("");
            } else if (Array.isArray(sec.items)) {
                const listClass = sec.type === "ordered" ? "ordered-list" : "bullet-list";
                const lis = sec.items.map((item) => `<li>${item}</li>`).join("");
                bodyHtml = `<ul class="policy-list ${listClass}">${lis}</ul>`;
            }

            return `
                <section class="policy-section">
                    <h2 class="policy-section-heading">${sec.heading}</h2>
                    ${introHtml}
                    ${bodyHtml}
                </section>
            `;
        })
        .join("");

    const footerHtml = doc.footer
        ? `<div class="policy-footer-note">${doc.footer}</div>`
        : "";

    return `
        <article class="policy-document">
            <h2 class="policy-doc-title">${doc.title}</h2>
            ${leadsHtml}
            ${sectionsHtml}
            ${footerHtml}
        </article>
    `;
}

let userOrders = [];
let orderSequence = 1;
let savedAddress = "Quận 1, TP. Hồ Chí Minh";

let currentLang = "vi";
let cartCount = 0;
let cartItems = [];
let lastCartFeedback = null;
const cardQtyMap = {};
const cardVariantIdxMap = {};

let currentViewState = {
    view: "deals",
    catKey: null,
    subKey: null,
    keyword: "",
    productId: null,
    supportKey: null,
    orderNoticeCode: ""
};

let lastListView = {
    type: "deals",
    catKey: null,
    subKey: null,
    keyword: ""
};

const searchForm = document.querySelector(".search-bar");
const searchInput = document.querySelector(".search-bar input");
const searchBtn = document.querySelector(".search-btn");
const cartBtn = document.querySelector(".cart-icon-btn");
const cartCountEl = document.querySelector(".cart-count-dot");
const langBtn = document.getElementById("lang-btn");
const langDropdown = document.getElementById("lang-dropdown");
const currentFlag = document.getElementById("current-flag");
const currentLangEl = document.getElementById("current-lang");
const accountBtn = document.querySelector(".account-btn");

const categoryBtn = document.getElementById("category-toggle-btn");
const categoryMenu = document.getElementById("category-menu");
const supportBtn = document.getElementById("support-toggle-btn");
const supportMenu = document.getElementById("support-menu");
const tabDeals = document.getElementById("tab-deals");
const tabOrders = document.getElementById("tab-orders");
const sectionTitle = document.getElementById("section-title");
const sectionDesc = document.getElementById("section-desc");
const dynamicView = document.getElementById("dynamic-view");

function t(key) {
    return uiText[currentLang]?.[key] ?? uiText.vi[key];
}

function getCategoryLabel(catKey) {
    return categoryNames[catKey]?.[currentLang] || categoryNames[catKey]?.vi || t("categories");
}

function getSubCategoryLabel(subKey) {
    return subCategoryNames[subKey]?.[currentLang] || subCategoryNames[subKey]?.vi || "";
}

function getProductName(product) {
    return currentLang === "en" && product.nameEn ? product.nameEn : product.name;
}

function getProductSpecs(product) {
    if (currentLang === "en" && product.specsEn) return product.specsEn;
    return product.specs;
}

function getProductFullDesc(product) {
    return currentLang === "en" && product.fullDescEn ? product.fullDescEn : product.fullDesc;
}

function getProductVariants(product) {
    return Array.isArray(product.variants) ? product.variants : [];
}

function getSelectedVariantIndices(product) {
    const variants = getProductVariants(product);
    if (!Array.isArray(cardVariantIdxMap[product.id]) || cardVariantIdxMap[product.id].length !== variants.length) {
        cardVariantIdxMap[product.id] = variants.map(() => 0);
    }
    return cardVariantIdxMap[product.id];
}

function getVariantOptionList(variantGroup, lang = currentLang) {
    return lang === "en" && Array.isArray(variantGroup.optionsEn)
        ? variantGroup.optionsEn
        : variantGroup.optionsVi;
}

function getVariantLabel(variantGroup, lang = currentLang) {
    return lang === "en" && variantGroup.labelEn
        ? variantGroup.labelEn
        : variantGroup.labelVi;
}

function formatVariantSummary(product, variantIndices, lang = currentLang) {
    const variants = getProductVariants(product);
    if (!variants.length) return "";
    return variants
        .map((group, gIdx) => {
            const label = getVariantLabel(group, lang);
            const opts = getVariantOptionList(group, lang);
            const safeIdx = Math.min(Math.max(0, Number(variantIndices?.[gIdx]) || 0), opts.length - 1);
            return `${label}: ${opts[safeIdx]}`;
        })
        .join(" · ");
}

function renderVariantGroupsHtml(product, variantIndices, scopePrefix, compact = false) {
    const variants = getProductVariants(product);
    if (!variants.length) return "";

    return variants
        .map((group, gIdx) => {
            const label = getVariantLabel(group);
            const opts = getVariantOptionList(group);
            const activeIdx = Math.min(Math.max(0, Number(variantIndices?.[gIdx]) || 0), opts.length - 1);

            const pillsHtml = opts
                .map((optText, oIdx) => {
                    const activeClass = oIdx === activeIdx ? "active" : "";
                    return `<button type="button" class="variant-rect-btn ${activeClass}" data-variant-scope="${scopePrefix}" data-variant-pid="${product.id}" data-variant-group="${gIdx}" data-variant-opt="${oIdx}">${optText}</button>`;
                })
                .join("");

            return `
                <div class="variant-group-block ${compact ? "compact" : ""}">
                    <div class="variant-group-header">
                        <span class="variant-group-label">${label}:</span>
                        <span class="variant-selected-val" data-variant-display="${scopePrefix}-${product.id}-${gIdx}">${opts[activeIdx]}</span>
                    </div>
                    <div class="variant-rect-list">${pillsHtml}</div>
                </div>
            `;
        })
        .join("");
}

function formatVND(amount) {
    return amount.toLocaleString("vi-VN") + "đ";
}

function getSavedAmount(product) {
    const saved = product.originalPrice - product.finalPrice;
    return saved > 0 ? saved : 0;
}

function getCardQty(productId) {
    return Math.max(1, Number(cardQtyMap[productId]) || 1);
}

function syncCartBadge() {
    cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
}

function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    if (searchInput) {
        searchInput.placeholder = t("searchPlaceholder");
        searchInput.setAttribute("aria-label", t("searchAria"));
    }
    if (searchBtn) {
        searchBtn.setAttribute("aria-label", t("searchBtnAria"));
    }
    if (cartBtn) {
        cartBtn.setAttribute("aria-label", t("cartAria"));
    }

    const accountLabel = accountBtn?.querySelector("span");
    if (accountLabel) accountLabel.textContent = t("account");

    const catTriggerSpans = categoryBtn?.querySelectorAll("span");
    if (catTriggerSpans && catTriggerSpans.length >= 2) {
        catTriggerSpans[1].textContent = t("categories");
    }

    if (tabDeals) tabDeals.textContent = t("dealsTab");
    if (tabOrders) tabOrders.textContent = t("ordersTab");

    const supportLabel = supportBtn?.querySelector("span");
    if (supportLabel) supportLabel.textContent = t("supportTab");

    document.querySelectorAll("#category-menu .cat-item[data-category]").forEach((btn) => {
        const key = btn.dataset.category;
        if (key) btn.textContent = getCategoryLabel(key);
    });

    document.querySelectorAll("#category-menu .cat-sub-btn[data-sub]").forEach((btn) => {
        const subKey = btn.dataset.sub;
        if (subKey) btn.textContent = getSubCategoryLabel(subKey);
    });

    document.querySelectorAll("#support-menu .support-item[data-support]").forEach((btn) => {
        const key = btn.dataset.support;
        const doc = SUPPORT_POLICIES[key]?.[currentLang] || SUPPORT_POLICIES[key]?.vi;
        if (doc) btn.textContent = doc.bannerTitle;
    });
}

function renderActiveView() {
    switch (currentViewState.view) {
        case "category":
            showCategoryView(currentViewState.catKey, currentViewState.subKey);
            break;
        case "search":
            runSearchView(currentViewState.keyword);
            break;
        case "detail": {
            const found = products.find((p) => p.id === currentViewState.productId);
            if (found) showProductDetail(found);
            else showTodayDeals();
            break;
        }
        case "cart":
            renderCartView();
            break;
        case "orders":
            showOrdersView(currentViewState.orderNoticeCode);
            break;
        case "support":
            showSupportView(currentViewState.supportKey);
            break;
        case "account":
            showAccountView();
            break;
        case "deals":
        default:
            showTodayDeals();
            break;
    }
}

function flashAddedButton(btn, defaultLabel) {
    if (!btn) return;
    btn.textContent = t("addedText");
    btn.classList.add("added-feedback");
    clearTimeout(btn._resetTimer);
    btn._resetTimer = setTimeout(() => {
        btn.textContent = defaultLabel;
        btn.classList.remove("added-feedback");
    }, 900);
}

function triggerCartIconFeedback(feedbackObj = null) {
    if (feedbackObj) {
        lastCartFeedback = feedbackObj;
    }

    if (cartBtn) {
        cartBtn.classList.remove("cart-bumped");
        clearTimeout(cartBtn._bumpTimer);
        requestAnimationFrame(() => {
            cartBtn.classList.add("cart-bumped");
        });
        cartBtn._bumpTimer = setTimeout(() => {
            cartBtn.classList.remove("cart-bumped");
        }, 350);
    }

    if (cartCountEl) {
        cartCountEl.classList.add("count-updated");
        clearTimeout(cartCountEl._dotTimer);
        cartCountEl._dotTimer = setTimeout(() => {
            cartCountEl.classList.remove("count-updated");
        }, 600);
    }
}

function renderCardOptionsDrawer(product) {
    const qtyVal = getCardQty(product.id);
    const selectedIndices = getSelectedVariantIndices(product);
    const variantsHtml = renderVariantGroupsHtml(product, selectedIndices, "card", true);

    return `
        <div class="card-options-drawer" data-options-drawer="${product.id}">
            ${variantsHtml}
            <div class="card-option-row">
                <span>${t("qtyLabel")}</span>
                <div class="card-qty-stepper">
                    <button type="button" class="card-qty-btn" data-card-minus="${product.id}" aria-label="-">-</button>
                    <span class="card-qty-val" data-card-qty-label="${product.id}">${qtyVal}</span>
                    <button type="button" class="card-qty-btn" data-card-plus="${product.id}" aria-label="+">+</button>
                </div>
            </div>
        </div>
    `;
}

function addProductToCart(product, qty, orderMode = "add", variantIndices = null) {
    const safeQty = Math.max(1, Number(qty) || 1);
    const modeKey = orderMode === "buy-now" ? "buy-now" : "add";
    const resolvedIndices = Array.isArray(variantIndices)
        ? [...variantIndices]
        : [...getSelectedVariantIndices(product)];
    const variantKey = resolvedIndices.join("-");

    const existing = cartItems.find(
        (item) => item.id === product.id && item.orderMode === modeKey && (item.variantKey || "") === variantKey
    );
    if (existing) {
        existing.qty += safeQty;
    } else {
        cartItems.push({
            id: product.id,
            image: product.image,
            price: product.finalPrice,
            qty: safeQty,
            orderMode: modeKey,
            variantIndices: resolvedIndices,
            variantKey
        });
    }

    syncCartBadge();
    triggerCartIconFeedback({
        type: "added",
        qty: safeQty,
        productId: product.id
    });
}

function placeOrderFromCart(addressInputValue) {
    if (!cartItems.length) return;

    const cleanAddress = (addressInputValue || "").trim() || savedAddress;
    savedAddress = cleanAddress;

    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const orderedAtLabel = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} · ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
    const code = `YY${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${String(orderSequence).padStart(2, "0")}`;
    orderSequence += 1;

    const itemsSnapshot = cartItems.map((item) => ({
        productId: item.id,
        qty: item.qty,
        variantIndices: item.variantIndices ? [...item.variantIndices] : []
    }));
    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    userOrders.unshift({
        code,
        orderedAt: orderedAtLabel,
        placedTimestamp: Date.now(),
        itemsSnapshot,
        total: totalAmount,
        address: cleanAddress
    });

    cartItems = [];
    syncCartBadge();
    lastCartFeedback = null;
    showOrdersView(code);
}

function getFeedbackMessageText() {
    if (!lastCartFeedback) return "";
    const prod = products.find((p) => p.id === lastCartFeedback.productId);
    const prodName = prod ? getProductName(prod) : "";

    if (lastCartFeedback.type === "added") {
        return t("feedbackAdded")(lastCartFeedback.qty, prodName);
    }
    if (lastCartFeedback.type === "removed") {
        return t("feedbackRemoved")(prodName);
    }
    if (lastCartFeedback.type === "updated") {
        return t("feedbackQtyUpdated")(prodName, lastCartFeedback.qty);
    }
    if (lastCartFeedback.type === "increased") {
        return t("feedbackQtyIncreased")(prodName, lastCartFeedback.qty);
    }
    return "";
}

function renderCartView() {
    currentViewState = { ...currentViewState, view: "cart" };
    setActiveNavButton(null);
    sectionTitle.textContent = t("cartTitle");
    sectionDesc.textContent = t("cartDesc")(cartCount);

    const feedbackText = getFeedbackMessageText();
    const feedbackHtml = feedbackText
        ? `<div class="cart-feedback-banner">${feedbackText}</div>`
        : "";

    if (!cartItems.length) {
        dynamicView.innerHTML = `${feedbackHtml}<p>${t("emptyCart")}</p>`;
        return;
    }

    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    const itemsHtml = cartItems.map((item, idx) => {
        const product = products.find((p) => p.id === item.id);
        const itemName = product ? getProductName(product) : "";
        const variantSummary = product ? formatVariantSummary(product, item.variantIndices) : "";
        const statusLabel = item.orderMode === "buy-now" ? t("statusBuyNow") : t("statusAdd");
        const extraNote = item.orderMode === "buy-now" ? t("noteBuyNow") : t("noteAdd");

        const thumbHtml = item.image
            ? `<img src="${item.image}" alt="${itemName}">`
            : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:11px;color:#005f6b;text-align:center;padding:4px;">${t("cartNoImage")}</div>`;

        const variantLineHtml = variantSummary
            ? `<div style="font-size:12.5px;font-weight:600;color:#111827;margin-bottom:4px;">${t("variantPrefix")} ${variantSummary}</div>`
            : "";

        const lineTotal = item.price * item.qty;

        return `
            <div class="cart-item-card">
                <div class="cart-item-thumb cart-item-clickable" data-open-product-id="${item.id}" title="${t("viewProductTitle")}">${thumbHtml}</div>
                <div>
                    <span class="cart-status-badge">${statusLabel}</span>
                    <div class="cart-item-clickable" data-open-product-id="${item.id}" title="${t("viewProductTitle")}" style="font-weight:700;color:#0f3d3e;margin-bottom:4px;">${itemName}</div>
                    ${variantLineHtml}
                    <div style="font-size:13px;color:#355f63;">${t("unitPricePrefix")} ${formatVND(item.price)}</div>
                    <div class="cart-qty-control">
                        <span style="font-size:12px;color:#355f63;">${t("qtyLabel")}</span>
                        <button type="button" class="cart-qty-btn" data-cart-minus="${idx}">-</button>
                        <strong style="min-width:24px;text-align:center;font-size:13px;">${item.qty}</strong>
                        <button type="button" class="cart-qty-btn" data-cart-plus="${idx}">+</button>
                    </div>
                    <div style="font-size:12px;color:#005f6b;margin-top:6px;">${t("extraInfoPrefix")} ${extraNote}</div>
                </div>
                <div class="cart-item-total-box">
                    <div>
                        <div style="font-size:12px;color:#355f63;">${t("lineTotalLabel")}</div>
                        <div style="font-size:16px;font-weight:800;color:#15803d;">${formatVND(lineTotal)}</div>
                    </div>
                    <button type="button" class="cart-remove-btn" data-remove-index="${idx}">${t("removeFromCart")}</button>
                </div>
            </div>
        `;
    }).join("");

    dynamicView.innerHTML = `
        ${feedbackHtml}
        ${itemsHtml}
        <div style="padding:14px 16px;border-radius:8px;background:#f2ffff;border:1px solid #cceeee;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <div><strong>${t("totalQtyLabel")}</strong> ${cartCount} ${t("itemsUnit")}</div>
                <div style="font-size:16px;"><strong>${t("subtotalLabel")}</strong> <span style="color:#005f6b;font-weight:800;">${formatVND(totalAmount)}</span></div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <label for="checkout-address-input" style="font-size:13px;font-weight:600;color:#0f3d3e;">${t("addressLabel")}</label>
                <input id="checkout-address-input" type="text" value="${savedAddress.replace(/"/g, "&quot;")}" style="flex:1;min-width:220px;padding:8px 12px;border:1px solid #9beaea;border-radius:6px;font-size:13px;color:#0f3d3e;background:#ffffff;">
                <button type="button" id="place-order-btn" class="btn-buy-now-solid">${t("placeOrderBtn")}</button>
            </div>
        </div>
    `;

    document.getElementById("place-order-btn")?.addEventListener("click", () => {
        const addrVal = document.getElementById("checkout-address-input")?.value || savedAddress;
        placeOrderFromCart(addrVal);
    });

    dynamicView.querySelectorAll("[data-open-product-id]").forEach((el) => {
        el.addEventListener("click", () => {
            const productId = Number(el.dataset.openProductId);
            const selected = products.find((p) => p.id === productId);
            if (selected) showProductDetail(selected);
        });
    });

    dynamicView.querySelectorAll("[data-cart-minus]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const index = Number(btn.dataset.cartMinus);
            const target = cartItems[index];
            if (!target) return;
            if (target.qty > 1) {
                target.qty -= 1;
                lastCartFeedback = { type: "updated", productId: target.id, qty: target.qty };
            } else {
                cartItems.splice(index, 1);
                lastCartFeedback = { type: "removed", productId: target.id };
            }
            syncCartBadge();
            renderCartView();
        });
    });

    dynamicView.querySelectorAll("[data-cart-plus]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const index = Number(btn.dataset.cartPlus);
            const target = cartItems[index];
            if (!target) return;
            target.qty += 1;
            lastCartFeedback = { type: "increased", productId: target.id, qty: target.qty };
            syncCartBadge();
            renderCartView();
        });
    });

    dynamicView.querySelectorAll("[data-remove-index]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const index = Number(btn.dataset.removeIndex);
            if (index >= 0 && index < cartItems.length) {
                const removed = cartItems[index];
                cartItems.splice(index, 1);
                syncCartBadge();
                lastCartFeedback = { type: "removed", productId: removed.id };
                renderCartView();
            }
        });
    });
}

function sortByPromoAndSales(list) {
    return [...list].sort((a, b) => {
        const aHasPromo = a.discountPercent > 0 || a.finalPrice < a.originalPrice ? 1 : 0;
        const bHasPromo = b.discountPercent > 0 || b.finalPrice < a.originalPrice ? 1 : 0;
        if (bHasPromo !== aHasPromo) return bHasPromo - aHasPromo;
        if (b.discountPercent !== a.discountPercent) return b.discountPercent - a.discountPercent;
        return b.sold - a.sold;
    });
}

function returnToPreviousList() {
    if (lastListView.type === "category") {
        showCategoryView(lastListView.catKey, lastListView.subKey);
    } else if (lastListView.type === "search") {
        runSearchView(lastListView.keyword);
    } else {
        showTodayDeals();
    }
}

function bindVariantButtons(containerEl, scopePrefix) {
    containerEl.querySelectorAll(`[data-variant-scope="${scopePrefix}"]`).forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const pid = Number(btn.dataset.variantPid);
            const gIdx = Number(btn.dataset.variantGroup);
            const oIdx = Number(btn.dataset.variantOpt);
            const product = products.find((item) => item.id === pid);
            if (!product) return;

            const indices = getSelectedVariantIndices(product);
            indices[gIdx] = oIdx;

            containerEl
                .querySelectorAll(`[data-variant-scope="${scopePrefix}"][data-variant-pid="${pid}"][data-variant-group="${gIdx}"]`)
                .forEach((pill) => {
                    pill.classList.toggle("active", Number(pill.dataset.variantOpt) === oIdx);
                });

            const displayEl = containerEl.querySelector(`[data-variant-display="${scopePrefix}-${pid}-${gIdx}"]`);
            const group = getProductVariants(product)[gIdx];
            if (displayEl && group) {
                const opts = getVariantOptionList(group);
                displayEl.textContent = opts[oIdx] || "";
            }
        });
    });
}

function renderProductCards(list) {
    if (!list.length) {
        dynamicView.innerHTML = `<p>${t("noProducts")}</p>`;
        return;
    }

    const cardsHtml = list.map((p) => {
        const hasDiscount = p.discountPercent > 0 && p.finalPrice < p.originalPrice;
        const savedAmount = getSavedAmount(p);
        const pName = getProductName(p);

        const imageBlock = p.image
            ? `<img src="${p.image}" alt="${pName}">`
            : `<span class="product-thumb-placeholder">${t("noImage")}</span>`;

        const priceBlock = hasDiscount
            ? `
                <div class="product-pricing">
                    <div class="price-top-row">
                        <span class="original-price-strike">${t("originalPricePrefix")} ${formatVND(p.originalPrice)}</span>
                        <span class="discount-percent-badge">-${p.discountPercent}%</span>
                    </div>
                    <div class="final-price-text">${formatVND(p.finalPrice)}</div>
                    <div class="savings-text">${t("savePrefix")} ${formatVND(savedAmount)}</div>
                </div>
            `
            : `
                <div class="product-pricing">
                    <div class="final-price-text">${formatVND(p.finalPrice)}</div>
                </div>
            `;

        return `
            <article class="product-card" data-product-id="${p.id}">
                <div class="product-thumb-box">${imageBlock}</div>
                <div class="product-summary" title="${pName}">${pName}</div>
                ${priceBlock}
                ${renderCardOptionsDrawer(p)}
                <div class="card-action-group">
                    <div class="card-add-row">
                        <button type="button" class="card-add-btn" data-add-id="${p.id}">${t("addToCart")}</button>
                        <button type="button" class="card-cancel-add-btn" data-cancel-add="${p.id}" title="${t("cancelSelectTitle")}">X</button>
                    </div>
                    <button type="button" class="card-buy-now-btn" data-buy-id="${p.id}">${t("buyNow")}</button>
                </div>
            </article>
        `;
    }).join("");

    dynamicView.innerHTML = `<div class="product-grid">${cardsHtml}</div>`;

    bindVariantButtons(dynamicView, "card");

    const resetCardSelection = (id) => {
        const drawer = dynamicView.querySelector(`[data-options-drawer="${id}"]`);
        const addBtn = dynamicView.querySelector(`[data-add-id="${id}"]`);
        const cancelBtn = dynamicView.querySelector(`[data-cancel-add="${id}"]`);
        const label = dynamicView.querySelector(`[data-card-qty-label="${id}"]`);

        drawer?.classList.remove("open");
        cancelBtn?.classList.remove("visible");
        cardQtyMap[id] = 1;
        if (label) label.textContent = "1";
        if (addBtn) addBtn.textContent = t("addToCart");
    };

    dynamicView.querySelectorAll("[data-cancel-add]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.cancelAdd);
            resetCardSelection(id);
        });
    });

    dynamicView.querySelectorAll("[data-card-minus]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.cardMinus);
            const nextQty = Math.max(1, getCardQty(id) - 1);
            cardQtyMap[id] = nextQty;
            const label = dynamicView.querySelector(`[data-card-qty-label="${id}"]`);
            if (label) label.textContent = String(nextQty);
        });
    });

    dynamicView.querySelectorAll("[data-card-plus]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.cardPlus);
            const nextQty = getCardQty(id) + 1;
            cardQtyMap[id] = nextQty;
            const label = dynamicView.querySelector(`[data-card-qty-label="${id}"]`);
            if (label) label.textContent = String(nextQty);
        });
    });

    dynamicView.querySelectorAll("[data-add-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.addId);
            const selected = products.find((item) => item.id === id);
            const drawer = dynamicView.querySelector(`[data-options-drawer="${id}"]`);
            const cancelBtn = dynamicView.querySelector(`[data-cancel-add="${id}"]`);
            if (!selected || !drawer) return;

            if (!drawer.classList.contains("open")) {
                drawer.classList.add("open");
                btn.textContent = t("confirmAdd");
                cancelBtn?.classList.add("visible");
                return;
            }

            addProductToCart(selected, getCardQty(id), "add", getSelectedVariantIndices(selected));
            resetCardSelection(id);
            flashAddedButton(btn, t("addToCart"));
        });
    });

    dynamicView.querySelectorAll("[data-buy-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.buyId);
            const selected = products.find((item) => item.id === id);
            if (!selected) return;
            resetCardSelection(id);
            showProductDetail(selected);
        });
    });

    dynamicView.querySelectorAll(".product-card").forEach((card) => {
        card.addEventListener("click", () => {
            const id = Number(card.dataset.productId);
            const selected = products.find((item) => item.id === id);
            if (selected) showProductDetail(selected);
        });
    });
}

function showProductDetail(product) {
    currentViewState = { ...currentViewState, view: "detail", productId: product.id };
    sectionTitle.textContent = t("detailTitle");
    sectionDesc.textContent = t("detailDesc");

    try {
        const url = new URL(window.location.href);
        url.searchParams.set("product", String(product.id));
        window.history.replaceState({}, "", url.toString());
    } catch (_) {
    }

    const pName = getProductName(product);
    const pSpecs = getProductSpecs(product);
    const pFullDesc = getProductFullDesc(product);
    const ratingValue = product.rating ?? 4.7;
    const reviewCountValue = product.reviewCount ?? 150;
    const soldClass = product.sold > 800 ? "detail-sold-bold" : "detail-sold-normal";
    const hasDiscount = product.finalPrice < product.originalPrice;
    const selectedIndices = getSelectedVariantIndices(product);
    const detailVariantsHtml = renderVariantGroupsHtml(product, selectedIndices, "detail", false);

    const detailImgHtml = product.image
        ? `<img src="${product.image}" alt="${pName}">`
        : `<span class="product-thumb-placeholder">${t("noImage")}</span>`;

    const specEntries = pSpecs
        ? Object.entries(pSpecs)
        : [
            [t("defaultBrandLabel"), t("defaultBrandValue")],
            [t("defaultStockLabel"), t("defaultStockValue")]
        ];

    const specsRowsHtml = specEntries
        .map(([label, val]) => `<tr><td>${label}</td><td>${val}</td></tr>`)
        .join("");

    dynamicView.innerHTML = `
        <div class="detail-page-topbar">
            <button type="button" class="back-to-list-btn" id="back-to-list-btn">${t("backToList")}</button>
        </div>
        <section class="product-detail-panel" style="margin-top:0;">
            <div class="detail-top-grid">
                <div class="detail-image-box">${detailImgHtml}</div>
                <div class="detail-info-col">
                    <h3 class="detail-title">${pName}</h3>
                    <div class="detail-rating-row">${t("ratingPrefix")} ${ratingValue} ★ · ${reviewCountValue.toLocaleString("vi-VN")} ${t("reviewsSuffix")}</div>
                    <div class="detail-sold-row"><span class="${soldClass}">${t("soldPrefix")} ${product.sold.toLocaleString("vi-VN")}</span></div>
                    <div class="detail-price-box">
                        <span class="detail-final-price">${formatVND(product.finalPrice)}</span>
                        ${hasDiscount ? `<span class="detail-original-strike">${formatVND(product.originalPrice)}</span>` : ""}
                    </div>
                    ${detailVariantsHtml ? `<div class="detail-variants-section">${detailVariantsHtml}</div>` : ""}
                    <div class="detail-qty-row">
                        <span>${t("qtyLabel")}</span>
                        <div class="qty-stepper">
                            <button type="button" class="qty-step-btn" id="qty-minus-btn">-</button>
                            <input type="number" min="1" value="1" class="qty-value-input" id="detail-qty-input">
                            <button type="button" class="qty-step-btn" id="qty-plus-btn">+</button>
                        </div>
                    </div>
                    <div class="detail-two-btn-row">
                        <button type="button" class="btn-buy-now-solid" id="detail-buy-now-btn">${t("buyNow")}</button>
                        <button type="button" class="btn-add-cart-solid" id="detail-add-cart-btn">${t("detailAddCart")}</button>
                    </div>
                </div>
            </div>
            <div class="detail-full-specs">
                <h4>${t("specsHeading")}</h4>
                <table class="specs-table">${specsRowsHtml}</table>
                <p style="font-size:14px;line-height:1.5;color:#0f3d3e;">${pFullDesc}</p>
            </div>
        </section>
    `;

    bindVariantButtons(dynamicView, "detail");

    document.getElementById("back-to-list-btn")?.addEventListener("click", () => {
        returnToPreviousList();
    });

    const qtyInput = document.getElementById("detail-qty-input");
    const getQty = () => {
        const val = Math.max(1, Number(qtyInput?.value) || 1);
        if (qtyInput) qtyInput.value = String(val);
        return val;
    };

    document.getElementById("qty-minus-btn")?.addEventListener("click", () => {
        const nextVal = Math.max(1, getQty() - 1);
        if (qtyInput) qtyInput.value = String(nextVal);
    });

    document.getElementById("qty-plus-btn")?.addEventListener("click", () => {
        const nextVal = getQty() + 1;
        if (qtyInput) qtyInput.value = String(nextVal);
    });

    const detailAddBtn = document.getElementById("detail-add-cart-btn");
    detailAddBtn?.addEventListener("click", () => {
        addProductToCart(product, getQty(), "add", getSelectedVariantIndices(product));
        flashAddedButton(detailAddBtn, t("detailAddCart"));
    });

    document.getElementById("detail-buy-now-btn")?.addEventListener("click", () => {
        addProductToCart(product, getQty(), "buy-now", getSelectedVariantIndices(product));
        renderCartView();
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function setActiveNavButton(activeBtn) {
    document.querySelectorAll(".sub-nav-btn").forEach((btn) => {
        btn.classList.remove("active-tab");
    });
    if (activeBtn) activeBtn.classList.add("active-tab");
}

function closeAllMenus() {
    if (categoryMenu) categoryMenu.classList.remove("open");
    if (supportMenu) supportMenu.classList.remove("open");
    if (langDropdown) langDropdown.style.display = "none";
    if (categoryBtn) categoryBtn.setAttribute("aria-expanded", "false");
    if (supportBtn) supportBtn.setAttribute("aria-expanded", "false");
}

function showTodayDeals() {
    currentViewState = { ...currentViewState, view: "deals" };
    lastListView = { type: "deals", catKey: null, subKey: null, keyword: "" };
    setActiveNavButton(tabDeals);
    sectionTitle.textContent = t("dealsTitle");
    sectionDesc.textContent = t("dealsDesc");
    const dealProducts = sortByPromoAndSales(products.filter((p) => p.discountPercent > 0));
    renderProductCards(dealProducts);
}

function showCategoryView(catKey, subKey = null) {
    currentViewState = { ...currentViewState, view: "category", catKey, subKey };
    lastListView = { type: "category", catKey, subKey, keyword: "" };
    setActiveNavButton(categoryBtn);
    const catLabel = getCategoryLabel(catKey);

    let filtered = products.filter((p) => p.category === catKey);
    if (subKey) {
        const subLabel = getSubCategoryLabel(subKey);
        filtered = filtered.filter((p) => p.sub === subKey);
        sectionTitle.textContent = `${catLabel} - ${subLabel}`;
    } else {
        sectionTitle.textContent = catLabel;
    }
    sectionDesc.textContent = t("listDesc");

    renderProductCards(sortByPromoAndSales(filtered));
}

function runSearchView(keyword) {
    const cleanKeyword = (keyword || "").trim().toLowerCase();
    currentViewState = { ...currentViewState, view: "search", keyword: cleanKeyword };
    lastListView = { type: "search", catKey: null, subKey: null, keyword: cleanKeyword };
    setActiveNavButton(null);
    sectionTitle.textContent = cleanKeyword
        ? `${t("searchResultPrefix")} "${keyword.trim()}"`
        : t("allProductsTitle");
    sectionDesc.textContent = t("listDesc");
    const matched = cleanKeyword
        ? products.filter((p) => {
            const viMatch = p.name.toLowerCase().includes(cleanKeyword);
            const enMatch = (p.nameEn || "").toLowerCase().includes(cleanKeyword);
            return viMatch || enMatch;
        })
        : products;
    renderProductCards(sortByPromoAndSales(matched));
}

function showOrdersView(noticeCode = "") {
    currentViewState = { ...currentViewState, view: "orders", orderNoticeCode: noticeCode };
    setActiveNavButton(tabOrders);
    sectionTitle.textContent = t("ordersTitle");
    sectionDesc.textContent = t("ordersDesc");

    const noticeHtml = noticeCode
        ? `<div class="cart-feedback-banner">${t("orderPlacedNotice")(noticeCode)}</div>`
        : "";

    if (!userOrders.length) {
        dynamicView.innerHTML = `${noticeHtml}<p>${t("noOrders")}</p>`;
        return;
    }

    const sortedOrders = [...userOrders].sort((a, b) => b.placedTimestamp - a.placedTimestamp);

    const ordersHtml = sortedOrders.map((o) => {
        const itemsText = o.itemsSnapshot
            .map((entry) => {
                const prod = products.find((p) => p.id === entry.productId);
                const pName = prod ? getProductName(prod) : "";
                const vText = prod ? formatVariantSummary(prod, entry.variantIndices) : "";
                return vText ? `${pName} (${vText}) x${entry.qty}` : `${pName} x${entry.qty}`;
            })
            .join(", ");

        return `
            <div style="border:1px solid #d9f5f5; border-radius:8px; padding:14px; margin-bottom:10px; background:#ffffff;">
                <div><strong>${t("orderCodePrefix")} ${o.code}</strong> · ${t("orderTimePrefix")} ${o.orderedAt} · ${t("orderStatusPrefix")} <strong>${t("orderStatusValue")}</strong></div>
                <div style="margin-top:4px;">${t("orderItemsPrefix")} ${itemsText}</div>
                <div style="margin-top:4px;">${t("orderTotalPrefix")} <strong>${formatVND(o.total)}</strong> · ${t("orderAddressPrefix")} ${o.address}</div>
            </div>
        `;
    }).join("");

    dynamicView.innerHTML = `${noticeHtml}${ordersHtml}`;
}

function showSupportView(supportKey) {
    currentViewState = { ...currentViewState, view: "support", supportKey };
    setActiveNavButton(supportBtn);
    const policyGroup = SUPPORT_POLICIES[supportKey];
    if (!policyGroup) return;
    const doc = policyGroup[currentLang] || policyGroup.vi;
    sectionTitle.textContent = doc.bannerTitle;
    sectionDesc.textContent = doc.bannerDesc;
    dynamicView.innerHTML = renderSupportPolicyContent(supportKey, currentLang);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function showAccountView() {
    currentViewState = { ...currentViewState, view: "account" };
    setActiveNavButton(null);
    sectionTitle.textContent = t("accountTitle");
    sectionDesc.textContent = t("accountDesc");
    dynamicView.innerHTML = `<p>${t("accountBody")}</p>`;
}

categoryBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !categoryMenu.classList.contains("open");
    closeAllMenus();
    if (willOpen) {
        categoryMenu.classList.add("open");
        categoryBtn.setAttribute("aria-expanded", "true");
    }
});

supportBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !supportMenu.classList.contains("open");
    closeAllMenus();
    if (willOpen) {
        supportMenu.classList.add("open");
        supportBtn.setAttribute("aria-expanded", "true");
    }
});

document.querySelectorAll("#category-menu [data-category]").forEach((item) => {
    item.addEventListener("click", () => {
        const cat = item.dataset.category;
        const sub = item.dataset.sub || null;
        closeAllMenus();
        showCategoryView(cat, sub);
    });
});

tabDeals?.addEventListener("click", () => {
    closeAllMenus();
    showTodayDeals();
});

tabOrders?.addEventListener("click", () => {
    closeAllMenus();
    showOrdersView();
});

document.querySelectorAll("#support-menu [data-support]").forEach((item) => {
    item.addEventListener("click", () => {
        const key = item.dataset.support;
        closeAllMenus();
        showSupportView(key);
    });
});

langBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!langDropdown) return;
    const isShown = langDropdown.style.display === "block";
    closeAllMenus();
    langDropdown.style.display = isShown ? "none" : "block";
});

document.querySelectorAll("#lang-dropdown li").forEach((li) => {
    li.addEventListener("click", () => {
        currentLang = li.dataset.lang === "en" ? "en" : "vi";
        if (currentFlag && li.dataset.flag) currentFlag.src = li.dataset.flag;
        if (currentLangEl && li.dataset.text) currentLangEl.textContent = li.dataset.text;
        closeAllMenus();
        applyStaticTranslations();
        renderActiveView();
    });
});

searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    runSearchView(searchInput?.value || "");
});

cartBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    triggerCartIconFeedback();
    renderCartView();
});

accountBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    showAccountView();
});

document.addEventListener("click", () => {
    closeAllMenus();
});

applyStaticTranslations();
showTodayDeals();
