document.addEventListener('DOMContentLoaded', function () {
    var services = [
        {
            title: "Shipping all over the world",
            text: "We deliver our streetwear to customers around the globe. Wherever you are, our gear arrives right at your doorstep. So dont worry if you are not near us.",
            img: "assets/images/service-01.jpg"
        },
        {
            title: "Custom Design Requests",
            text: "Work with our team to create unique pieces tailored to your vision. From special prints to exclusive colorways, we make your ideas wearable.",
            img: "assets/images/service-02.jpg"
        },
        {
            title: "Exclusive Drops & Preorders",
            text: "Get early access to limited-edition releases before they sell out. Join our preorder list and secure your style ahead of the crowd.",
            img: "assets/images/service-03.jpg"
        }
    ];
    var container = document.querySelector('.our-services .container .row');
    for (var i = 0; i < services.length; i++) {
        var service = services[i];

        var col = document.createElement('div');
        col.className = 'col-lg-4';

        var serviceItem = document.createElement('div');
        serviceItem.className = 'service-item';

        var h4 = document.createElement('h4');
        h4.textContent = service.title;

        var p = document.createElement('p');
        p.id = 'serviceP' + (i+1);
        p.textContent = service.text;
        p.style.display = 'none'; 

        var button = document.createElement('input');
        button.type = 'button';
        button.id = 'toggleButton' + (i+1);
        button.value = 'View more';
        button.className = 'mb-4';

        var img = document.createElement('img');
        img.src = service.img;
        img.alt = service.title;

        serviceItem.appendChild(h4);
        serviceItem.appendChild(p);
        serviceItem.appendChild(button);
        serviceItem.appendChild(img);
        col.appendChild(serviceItem);
        container.appendChild(col);
    }
});
