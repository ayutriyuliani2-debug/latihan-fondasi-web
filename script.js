
// Data user
const users = [
    { id: 1, name: "Ani", age: 20 },
    { id: 2, name: "Budi", age: 16 },
    { id: 3, name: "Citra", age: 22 },
    { id: 4, name: "Doni", age: 17 },
    { id: 5, name: "Eka", age: 25 }
];

// A. Mencari nama semua user dewasa
const adultUsers = users.filter(user => user.age >= 18);

const adultNames = adultUsers.map(user => user.name);

console.log("Nama user dewasa:", adultNames);

// Menampilkan nama user dewasa ke halaman
const adultList = document.getElementById("adultNames");

adultNames.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    adultList.appendChild(li);
});

// B. Menghitung rata-rata umur
const totalAge = users.reduce((total, user) => {
    return total + user.age;
}, 0);

const averageAge = totalAge / users.length;

console.log("Rata-rata umur:", averageAge);

document.getElementById("averageAge").textContent =
    averageAge.toFixed(1) + " tahun";

// C. Mencari user dengan ID 3
const userThree = users.find(user => user.id === 3);

console.log("User dengan ID 3:", userThree);

document.getElementById("userThree").textContent =
    userThree.name + ", umur " + userThree.age + " tahun";
