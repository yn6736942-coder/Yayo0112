const products = [
    {
        id: 1,
        name: "Đèn chiếu sáng ngoài trời cố định Govee Pro, dài 200ft với 120 đèn LED RGBIC",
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
        fullDesc: "Hệ thống đèn LED RGBIC ngoài trời cố định dài 200ft gồm 120 mắt đèn, điều khiển đổi màu theo từng phân đoạn, chống nước bền bỉ và dễ lắp đặt dọc mái hiên hoặc sân vườn."
    },
    {
        id: 2,
        name: "Áo Thun Yayo Basic chất liệu cotton thoáng mát co giãn nhẹ",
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
        fullDesc: "Áo thun form thoải mái dễ phối đồ hằng ngày, đường may chắc chắn, giữ dáng tốt sau nhiều lần giặt."
    },
    {
        id: 3,
        name: "Áo Khoác Gió Yayo cản gió nhẹ mặc bốn mùa",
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
        fullDesc: "Áo khoác gió thiết kế gọn nhẹ, phù hợp đi nắng, đi làm hoặc đi học, không nhăn và dễ gấp gọn."
    },
    {
        id: 4,
        name: "Giày Sneaker Êm Chân đế đàn hồi đi bộ cả ngày",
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
        fullDesc: "Giày sneaker cổ thấp nhẹ chân, lót êm hỗ trợ bàn chân khi di chuyển đường dài, dễ vệ sinh."
    },
    {
        id: 5,
        name: "Serum Dưỡng Ẩm Phục Hồi cấp nước chuyên sâu cho da",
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
        fullDesc: "Kết cấu mỏng nhẹ thấm nhanh, hỗ trợ cấp ẩm, làm dịu da và củng cố hàng rào bảo vệ da hằng ngày."
    },
    {
        id: 6,
        name: "Hạt Dinh Dưỡng Mix Hộp 500g rang mộc giữ vị tự nhiên",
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
        fullDesc: "Hỗn hợp hạt dinh dưỡng chọn lọc, đóng gói kín giữ độ giòn thơm, tiện dùng cho bữa phụ hoặc ăn sáng."
    },
    {
        id: 7,
        name: "Sữa Rửa Mặt Dịu Nhẹ làm sạch sâu không gây khô căng",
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
        fullDesc: "Công thức dịu nhẹ cân bằng độ ẩm tự nhiên, phù hợp dùng sáng và tối cho nhiều loại da."
    },
    {
        id: 8,
        name: "Dây Chuyền Bạc Tối Giản mặt tròn thanh lịch",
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
        fullDesc: "Thiết kế mảnh nhẹ tinh tế, dễ kết hợp với áo sơ mi, đầm hoặc trang phục thường ngày."
    },
    {
        id: 9,
        name: "Túi Đeo Chéo Vải Bền nhiều ngăn tiện lợi",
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
        fullDesc: "Chất vải dày dặn chống bám bụi nhẹ, dây đeo điều chỉnh linh hoạt, đựng vừa điện thoại và ví."
    },
    {
        id: 10,
        name: "Nồi Chiên Không Dầu Mini dung tích 3.5L tiết kiệm điện",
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
        fullDesc: "Lòng nồi phủ chống dính dễ vệ sinh, núm vặn chỉnh nhiệt độ và thời gian trực quan."
    },
    {
        id: 11,
        name: "Bộ Xếp Hình Gỗ Cho Bé phát triển tư duy sáng tạo",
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
        fullDesc: "Gỗ tự nhiên bo tròn góc cạnh an toàn, màu sắc tươi sáng giúp bé nhận biết hình khối."
    },
    {
        id: 12,
        name: "Tai Nghe Không Dây Nhỏ Gọn chống ồn đàm thoại rõ",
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
        fullDesc: "Kết nối Bluetooth ổn định, hộp sạc nhỏ gọn bỏ túi, thời lượng nghe liên tục nhiều giờ."
    }
];

