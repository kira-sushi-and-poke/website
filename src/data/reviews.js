// Centralized review data for Kira Sushi & Poke
// Used by both Reviews.jsx (grid layout) and CarouselReviews.jsx (carousel)

export const reviews = {
    google: [{
        id: 1,
        name: "Em",
        rating: 5,
        comment: "Unbelievably delicious and fresh food! The fish was phenomenal! In fact the entire poke bowl tasted divine! The service was great - the staff knew about coeliac disease and were able to cater. There’s even a gluten free menu! The atmosphere is a lot of fun! I was impressed and will have to return to try their sushi! Recommend!",
        date: "November 2026",
        platform: "google"
    },
    {
        id: 2,
        name: "Roy Lau",
        rating: 5,
        comment: "A fantastic dining experience all around. The assorted sushi and sashimi platter was exceptionally fresh and flavorful, especially given the reasonable price. Topped off with a great atmosphere and genuinely friendly service from both the chef and staff - highly recommended !",
        date: "December 2026",
        platform: "google"
    }],
    facebook: [
        {
            id: 4,
            name: "Rubee Mellon",
            rating: 5,
            comment: "They are lovely people. Their sushi menu is creative and not just what everyone else would offer. The food is fresh and incredibly tasty. I would definitely recommend that everyone pay them a visit :)",
            date: "21 Mar 2026",
            platform: "facebook"
        },
        {
            id: 8,
            name: "Craig Birkett",
            rating: 5,
            comment: "High quality sushi made to order. Their signature Kira Rolls were phenomenal and the Salmon Teriyaki bowl a generous portion. Super fresh ingredients and friendly staff. Makes the high street a better place! Hope it succeeds.",
            date: "4 Mar 2026",
            platform: "facebook"
        },
        {
            id: 9,
            name: "Caroline Jones",
            rating: 5,
            comment: "We had the chicken katsu and the chicken dumplings. It was totes delish and generous portions, 10/10!",
            date: "17 Mar 2026",
            platform: "facebook"
        },
        {
            id: 6,
            name: "Rosie Martin",
            rating: 5,
            comment: "Absolutely stunning sushi....I got Kira and best sushi I've ever tasted.....staff so welcoming and highly recommend to everyone x",
            date: "20 Jan 2026",
            platform: "facebook"
        },
        {
            id: 7,
            name: "Alana Chipchase",
            rating: 5,
            comment: "100% recommend the katsu chicken curry fresh ingredients super tasty 👌🏻 will be back again ! Xx",
            date: "10 Jan 2026",
            platform: "facebook"
        },
        {
            id: 11,
            name: "Emma Louise Lee",
            rating: 5,
            comment: "This place is just amazing, the food is beautiful and so carefully prepared with such attention to detail! I will definitely be back! 100% recommend! Xx",
            date: "21 Mar 2026",
            platform: "facebook"
        },
        {
            id: 12,
            name: "Jacy Liadopoulos",
            rating: 5,
            comment: "Visited for the first time today, but it won't be the last. Really impressed with the food, tasted great and portion size was huge!",
            date: "19 Nov 2026",
            platform: "facebook"
        },
        {
            id: 13,
            name: "MJ Nix",
            rating: 5,
            comment: "Took my partner here today for his birthday as sushi is his favourite, and he was blown away by how fresh and tasty the food was! The edible flowers were a beautiful touch, and the chef even wrote happy birthday on our plate with caramel for dessert! Delicious food, wonderful service, and the new decor looks amazing! Thank you for making his birthday special, we had a wonderful time! ",
            date: "18 Sep 2026",
            platform: "facebook"
        }
    ],
    tripadvisor: [
        {
            id: 10,
            name: "Travellinglily",
            comment: "The crispy rice is amazing. I would visit just for that! The platter is excellent. Don’t be put off by the location as the sushi is excellent. The tuna is exceptional.",
            rating: 5,
            date: "October 2026",
            platform: "tripadvisor"
        },
        {
            id: 5,
            name: "Trail708144",
            rating: 5,
            comment: "Amazing. What can I say. High quality sushi in Chester le street .. everything is perfect about this place - friendly , family feel but high quality food . Our kids all like different things and it has something for everyone.. we have had one take away and ate in restaurant last week - both times food was glorious.. thank you again team Kira .. looking forward to another visit to restaurant soon to taste your latest creations ..,, Jane and family",
            date: "September 2026",
            platform: "tripadvisor"
        }
    ]
};

// Flattened array of all reviews for easy iteration, sorted by date (newest first)
export const allReviews = [...reviews.google, ...reviews.facebook, ...reviews.tripadvisor].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB - dateA; // Descending order (newest first)
});

// Helper function to get platform icon class
export const getPlatformIcon = (platform) => {
    switch (platform) {
        case "google": return "fa-google";
        case "facebook": return "fa-facebook";
        case "tripadvisor": return "fa-kiwi-bird";
        default: return "fa-star";
    }
};

// Helper function to get platform color class
export const getPlatformColor = (platform) => {
    switch (platform) {
        case "google": return "text-blue-600";
        case "facebook": return "text-blue-700";
        case "tripadvisor": return "text-green-600";
        default: return "text-hot-pink";
    }
};
