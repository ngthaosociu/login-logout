const lastNames = [
    "Nguyễn", "Trần", "Lê", "Phạm", "Hoàng",
    "Vũ", "Võ", "Đặng", "Bùi", "Đỗ",
    "Hồ", "Ngô", "Dương", "Lý", "Phan"
];

const middleNames = [
    "Văn", "Minh", "Ngọc", "Thanh", "Hoàng",
    "Quốc", "Gia", "Đức", "Thành", "Anh",
    "Thùy", "Khánh", "Phương", "Bảo", "Nhật"
];

const firstNames = [
    "An", "Anh", "Nam", "Huy", "Linh",
    "Thảo", "Mai", "Khang", "Phúc", "Tuấn",
    "Quân", "Kiệt", "Vy", "Trang", "Hương",
    "Long", "Tùng", "Hà", "Ngân", "Duy",
    "Đạt", "My", "Nhi", "Hùng", "Trâm",
    "Yến", "Châu", "Tâm", "Hải", "Phong"
];

const totalAccount = 100;
const totalAdmin = 6;
const totalManager = 20;

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function randomId(array) {
    const index = Math.floor(Math.random() * array.length);
    const id = array[index];

    array.splice(index, 1);

    a=a+1;

    return id;
}

function randomFullName() {
    let fullName;

    if (Math.random() < 0.5) {
        fullName = `${randomItem(lastNames)} ${randomItem(middleNames)} ${randomItem(firstNames)}`;
    } else {
        fullName = `${randomItem(lastNames)} ${randomItem(middleNames)} ${randomItem(middleNames)} ${randomItem(firstNames)}`;
    }

    return fullName;
}

var a = 0;

function createAccounts() {
    const adminIds = [1];
    const managerIds = [];

    const availableIds = Array.from(
        { length: totalAccount - 1 },
        (_, index) => index + 2
    );

    for (let i = 1; i < totalAdmin; i++) {
        adminIds.push(randomId(availableIds));
    }

    for (let i = 0; i < totalManager; i++) {
        managerIds.push(randomId(availableIds));
    }

    const accounts = Array.from({ length: totalAccount }, (_, index) => {
        const id = index + 1;

        if (id === 1) {
            return {
                id: 1,
                username: "admin",
                fullName: "Nguyễn Văn An",
                password: "admin123",
                role: "Admin"
            };
        }

        let role = "User";
        let username = `user${id}`;
        let password = `user${id}123`;

        if (adminIds.includes(id)) {
            role = "Admin";
            username = `admin${id}`;
            password = `admin${id}123`;
        } else if (managerIds.includes(id)) {
            role = "Manager";
            username = `manager${id}`;
            password = `manager${id}123`;
        }

        return {
            id: id,
            username: username,
            fullName: randomFullName(),
            password: password,
            role: role
        };
    });

    alert("Da chay "+a);

    return accounts;
}

let accounts;

const savedAccounts = localStorage.getItem("accounts");

if (savedAccounts) {
    accounts = JSON.parse(savedAccounts);
} else {
    accounts = createAccounts();
    localStorage.setItem("accounts", JSON.stringify(accounts));
}

export default accounts;