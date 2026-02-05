let attemps = 0;
let libraries = ["Toán", "Văn", "Anh"];
let password;
let user;
let isCorrect = false;
let newBooks;

do {
  user = prompt(`Nhập tên tài khoản`);
  password = prompt(` Nhập mật khẩu`);
  if (!user || user !== `admin` || !password || password !== `12345`) {
    alert(`Sai mật khẩu hoặc tên tài khoản`);

    attemps++;
  } else {
    isCorrect = true;
    alert(`Bạn đã đăng nhập thành công`);
    break;
  }
} while (attemps < 3);

if (isCorrect == false) alert(`Bạn đã khê`);
else {
  let choice;

  do {
    choice = Number(
      prompt(`
1. Nhập thêm lô sách mới.
2. Hiển thị danh sách sách.
3. Tìm kiếm sách.
4. Cập nhật tên sách.
5. Đảo ngược thứ tự kệ sách.
6. Nhập kho từ nguồn khác.
7. Thoát chương trình.
 `),
    );
    switch (choice) {
      case 1:
        newBooks = prompt(`Nhập tên sách vào cách  nhau bởi dấu phẩy`);
        let arr = newBooks.split(",").map((b) => b.trim()); //Em thề là em không dùng AI
        libraries.push(...arr);
        console.log(`Số lượng khách đã được thêm vào kho: ${libraries.length}`);
        break;
      case 2:
        console.log(`Danh sách:`);
        let stt = 0;
        for (const element of libraries) {
          stt++;
          console.log(`${stt}. ${element}`);
        }
        break;
      case 3:
        let findBooks = prompt(`Nhập tên sách muốn kiểm tra`).toLowerCase();
        let index = -1;

        for (let i = 0; i < libraries.length; i++) {
          if (libraries[i].toLowerCase() === findBooks) {
            index = i;
            break;
          }
        }
        if (index !== -1)
          console.log(`${libraries[index]} nằm ở vị trí: ${index}`);
        else alert(`Không tìm thấy sách`);
        break;
      case 4:
        let updateBook = prompt(`Nhập tên sách muốn cập nhâp`).toLowerCase();
        let deptrai = -1;
        for (let i = 0; i < libraries.length; i++) {
          if (libraries[i].toLowerCase() === updateBook) {
            deptrai = i;
            break;
          }
        }
        if (deptrai !== -1) {
          alert(`Tìm thây sách`);
          let newName = prompt(`Nhập tên sách mới`);
          libraries[deptrai] = newName;
        } else alert(`Không tìm thấy sách`);
        break;
      case 5:
        libraries.reverse();
        console.log(`Danh sách sau khi đã in`);
        for (let i = 0; i < libraries.length; i++) {
          console.log(`${i + 1}. ${libraries[i]}`);
        }
        break;
      case 6:
        let newLibrary = ["Sách Kỹ Năng", "Truyện Tranh"];
        libraries = libraries.concat(newLibrary);
        alert(`Gộp thành công`);
        break;
      case 7:
        alert(`Tạm biệt cậu bé`);
        break;
      default:
        alert(`Nhầm menu`);
    }
  } while (choice != 7);
}
