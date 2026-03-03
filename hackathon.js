let students = [
    { id: 1, name: `Nguyễn Hoàng lan`, math: 4,  literature: 3, english: 2, avenger: 3},
    { id: 2, name: `Nguyễn Hoàng lân`, math: 0,  literature: 0, english: 0, avenger: 0},
    { id: 3, name: `Nguyễn Hoàng liên`, math: 10, literature: 10, english: 7, avenger: 9},
    { id: 4, name: `Nguyễn Hoàng linh`, math: 3, literature: 6, english: 3, avenger: 4},
    { id: 5, name: `Nguyễn Thị Kim Oanh`, math: 10,  literature: 10, english: 10, avenger: 10},
];
// cây 1
// Thêm sinh viên:
// Kiểm tra xem ID của sinh viên đã tồn tại trong danh sách chưa:
// Thông báo lỗi: "ID đã tồn tại, vui lòng chọn ID khác." nếu ID đã tồn tại.
// Kiểm tra tính hợp lệ của điểm số:
// Thông báo lỗi: "Điểm các môn phải là số từ 0 đến 10." nếu nhập điểm < 0 hoặc > 10 hoặc không phải số.
// Tính điểm trung bình của sinh viên:
// Điểm trung bình của sinh viên được tính tự động khi nhập xong điểm số
// Kiểm tra tính hợp lệ của tên:
// Thông báo lỗi: "Tên sinh viên không được để trống." nếu tên rỗng.
// Nếu tất cả các điều kiện trên hợp lệ, sinh viên sẽ được thêm vào danh sách.
// Thông báo thành công: "Đã thêm sinh viên: <tên sinh viên>"


let addStudent = (students) => {
    while(true){
        let id = prompt(`Nhap id can kiem tra: `);
        if(id === null || id === undefined || isNaN(id)){
            alert(`id không hợp lệ`);
        }else{
            break;
        }
    }
    
    let checked = students.find((stu) => {
        return stu.id === id;
    });

    if (checked.length() !== 0){
        alert(`ID đã tồn tại, vui lòng chọn ID khác`);
    }

    let score = +prompt(`Nhập điểm cần kiểm tra: `);
    if(score )




        //let newStudent = {id, namt, math, literature, english, };
       // students.push(newStudent);
}

// cây 2

// Xóa sinh viên: 
// Kiểm tra mã sinh viên có tồn tại trong danh sách:
// Nếu không tồn tại hiển thị thông báo: “Mã sinh viên không tồn tại”.
// Nếu tồn tại, yêu cầu xác nhận người dùng có chắc chắn muốn xóa sinh viên đó hay không?
// Nếu đồng ý: xóa sinh viên ra khỏi danh sách và hiển thị “Xóa sinh viên thành công!”
// Nếu không đồng ý: sinh viên không bị xóa khỏi danh sách.

let removeStudent = (students) => {
     while(true){
        let id = prompt(`Nhap id can kiem tra: `);
        if(id === null || id === undefined || isNaN(id)){
            alert(`id không hợp lệ`);
        }else{
            break;
        }
    }
    
    let checked = students.find((stu) => {
        return stu.id === id;
    });

    if(checked.length() !== 0){
        alert(`Bạn có muốn xóa sinh viên có id: ${id} không? (đồng ý/không đồng ý)`);
       let confirmed = prompt().toLowerCase();
       let index = students.findIndex((stu) => {
        return stu.id === id;
       })
        if(confirmed === "đồng ý"){
            students.splice(index, 1);
            alert(`Đã xóa sinh viên thành công`);
        }else if(confirmed === " không đồng ý"){
            alert('Đã hoàn tác thao tác xóa');
        }
    }else{
        alert(`Mã sinh viên không tồn tại`)
    }

}
// cây 3
let displayStudent = (students) => {
    let output = `Danh sách sinh viên:\n`;
    students.forEach((stu) => {
    let listStudent = `ID: ${stu.id} | Điểm Toán: ${stu.math} | Điểm Văn: ${stu. literature} | Điểm Tiếng Anh: ${stu.english} | Điểm Trung Bình: ${stu.avenger}`;
        output += listStudent + `\n`;
    });
    alert(output);
};