const sampleOrders = [
    {
        code: "YY20261201A",
        date: "01/12/2026",
        status: "Đang giao",
        items: "Tai Nghe Không Dây Nhỏ Gọn x1, Hạt Dinh Dưỡng Mix Hộp 500g x1",
        total: 655000,
        address: "Quận 1, TP. Hồ Chí Minh"
    },
    {
        code: "YY20261124B",
        date: "24/11/2026",
        status: "Hoàn tất",
        items: "Giày Sneaker Êm Chân x1",
        total: 590000,
        address: "Quận 1, TP. Hồ Chí Minh"
    },
    {
        code: "YY20261201C",
        date: "01/12/2026",
        status: "Chờ xác nhận",
        items: "Nồi Chiên Không Dầu Mini x1",
        total: 890000,
        address: "Quận 1, TP. Hồ Chí Minh"
    }
];

let currentLang = "vi";
let cartCount = 0;
let cartItems = [];
let lastListView = {
    type: "deals",
    catKey: null,
    subKey: null,
    keyword: ""
};

const searchForm = document.querySelector(".search-bar");
const searchInput = document.querySelector(".search-bar input");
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

const categoryNames = {
    "quan-ao": "Quần áo",
    "giay-dep": "Giày dép",
    "cham-soc-ca-nhan": "Chăm sóc cá nhân",
    "trang-suc": "Trang sức",
    "phu-kien": "Phụ kiện",
    "do-gia-dung": "Đồ gia dụng",
    "do-choi-cho-be": "Đồ chơi cho bé",
    "do-cong-nghe": "Đồ công nghệ"
};

const subCategoryNames = {
    "my-pham": "Mỹ phẩm",
    "thuc-pham": "Thực phẩm"
};

const supportInfo = {
    "doi-tra": {
        title: "Hỗ trợ đổi trả",
        desc: "Hướng dẫn đổi trả sản phẩm nhanh chóng, rõ ràng điều kiện kiểm tra và thời hạn hỗ trợ trên Yayo."
    },
    "thanh-toan": {
        title: "Thanh toán trực tuyến",
        desc: "Thông tin các phương thức thanh toán trực tuyến an toàn, xác nhận giao dịch minh bạch."
    },
    "bao-hiem": {
        title: "Bảo hiểm & Quyền lợi khách hàng",
        desc: "Chính sách bảo vệ quyền lợi người mua khi hàng hóa gặp sự cố hoặc hư hỏng trong quá trình vận chuyển."
    },
    "bao-mat": {
        title: "Chính sách bảo mật",
        desc: "Cam kết bảo mật thông tin cá nhân, địa chỉ giao hàng và dữ liệu tài khoản của khách hàng."
    }
};

function formatVND(amount) {
    return amount.toLocaleString("vi-VN") + "đ";
}

function getSavedAmount(product) {
    const saved = product.originalPrice - product.finalPrice;
    return saved > 0 ? saved : 0;
}

function addProductToCart(product, qty, orderMode = "add") {
    const safeQty = Math.max(1, Number(qty) || 1);
    const statusLabel = orderMode === "buy-now"
        ? "Đặt mua ngay · Chờ thanh toán"
        : "Đã thêm vào giỏ · Sẵn sàng đặt";
    const extraNote = orderMode === "buy-now"
        ? "Ưu tiên xử lý đơn mua nhanh · Hỗ trợ giao tiêu chuẩn"
        : "Tích lũy trong giỏ hàng Yayo · Miễn phí kiểm hàng trước khi nhận";

    const existing = cartItems.find((item) => item.id === product.id && item.status === statusLabel);
    if (existing) {
        existing.qty += safeQty;
    } else {
        cartItems.push({
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.finalPrice,
            qty: safeQty,
            status: statusLabel,
            note: extraNote
        });
    }

    cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
}

