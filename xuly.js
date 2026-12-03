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
        addToCart: "Thêm vào giỏ",
        confirmAdd: "Xác nhận thêm",
        addedText: "✓ Đã thêm",
        buyNow: "Mua ngay",
        detailTitle: "Chi tiết sản phẩm",
        detailDesc: "Xem thông tin sản phẩm, chọn số lượng hoặc đặt mua nhanh trên Yayo.",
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
        accountBody: "Khách hàng đang xem khu vực tài khoản Yayo.",
        supportDetailPrefix: "Thông tin chi tiết cho mục",
        supportDetailSuffix: "trên Yayo."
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
        addToCart: "Add to cart",
        confirmAdd: "Confirm add",
        addedText: "✓ Added",
        buyNow: "Buy now",
        detailTitle: "Product Details",
        detailDesc: "View product details, choose quantity, or place a quick order on Yayo.",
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
        accountBody: "Viewing the Yayo customer account area.",
        supportDetailPrefix: "Detailed information for",
        supportDetailSuffix: "on Yayo."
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

const supportInfo = {
    "doi-tra": {
        vi: {
            title: "Hỗ trợ đổi trả",
            desc: "Hướng dẫn đổi trả sản phẩm nhanh chóng, rõ ràng điều kiện kiểm tra và thời hạn hỗ trợ trên Yayo."
        },
        en: {
            title: "Returns & Exchanges",
            desc: "Fast return and exchange guide with clear inspection conditions and support windows on Yayo."
        }
    },
    "thanh-toan": {
        vi: {
            title: "Thanh toán trực tuyến",
            desc: "Thông tin các phương thức thanh toán trực tuyến an toàn, xác nhận giao dịch minh bạch."
        },
        en: {
            title: "Online Payment",
            desc: "Details on secure online payment methods and transparent transaction confirmation."
        }
    },
    "bao-hiem": {
        vi: {
            title: "Bảo hiểm & Quyền lợi khách hàng",
            desc: "Chính sách bảo vệ quyền lợi người mua khi hàng hóa gặp sự cố hoặc hư hỏng trong quá trình vận chuyển."
        },
        en: {
            title: "Buyer Protection & Benefits",
            desc: "Policies protecting buyers if items are lost or damaged during shipping."
        }
    },
    "bao-mat": {
        vi: {
            title: "Chính sách bảo mật",
            desc: "Cam kết bảo mật thông tin cá nhân, địa chỉ giao hàng và dữ liệu tài khoản của khách hàng."
        },
        en: {
            title: "Privacy Policy",
            desc: "Commitment to protecting your personal information, shipping address, and account data."
        }
    }
};

let userOrders = [];
let orderSequence = 1;
let savedAddress = "Quận 1, TP. Hồ Chí Minh";

let currentLang = "vi";
let cartCount = 0;
let cartItems = [];
let lastCartFeedback = null;
const cardQtyMap = {};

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
        const info = supportInfo[key]?.[currentLang] || supportInfo[key]?.vi;
        if (info) btn.textContent = info.title;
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
    return `
        <div class="card-options-drawer" data-options-drawer="${product.id}">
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

function addProductToCart(product, qty, orderMode = "add") {
    const safeQty = Math.max(1, Number(qty) || 1);
    const modeKey = orderMode === "buy-now" ? "buy-now" : "add";

    const existing = cartItems.find((item) => item.id === product.id && item.orderMode === modeKey);
    if (existing) {
        existing.qty += safeQty;
    } else {
        cartItems.push({
            id: product.id,
            image: product.image,
            price: product.finalPrice,
            qty: safeQty,
            orderMode: modeKey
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
        qty: item.qty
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
        const statusLabel = item.orderMode === "buy-now" ? t("statusBuyNow") : t("statusAdd");
        const extraNote = item.orderMode === "buy-now" ? t("noteBuyNow") : t("noteAdd");

        const thumbHtml = item.image
            ? `<img src="${item.image}" alt="${itemName}">`
            : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:11px;color:#005f6b;text-align:center;padding:4px;">${t("cartNoImage")}</div>`;

        const lineTotal = item.price * item.qty;

        return `
            <div class="cart-item-card">
                <div class="cart-item-thumb cart-item-clickable" data-open-product-id="${item.id}" title="${t("viewProductTitle")}">${thumbHtml}</div>
                <div>
                    <span class="cart-status-badge">${statusLabel}</span>
                    <div class="cart-item-clickable" data-open-product-id="${item.id}" title="${t("viewProductTitle")}" style="font-weight:700;color:#0f3d3e;margin-bottom:4px;">${itemName}</div>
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
        const bHasPromo = b.discountPercent > 0 || a.finalPrice < a.originalPrice ? 1 : 0;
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

            addProductToCart(selected, getCardQty(id), "add");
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
            addProductToCart(selected, getCardQty(id), "buy-now");
            resetCardSelection(id);
            renderCartView();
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
        addProductToCart(product, getQty(), "add");
        flashAddedButton(detailAddBtn, t("detailAddCart"));
    });

    document.getElementById("detail-buy-now-btn")?.addEventListener("click", () => {
        addProductToCart(product, getQty(), "buy-now");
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
                return `${pName} x${entry.qty}`;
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
    const info = supportInfo[supportKey]?.[currentLang] || supportInfo[supportKey]?.vi;
    if (!info) return;
    sectionTitle.textContent = info.title;
    sectionDesc.textContent = info.desc;
    dynamicView.innerHTML = `<p>${t("supportDetailPrefix")} <strong>${info.title}</strong> ${t("supportDetailSuffix")}</p>`;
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
