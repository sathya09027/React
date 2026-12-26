import { CDN_URL } from "./constants";

const mockMenu = [
  {
    id: "241027",
    name: "Namaste",
    cuisines: ["South Indian", "Chinese"],
    costForTwo: "₹200 for two",

    categories: [
      {
        id: "101",
        title: "Recommended",

        items: [
          {
            id: "1001",
            name: "Mini Tiffin",
            price: "₹190",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/mx215mejew2kuzvbypnb",
            avgRating: "4.4",
            totalRatings: "207",
            description:
              "Masala Dosa, Idly, vada, milk upma and Kesari bhath served with coconut chutney and sambar",
          },
        ],
      },

      {
        id: "102",
        title: "South Indian",

        items: [
          {
            id: "1002",
            name: "Ghee Pudi Masala Dosa",
            price: "₹190",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2026/2/9/cb7c5171-3b74-4412-8281-f275212129b2_fa6181eb-31dc-467a-be99-3370a8dc364a.jpeg",
            avgRating: "4.3",
            totalRatings: "6.0k+",
            description:
              "Masala dosa laden with ghee and pudi. Served with chutney and sambhar. No soda used in preparation",
          },
        ],
      },
    ],
  },
  {
    id: "66864",
    name: "Homely",
    cuisines:["Home Food","South Indian"],
    costForTwo:"₹400 for two",
    categories:[
        {
        id: "103",
        title: "Recommended",

        items: [
          {
            id: "1003",
            name: "Homestyle Amritsari Dal and Bhindi Fry Meal ",
            price: "₹300",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/b54d5b48e97894aa8edd69f8f3481bf2",
            avgRating: "3.5",
            totalRatings: "150",
            description:
              "Serves 1 | Bhindi Masala served alongside delicious Homestyle Amritsari Dal and a choice of Rice or Rotis is sure to take you back to those good ol' days with every bite! Good for 1 and 2. Contains Wheat. Energy: 764.81 kcal. (3 in 1 : 415 gms, 5 in 1 : 545 gms).",
          },
          
        ],
      },
      {
        id: "104",
        title: "Value Meals",

        items: [
          {
            id: "1004",
            name: "Make Your Own Meal ",
            price: "₹149",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/751b9eb1083be852079313fed2ecaa42",
            avgRating: "3.7",
            totalRatings: "900",
            description:
              "Serves 1 | Make your own homely combo in 3 simple steps! 1. Choose between Roti or Rice 2. Pick a Large portion of your favourite sabzi or dal 3. Pick another Small portion of a sabzi or dal (Food allergen and energy(kcal) information varies based on customised meal)",
          },
        ],
      },
    ]

      
  },
  {
    id: "1305990",
    name: "Thalairaj Biryani",
    cuisines:["Andra Briyani"],
    costForTwo:"₹350 for two",
    categories:[
        {
        id: "105",
        title: "Recommended",

        items: [
          {
            id: "1005",
            name: "Boneless Chicken Biryani ",
            price: "₹200",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/to06h8jda8nyq5qz81k6",
            avgRating: "4.3",
            totalRatings: "200",
            description:
              "Serves 1 | Melt-in-the-mouth morsels of chicken marinated in secret combination of fresh-ground spices served atop fragrant ghee-flavoured biryani rice garnished with cripsy fried onions.",
          },
          
        ],
      },
      {
        id: "106",
        title: "Biryani & Rice",

        items: [
          {
            id: "1006",
            name: "Chicken Dum Biryani ",
            price: "₹150",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/sedaoopc1u8vrbtxhqmc",
            avgRating: "4.1",
            totalRatings: "5.0k+",
            description:
              "Serves 1 | Signature 21 Spice biryani! Whole chicken pieces generously coated with 21 spices and cooked in dum served atop aromatic ghee-flavoured biryani rice.",
          },
        ],
      },
    ]

      
  },
  {
    id: "340645",
    name: "RNR Biryani - Taste of 1953",
    cuisines:[ "Biryani",
            "South Indian",
            "Kebabs"],
    costForTwo:"₹400 for two",
    categories:[
        {
        id: "107",
        title: "Recommended",

        items: [
          {
            id: "1007",
            name: "Biryani Rice (No Chicken) (Regular Packaging) ",
            price: "₹300",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2026/3/12/cb9fcc34-1595-4595-9881-37384e3881d6_e272047e-71ae-4bbd-a355-a56c25f0fa9e.jpg",
            avgRating: "3.9",
            totalRatings: "338",
            description:
              "Serves 1-2 | short fragrant jeera samba rice flavoured with fresh mint and coriander. This steaming hot donne biryani is served with raita and salan.",
          },
          
        ],
      },
      {
        id: "108",
        title: "Non Veg Biryani",

        items: [
          {
            id: "1008",
            name: "chicken Biryani Rice(Regular Packaging) ",
            price: "₹229",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/FOOD_CATALOG/IMAGES/CMS/2026/3/12/a63e34ba-7ae2-4a36-b953-79b72ca9c6b7_fe381b86-ad2a-4fca-8d68-3c05b2bbfd64.jpg",
            avgRating: "3.9",
            totalRatings: "200",
            description:
              "Serves 1-2 | short fragrant jeera samba rice flavoured with fresh mint and coriander. Chicken briyani is served with raita and salan.",
          },
        ],
      },
    ]

      
  },
  {
    id: "219",
    name: "Anjappar",
    cuisines:[ "Chettinad",
            "Biryani",
            "South Indian",
            "Chinese",
            "Grill"],
    costForTwo:"₹450 for two",
    categories:[
        {
        id: "109",
        title: "Recommended",

        items: [
          {
            id: "1009",
            name: "Carrier Veg Meals[Serves 2-3]",
            price: "₹400",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/2a884ca9d6f85d683bb367f9c3113985",
            avgRating: "4.1",
            totalRatings: "500",
            description:
              "Anjappar Carrier Veg Meals Enough To Feed 2 People Easily!Chettinad Flavour Anjappar Meals.The Meal Box Comes With Items:-Sweet,White Rice,Sambar,Rasam,Keerai(Pappu),Karakuzambu,Koottu,Poriyal,Curd,Appalam,Pickle,Ghee,Dal Powder.Its Satisfying And Delicious Comes With A Banana Leaf.",
          },
          
        ],
      },
      {
        id: "110",
        title: "Meals",

        items: [
          {
            id: "1010",
            name: "Anjappr Non Veg Meals ",
            price: "₹309",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/nmgfosqxrul2m2drnnzg",
            avgRating: "2.2",
            totalRatings: "15",
            description:
              "Plain Rice, Chicken Plain Gravy, Mutton Plain Gravy, Fish Plain Gravy,Sambar, Rasam, Keerai, Kootu , Poriyal, Curd, Appalam, Sweet.",
          },
        ],
      },
    ]

      
  },
  {
    id: "757706",
    name: "Malgudi Mylari Mane",
    cuisines:["Biryani",
            "South Indian",
            "Seafood",
            "Meat"],
    costForTwo:"₹350 for two",
    categories:[
        {
        id: "111",
        title: "Recommended",

        items: [
          {
            id: "1011",
            name: "Chicken Kabab",
            price: "₹320",
            imageId:CDN_URL+"fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/1a14be00b1d072b27d7df5fd627628d1",
            avgRating: "4.5",
            totalRatings: "162",
            description:
              "Full-on Ooru style chicken on bone kabab to share with the missusu.",
          },
          
        ],
      },
      {
        id: "112",
        title: "Biryanis And More ",

        items: [
          {
            id: "1012",
            name: "Chicken Biryani (pulav)",
            price: "₹240",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/9e39b8027f6ad3fae89ecd587decd0dc",
            avgRating: "4.5",
            totalRatings: "327",
            description:
              "The crowd favourite. Juicy chicken on bone and short grain jeeraga samba rice slow-cooked on dum to present a flavourful Malnad style pulav made using mill-ground masalas and whole spices. Served with saaru and raitha.",
          },
        ],
      },
    ]

      
  },

  // 7. Mylari Mane Briyani
  {
    id: "757707",
    name: "Mylari Mane Briyani",
    cuisines: ["Biryani", "South Indian", "Indian"],
    costForTwo: "₹350 for two",

    categories: [
      {
        id: "113",
        title: "Recommended",
        items: [
          {
            id: "1013",
            name: "Boneless Chicken Biryani",
            price: "₹200",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2026/2/10/5bc3062b-8a65-4714-914a-c6b69a67a9da_e99ea4ad-f15a-40b1-a0ff-2930115c979d.jpg",
            avgRating: "4.3",
            totalRatings: "200",
            description:
              "Serves 1 | Melt-in-the-mouth morsels of chicken marinated in fresh-ground spices, served atop fragrant ghee-flavoured biryani rice garnished with crispy fried onions.",
          },
        ],
      },
      {
        id: "114",
        title: "Biryani",
        items: [
          {
            id: "1014",
            name: "Chicken 65 Biryani",
            price: "₹250",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2026/5/14/6b4d8b6e-2f65-45df-b6e8-f567dacca3c5_c5614899-e6db-4998-8839-acfc39f9ad8a.jpeg",
            avgRating: "4.2",
            totalRatings: "120",
            description:
              "Serves 1 | A suggested spicy chicken 65 biryani with aromatic rice and traditional spices.",
          },
        ],
      },
    ],
  },

  // 8. Pot Briyani
  {
    id: "757708",
    name: "Pot Briyani",
    cuisines: ["Biryani", "Seafood", "Meat"],
    costForTwo: "₹300 for two",

    categories: [
      {
        id: "115",
        title: "Recommended",
        items: [
          {
            id: "1015",
            name: "Chicken Pot Biryani",
            price: "₹200",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2024/8/7/fb82eab2-c3b0-4f8e-a9d5-a71007689173_7ac355db-3dbc-419d-95e3-41096be7816f.JPG",
            avgRating: "4.3",
            totalRatings: "150",
            description:
              "Serves 1 | Suggested traditional chicken pot biryani prepared with fragrant rice and aromatic spices.",
          },
        ],
      },
      {
        id: "116",
        title: "Seafood",
        items: [
          {
            id: "1016",
            name: "Prawn Biryani",
            price: "₹250",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/7/9/2470c9f8-e2db-4155-90f4-567bb5a1d03a_992b0f0f-9a67-4adc-8731-1ef0c9a41ea6.jpg_compressed",
            avgRating: "4.4",
            totalRatings: "80",
            description:
              "Serves 1 | Suggested flavourful prawn biryani prepared with aromatic spices and rice.",
          },
        ],
      },
    ],
  },

  // 9. Spicy Tasty Briyani
  {
    id: "757709",
    name: "Spicy Tasty Briyani",
    cuisines: ["Chicken Biryani", "Seafood", "Meat Biryani"],
    costForTwo: "₹220 for two",

    categories: [
      {
        id: "117",
        title: "Recommended",
        items: [
          {
            id: "1017",
            name: "Spicy Chicken Biryani",
            price: "₹180",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_112,h_112,c_fill/FOOD_CATALOG/IMAGES/CMS/2026/2/2/8579fdd2-d448-4b34-8b6c-19a9d99649ad_324a5c58-910f-4567-83e5-174d560438ee.jpeg",
            avgRating: "4.1",
            totalRatings: "100",
            description:
              "Serves 1 | Suggested hot and spicy chicken biryani prepared with freshly ground spices and aromatic rice.",
          },
        ],
      },
      {
        id: "118",
        title: "Non Veg Biryani",
        items: [
          {
            id: "1018",
            name: "Spicy Mutton Biryani",
            price: "₹220",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/4/23/10f1f603-a205-4ddd-b751-46842c561ed0_293ae7ce-21f3-4865-bfb1-0332c1feb789.jpeg",
            avgRating: "4.2",
            totalRatings: "75",
            description:
              "Serves 1 | Suggested tender mutton biryani cooked with spicy masala and fragrant rice.",
          },
        ],
      },
    ],
  },

  // 10. Mini Hotel Pot
  {
    id: "757710",
    name: "Mini Hotel Pot",
    cuisines: ["Biryani", "South Indian", "North Indian"],
    costForTwo: "₹190 for two",

    categories: [
      {
        id: "119",
        title: "Recommended",
        items: [
          {
            id: "1019",
            name: "Mini Chicken Biryani",
            price: "₹150",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/hzboqnkev5mggld5og8o",
            avgRating: "4.0",
            totalRatings: "90",
            description:
              "Serves 1 | Suggested mini portion of chicken biryani prepared with traditional spices and aromatic rice.",
          },
        ],
      },
      {
        id: "120",
        title: "South Indian",
        items: [
          {
            id: "1020",
            name: "South Indian Chicken Meals",
            price: "₹180",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/7/8/10ec924a-bee4-4341-aef2-669293ae7e85_6bec84b9-421d-47d6-9bd8-9e997d9033f5.jpg",
            avgRating: "4.1",
            totalRatings: "60",
            description:
              "Serves 1 | Suggested traditional South Indian meal with rice and chicken curry.",
          },
        ],
      },
    ],
  },

  // 11. SeaFood Briyani
  {
    id: "757711",
    name: "SeaFood Briyani",
    cuisines: ["Fish Biryani", "Crab Biryani"],
    costForTwo: "₹350 for two",

    categories: [
      {
        id: "121",
        title: "Recommended",
        items: [
           {
            id: "1021",
            name: "Fish Biryani",
            price: "₹230",
            imageId:CDN_URL+ "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2026/1/27/60bc56e2-6845-4d9a-a8fa-1947f88329d3_64387a68-28c4-4bdf-9136-d7372d1eb7ec.JPG",
            avgRating: "4.5",
            totalRatings: "90",
            description:
              "Serves 1 | Suggested fish biryani prepared with traditional spices and fragrant rice.",
          },
        ],
      },
      {
        id: "122",
        title: "Seafood",
        items: [
         {
            id: "1022",
            name: "Crab Biryani",
            price: "₹300",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2025/12/18/5518a99f-c7b8-46af-bde0-bd32835ccf4b_1bfe8cd3-03e6-4c6d-b1c9-dbdf722f4c4f.jpg",
            avgRating: "4.6",
            totalRatings: "65",
            description:
              "Serves 1 | Suggested crab biryani prepared with aromatic rice and special masala.",
          },
        ],
      },
    ],
  },

  // 12. Veg Tasty
  {
    id: "757712",
    name: "Veg Tasty",
    cuisines: ["South Indian", "North Indian", "Asian"],
    costForTwo: "₹400 for two",

    categories: [
      {
        id: "123",
        title: "Recommended",
        items: [
          {
            id: "1023",
            name: "Paneer Butter Masala",
            price: "₹200",
            imageId:CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/oiqb9najtxhwgxmhyjb7",
            avgRating: "4.5",
            totalRatings: "130",
            description:
              "Serves 1 | Suggested soft paneer cubes cooked in a rich, creamy tomato and butter gravy.",
          },
        ],
      },
      {
        id: "124",
        title: "South Indian",
        items: [
          {
            id: "1024",
            name: "Masala Dosa",
            price: "₹120",
            imageId: CDN_URL + "fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/FOOD_CATALOG/IMAGES/CMS/2024/4/1/897f81c1-ca88-4760-967f-f608cc47a0c9_1338def6-b431-432b-9144-c997e76474de.jpg_compressed",
            avgRating: "4.3",
            totalRatings: "100",
            description:
              "Serves 1 | Crispy dosa filled with potato masala, served with coconut chutney and sambar.",
          },
        ],
      },
    ],
  },

  

];
  
export default mockMenu;