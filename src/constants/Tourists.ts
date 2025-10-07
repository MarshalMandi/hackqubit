// destinations.ts

export interface Destination {
    destinationName: string;
    destinationDistrict: string;
    destinationDesc: string;
    destinationPhoto: string;
}

export const destinations: Destination[] = [
    // Ranchi
    {
        destinationName: "Rock Garden",
        destinationDistrict: "Ranchi",
        destinationDesc: "A popular hangout spot with sculptures and views of Kanke Dam.",
        destinationPhoto: "/images/jharkhand/rock-garden.jpg",
    },
    {
        destinationName: "Tagore Hill",
        destinationDistrict: "Ranchi",
        destinationDesc: "Named after Rabindranath Tagore, offers panoramic views of Ranchi city.",
        destinationPhoto: "/images/jharkhand/tagore-hill.jpg",
    },
    {
        destinationName: "Hundru Falls",
        destinationDistrict: "Ranchi",
        destinationDesc: "One of the highest and most famous waterfalls in Jharkhand on Subarnarekha river.",
        destinationPhoto: "/images/jharkhand/hundru-falls.jpg",
    },
    {
        destinationName: "Jonha Falls",
        destinationDistrict: "Ranchi",
        destinationDesc: "Also called Gautamdhara, surrounded by forests and hills.",
        destinationPhoto: "/images/jharkhand/jonha-falls.jpg",
    },
    {
        destinationName: "Patratu Valley",
        destinationDistrict: "Ranchi",
        destinationDesc: "Picturesque valley with winding roads, lakes, and green hills.",
        destinationPhoto: "/images/jharkhand/patratu-valley.jpg",
    },

    // Hazaribagh
    {
        destinationName: "Hazaribagh Lake",
        destinationDistrict: "Hazaribagh",
        destinationDesc: "A serene artificial lake, popular for picnics and boating.",
        destinationPhoto: "/images/jharkhand/hazaribagh-lake.jpg",
    },
    {
        destinationName: "Canary Hill",
        destinationDistrict: "Hazaribagh",
        destinationDesc: "A scenic hilltop with trekking trails and a watchtower.",
        destinationPhoto: "/images/jharkhand/canary-hill.jpg",
    },
    {
        destinationName: "Hazaribagh Wildlife Sanctuary",
        destinationDistrict: "Hazaribagh",
        destinationDesc: "Famous for tigers, leopards, and lush forest cover.",
        destinationPhoto: "/images/jharkhand/hazaribagh-wildlife.jpg",
    },

    // Dhanbad
    {
        destinationName: "Maithon Dam",
        destinationDistrict: "Dhanbad",
        destinationDesc: "A major dam on the Barakar river, great for boating and sightseeing.",
        destinationPhoto: "/images/jharkhand/maithon-dam.jpg",
    },
    {
        destinationName: "Topchanchi Lake",
        destinationDistrict: "Dhanbad",
        destinationDesc: "Picturesque lake surrounded by hills and forests.",
        destinationPhoto: "/images/jharkhand/topchanchi-lake.jpg",
    },
    {
        destinationName: "Panchet Dam",
        destinationDistrict: "Dhanbad",
        destinationDesc: "A scenic dam site with boating and lush greenery.",
        destinationPhoto: "/images/jharkhand/panchet-dam.jpg",
    },

    // Deoghar
    {
        destinationName: "Baidyanath Jyotirlinga (Baba Dham)",
        destinationDistrict: "Deoghar",
        destinationDesc: "One of the 12 Jyotirlingas, an important Shiva temple.",
        destinationPhoto: "/images/jharkhand/baidyanath-dham.jpg",
    },
    {
        destinationName: "Nandan Pahar",
        destinationDistrict: "Deoghar",
        destinationDesc: "A hilltop with temples and children's park, offering city views.",
        destinationPhoto: "/images/jharkhand/nandan-pahar.jpg",
    },
    {
        destinationName: "Tapovan",
        destinationDistrict: "Deoghar",
        destinationDesc: "Known for ancient caves and temples dedicated to Lord Shiva.",
        destinationPhoto: "/images/jharkhand/tapovan.jpg",
    },
    {
        destinationName: "Satsang Ashram",
        destinationDistrict: "Deoghar",
        destinationDesc: "Spiritual center founded by Thakur Anukulchandra.",
        destinationPhoto: "/images/jharkhand/satsang-ashram.jpg",
    },

    // Giridih
    {
        destinationName: "Parasnath Hill (Shikharji)",
        destinationDistrict: "Giridih",
        destinationDesc: "A major Jain pilgrimage site on the highest hill of Jharkhand.",
        destinationPhoto: "/images/jharkhand/parasnath-hill.jpg",
    },
    {
        destinationName: "Khandoli Dam",
        destinationDistrict: "Giridih",
        destinationDesc: "A dam surrounded by hills, boating, and adventure sports.",
        destinationPhoto: "/images/jharkhand/khandoli-dam.jpg",
    },

    // Palamu
    {
        destinationName: "Palamu Fort",
        destinationDistrict: "Palamu",
        destinationDesc: "Historical ruins of two forts built by the Chero kings.",
        destinationPhoto: "/images/jharkhand/palamu-fort.jpg",
    },
    {
        destinationName: "Betla National Park",
        destinationDistrict: "Palamu",
        destinationDesc: "Home to elephants, tigers, and other wildlife in Chotanagpur Plateau.",
        destinationPhoto: "/images/jharkhand/betla.jpg",
    },

    // West Singhbhum
    {
        destinationName: "Seraikela Fort",
        destinationDistrict: "West Singhbhum",
        destinationDesc: "Historic fort showcasing royal heritage of the region.",
        destinationPhoto: "/images/jharkhand/seraikela-fort.jpg",
    },
    {
        destinationName: "Kiriburu & Meghataburu Hills",
        destinationDistrict: "West Singhbhum",
        destinationDesc: "Twin hills famous for lush greenery and panoramic views.",
        destinationPhoto: "/images/jharkhand/kiriburu-meghataburu.jpg",
    },

    // East Singhbhum
    {
        destinationName: "Dalma Wildlife Sanctuary",
        destinationDistrict: "East Singhbhum",
        destinationDesc: "Elephants, leopards, and trekking trails near Jamshedpur.",
        destinationPhoto: "/images/jharkhand/dalma-wildlife.jpg",
    },
    {
        destinationName: "Jubilee Park",
        destinationDistrict: "East Singhbhum",
        destinationDesc: "A Mughal garden-style park gifted by Tata Steel, popular in Jamshedpur.",
        destinationPhoto: "/images/jharkhand/jubilee-park.jpg",
    },
    {
        destinationName: "Dimna Lake",
        destinationDistrict: "East Singhbhum",
        destinationDesc: "Artificial lake with boating and picnic spots near Dalma hills.",
        destinationPhoto: "/images/jharkhand/dimna-lake.jpg",
    },

    // Dumka
    {
        destinationName: "Malooti Temples",
        destinationDistrict: "Dumka",
        destinationDesc: "Cluster of 72 ancient terracotta temples.",
        destinationPhoto: "/images/jharkhand/malooti.jpg",
    },
    {
        destinationName: "Massanjore Dam",
        destinationDistrict: "Dumka",
        destinationDesc: "Also called Canada Dam, built on the Mayurakshi river.",
        destinationPhoto: "/images/jharkhand/massanjore-dam.jpg",
    },

    // Chatra
    {
        destinationName: "Kunda Cave",
        destinationDistrict: "Chatra",
        destinationDesc: "Natural caves with mythological significance.",
        destinationPhoto: "/images/jharkhand/kunda-cave.jpg",
    },
    {
        destinationName: "Bhadrakali Temple",
        destinationDistrict: "Chatra",
        destinationDesc: "Ancient temple dedicated to Goddess Kali, major pilgrimage spot.",
        destinationPhoto: "/images/jharkhand/bhadrakali-temple.jpg",
    },
];
