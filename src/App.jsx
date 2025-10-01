import React from "react";

function App() {
  // Dữ liệu mẫu cho sản phẩm (có thể thay bằng API sau)
  const products = [
    { id: 1, name: "Áo thun trắng", price: 150000, image: "https://via.https://media.loveitopcdn.com/853/thumb/ao-thun-dui-nam-coc-tay-trang-m2.png.com/150" },
    { id: 2, name: "Quần jeans xanh", price: 300000, image: "https://via.placeholdehttps://js0fpsb45jobj.vcdn.cloud/storage/upload/media/tin-tuc-onpage/cach-lam-rach-quan-jean/quan-jean-rach.jpgr.com/150" },
    { id: 3, name: "Giày thể thao", price: 500000, image: "data:image/jpeg;base64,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" },
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <header style={{ backgroundColor: "#282c34", color: "white", padding: "20px", textAlign: "center" }}>
        <h1>Cửa hàng ABC</h1>
      </header>

      {/* Main content - Danh sách sản phẩm */}
      <main style={{ padding: "20px", display: "flex", flexWrap: "wrap", justifyContent: "space-around" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "5px",
              width: "300px",
              margin: "10px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <img src={product.image} alt={product.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
            <h3 style={{ margin: "10px 0" }}>{product.name}</h3>
            <p style={{ color: "#e91e63", fontWeight: "bold" }}>{product.price.toLocaleString("vi-VN")} VNĐ</p>
            <button
              style={{
                backgroundColor: "#4CAF50",
                color: "white",
                padding: "10px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => alert(`Đã thêm ${product.name} vào giỏ hàng!`)}
            >
              Thêm vào giỏ hàng
            </button>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: "#f4f4f4", padding: "10px", textAlign: "center", marginTop: "20px" }}>
        <p>&copy; 2025 Cửa hàng ABC. Tất cả quyền được bảo lưu.</p>
      </footer>
    </div>
  );
}

export default App;