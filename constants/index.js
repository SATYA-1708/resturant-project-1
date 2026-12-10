const navLinks = [
 {
	id: "cocktails",
	title: "Cocktails",
 },
 {
	id: "about",
	title: "About Us",
 },
 {
	id: "work",
	title: "The Art",
 },
 {
	id: "contact",
	title: "Contact",
 },
];

const cocktailLists = [
 {
	name: "Sula Vineyards Shiraz",
	country: "IN",
	detail: "Bottle",
	price: "₹1,450",
 },
 {
	name: "Fratelli Sette Reserve",
	country: "IN",
	detail: "Bottle",
	price: "₹2,850",
 },
 {
	name: "Bira 91 White Ale",
	country: "IN",
	detail: "750 ml",
	price: "₹650",
 },
 {
	name: "Simba Jungle Stout",
	country: "IN",
	detail: "600 ml",
	price: "₹550",
 },
];

const mockTailLists = [
 {
	name: "Kokum Sunset",
	country: "IN",
	detail: "350 ml",
	price: "₹350",
 },
 {
	name: "Aam Panna Mint",
	country: "IN",
	detail: "350 ml",
	price: "₹320",
 },
 {
	name: "Gondhoraj Citrus Glow",
	country: "IN",
	detail: "500 ml",
	price: "₹420",
 },
 {
	name: "Kala Khatta Fizz",
	country: "IN",
	detail: "500 ml",
	price: "₹390",
 },
];

const profileLists = [
 {
	imgPath: "/images/profile1.png",
 },
 {
	imgPath: "/images/profile2.png",
 },
 {
	imgPath: "/images/profile3.png",
 },
 {
	imgPath: "/images/profile4.png",
 },
];

const featureLists = [
 "Perfectly balanced blends",
 "Garnished to perfection",
 "Ice-cold every time",
 "Expertly shaken & stirred",
];

const goodLists = [
 "Handpicked ingredients",
 "Signature techniques",
 "Bartending artistry in action",
 "Freshly muddled flavors",
];

const storeInfo = {
 heading: "Where to Find Us",
 address: "100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
 contact: {
	phone: "+91 98450 67890",
	email: "namaste@saffronpour.in",
 },
};

const openingHours = [
 { day: "Mon–Thu", time: "11:00am – 12am" },
 { day: "Fri", time: "11:00am – 2am" },
 { day: "Sat", time: "9:00am – 2am" },
 { day: "Sun", time: "9:00am – 1am" },
];

const socials = [
 {
	name: "Instagram",
	icon: "/images/insta.png",
	url: "#",
 },
 {
	name: "X (Twitter)",
	icon: "/images/x.png",
	url: "#",
 },
 {
	name: "Facebook",
	icon: "/images/fb.png",
	url: "#",
 },
];

const allCocktails = [
 {
	id: 1,
	name: "Classic Nimbu Mojito",
	image: "/images/drink1.png",
	title: "Simple Ingredients, Bold Flavor",
	description:
	 "Made with Gondhoraj lime, fresh pudina leaves, and spiced cane syrup, this Indian twist on the Mojito is crisp, cooling, and full of character.",
 },
 {
	id: 2,
	name: "Jamun Berry Mojito",
	image: "/images/drink2.png",
	title: "A Zesty Classic That Never Fails",
	description:
	 "Balances tangy Kokum and Jamun reduction with smooth spirit and a hint of black salt. Shaken or on the rocks—it’s always vibrant & refreshing.",
 },
 {
	id: 3,
	name: "Kashmiri Saffron Breeze",
	image: "/images/drink3.png",
	title: "Simple Ingredients, Bold Flavor",
	description:
	 "Infused with Kashmiri kesar, cardamom bitters, and fresh citrus juice, finished with a Himalayan pink salt rim for warm Bengaluru evenings.",
 },
 {
	id: 4,
	name: "Darjeeling Spiced Fizz",
	image: "/images/drink4.png",
	title: "Crafted With Care, Poured With Love",
	description:
	 "Each cocktail is crafted with handpicked Indian botanicals and a passion for perfecting every pour, whether you're celebrating or unwinding.",
 },
];

export {
 navLinks,
 cocktailLists,
 mockTailLists,
 profileLists,
 featureLists,
 goodLists,
 openingHours,
 storeInfo,
 socials,
 allCocktails,
};
