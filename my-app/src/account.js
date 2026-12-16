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

const startDate = Date.UTC(1980, 0, 1);
const endDate = Date.UTC(2009, 0, 1);

const defaultAccounts = [
    {
        id: 1,
        username: "admin",
        fullName: "Nguyễn Văn An",
        birthDate: "2000-05-15",
        password: "admin123",
        role: "Admin"
    },
    {
        id: 2,
        username: "manager",
        fullName: "Trần Minh Huy",
        birthDate: "1995-08-20",
        password: "manager123",
        role: "Manager"
    },
    {
        id: 3,
        username: "user",
        fullName: "Lê Ngọc Mai",
        birthDate: "2002-03-10",
        password: "user123",
        role: "User"
    }
];

function randomName(names) {
    const index = Math.floor(Math.random() * names.length);
    return names[index];
}

function randomFullName() {
    const last = randomName(lastNames);
    let middle = randomName(middleNames);
    const first = randomName(firstNames);

    if (Math.random() < 0.5) {
        middle += " " + randomName(middleNames);
    }

    return `${last} ${middle} ${first}`;
}

function randomBirthDate() {
    const time = startDate + Math.random() * (endDate - startDate);
    return new Date(time).toISOString().slice(0, 10);
}

function createRoles() {
    const totalUser = totalAccount - totalAdmin - totalManager;

    // Ba tài khoản mặc định đã dùng mỗi vai trò một lần.
    return [
        ...Array(totalAdmin - 1).fill("Admin"),
        ...Array(totalManager - 1).fill("Manager"),
        ...Array(totalUser - 1).fill("User")
    ];
}

function randomAll() {
    const accounts = [...defaultAccounts];
    const roles = createRoles();

    for (let id = defaultAccounts.length + 1; id <= totalAccount; id++) {
        // Chọn một vai trò và xóa nó khỏi danh sách còn lại.
        const index = Math.floor(Math.random() * roles.length);
        const role = roles[index];
        roles.splice(index, 1);

        const username = role.toLowerCase() + id;
        accounts.push({
            id,
            username,
            fullName: randomFullName(),
            birthDate: randomBirthDate(),
            password: username + "123",
            role
        });
    }

    return accounts;
}

let accounts;

const savedAccounts = localStorage.getItem("accounts");

if (savedAccounts) {
    accounts = JSON.parse(savedAccounts);

    // Đổi vai trò trong dữ liệu mẫu cũ để giữ nguyên số lượng từng nhóm.
    defaultAccounts.forEach((item, index) => {
        const old = accounts[index];
        if (old && old.role !== item.role) {
            const other = accounts.find((account, i) =>
                i > index && account.role === item.role
            );
            if (other) {
                other.role = old.role;
                other.username = other.role.toLowerCase() + other.id;
                other.password = other.username + "123";
            }
        }
        accounts[index] = item;
    });

    accounts.forEach((account) => {
        if (!account.birthDate) {
            account.birthDate = randomBirthDate();
        }
    });
} else {
    accounts = randomAll();
}

localStorage.setItem("accounts", JSON.stringify(accounts));
export default accounts;
