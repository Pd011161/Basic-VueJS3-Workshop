const app = Vue.createApp({

    //  data function returns an object
    data() {
        return {
            product: 'IPhone 12',
            image: './assets/images/iphone-12-red.png',
            description: 'Experience the perfect balance of performance and elegance with the iPhone 12.',
            link: 'https://www.apple.com/th/iphone-12/',
            instock: true,
            inventory: 10,
            details: ['64GB', '128GB', '256GB'],
            variants: [
                {
                    variantId: 2234,
                    variantColor: 'Red',
                    variantImage: './assets/images/iphone-12-red.png'
                },
                {
                    variantId: 2235,
                    variantColor: 'Purple',
                    variantImage: './assets/images/iphone-12-purple.png'
                },
                {
                    variantId: 2236,
                    variantColor: 'White',
                    variantImage: './assets/images/iphone-12-white.png'
                }
            ],
            cart: 0,
            brand: 'Apple',
        }
    },
    methods: {
        addToCart() {
            // alert('Added to cart');
            this.cart += 1;
            this.inventory -= 1;
        },
        updateImg(variantImage) {
            this.image = variantImage;
        }
    },
    computed: {
        title() {
            return this.brand + ' - ' + this.product 
        },
    },
}).mount('#app')
