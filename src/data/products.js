import img1 from '../assets/BLACKPINK.jpg'
import img2 from '../assets/Smart.jpg'
import img3 from '../assets/stand.jpg'
import img4 from '../assets/cover.jpg'
import img5 from '../assets/port.jpeg'
import img6 from '../assets/lap6.jpg'
import img7 from '../assets/Brand.jpg'
import img8 from '../assets/Monitor.jpg'


const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        image: img1,
        descrpition: "Premium wireless headphones with noise cancellation"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 249.99,
        image: img2,
        descrpition: "Feature-rich Smart Watchwith fitness tracking, hea"
    },
    {
        id: 3,
        name: "Laptop Stand",
        price: 49.99,
        image: img3,
        descrpition: "Egronomical aluminium stand that improve posture"
    },
    {
        id: 4,
        name: "Mechanical Keyboard",
        price: 129.99,
        image: img4,
        descrpition: "RGB backlit mechanical keyboard with MX switch"
    },
    {
        id: 5,
        name: "USB-C Hub",
        price: 39.09,
        image: img5,
        descrpition: "Multi-port USB-C hub with HDMI, USB 3.0 and SD card"
    },
    {
        id: 6,
        name: "Wireless Mouse",
        price: 29.99,
        image: img6,
        descrpition: "Egronomical wireless mouse with precision tracking"
    },
    {
        id: 7,
        name: "Webcam HD",
        price: 89.99,
        image: img7,
        descrpition: "1080 HD Watch Spycam with auto focus and built-in microphone"
    },
    {
        id: 8,
        name: "Monitor Stand",
        price: 79.99,
        image: img8,
        descrpition: "Dual Monitor stand with adjustable height and tilt"
    }
]

export function getProduct() {
    return products;
}