function renderCartView() {
    setActiveNavButton(null);
    sectionTitle.textContent = "Giỏ hàng";
    sectionDesc.textContent = `Hiện đang có ${cartCount} sản phẩm trong giỏ hàng của bạn.`;

    if (!cartItems.length) {
        dynamicView.innerHTML = "<p>Giỏ hàng hiện đang trống. Hãy chọn sản phẩm để thêm vào giỏ.</p>";
        return;
    }

    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    const itemsHtml = cartItems.map((item, idx) => {
        const thumbHtml = item.image
            ? `<img src="${item.image}" alt="${item.name}">`
            : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:11px;color:#005f6b;text-align:center;padding:4px;">Chưa có ảnh</div>`;

        const lineTotal = item.price * item.qty;

        return `
            <div class="cart-item-card">
                <div class="cart-item-thumb cart-item-clickable" data-open-product-id="${item.id}" title="Xem chi tiết sản phẩm">${thumbHtml}</div>
                <div>
                    <span class="cart-status-badge">${item.status}</span>
                    <div class="cart-item-clickable" data-open-product-id="${item.id}" title="Xem chi tiết sản phẩm" style="font-weight:700;color:#0f3d3e;margin-bottom:4px;">${item.name}</div>
                    <div style="font-size:13px;color:#355f63;">Đơn giá: ${formatVND(item.price)} · Số lượng: <strong>${item.qty}</strong></div>
                    <div style="font-size:12px;color:#005f6b;margin-top:4px;">Thông tin kèm theo: ${item.note}</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:12px;color:#355f63;">Thành tiền</div>
                    <div style="font-size:16px;font-weight:800;color:#33CC33;">${formatVND(lineTotal)}</div>
                    <button type="button" class="cart-remove-btn" data-remove-index="${idx}">Gỡ khỏi giỏ</button>
                </div>
            </div>
        `;
    }).join("");

    dynamicView.innerHTML = `
        ${itemsHtml}
        <div style="padding:14px 16px;border-radius:8px;background:#f2ffff;border:1px solid #cceeee;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div><strong>Tổng số lượng:</strong> ${cartCount} sản phẩm</div>
            <div style="font-size:16px;"><strong>Tổng tiền tạm tính:</strong> <span style="color:#005f6b;font-weight:800;">${formatVND(totalAmount)}</span></div>
        </div>
    `;

    dynamicView.querySelectorAll("[data-open-product-id]").forEach((el) => {
        el.addEventListener("click", () => {
            const productId = Number(el.dataset.openProductId);
            const selected = products.find((p) => p.id === productId);
            if (selected) showProductDetail(selected);
        });
    });

    dynamicView.querySelectorAll("[data-remove-index]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const index = Number(btn.dataset.removeIndex);
            if (index >= 0 && index < cartItems.length) {
                cartItems.splice(index, 1);
                cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
                if (cartCountEl) cartCountEl.textContent = String(cartCount);
                renderCartView();
            }
        });
    });
}

