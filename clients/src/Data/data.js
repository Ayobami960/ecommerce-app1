export const top_link = [
    {
        linkPath: "/help-center",
        name: "Help Center"
    },
    {
        linkPath: "/order-tracking",
        name: "Order Tracking"
    }
]
export const navigation_link = [
    {
        path: "/",
        name: "Home",
    },
    {
        path: "/productListing",
        name: "Fashion",
        fashion_dropdown: [
            {
                pathName: "/",
                nameLink: "Men",
                fashion_dropdown2: [
                    { pathName: "/", nameLink: "T-Shirt" },
                    { pathName: "/", nameLink: "Jeans" },
                    { pathName: "/", nameLink: "Footwear" },
                    { pathName: "/", nameLink: "Watch" },
                ],
            },
            { pathName: "/", nameLink: "Women" },
            { pathName: "/", nameLink: "Kids" },
            { pathName: "/", nameLink: "Girls" },
            { pathName: "/", nameLink: "Boys" },
        ],
    },

     {
        path: "/",
        name: "Electronics"
    },
    {
        path: "/",
        name: "Bags"
    },
    {
        path: "/",
        name: "Footwear"
    },
    {
        path: "/",
        name: "Groceries"
    },

    {
        path: "/",
        name: "Beauty"
    },

    {
        path: "/",
        name: "Wellness"
    },
    {
        path: "/",
        name: "Jewellery"
    }
];


