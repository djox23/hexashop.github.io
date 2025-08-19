document.addEventListener('DOMContentLoaded', function() {
    var teamMembers = [
        {
            name: "Sofia Martinez",
            role: "Product Caretaker",
            img: "assets/images/team-member-01.jpg"
        },
        {
            name: "David Johnson",
            role: "Production Menager",
            img: "assets/images/team-member-02.jpg"
        },
        {
            name: "Arthur Frey",
            role: "CEO",
            img: "assets/images/team-member-03.jpg"
        }
    ];

    var container = document.querySelector('.our-team .container .row');

    for (var i = 0; i < teamMembers.length; i++) {
        var member = teamMembers[i];

        var col = document.createElement('div');
        col.className = 'col-lg-4';

        var teamItem = document.createElement('div');
        teamItem.className = 'team-item';

        var thumb = document.createElement('div');
        thumb.className = 'thumb';

        var hoverEffect = document.createElement('div');
        hoverEffect.className = 'hover-effect';

        var innerContent = document.createElement('div');
        innerContent.className = 'inner-content';

        var ul = document.createElement('ul');
        var socialIcons = ['facebook', 'twitter', 'linkedin', 'instagram'];
        var networks = ['https://www.facebook.com/','https://x.com/','https://www.linkedin.com/','https://www.instagram.com']


        for (var j = 0; j < socialIcons.length; j++) {
            var li = document.createElement('li');
            var a = document.createElement('a');
            a.href = networks[j];

            var iTag = document.createElement('i');
            iTag.className = 'fa fa-' + socialIcons[j];

            a.appendChild(iTag);
            li.appendChild(a);
            ul.appendChild(li);
        }

        innerContent.appendChild(ul);
        hoverEffect.appendChild(innerContent);
        thumb.appendChild(hoverEffect);

        var img = document.createElement('img');
        img.src = member.img;
        img.alt = member.name;
        thumb.appendChild(img);

        var downContent = document.createElement('div');
        downContent.className = 'down-content';

        var h4 = document.createElement('h4');
        h4.textContent = member.name;

        var span = document.createElement('span');
        span.textContent = member.role;

        downContent.appendChild(h4);
        downContent.appendChild(span);
        teamItem.appendChild(thumb);
        teamItem.appendChild(downContent);
        col.appendChild(teamItem);
        container.appendChild(col);
    }
});
