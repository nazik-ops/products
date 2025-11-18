let books = [
    {   
        imgUrl:"https://fantasy-worlds.org/img/full/116/11604.jpg",
        name: '1984',
        writer:'Джордж Оруэлл',
        price: 600,
        title: 'Антиутопия Джорджа Оруэлла'
    },
    {   
        imgUrl:"https://content.img-gorod.ru/pim/products/images/c9/6d/0199eb2d-7b00-71ce-850f-449365a2c96d.jpg",
        name: 'Сияние',
        writer:'Стивен Кинг',
        price: 550,
        title: 'Хоррор от Стивена Кинга'
    },
    {  
        imgUrl:"https://basket-01.wbbasket.ru/vol68/part6891/6891203/images/big/1.webp",
        name: 'Атлант расправил плечи',
        writer:'Айн Ренд',
        price: 900,
        title: 'Философский роман про свободу'
    },
    {
        imgUrl:'https://content.img-gorod.ru/pim/products/images/e9/9b/018fa279-3bbb-7d59-bad3-940d92f5e99b.jpg',
        name: 'Мастер и Маргарита',
        writer:'Михаил Булгаков',
        price: 500,
        title: 'Классика русской литературы'
    },
    {   imgUrl:'https://cdn.litres.ru/pub/c/cover_200/32544665.jpg',
        name: 'Три товарища',
        writer:'Эрих Мария Ремарк',
        price: 480,
        title: 'Роман о дружбе и любви'
    },
     {   
        imgUrl:"https://www.mann-ivanov-ferber.ru/assets/media/book-images4/magiya-utra/Magia_utra-cover3D-800-transp-min.png",
        name: 'Магия утра',
        writer:'Хел Элрод',
        price: 500,
        title: 'Как первый час дня определяет ваш успех'
    },
    {  
        imgUrl:"https://bookhouse.kg/media/galleryphoto/2023/4/ec9b2261-41f0-4f6f-b306-44dea6cc1868.jpg.600x780_q94.jpg",
        name: 'Капитанская дочка',
        writer:'Александр Пушкин',
        price: 900,
        title: 'Исторрия о чести, любви и Пугачёвском бунте'
    },
    {
        imgUrl:'https://www.litres.ru/pub/c/cover/66691848.jpg',
        name: 'Война и мир',
        writer:' Лев Толстой',
        price: 500,
        title: 'Эпопея о судьбах людей во время войны '
    },
    {   imgUrl:'https://cdn.litres.ru/pub/c/cover_415/70313584.jpg',
        name: 'Герой нашего времени',
        writer:'Михаил Лермонтов',
        price: 500,
        title: 'Психологический роман о сложном характере человека'
    }
]
    console.log(books)
    let products=document.getElementById("products")
  const Render=()=>{
     products.innerHTML=''
     books.forEach(book=>{
         let div=document.createElement("div")
        div.className='cards'
        div.innerHTML=`   <div class="html_img">
                <img id="card_img" src="${book.imgUrl}" alt="">
            </div>
            <div class="content">
                <h2 id="title">${ book.name}</h2>
                 <h2 id="title">${ book.writer}</h2>
                <p id="price">${book.price}</p>
                <p id="price">${book.title}</p>
            </div>`
             products.append(div)
     })
    
  }
  Render()