// cây 4
// Cập nhật thông tin sinh viên:
// Kiểm tra mã sinh viên có tồn tại hay không?
// Nếu không tồn tại: hiển thị thông báo “Mã sinh viên không tồn tại!”.
// Nếu tồn tại: Kiểm tra tính hợp lệ của tên mới: yêu cầu nhập lại tên sinh viên. Nếu tên sinh viên bị trống, hiển thị thông báo lỗi.
// Kiểm tra tính hợp lệ của điểm mới: Yêu cầu nhập lại điểm Toán, Văn, Anh. Nếu điểm không thuộc khoảng 0-10, hiển thị thông báo 
let updateStudentInfo = (students) => {
    while(true){
        let id = prompt(`Nhap id can kiem tra: `);
        if(id === null || id === undefined || isNaN(id)){
            alert(`id không hợp lệ`);
        }else{
            break;
        }
    }
    
    let checked = students.find((stu) => {
        return stu.id === id;
    });

    if(checked.length() === 0){
        alert(`Mã sinh viên không tồn tại!`);
    }else{
        let name;
        while(true){
             name  = prompt(`Nhập lại tên sinh viên`);
            if(name === "" || name === undefined || name === null){
                alert(`Không được để trống tên!`);
            }else{
                break;
            }
        }
        let math;
        while(true){
             math  = +prompt(`Nhập lại tên sinh viên`);
            if(typeof(math) !== Number || (math > 10 && math < 0)){
                alert(`Điểm phải nằm trong khoảng 0 - 10 !`);
            }else{
                break;
            }
        }
        let literature;
        while(true){
             literature  = +prompt(`Nhập lại tên sinh viên`);
            if(typeof(literature) !== Number || (literature > 10 && literature < 0)){
                alert(`Điểm phải nằm trong khoảng 0 - 10 !`);
            }else{
                break;
            }
        }
        let english;
        while(true){
             math  = +prompt(`Nhập lại tên sinh viên`);
            if(typeof(english) !== Number || (english > 10 && english < 0)){
                alert(`Điểm phải nằm trong khoảng 0 - 10 !`);
            }else{
                break;
            }
        }

        stu.name = name;
        stu.math = math;
        stu.literature = literature;
        stu.english = english;
        alert(`Đã cập nhật sinh viên: ${name}`);
    }
};

// cây 5
// Tìm sinh viên:
// Cho phép tìm kiếm sinh viên trong danh sách dựa theo tên hoặc mã sinh viên.
// Tìm theo tên:
// Nếu tên không tồn tại: hiển thị thông báo.
// Nếu tên tồn tại: hiển thị tất cả sinh viên có tên trùng hoặc chứa từ khóa nhập vào.
// Tìm theo mã sinh viên:
// Nếu mã sinh viên không tồn tại: hiển thị thông báo.
// Nếu mã sinh viên tồn tại: hiển thị chính xác sinh viên có mã đó.
let searchStudentByNameOrID = (students) =>{
    let search = prompt(`Bạn muốn tìm kiếm theo phương thức nào? (tên/ID)`).toLowerCase();
    if(search === "tên"){
        let name;
        while(true){
             name = prompt(`Nhập tên cần tìm: `);
            if(name === "" || name === undefined || name === null){
                alert(`Tên không hợp lệ`);
            }else{
                break;
            }
        }

        let searchByName = students.filter((stu) => {
            return stu.name.toLowerCase() === name;
        })
        if(searchByName === undefined){
            alert(`sinh viên tên ${name} không tồn tại`);
        }else{
            displayStudent(searchByName);
        }
    }else if(search === "ID"){
        let id;
        while(true){
              id = +prompt(`Nhập tên cần tìm: `);
            if(isNaN(id) || id === undefined || id === null){
                alert(`ID không hợp lệ`);
            }else{
                break;
            }
        }

        let searchById = students.find((stu) => {
            return stu.id === id;
        })
        if (searchById === undefined) {
            alert(`Không tồn tại sinh viên id: ${id}`);
        }else{
            displayStudent(searchById);
        }
    }else{
        alert(`Phương thức không hợp lệ!`);
    }
} 
// cây 6

