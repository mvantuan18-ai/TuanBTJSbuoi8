const thuVien = {
  danhSachSach: [],
    themSach(tieuDe, tacGia, namXuatBan) {
    const sachMoi = {
      tieuDe: tieuDe,
      tacGia: tacGia,
      namXuatBan: namXuatBan,
      daMuon: false
    };
    this.danhSachSach.push(sachMoi);
    console.log(`Đã thêm sách "${tieuDe}" vào thư viện.`);
  },

  timSach(tieuDe) {
    for (const sach of this.danhSachSach) {
      if (sach.tieuDe.toLowerCase() === tieuDe.toLowerCase()) {
        return sach;
      }
    }
    return null;
  },

  muonSach(tieuDe) {
    const sach = this.timSach(tieuDe);
    if (sach) {
      if (!sach.daMuon) {
        sach.daMuon = true;
        console.log(`Bạn đã mượn sách "${sach.tieuDe}" thành công.`);
      } else {
        console.log(`Sách "${sach.tieuDe}" đã được mượn trước đó.`);
      }
    } else {
      console.log(`Không tìm thấy sách có tiêu đề "${tieuDe}".`);
    }
  }
};
thuVien.themSach("Lập Trình JavaScript", "Mai Văn Tuấn", 2024);
thuVien.themSach("Học HTML", "Trần Thị Quỳnh", 2023);
thuVien.themSach("Python Cơ Bản", "Lê Văn Dũng", 2022);

thuVien.muonSach("Lập Trình JavaScript");
thuVien.muonSach("Lập Trình JavaScript");
thuVien.muonSach("Python Cơ Bản");
console.log(thuVien.danhSachSach);