function sortByPromoAndSales(list) {
    return [...list].sort((a, b) => {
        const aHasPromo = a.discountPercent > 0 || a.finalPrice < a.originalPrice ? 1 : 0;
        const bHasPromo = b.discountPercent > 0 || a.finalPrice < b.originalPrice ? 1 : 0;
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
        dynamicView.innerHTML = "<p>Không tìm thấy sản phẩm phù hợp.</p>";
        return;
    }

    const cardsHtml = list.map((p) => {
        const hasDiscount = p.discountPercent > 0 && p.finalPrice < p.originalPrice;
        const savedAmount = getSavedAmount(p);

        const imageBlock = p.image
            ? `<img src="${p.image}" alt="${p.name}">`
            : `<span class="product-thumb-placeholder">Chỗ chừa ảnh sản phẩm<br>(thêm link vào trường image)</span>`;

        const priceBlock = hasDiscount
            ? `
                <div class="product-pricing">
                    <div class="price-top-row">
                        <span class="original-price-strike">Giá gốc: ${formatVND(p.originalPrice)}</span>
                        <span class="discount-percent-badge">-${p.discountPercent}%</span>
                    </div>
                    <div class="final-price-text">${formatVND(p.finalPrice)}</div>
                    <div class="savings-text">tiết kiệm đến ${formatVND(savedAmount)}</div>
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
                <div class="product-summary" title="${p.name}">${p.name}</div>
                ${priceBlock}
                <div class="card-action-group">
                    <button type="button" class="card-add-btn" data-add-id="${p.id}">Thêm vào giỏ</button>
                    <button type="button" class="card-buy-now-btn" data-buy-id="${p.id}">Mua ngay</button>
                </div>
            </article>
        `;
    }).join("");

    dynamicView.innerHTML = `<div class="product-grid">${cardsHtml}</div>`;

    dynamicView.querySelectorAll("[data-add-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.addId);
            const selected = products.find((item) => item.id === id);
            if (selected) addProductToCart(selected, 1, "add");
        });
    });

    dynamicView.querySelectorAll("[data-buy-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = Number(btn.dataset.buyId);
            const selected = products.find((item) => item.id === id);
            if (!selected) return;
            addProductToCart(selected, 1, "buy-now");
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
    sectionTitle.textContent = "Chi tiết sản phẩm";
    sectionDesc.textContent = "Xem thông tin sản phẩm, chọn số lượng hoặc đặt mua nhanh trên Yayo.";

    try {
        const url = new URL(window.location.href);
        url.searchParams.set("product", String(product.id));
        window.history.replaceState({}, "", url.toString());
    } catch (_) {
    }

    const ratingValue = product.rating ?? 4.7;
    const reviewCountValue = product.reviewCount ?? 150;
    const soldClass = product.sold > 800 ? "detail-sold-bold" : "detail-sold-normal";
    const hasDiscount = product.finalPrice < product.originalPrice;

    const detailImgHtml = product.image
        ? `<img src="${product.image}" alt="${product.name}">`
        : `<span class="product-thumb-placeholder">Chỗ chừa ảnh sản phẩm<br>(thêm link vào trường image)</span>`;

    const specEntries = product.specs
        ? Object.entries(product.specs)
        : [
            ["Thương hiệu", "Yayo"],
            ["Tình trạng", "Còn hàng"]
        ];

    const specsRowsHtml = specEntries
        .map(([label, val]) => `<tr><td>${label}</td><td>${val}</td></tr>`)
        .join("");

    dynamicView.innerHTML = `
        <div class="detail-page-topbar">
            <button type="button" class="back-to-list-btn" id="back-to-list-btn">← Quay lại danh sách mua tiếp</button>
        </div>
        <section class="product-detail-panel" style="margin-top:0;">
            <div class="detail-top-grid">
                <div class="detail-image-box">${detailImgHtml}</div>
                <div class="detail-info-col">
                    <h3 class="detail-title">${product.name}</h3>
                    <div class="detail-rating-row">Đánh giá: ${ratingValue} ★ · ${reviewCountValue.toLocaleString("vi-VN")} lượt đánh giá</div>
                    <div class="detail-sold-row"><span class="${soldClass}">Lượt bán: ${product.sold.toLocaleString("vi-VN")}</span></div>
                    <div class="detail-price-box">
                        <span class="detail-final-price">${formatVND(product.finalPrice)}</span>
                        ${hasDiscount ? `<span class="detail-original-strike">${formatVND(product.originalPrice)}</span>` : ""}
                    </div>
                    <div class="detail-qty-row">
                        <span>Số lượng:</span>
                        <div class="qty-stepper">
                            <button type="button" class="qty-step-btn" id="qty-minus-btn">-</button>
                            <input type="number" min="1" value="1" class="qty-value-input" id="detail-qty-input">
                            <button type="button" class="qty-step-btn" id="qty-plus-btn">+</button>
                        </div>
                    </div>
                    <div class="detail-two-btn-row">
                        <button type="button" class="btn-buy-now-solid" id="detail-buy-now-btn">Mua ngay</button>
                        <button type="button" class="btn-add-cart-solid" id="detail-add-cart-btn">Thêm vào giỏ hàng</button>
                    </div>
                </div>
            </div>
            <div class="detail-full-specs">
                <h4>Thông tin về sản phẩm</h4>
                <table class="specs-table">${specsRowsHtml}</table>
                <p style="font-size:14px;line-height:1.5;color:#0f3d3e;">${product.fullDesc}</p>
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

    document.getElementById("detail-add-cart-btn")?.addEventListener("click", () => {
        addProductToCart(product, getQty(), "add");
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
    lastListView = { type: "deals", catKey: null, subKey: null, keyword: "" };
    setActiveNavButton(tabDeals);
    sectionTitle.textContent = "Khuyến mãi hôm nay";
    sectionDesc.textContent = "Ưu tiên sản phẩm đang giảm giá và có lượt bán cao trên Yayo.";
    const dealProducts = sortByPromoAndSales(products.filter((p) => p.discountPercent > 0));
    renderProductCards(dealProducts);
}

function showCategoryView(catKey, subKey = null) {
    lastListView = { type: "category", catKey, subKey, keyword: "" };
    setActiveNavButton(categoryBtn);
    const catLabel = categoryNames[catKey] || "Danh mục sản phẩm";

    let filtered = products.filter((p) => p.category === catKey);
    if (subKey) {
        const subLabel = subCategoryNames[subKey] || "";
        filtered = filtered.filter((p) => p.sub === subKey);
        sectionTitle.textContent = `${catLabel} - ${subLabel}`;
        sectionDesc.textContent = "Ưu tiên sản phẩm đang giảm giá và có lượt bán cao trên Yayo.";
    } else {
        sectionTitle.textContent = catLabel;
        sectionDesc.textContent = "Ưu tiên sản phẩm đang giảm giá và có lượt bán cao trên Yayo.";
    }

    renderProductCards(sortByPromoAndSales(filtered));
}

function runSearchView(keyword) {
    const cleanKeyword = (keyword || "").trim().toLowerCase();
    lastListView = { type: "search", catKey: null, subKey: null, keyword: cleanKeyword };
    setActiveNavButton(null);
    sectionTitle.textContent = cleanKeyword ? `Kết quả tìm kiếm: "${keyword.trim()}"` : "Tất cả sản phẩm";
    sectionDesc.textContent = "Ưu tiên sản phẩm đang giảm giá và có lượt bán cao trên Yayo.";
    const matched = cleanKeyword
        ? products.filter((p) => p.name.toLowerCase().includes(cleanKeyword))
        : products;
    renderProductCards(sortByPromoAndSales(matched));
}

function showOrdersView() {
    setActiveNavButton(tabOrders);
    sectionTitle.textContent = "Đơn hàng của tôi";
    sectionDesc.textContent = "Theo dõi trạng thái đơn hàng, mã đơn, sản phẩm, tổng thanh toán và địa chỉ nhận hàng.";

    const ordersHtml = sampleOrders.map((o) => `
        <div style="border:1px solid #d9f5f5; border-radius:8px; padding:14px; margin-bottom:10px; background:#ffffff;">
            <div><strong>Mã đơn: ${o.code}</strong> · Ngày đặt: ${o.date} · Trạng thái: <strong>${o.status}</strong></div>
            <div>Sản phẩm: ${o.items}</div>
            <div>Tổng tiền: <strong>${formatVND(o.total)}</strong> · Địa chỉ: ${o.address}</div>
        </div>
    `).join("");

    dynamicView.innerHTML = ordersHtml;
}

function showSupportView(supportKey) {
    setActiveNavButton(supportBtn);
    const info = supportInfo[supportKey];
    if (!info) return;
    sectionTitle.textContent = info.title;
    sectionDesc.textContent = info.desc;
    dynamicView.innerHTML = `<p>Thông tin chi tiết cho mục <strong>${info.title}</strong> trên Yayo.</p>`;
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
        currentLang = li.dataset.lang || "vi";
        if (currentFlag && li.dataset.flag) currentFlag.src = li.dataset.flag;
        if (currentLangEl && li.dataset.text) currentLangEl.textContent = li.dataset.text;
        if (searchInput) {
            searchInput.placeholder = currentLang === "en"
                ? "Search products on Yayo..."
                : "Tìm kiếm sản phẩm trên Yayo...";
        }
        closeAllMenus();
    });
});

searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    runSearchView(searchInput?.value || "");
});

cartBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    renderCartView();
});

accountBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    setActiveNavButton(null);
    sectionTitle.textContent = "Tài khoản";
    sectionDesc.textContent = "Quản lý thông tin cá nhân, địa chỉ giao hàng và đơn hàng của bạn trên Yayo.";
    dynamicView.innerHTML = "<p>Khách hàng đang xem khu vực tài khoản Yayo.</p>";
});

document.addEventListener("click", () => {
    closeAllMenus();
});

showTodayDeals();