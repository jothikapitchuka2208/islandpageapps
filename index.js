let containerEl = document.getElementById("container");
let aboutContainerEl = document.getElementById('aboutContainer');
let activityContainerEl = document.getElementById('activityContainer');


let bgImageDiv = document.createElement('div');
bgImageDiv.classList.add('img');
bgImageDiv.style.backgroundImage = 'url("https://images.pexels.com/photos/1139040/pexels-photo-1139040.jpeg?cs=srgb&dl=pexels-flo-dahm-1139040.jpg&fm=jpg")';


containerEl.appendChild(bgImageDiv);

let textDiv = document.createElement('div');
textDiv.classList.add('heading');
textDiv.innerHTML = "";
bgImageDiv.appendChild(textDiv);
containerEl.appendChild(textDiv);


let aboutEl = document.createElement('div');
aboutEl.classList.add('about');
aboutEl.textContent = "The island has a rich and diverse history. Once home to indigenous communities, it has preserved its cultural heritage through ancient traditions, legends, and folklore. Over time, the island has remained relatively isolated, allowing it to retain much of its pristine environment and unique cultural identity.";
aboutContainerEl.appendChild(aboutEl);

let activitiesContainerEl = document.createElement('div');
activitiesContainerEl.classList.add('activities-container');

let activities = [{
        img: 'https://tse2.mm.bing.net/th?id=OIP.MQhRdmW2GT6xbt9V7y3mEQHaEy&pid=Api&P=0&h=180',
        text: 'snorkeling'
    },
    {
        img: 'https://www.thoughtco.com/thmb/U867ZGnNYd7MYHoeOiVIpCHQ72o=/3865x2576/filters:no_upscale():max_bytes(150000):strip_icc()/walking-in-line-in-the-mountain-594449188-5b92e698c9e77c0050f28495.jpg',
        text: 'Hiking'
    },
    {
        img: 'https://cdn.wallpapersafari.com/46/99/CuR82V.jpg',
        text: 'Yoga'
    }
];

activities.forEach(activity => {
    let activityItem = document.createElement('div');
    activityItem.classList.add('activity-item');

    let img = document.createElement('img');
    img.src = activity.img;
    img.classList.add('activities-image');

    let text = document.createElement('p');
    text.classList.add('activity-text');
    text.textContent = activity.text;

    activityItem.appendChild(img);
    activityItem.appendChild(text);

    activitiesContainerEl.appendChild(activityItem);
});

activityContainerEl.appendChild(activitiesContainerEl);
const galleryImages = [{
        url: 'https://i1.wp.com/thelittlebackpacker.com/wp-content/uploads/2012/12/img_4665-edit.jpg?fit=5184%2C3456&ssl=1',
        title: 'Beach Sunrise'
    },
    {
        url: 'https://static.vecteezy.com/system/resources/previews/008/009/750/large_2x/beautiful-tropical-island-scenery-two-sun-beds-loungers-umbrella-under-palm-tree-white-sand-sea-view-with-horizon-idyllic-blue-sky-calmness-and-relaxation-inspirational-beach-resort-hotel-photo.jpg',
        title: 'Tropical Island'
    },
    {
        url: 'https://wallpaperaccess.com/full/889937.jpg',
        title: 'Palm Trees'
    },
    {
        url: 'https://tse2.mm.bing.net/th?id=OIP.8aR59xd8YDqUCdkCgg2ucgHaEK&pid=Api&P=0&h=180',
        title: 'Island Paradise'
    },

];
let galleryGridEl = document.getElementById('galleryGrid');
galleryImages.forEach(image => {
    let galleryItem = document.createElement('div');
    galleryItem.classList.add('gallery-item');

    let img = document.createElement('img');
    img.src = image.url;

    let overlay = document.createElement('div');
    overlay.classList.add('overlay');
    overlay.textContent = image.title;

    galleryItem.appendChild(img);
    galleryItem.appendChild(overlay);
    galleryGridEl.appendChild(galleryItem);
});


document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();


    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    
    if (name === '' || email === '' || message === '') {
        alert('Please fill in all fields');
        return;
    }



    alert(`Thank you, ${name}! We have received your message and will contact you at ${email}.`);

    document.getElementById('contactForm').reset();
});