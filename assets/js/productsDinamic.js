document.addEventListener('DOMContentLoaded', function () {

    //dinamicko ispisivanje sadrzaja
    const products = [
        { img: "assets/images/men-01.jpg", title: "Classic Spring", price: "$120.00" },
        { img: "assets/images/men-02.jpg", title: "Air Force 1 X", price: "$90.00" },
        { img: "assets/images/men-03.jpg", title: "Love Nana ‘20", price: "$150.00" },
        { img: "assets/images/women-01.jpg", title: "New Green Jacket", price: "$75.00" },
        { img: "assets/images/women-02.jpg", title: "Classic Dress", price: "$45.00" },
        { img: "assets/images/women-03.jpg", title: "Spring Collection", price: "$130.00" },
        { img: "assets/images/kid-01.jpg", title: "School Collection", price: "$80.00" },
        { img: "assets/images/kid-02.jpg", title: "Summer Cap", price: "$12.00" },
        { img: "assets/images/kid-03.jpg", title: "Classic Kid", price: "$30.00" },
    ];

    const row = document.getElementById('product-row');

    products.forEach(function(product) {
        const col = document.createElement('div');
        col.className = 'col-lg-4';

        const item = document.createElement('div');
        item.className = 'item';

        const thumb = document.createElement('div');
        thumb.className = 'thumb';

        const hContent = document.createElement('div');
        hContent.className = 'hover-content';

        const ulHover = document.createElement('ul');
        ['fa-eye', 'fa-star', 'fa-shopping-cart'].forEach(function(iconClass) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = '#';
            const i = document.createElement('i');
            i.className = 'fa ' + iconClass;
            a.appendChild(i);
            li.appendChild(a);
            ulHover.appendChild(li);
        });

        hContent.appendChild(ulHover);

        const img = document.createElement('img');
        img.src = product.img;
        img.alt = product.title;

        thumb.appendChild(hContent);
        thumb.appendChild(img);

        const dContent = document.createElement('div');
        dContent.className = 'down-content';

        const h4 = document.createElement('h4');
        h4.textContent = product.title;

        const span = document.createElement('span');
        span.textContent = product.price;

        const ulStars = document.createElement('ul');
        ulStars.className = 'stars';
        for (let i = 0; i < 5; i++) {
            const li = document.createElement('li');
            const star = document.createElement('i');
            star.className = 'fa fa-star';
            li.appendChild(star);
            ulStars.appendChild(li);
        }

        dContent.appendChild(h4);
        dContent.appendChild(span);
        dContent.appendChild(ulStars);

        item.appendChild(thumb);
        item.appendChild(dContent);
        col.appendChild(item);
        row.appendChild(col);
    });


    
});