let filetByGoodScore = (students) => {
    let filtered = students.filter((stu) => {
       return stu.avenger >= 8;
    })
    return filtered;
}
let filerStudentByNormalScore = (students) => {
    let filtered = students.filter((stu) => {
       return stu.avenger >= 6.5 && stu.avenger < 8;
    })
    return filtered;
}
let filerStudentByUglyScore = (students) => {
    let filtered = students.filter((stu) => {
       return stu.avenger < 6.5;
    })
    return filtered;
}

let isGoodStudent = () =>{
   let isGood = prompt(`Nhập loại học lực cần lọc (Giỏi/Khá/Trung bình): `).toLowerCase();
   if(isGood === "giỏi"){
        displayStudent(filerStudentByGoodScore(students));
   }else if(hocLuc === "khá"){
        displayStudent(filerStudentByNormalScore(students));
   }else if(hocLuc === "trung bình"){
        displayStudent(filerStudentByUglyScore(students));
   }else alert(`Học lực khong hợp lệ!`);

}

//cây 7
// Tính điểm trung bình của cả lớp:
// Tính điểm trung bình cộng của tất cả sinh viên trong lớp.
// Hiển thị thông báo: “Điểm trung bình của cả lớp là: <điểm số>”.

let avengerOfClass = (students) => {
    let total = students.reduce((acc, stu) => {
        return acc + stu.avenger;
    }, 0)
    let totalAvenger = total / students.length();
    alert(`Điểm trung bình của cả lớp là: ${totalAvenger}`);
}
//cây 8
// Sắp xếp sinh viên theo điểm trung bình:
// Tăng dần : hiển thị danh sách sinh viên có ĐTB từ thấp đến cao.
// Giảm dần: hiển thị danh sách sinh viên có ĐTB từ cao đến thấp.

let sortStudentByAvenger = (students) => {
    let sorted1 = students.sort((avenger1, avenger2) => {
        return avenger1.avenger - avenger2.avenger;
    });

    let sorted2 = students.sort((avenger1, avenger2) => {
        return avenger2.avenger - avenger1.avenger;
    });
    
    console.log(`Danh sách sinh viên sắp xếp theo điểm trung bình tăng dần:\n`);
    console.table(sorted1);
    console.log(`Danh sách sinh viên sắp xếp theo điểm trung bình giảm dần:\n`);
    console.table(sorted2);

}
while(true){
    let choice = +prompt(`
        ==== ứng dụng quản lý điểm thi====
        1. Thêm sinh viên
        2. Xóa sinh viên
        3. Hiển thị danh sách sinh viên
        4. Cập nhật thông tin sinh viên
        5. Tìm kiếm sinh viên qua tên hoặc ID
        6. Phân loại học lực
        7. Tính điểm trung bình cả lớp
        8. Sắp xếp sinh viên theo điểm trung bình
        9.
        `);
    switch (choice) {
        case 1:
            
            break;
        case 2:
            removeStudent(students);
            break;
        case 3:
            displayStudent(students);
            break;
    
        case 4:
            updateStudentInfo(students);
            break;
        case 5:
            searchStudentByNameOrID(students);
            break;
        case 6:
            isGoodStudent();
            break;
        case 7:
            avengerOfClass(students);
            break;
        case 8:
            sortStudentByAvenger(students);
            break;
        default:
            alert(`Lựa chọn không hợp lệ`);
            break;
    }
}







