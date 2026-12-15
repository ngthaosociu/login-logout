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
const oneDay = 24 * 60 * 60 * 1000;
const totalDays = (endDate - startDate) / oneDay;

function randomAll() {
    const accounts = [
        {
            id: 1,
            username: "admin",
            fullName: "Nguyễn Văn An",
            birthDate: "2000-05-15",
            password: "admin123",
            role: "Admin"
        }
    ];

    let remainingAdmin = totalAdmin - 1;
    let remainingManager = totalManager;

    const nameVariants =
        lastNames.length *
        middleNames.length *
        middleNames.length *
        firstNames.length * 2;

    for (let id = 2; id <= totalAccount; id++) {
        const remaining = totalAccount - id + 1;

        let random = Math.floor(
            Math.random() * remaining * nameVariants * totalDays
        );

        const roleIndex = random % remaining;
        random = Math.floor(random / remaining);

        let role = "User";

        if (roleIndex < remainingAdmin) {
            role = "Admin";
            remainingAdmin--;
        } else if (
            roleIndex < remainingAdmin + remainingManager
        ) {
            role = "Manager";
            remainingManager--;
        }

        const lastName =
            lastNames[random % lastNames.length];

        random = Math.floor(random / lastNames.length);

        const middleName =
            middleNames[random % middleNames.length];

        random = Math.floor(random / middleNames.length);

        const secondMiddleName =
            middleNames[random % middleNames.length];

        random = Math.floor(random / middleNames.length);

        const firstName =
            firstNames[random % firstNames.length];

        random = Math.floor(random / firstNames.length);

        let fullName;

        if (random % 2 === 0) {
            fullName = `${lastName} ${middleName} ${firstName}`;
        } else {
            fullName = `${lastName} ${middleName} ${secondMiddleName} ${firstName}`;
        }

        random = Math.floor(random / 2);

        const birthDate = new Date(
            startDate + random * oneDay
        ).toISOString().slice(0, 10);

        const username = role.toLowerCase() + id;
        const password = username + "123";

        accounts.push({
            id,
            username,
            fullName,
            birthDate,
            password,
            role
        });
    }

    return accounts;
}

let accounts;

const savedAccounts = localStorage.getItem("accounts");

if (savedAccounts) {
    accounts = JSON.parse(savedAccounts);

    accounts.forEach((account) => {
        if (!account.birthDate) {
            if (account.id === 1) {
                account.birthDate = "2000-05-15";
            } else {
                const randomDay = Math.floor(
                    Math.random() * totalDays
                );

                account.birthDate = new Date(
                    startDate + randomDay * oneDay
                ).toISOString().slice(0, 10);
            }
        }
    });

    localStorage.setItem("accounts", JSON.stringify(accounts));

} else {
    accounts = randomAll();

    localStorage.setItem("accounts", JSON.stringify(accounts));
}

export default accounts;