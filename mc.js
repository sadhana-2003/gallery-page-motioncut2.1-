let gallery = [{
        img: "https://www.w3schools.com/html/mov_bbb.mp4",
        id: 3
    },
    {
        img: "https://m.media-amazon.com/images/I/61AQALyzJ-L.jpg",
        id: 1
    },
    {
        img: "https://m.media-amazon.com/images/I/51Sxd9J0SPL._SX300_SY300_QL70_FMwebp_.jpg",
        id: 1
    },
    {
        img: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        id: 3
    },
    {
        img: "https://cdn.theatlantic.com/thumbor/nm4K7XGDAohn-6CEzL6SwEuKU_w=/1200x771/media/img/photo/2025/02/winners-2025-world-nature-photograp/a01_BM_B_Feledichuk/original.jpg",
        id: 2
    },
    {
        img: "https://media.w3.org/2010/05/sintel/trailer.mp4",
        id: 3
    },
    {
        img: "https://m.media-amazon.com/images/I/51kaOVFnjuL._SY300_SX300_QL70_FMwebp_.jpg",
        id: 1
    },
    {
        img: "https://i.insider.com/5bf29fe948eb1262ae77eaa2?width=800&format=jpeg&auto=webp",
        id: 2
    },
    {
        img: "https://m.media-amazon.com/images/I/61GRm2o67wL._SX300_SY300_QL70_FMwebp_.jpg",
        id: 1
    },
    {
        img: "https://media.w3.org/2010/05/bunny/movie.mp4",
        id: 3
    },
    {
        img: "https://i.insider.com/5bf2a31948eb126359388bb3?width=800&format=jpeg&auto=webp",
        id: 2
    },
    {
        img: "https://m.media-amazon.com/images/I/6124XHaiQiL._SX300_SY300_QL70_FMwebp_.jpg",
        id: 1
    },
    {
        img: "https://i.insider.com/5d5e9cbc6f24eb17740d3325?width=800&format=jpeg&auto=webp",
        id: 2
    },
    {
        img: "https://media.w3.org/2010/05/video/movie_300.mp4",
        id: 3
    },
    {
        img: "https://i.insider.com/5bf2a2d548eb12634a4bd112?width=800&format=jpeg&auto=webp",
        id: 2
    }
];

document.getElementById("link").onclick = function() {
    window.open("https://unsplash.com/");
};

let gal = document.getElementById("gallery");

for (let i of gallery) {
    if (i.id > 2) {
        let video = document.createElement("video");
        video.setAttribute("src", i.img);
        video.controls = true;
        video.style.width = "20vw";
        video.style.height = "20vh";
        video.style.marginBottom = "0";
        gal.appendChild(video);

        let source = document.createElement("source");
        source.setAttribute("src", i.img);
        video.appendChild(source);
    } else {
        let image = document.createElement("img");
        image.setAttribute("src", i.img);
        image.style.width = "23vw";
        image.style.height = "30vh";
        image.style.margin = "5px";
        gal.appendChild(image);
    }
}

let items = document.getElementById("gallery");
let b0 = document.getElementById("b0");
let b1 = document.getElementById("1");
let b2 = document.getElementById("2");
let b3 = document.getElementById("3");
console.log(b1);

b0.addEventListener("click", function() {
    items.textContent = "";
    for (let i of gallery) {
        if (i.id > 2) {
            let video = document.createElement("video");
            video.setAttribute("src", i.img);
            video.controls = true;
            video.style.width = "20vw";
            video.style.height = "20vh";
            video.style.marginBottom = "0";
            gal.appendChild(video);

            let source = document.createElement("source");
            source.setAttribute("src", i.img);
            video.appendChild(source);
        } else {
            let image = document.createElement("img");
            image.setAttribute("src", i.img);
            image.style.width = "23vw";
            image.style.height = "30vh";
            image.style.margin = "5px";
            gal.appendChild(image);
        }
    }
});

b1.addEventListener("click", function() {
    items.textContent = "";
    for (let i of gallery) {
        if (i.id === 1) {
            let image = document.createElement("img");
            image.setAttribute("src", i.img);
            image.style.width = "23vw";
            image.style.height = "30vh";
            image.style.margin = "5px";
            gal.appendChild(image);
        }
    }
});

b2.addEventListener("click", function() {
    items.textContent = "";
    for (let i of gallery) {
        if (i.id === 2) {
            let image = document.createElement("img");
            image.setAttribute("src", i.img);
            image.style.width = "23vw";
            image.style.height = "30vh";
            image.style.margin = "5px";
            gal.appendChild(image);
        }
    }
});

b3.addEventListener("click", function() {
    items.textContent = "";
    for (let i of gallery) {
        if (i.id === 3) {
            let video = document.createElement("video");
            video.setAttribute("src", i.img);
            video.controls = true;
            video.style.width = "20vw";
            video.style.height = "20vh";
            video.style.marginBottom = "0";
            gal.appendChild(video);

            let source = document.createElement("source");
            source.setAttribute("src", i.img);
            video.appendChild(source);
        }
    }
});