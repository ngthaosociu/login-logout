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
const totalAdmin = 5;
const totalManager = 20;

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function randomId() {
    return Math.floor(Math.random() * totalAccount) + 1;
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

function createAccounts() {
    const adminIds = [1];
    const managerIds = [];

    while (adminIds.length < totalAdmin) {
        const id = randomId();

        if (!adminIds.includes(id)) {
            adminIds.push(id);
        }
    }

    while (managerIds.length < totalManager) {
        const id = randomId();

        if (!adminIds.includes(id) && !managerIds.includes(id)) {
            managerIds.push(id);
        }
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