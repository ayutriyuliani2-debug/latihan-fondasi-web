"use strict";
// Fungsi untuk mengelompokkan user
function groupByAge(users) {
    const adult = users.filter(user => user.age >= 18);
    const minor = users.filter(user => user.age < 18);
    return {
        adult: adult,
        minor: minor
    };
}
// Contoh penggunaan groupByAge
const userData = [
    { id: 1, name: "Ani", age: 20 },
    { id: 2, name: "Budi", age: 16 },
    { id: 3, name: "Citra", age: 22 },
    { id: 4, name: "Doni", age: 17 },
    { id: 5, name: "Eka", age: 25 }
];
const groupedUsers = groupByAge(userData);
console.log("User dewasa:", groupedUsers.adult);
console.log("User di bawah umur:", groupedUsers.minor);
// Mengambil data dari API
async function getUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    // Memeriksa apakah permintaan berhasil
    if (!res.ok) {
        throw new Error("Gagal mengambil data API");
    }
    // Mengubah respons menjadi data bertipe ApiUser
    const data = await res.json();
    return data;
}
// Menjalankan fungsi Fetch API
async function main() {
    try {
        const apiUsers = await getUsers();
        console.log("Data dari API:", apiUsers);
    }
    catch (error) {
        console.error("Terjadi kesalahan:", error);
    }
}
main();
