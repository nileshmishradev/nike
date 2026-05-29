import p_img1 from './p_img1.jpg'
import p_img2_1 from './p_img2_1.jpg'
import p_img2_2 from './p_img2_2.jpg'
import p_img3 from './p_img3.jpg'
import p_img4 from './p_img4.jpg'
import p_img5 from './p_img5.jpg'
import p_img6 from './p_img6.jpg'
import p_img7 from './p_img7.jpg'
import p_img8 from './p_img8.jpg'
import p_img9 from './p_img9.jpg'
import p_img10 from './p_img10.jpg'



import header from './header.png'
import logo from './nike_logo.svg'
import hero_img from './hero_img.png'
import cart_icon from './cart_icon.png'
import bin_icon from './bin_icon.png'
import dropdown_icon from './dropdown_icon.png'
import exchange_icon from './exchange_icon.png'
import profile_icon from './profile_icon.png'
import quality_icon from './quality_icon.png'
import search_icon from './search_icon.png'
import star_dull_icon from './star_dull_icon.png'
import star_icon from './star_icon.png'
import support_img from './support_img.png'
import menu_icon from './menu_icon.png'
import about_img from './about_img.png'
import contact_img from './contact_img.png'
import razorpay_logo from './razorpay_logo.png'
import stripe_logo from './stripe_logo.png'
import cross_icon from './cross_icon.png'
import facebook_icon from './facebook_icon.svg'
import twitter_icon from './twitter_icon.svg'
import instagram_icon from './instagram_icon.svg'


export const assets = {
    facebook_icon,
    twitter_icon,
    instagram_icon,
    logo,
    hero_img,
    cart_icon,
    dropdown_icon,
    exchange_icon,
    profile_icon,
    quality_icon,
    search_icon,
    star_dull_icon,
    star_icon,
    bin_icon,
    support_img,
    menu_icon,
    about_img,
    contact_img,
    razorpay_logo,
    stripe_logo,
    cross_icon,
    header
}

export const statistics = [
    { value: '1k+', label: 'Brands' },
    { value: '500+', label: 'Shops' },
    { value: '250k+', label: 'Customers' },
];

export const products = [
    {
        _id: "aaaaa",
        name: "Nike Cosmic Runner",
        description: "Meet the shoe built for kids who treat the world like their racetrack. Loaded with stable cushioning and durable features the Nike Cosmic Runner helps support your little one's every stride. Elastic laces and a hook-and-loop strap let them get ready fast.",
        price: 3595,
        image: [p_img1],
        category: "Kids",
        sizes: ["4", "5", "7"],
        date: 1716634345448,
        bestseller: false
    },
    {
        _id: "aaaab",
        name: "Nike Air Force 1",
        description: "Kick it in comfort in the Nike Air Force 1.The feel of classic leather and details that made this shoe an icon are sure to make your sneaker style stand out on the street.",
        price: 5995,
        image: [p_img2_1,p_img2_2],
        category: "Kids",
        sizes: ["4", "5", "7"],
        date: 1716621345448,
        bestseller: false
    },
    {
        _id: "aaaac",
        name: "Air Jordan 5 Retro",
        description: "The AJ5 is a win however you look at it. A mash-up of leather and textiles keeps this pair looking crisp. We kept the Nike Air cushioning, iconic lace lock and shark-tooth midsole shapes from the original. Are you ready to step into a legend?",
        price: 1925,
        image: [p_img3],
        category: "Men",
        sizes: ["7", "8", "9"],
        date: 1716234545448,
        bestseller: true
    },
    {
        _id: "aaaad",
        name: "Jordan Sixty Plus Low",
        description: "The Sixty Plus is back in low-top form, combining the five classic Jordans that MJ wore during his five 60-plus point games. What you end up with is a sneaker that channels greatness through iconic details, celebrating the GOAT's legacy.",
        price: 1595,
        image: [p_img4],
        category: "Men",
        sizes: ["S", "M", "XXL"],
        date: 1716621345448,
        bestseller: false
    },
    {
        _id: "aaaae",
        name: "Nike Pegasus 42",
        description: "Responsive cushioning in the Pegasus 42 provides an energised ride for everyday road runs. experience power in every stride thanks to the propulsive feel of a curved full-length Air Zoom unit and a ReactX foam midsole. An updated fit gives you more space in the forefoot and toe box.",
        price: 1300,
        image: [p_img5],
        category: "Women",
        sizes: ["7", "8", "9"],
        date: 1716622345448,
        bestseller: false
    },
    {
        _id: "aaaaf",
        name: "Nike Air Force 1 '07 Next Nature",
        description: "The radiance lives on in the Air Force 1 '07, the b-ball icon that puts a fresh spin on what you know best: crisp materials, bold colours and the perfect amount of flash to make you shine.",
        price: 1400,
        image: [p_img6],
        category: "Women",
        sizes: ["7", "8", "9"],
        date: 1716623423448,
        bestseller: false
    },
    {
        _id: "aaaag",
        name: "Air Jordan 1 Low",
        description: "Inspired by the original that debuted in 1985, the Air Jordan 1 Low offers a clean, classic look that's familiar yet always fresh. With an iconic design that pairs perfectly with any 'fit, these kicks ensure you'll always be on point.",
        price: 1900,
        image: [p_img7],
        category: "Men",
        sizes: ["7", "8", "9"],
        date: 1716621542448,
        bestseller: false
    },
    {
        _id: "aaaah",
        name: "Nike Swoosh 1",
        description: "Your baby's first steps are a pretty big flex. (Got your camera ready?) We designed the Nike Swoosh 1 to give their feet the crucial tools they need for natural development and to help prevent foot issues in the future. Super-soft Flyknit and a variety of features combine to create a shoe that has earned the American Podiatric Medical Association Seal of Acceptance.",
        price: 1400,
        image: [p_img8],
        category: "Kids",
        sizes: ["4", "5"],
        date: 1716622345448,
        bestseller: true
    },
    {
        _id: "aaaai",
        name: "Nike S.T. Dynamite",
        description: "Help them get the jump on their court swagger with the S.T. Dynamite. Designed for ease of movement these low-top kicks are perfect for any style of play they bring to the basket. An easy to manoeuvre hook-and-loop lacing system is perfect for little feet and a grippy sole makes sure they stay in control on the court.",
        price: 1700,
        image: [p_img9],
        category: "Kids",
        sizes: ["4", "5", "7","8"],
        date: 1716621235448,
        bestseller: true
    },
    {
        _id: "aaaaj",
        name: "Nike Pegasus Premium",
        description: "The Pegasus Premium supercharges responsive cushioning with a triple stack of our most powerful running technologies: ZoomX foam, a sculpted Air Zoom unit and ReactX foam. It's the most responsive Pegasus ever, providing high energy return unlike any other. With a lighter-than-air upper, it decreases weight and increases breathability so you can fly faster.",
        price: 2000,
        image: [p_img10],
        category: "Men",
        sizes: ["7", "8", "9"],
        date: 1716622235448,
        bestseller: true
    }

]