// const numbers = [1, 2, 3, 4, 5, 6, 7, 8]
// const users = [
//     {
//         id: 1,
//         name: 'Brad Pette',
//         isMarried: true,
//     },
//     {
//         id: 2,
//         name: 'Diana Moore',
//         isMarried: false,
//     },
//         {
//         id: 3,
//         name: 'Ossy Osborn',
//         isMarried: true,
//     },
//         {
//         id: 4,
//         name: 'Rayan Gosling',
//         isMarried: false,
//     },
// ];

// const oddNumbers = numbers.filter(num => num % 2 !== 0) // [1, 3, 5, 7]
// const evenNumbers = numbers.filter(num => num % 2 === 0) // [2, 4, 6, 8]
// console.log(oddNumbers)
// console.log(evenNumbers)


// const marriedUsers = users.filter(user => user.isMarried);
// console.log(marriedUsers);



const names = ['Mikhail', 'Ivan', 'Albert', 'John', 'Ian', 'Petr', 'Alexandr', 'Oleg', 'Jaroslav', 'Vsevolod'];

const shortNames = names.filter(short => {
    if(short.length <= 5){
        return short;
    }
} );

console.log(shortNames);



const products = [
    {
        id: 1,
        name: 'Intro to JavaScript',
        category: 'books',
        price: 150,
    },
    {
        id: 2,
        name: 'Intro to CSS',
        category: 'books',
        price: 120,
    },
    {
        id: 3,
        name: 'Deep dive into JavaScript',
        category: 'books',
        price: 350,
    },
    {
        id: 4,
        name: 'Intro to PHP',
        category: 'books',
        price: 250,
    },
    {
        id: 5,
        name: 'Deep dive into PHP',
        category: 'books',
        price: 350,
    },
];

const cheapProducts = products.filter(NewPrice => NewPrice.price < 300);
console.log(cheapProducts);

const developers = [
    {
        id: 1,
        fullName: 'Ivan Ivanov',
        skills: ['HTML', 'CSS', 'Git', 'Gulp', 'Pug']
    },
    {
        id: 2,
        fullName: 'Petr Petrov',
        skills: ['HTML', 'CSS', 'Git', 'JavaScript', 'npm']
    },
    {
        id: 3,
        fullName: 'Ian Melnikov',
        skills: ['HTML', 'CSS', 'Git', 'JavaScript', 'TypeScript']
    },
    {
        id: 4,
        fullName: 'Antonio Banderas',
        skills: ['HTML', 'CSS', 'Git', 'JavaScript', 'TypeScript', 'React']
    },
];


const tsDevelopers = developers.filter(name => name.skills = 'TypeScript');
console.log(tsDevelopers)