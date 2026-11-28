/* =====================================================================
   PRODUCTS  -  one object = one page
   Page link:  products.html?p=<slug>

   To add a new product: copy one full block { ... }, put a comma
   after the one above, and change the data. The new page works at once.

   - images : any number of images (10 images = 10 scroll steps)
   - video  : ONE video ("" = video section hidden)
   - family : products with the same family appear in each other's
              colour dropdown. Different family = separate menu item.
   - category: "fans" or "lighting"  (decides which menu it goes in)
   - match  : slugs of products for "Find your suitable match"
              (leave [] and the first 4 other products are used)
   - empty things are hidden: "" value, empty group, missing video,
     missing inspire, missing duo
   - specs  : "Group name": { "Row name": "value" }
              new group  = new block with the same design
              new row    = a new line inside a group
              "Group": "plain text"  = a text block
   All paths below are relative to products/products.html
   ===================================================================== */

const PRODUCTS = [

    /* ---------------------------------------------------------------
       1) AMJ-H001
       --------------------------------------------------------------- */
    {
        slug: "amj-h001",
        family: "AMJ-H001",
        category: "fans",
        code: "AMJ-H001",
        name: "AMJ-H001",
        type: "Ceiling fan",
        price: `35,899`,
        // color: { name: "White", hex: "#f2f2f0" },
        desc: `Crafted for modern luxury interiors, the AMJ-H001
blends sculptural elegance with powerful performance.
Its bold aerodynamic design, premium ﬁnish, and smart
remote functionality redeﬁne contemporary comfort
with eﬀortless sophistication. Engineered for silent
eﬃciency and timeless style, this fan is where innovation
meets reﬁned living.`,
        catalogue: "",                                   // e.g. "../files/amj-h001.pdf"

        images: [
            "./images/AMJ-H001-White.png",
            "./images/AMJ-H001-black.png",
            "./images/AMJ-H001-black2.png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Air that moves quietly",
        //     text: "AMJ-H001 keeps a room fresh without the noise. The slim blades and steady motor give a calm, even breeze all day.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/AMJ-H001-White-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/AMJ-H001-White-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Specs": {
                "Blade Material": "White",
                "Blade Material": "ABS",
                "Size": "52 inch",
                "RPM": "250",
                "Air Flow": "260M3/MIN",
                // "Noise level": ""
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Overall height": "",
            //     "Weight": "6.5 kg"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Overall height": "",
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-black", "amj-h001-gray", "amj-h001-purple"],
        card: ["./images/AMJ-H001-White.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },









    /* ---------------------------------------------------------------
      5) amj-fh002
      --------------------------------------------------------------- */
    {
        slug: "amj-fh002",
        family: "AMJ-FH002",
        category: "fans",
        code: "AMJ-FH002",
        name: "AMJ-FH002",
        type: "Ceiling fan",
        price: 39000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `The same quiet fan in a soft gray finish that fits almost any room.`,
        catalogue: "",

        images: [
            "./images/AMJ-Fh002-black-wood-fan.png",
            "./images/amj-fh002-black.png",
            "./images/amj-fh002.png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/AMJ-Fh002-black-wood-fan-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/AMJ-Fh002-black-wood-fan-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White",
                "Blade Material": "ABS",
                "Size": "52",
                "Rpm": "230",
                "Air Flow": "260M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },






    /* ---------------------------------------------------------------
  7) amj-9099
  --------------------------------------------------------------- */
    {
        slug: "amj-9099",
        family: "AMJ-9099",
        category: "fans",
        code: "AMJ-9099",
        name: "AMJ-9099",
        type: "Ceiling fan",
        price: 36900,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Inspired by organic luxury and contemporary
craftsmanship, the AMJ-9099 is designed to make a bold
statement in sophisticated interiors. Its sculpted
leaf-inspired blades, rich metallic accents, and seamless
illumination blend art with performance, delivering
powerful airﬂow with an ultra-premium aesthetic. A
perfect balance of elegance, comfort, and timeless
design.`,
        catalogue: "",

        images: [
            "./images/amj-9099.png",
            "./images/AMJ-Fh002-black-wood-fan.png",
            // "./images/amj-fh002-white.png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-9099-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-9099-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/Wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "Speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },








    /* ---------------------------------------------------------------
       9) amj-sw146-black
   --------------------------------------------------------------- */
    {
        slug: "amj-sw146",
        family: "AMJ-SW1469",
        category: "fans",
        code: "AMJ-9099",
        name: "AMJ-9099",
        type: "Ceiling fan",
        // price: 35899,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `The same quiet fan in a soft gray finish that fits almost any room.`,
        catalogue: "",

        images: [
            "./images/amj-sw146-black.png",
            "./images/amj-sw146-white.png",
            "./images/amj-9099-white.png",
            // "amj-sw146-white-wood-black.png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-sw-146-black-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-sw-146-black-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/Wood Grain",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "speed": "8 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },









    /* ---------------------------------------------------------------
     12) amj-sw145-black
 --------------------------------------------------------------- */
    {
        slug: "amj-sw145",
        family: "AMJ-SW145",
        category: "fans",
        code: "AMJ-SW145",
        name: "AMJ-SW145",
        type: "Ceiling fan",
        price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Crafted for contemporary luxury interiors, this premium designer fan
     combines sculpted aesthetics with precision engineering for a reﬁned
      living experience. Its sleek aerodynamic proﬁle, integrated ambient
     lighting, and smooth silent performance create the perfect balance of
        elegance, comfort, and modern sophistication.`,
        catalogue: "",

        images: [
            "./images/amh-sw145-white.png",
            "./images/amj-sw145-black-white-wood.png",
            "./images/amj-sw145-black.png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-sw145-black-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-sw145-black-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },















    /* ---------------------------------------------------------------
15) amj-sw-128
--------------------------------------------------------------- */
    {
        slug: "amj-sw-128",
        family: "AMJ-SW-128",
        category: "fans",
        code: "AMJ-SW-128",
        name: "AMJ-SW-128",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        //         desc: `Crafted for contemporary luxury interiors, this premium designer fan
        // combines sculpted aesthetics with precision engineering for a reﬁned
        // living experience. Its sleek aerodynamic proﬁle, integrated ambient
        // lighting, and smooth silent performance create the perfect balance of
        // elegance, comfort, and modern sophistication.`,
        catalogue: "",

        images: [
            "./images/amj-sw-128-black.png",
            "./images/amj-sw-128-bronze-wood.png",
            "./images/amh-sw145-white.png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-sw-128-black-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-sw-128-black-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },







    /* ---------------------------------------------------------------
18) amj-0202
--------------------------------------------------------------- */
    {
        slug: "amj-0202",
        family: "AMJ-0202",
        category: "fans",
        code: "AMJ-0202",
        name: "AMJ-0202",
        type: "Ceiling fan",
        price: 36000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `The AMJ-0202 is crafted to deliver grand performance
with reﬁned elegance. Featuring rich wooden, white and
black ﬁnish blades and a bold contemporary design, it
brings premium aesthetics, powerful airﬂow, and timeless
sophistication to modern living spaces.`,
        catalogue: "",

        images: [
            "./images/amj-0202-black.jpg",
            "./images/amj-0202-white.jpg",
            "./images/amj-0202-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-0202-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-0202-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "60 INCH",
                "Rpm": "180",
                "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "230Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },





    /* ---------------------------------------------------------------
20) amj-8967(Hug)
--------------------------------------------------------------- */
    {
        slug: "amj-8967(Hug)",
        family: "AMJ-8967(Hug)",
        category: "fans",
        code: "AMJ-8967(Hug)",
        name: "AMJ-8967(Hug)",
        type: "Ceiling fan",
        price: 36000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-8967 blends iconic airﬂow with reﬁned elegance,
delivering ultra-eﬃcient performance, smart remote
convenience, and timeless premium design for
sophisticated living spaces.`,
        catalogue: "",

        images: [
            "./images/amj-8967-hug-black.jpg",
            "./images/amj-8967-hug-wood.jpg",
            "./images/amj-8967-hug-white.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8967-hug-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8967-hug-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "54 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
21) amj-8967
--------------------------------------------------------------- */
    {
        slug: "amj-8967",
        family: "AMJ-8967",
        category: "fans",
        code: "AMJ-8967",
        name: "AMJ-8967",
        type: "Ceiling fan",
        price: 36000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-8967 Black embodies modern luxury with powerful
airﬂow, energy-eﬃcient performance, and a sleek
contemporary ﬁnish crafted for elegant interiors.`,
        catalogue: "",

        images: [
            "./images/amj-8967-black.jpg",
            "./images/amj-8967-wood.jpg",
            "./images/amj-8967-white.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8967-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8967-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "54 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
22) amj-5236
--------------------------------------------------------------- */
    {
        slug: "amj-5236",
        family: "AMJ-5236",
        category: "fans",
        code: "AMJ-5236",
        name: "AMJ-5236",
        type: "Ceiling fan",
        price: `21,899`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-5236 is a statement of modern luxury, crafted
with bold minimalism, seamless illumination, and
powerful airﬂow to elevate sophisticated living`,
        catalogue: "",

        images: [
            "./images/amj-5236-black.jpg",
            "./images/amj-5236-white.jpg",
            "./images/amj-5236-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-5236-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-5236-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "300Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
24) amj-T5236
--------------------------------------------------------------- */
    {
        slug: "amj-T5236",
        family: "AMJ-T5236",
        category: "fans",
        code: "AMJ-T5236",
        name: "AMJ-T5236",
        type: "Ceiling fan",
        price: `21,899`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `The AMJ-T5236 combines sleek modern styling with
premium craftsmanship to elevate contemporary
interiors. Its sculpted wood-ﬁnish, black and white ﬁnish
blades, integrated ambient light, and smooth
aerodynamic form deliver powerful comfort with a
reﬁned luxury aesthetic.`,
        catalogue: "",

        images: [
            "./images/amj-t5236-wood.jpg",
            "./images/amj-t5236-black.jpg",
            "./images/amj-t5236-white.jpg",
            "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-t5236-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-t5236-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "250",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "300Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
25) amj-FW052
--------------------------------------------------------------- */
    {
        slug: "amj-FW052",
        family: "AMJ-FW052",
        category: "fans",
        code: "AMJ-FW052",
        name: "AMJ-FW052",
        type: "Ceiling fan",
        price: `21,899`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Silent elegance, smart control a new
definition of luxury for your home.`,
        catalogue: "",

        images: [
            "./images/amj-fw052-dark-wood.jpg",
            "./images/amj-fw052-wood.jpg",
            // "./images/amj-t5236-white.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-fw052-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-fw052-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "Dark/Light Wood",
                "Blade Material": "ABS",
                "Size": "24 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "260M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
26) amj-luxora
--------------------------------------------------------------- */
    {
        slug: "amj-luxora",
        family: "AMJ-luxora",
        category: "fans",
        code: "AMJ-luxora",
        name: "AMJ-luxora",
        type: "Ceiling fan",
        // price: `36,000`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `LUXORA is a masterpiece of contemporary craftsmanship,
this luxury fan features an artistic multi-blade design that
brings movement and elegance into perfect harmony.
Engineered for exceptional performance and visual
sophistication, it transforms modern interiors with its bold
architectural presence.`,
        catalogue: "",

        images: [
            "./images/amj-luxora-wood.jpg",
            "./images/amj-luxora-white.jpg",
            "./images/amj-luxora-black.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-luxora-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-luxora-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "Black/Bronze/Blue(Wood)",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "260",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "280M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },






    /* ---------------------------------------------------------------
27) amj-X9660
--------------------------------------------------------------- */
    {
        slug: "amj-X9660",
        family: "AMJ-X9660",
        category: "fans",
        code: "AMJ-X9660",
        name: "AMJ-X9660",
        type: "Ceiling fan",
        // price: `36,000`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-X9660 Designed to elevate modern luxury spaces,
this premium ceiling fan features elegant wood-ﬁnish
blades, a reﬁned matte-black body, and a soft integrated
LED light. Crafted with precision engineering, it delivers
whisper-quiet performance, powerful airﬂow, and
timeless sophistication.`,
        catalogue: "",

        images: [
            "./images/amj-x9660-wood.jpg",
            "./images/amj-x9660-black.jpg",
            "./images/amj-x9660-blue.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-x9660-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-x9660-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "BLACK/BRONZE/BLUE(WOOD)",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "240M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
28) amj-orbit
--------------------------------------------------------------- */
    {
        slug: "amj-ORBIT",
        family: "AMJ-ORBIT",
        category: "fans",
        code: "AMJ-ORBIT",
        name: "AMJ-ORBIT",
        type: "Ceiling fan",
        price: `27,250`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `This stylish ceiling fan blends form and
functionwith its elegant wooden blades ,
matte black finish, and integrated LED
light-perfect for adding a modern touch to
any room.`,
        catalogue: "",

        images: [
            "./images/amj-orbit-dark-wood.jpg",
            "./images/amj-orbit-wood.jpg",
            // "./images/amj-x9660-blue.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-orbit-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-orbit-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "SOlID WOOD",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "250M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
29) amj-ERA
--------------------------------------------------------------- */
    {
        slug: "amj-ERA",
        family: "AMJ-ERA",
        category: "fans",
        code: "AMJ-ORBIT",
        name: "AMJ-ERA",
        type: "Ceiling fan",
        // price: `27,250`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `This modern coiling fan features a sleok
matte black design with a built-in LED light. It
includes a remote control for adjusting
speed, lighting, and timer settings, making it
both stylish and convenient for any
contemporary room.`,
        catalogue: "",

        images: [
            "./images/amj-era-wood.jpg",
            "./images/amj-era-white.jpg",
            // "./images/amj-x9660-blue.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-era-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-era-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "Wood/white",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                // "Power": "230V 50HZ",
                "Light": "3 Color LED",
                "Air Flow": "280M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
30) amj-FANTENNA
--------------------------------------------------------------- */
    {
        slug: "amj-FANTENNA",
        family: "AMJ-FANTENNA",
        category: "fans",
        code: "AMJ-FANTENNA",
        name: "AMJ-FANTENNA",
        type: "Ceiling fan",
        price: `24,380`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Inspired by ﬂuid modern design, this premium fan showcases sculpted
elegance with seamlessly crafted contours and precision detailing.
Engineered for reﬁned performance and sophisticated interiors, it
delivers a perfect fusion of artistry, comfort, and contemporary luxury.`,
        catalogue: "",

        images: [
            "./images/amj-fanteena-wood.jpg",
            "./images/amj-fanteena-white.jpg",
            "./images/amj-fanteena-dark-wood.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-fanteena-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-fanteena-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "(SOLID/WHITE)Wood",
                // "Blade Material": "ABS",
                "Size": "24 INCH",
                "Rpm": "220",
                "Power": "65W",
                // "Light": "3 Color LED",
                "Air Flow": "280M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
31) amj-8526
--------------------------------------------------------------- */
    {
        slug: "amj-8526",
        family: "AMJ-8526",
        category: "fans",
        code: "AMJ-8526",
        name: "AMJ-8526",
        type: "Ceiling fan",
        price: `25,000`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `A bold expression of modern luxury, this designer fan features a ﬂuid
aerodynamic silhouette crafted to elevate contemporary spaces. With its
artistic form and seamless performance, it delivers reﬁned comfort while
making a striking architectural statement.`,
        catalogue: "",

        images: [
            "./images/amj-8526-wood.jpg",
            "./images/amj-8526-white.jpg",
            "./images/amj-8526-black.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8526-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8526-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/Black/Wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                // "Power": "65W",
                // "Light": "3 Color LED",
                "Speed": "6 Level",
                "Air Flow": "280M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
32) amj-6220
--------------------------------------------------------------- */
    {
        slug: "amj-6220",
        family: "AMJ-6220",
        category: "fans",
        code: "AMJ-6220",
        name: "AMJ-6220",
        type: "Ceiling fan",
        price: `21,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `A reﬁned blend of minimalist design and premium craftsmanship,
this luxury fan is designed to complement sophisticated modern
interiors. Its sculpted proﬁle, seamless detailing, and smooth
airﬂow performance bring together elegance, innovation, and
timeless style.`,
        catalogue: "",

        images: [
            "./images/amj-6220-wood.jpg",
            "./images/amj-6220-white.jpg",
            "./images/amj-6220-black.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-6220-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-6220-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/Black/Wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "270",
                // "Power": "65W",
                // "Light": "3 Color LED",
                "Speed": "6 Level",
                "Air Flow": "270M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },





    /* ---------------------------------------------------------------
33) amj-LORENA
--------------------------------------------------------------- */
    {
        slug: "amj-LORENA",
        family: "AMJ-LORENA",
        category: "fans",
        code: "AMJ-LORENA",
        name: "AMJ-LORENA",
        type: "Ceiling fan",
        price: `23,590`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `This modern coiling fan features a sleok
matte black design with a built-in LED light. It
includes a remote control for adjusting
speed, lighting, and timer settings, making it
both stylish and convenient for any
contemporary room.`,
        catalogue: "",

        images: [
            "./images/amj-lorena-white.jpg",
            "./images/amj-lorena-black.jpg",
            "./images/amj-lorena-white.jpg",
            // "./images/amj-t5236-dark-wood.jpg",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-lorena-down-1.jpg",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-lorena-down-2.jpg",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/Black",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "Power": "18W",
                // "Light": "3 Color LED",
                // "Speed": "6 Level",
                "Air Flow": "250M3/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },















































    /* ---------------------------------------------------------------
                               17) amj-9002
                               --------------------------------------------------------------- */
    {
        slug: "amj-9002",
        family: "AMJ-9002",
        category: "fans",
        code: "AMJ-9002",
        name: "AMJ-9002",
        type: "Ceiling fan",
        price: `22,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-9002 blends sculptural elegance with aerodynamic precision,
          featuring ﬂuid organic blades and a reﬁned motor housing that
          elevate modern interiors. Crafted for premium spaces, it delivers
          smooth high-performance airﬂow with a sophisticated luxury
          presence.
        `,
        catalogue: "",

        images: [
            "./images/amj-9002-wood.png",
            "./images/amj-9002-white.png",
            "./images/amj-9002-black.png",
            // "./images/amj-viniti-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-9002-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-9002-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "24 INCH",
                "Rpm": "480",
                // "Light": "20 W",
                // "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
                               17) amj-venti
                               --------------------------------------------------------------- */
    {
        slug: "amj-venti",
        family: "AMJ-venti",
        category: "fans",
        code: "AMJ-venti",
        name: "AMJ-venti",
        type: "Ceiling fan",
        price: `23,470`,
        // color: { name: "Gray", hex: "#9a9a97" },
        // desc: `AMJ-9002 blends sculptural elegance with aerodynamic precision,
        //      featuring ﬂuid organic blades and a reﬁned motor housing that
        //      elevate modern interiors. Crafted for premium spaces, it delivers
        //      smooth high-performance airﬂow with a sophisticated luxury
        //      presence.

        // `,
        catalogue: "",

        images: [
            "./images/amj-viniti-white.png",
            "./images/amj-viniti-light-wood.png",
            "./images/amj-viniti-dark-wood.png",
            "./images/amj-viniti-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-viniti-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-viniti-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "250",
                // "Light": "20 W",
                // "Power": "230V 50HZ",
                "speed": "6 Level",
                "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
                            17) amj-5201-1
                            --------------------------------------------------------------- */
    {
        slug: "amj-5201-1",
        family: "AMJ-5201-1",
        category: "fans",
        code: "AMJ-5201-1",
        name: "AMJ-5201-1",
        type: "Ceiling fan",
        price: `22,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-5201-1 showcases a reﬁned fusion of natural elegance and
            contemporary luxury, featuring sculpted aerodynamic blades paired
            with a premium motor ﬁnish. Designed to enhance sophisticated
            interiors, it oﬀers smooth, silent airﬂow with an unmistakably upscale
            presence.

        `,
        catalogue: "",

        images: [
            "./images/amj-5201-1-wood.png",
            "./images/amj-5201-1-white.png",
            "./images/amj-5201-1-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-5201-1-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-5201-1-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                // "Light": "20 W",
                // "Power": "230V 50HZ",
                "speed": "6 Level",
                // "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },

    /* ---------------------------------------------------------------
                        17) amj-5201
                        --------------------------------------------------------------- */
    {
        slug: "amj-5201",
        family: "AMJ-5201",
        category: "fans",
        code: "AMJ-5201",
        name: "AMJ-5201",
        type: "Ceiling fan",
        price: `22,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Deﬁned by its sleek suspended structure and ﬂowing blade geometry,
        this fan brings a reﬁned sense of movement and balance to
        contemporary interiors. The slim aerodynamic blades and compact
        motor housing create a lightweight visual appeal while maintaining a
        strong architectural presence. Designed with modern elegance in mind,
        it eﬀortlessly complements premium living spaces with its clean and
        sophisticated form.
        `,
        catalogue: "",

        images: [
            "./images/amj-5201-wood.png",
            "./images/amj-5201-white.png",
            "./images/amj-5201-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-5201-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-5201-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "310",
                // "Light": "20 W",
                "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
                      17) amj-5232
                      --------------------------------------------------------------- */
    {
        slug: "amj-5232",
        family: "AMJ-5232",
        category: "fans",
        code: "AMJ-5232",
        name: "AMJ-5232",
        type: "Ceiling fan",
        price: `22,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-5232 features a sleek contemporary silhouette with softly
        curved aerodynamic blades that create a balanced and
        elegant visual appeal. Its seamless motor integration and
        reﬁned proportions make it a perfect statement piece for
        sophisticated modern interiors while ensuring smooth and
        eﬃcient airﬂow.
        `,
        catalogue: "",

        images: [
            "./images/amj-5232-wood.png",
            "./images/amj-5232-black.png",
            "./images/amj-5232-white.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-5232-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-5232-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "310",
                // "Light": "20 W",
                "Power": "230V 50HZ",
                // "speed": "6 Level",
                "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
                     17) amj-8048
                     --------------------------------------------------------------- */
    {
        slug: "amj-8048",
        family: "AMJ-8048",
        category: "fans",
        code: "AMJ-8048",
        name: "AMJ-8048",
        type: "Ceiling fan",
        price: `23,470`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `A statement in modern minimalism, this fan features a sculpted
three-blade proﬁle with ﬂuid aerodynamic curves that create a clean
and seamless visual presence. Its reﬁned motor housing and balanced
proportions bring a sophisticated architectural appeal, making it ideal
for contemporary luxury interiors. Designed to blend elegance with
performance, the form reﬂects precision craftsmanship and timeless
simplicity.
        `,
        catalogue: "",

        images: [
            "./images/amj-8048-wood.png",
            "./images/amj-8048-black.png",
            "./images/amj-8048-white.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8048-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8048-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "250",
                // "Light": "20 W",
                "speed": "6 Level",
                "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
                   17) amj-6217
                   --------------------------------------------------------------- */
    {
        slug: "amj-6217",
        family: "AMJ-6217",
        category: "fans",
        code: "AMJ-6217",
        name: "AMJ-6217",
        type: "Ceiling fan",
        price: `21,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Crafted with a bold contemporary silhouette, this fan showcases organically contoured blades
that ﬂow seamlessly from the motor body, creating a dynamic and sculptural appearance. Its
futuristic form and smooth aerodynamic structure bring a reﬁned sense of motion and
sophistication to modern living spaces. Designed to stand out while blending eﬀortlessly into
luxury interiors, it reﬂects innovation through pure minimal design.
        `,
        catalogue: "",

        images: [
            "./images/amj-6217-wood.png",
            "./images/amj-6217-black.png",
            "./images/amj-6217-white.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-6217-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-6217-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "250",
                // "Light": "20 W",
                "speed": "6 Level",
                "Air Flow": "280Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
                17) amj-F8102
                --------------------------------------------------------------- */
    {
        slug: "amj-F8102",
        family: "AMJ-F8102",
        category: "fans",
        code: "AMJ-F8102",
        name: "AMJ-F8102",
        type: "Ceiling fan",
        price: `22,700`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Blending timeless craftsmanship with contemporary design, this fan
features sharply proﬁled blades paired with a reﬁned motor structure for a
sophisticated visual presence.
The clean geometry and balanced
proportions create an elegant statement that enhances modern luxury
interiors. Designed with attention to detail, its sleek form delivers a perfect
harmony of style, simplicity, and premium aesthetics.
        `,
        catalogue: "",

        images: [
            "./images/amj-F8012-wood.png",
            "./images/amj-F8012-black.png",
            "./images/amj-F8012-white.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-F8012-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-F8012-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "250",
                // "Light": "20 W",
                // "speed": "6 Level",
                "Air Flow": "270Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
             17) amj-F8103
             --------------------------------------------------------------- */
    {
        slug: "amj-F8103",
        family: "AMJ-F8103",
        category: "fans",
        code: "AMJ-F8103",
        name: "AMJ-F8103",
        type: "Ceiling fan",
        price: `22,700`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-F8013 Designed with a
sleek
low-proﬁle
structure, this hugger fan brings modern
minimalism to spaces with lower ceilings while
maintaining a bold architectural presence. Its slim
aerodynamic blades ﬂow seamlessly into the
compact motor housing, creating a clean and
reﬁned silhouette. Crafted for contemporary luxury
interiors, the design balances understated elegance
with sophisticated simplicity.
        `,
        catalogue: "",

        images: [
            "./images/amj-F8103-wood.png",
            "./images/amj-F8103-whiite.png",
            "./images/amj-F8103-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8000-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8000-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "240",
                // "Light": "20 W",
                // "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
          17) amj-8000
          --------------------------------------------------------------- */
    {
        slug: "amj-8000",
        family: "AMJ-8000",
        category: "fans",
        code: "AMJ-8000",
        name: "AMJ-8000",
        type: "Ceiling fan",
        price: `22,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ-8000 A true expression of minimal design, this fan features softly
contoured blades and a perfectly balanced low-proﬁle form that blends
eﬀortlessly into modern interiors. The seamless integration between the
blades and motor housing creates a clean, uncluttered aesthetic with a
reﬁned architectural appeal. Elegant in its simplicity, the design reﬂects
contemporary sophistication and timeless modern living.
        `,
        catalogue: "",

        images: [
            "./images/amj-8000-bronze-wood.png",
            "./images/amj-8000-black.png",
            "./images/amj-8000-white.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8000-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8000-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "36 INCH",
                "Rpm": "310",
                // "Light": "20 W",
                // "speed": "6 Level",
                "Air Flow": "300Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
      17) amj-mini-8000
      --------------------------------------------------------------- */
    {
        slug: "amj-mini-8000",
        family: "AMJ-mini-8000",
        category: "fans",
        code: "AMJ-mini-8000",
        name: "AMJ-mini-8000",
        type: "Ceiling fan",
        price: `22,900`,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ- 8000 Compact yet visually striking, this mini hugger fan is
designed for modern spaces that demand both elegance and eﬃciency.
Its low-proﬁle structure, sculpted blades, and seamless cylindrical motor
housing create a clean architectural look that sits close to the ceiling
with reﬁned simplicity. Perfect for contemporary interiors, the design
delivers a sophisticated minimal aesthetic in a compact form.
        `,
        catalogue: "",

        images: [
            "./images/amj-8000-mini-broonze-wood.png",
            "./images/amj-8000-mini-white.png",
            "./images/amj-8000-mini-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8000-mini-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8000-mini-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "36 INCH",
                "Rpm": "310",
                // "Light": "20 W",
                // "speed": "6 Level",
                "Air Flow": "300Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },

    /* ---------------------------------------------------------------
        17) amj-mini-8084
        --------------------------------------------------------------- */
    {
        slug: "amj-mini-8084",
        family: "AMJ-mini-8084",
        category: "fans",
        code: "AMJ-mini-8084",
        name: "AMJ-mini-8084",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `Crafted from a premium design perspective, this fan embodies modern
luxury through its compact proportions and ﬂawlessly balanced form.
The smooth cylindrical motor housing paired with elegantly tapered
blades creates a reﬁned visual identity that feels both contemporary and
timeless.
Its
low-proﬁle silhouette enhances the sophistication of
upscale interiors, delivering a clean architectural aesthetic with
understated elegance.
        `,
        catalogue: "",

        images: [
            "./images/amj-mini-8084-bronze-wood.png",
            "./images/amj-mini-8084-white.png",
            "./images/amj-mini-8084-black.png",
            // "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-mini-8084-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-mini-8084-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "42 INCH",
                "Rpm": "310",
                // "Light": "20 W",
                // "speed": "6 Level",
                "Air Flow": "300Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
    17) amj-amj-brisa
    --------------------------------------------------------------- */
    {
        slug: "amj-brisa",
        family: "AMJ-Brisa",
        category: "fans",
        code: "AMJ-Brisa",
        name: "AMJ-Brisa",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ- 8000 Compact yet visually striking, this mini hugger fan is
designed for modern spaces that demand both elegance and eﬃciency.
Its low-proﬁle structure, sculpted blades, and seamless cylindrical motor
housing create a clean architectural look that sits close to the ceiling
with reﬁned simplicity. Perfect for contemporary interiors, the design
delivers a sophisticated minimal aesthetic in a compact form.
        `,
        catalogue: "",

        images: [
            "./images/amj-brisa-white.png",
            "./images/amj-brisa-black.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-brisa-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-brisa-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "Light": "20 W",
                "speed": "6 Level",
                "Air Flow": "250Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },




    /* ---------------------------------------------------------------
    17) amj-001
    --------------------------------------------------------------- */
    {
        slug: "amj-001",
        family: "AMJ-001",
        category: "fans",
        code: "AMJ-001",
        name: "AMJ-001",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        //         desc: `A perfect fusion of decorative artistry and functional design,
        // this fan showcases gracefully contoured blades paired with a
        // reﬁned vintage-inspired structure. Its compact silhouette
        // and premium craftsmanship bring a timeless luxury appeal,
        // making it an elegant addition to sophisticated interior
        // spaces.
        // `,
        catalogue: "",

        images: [
            "./images/amh-001.png",
            // "./images/amj-wall-fan-black-wood.png",
            // "./images/amj-wall-fan-bronze-wood.png",
            // "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amh-001-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amh-001-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
    17) amj-wall-fan
    --------------------------------------------------------------- */
    {
        slug: "amj-wall-fan",
        family: "AMJ-Wall-Fan",
        category: "fans",
        code: "AMJ-Wall-Fan",
        name: "AMJ-Wall-Fan",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `A perfect fusion of decorative artistry and functional design,
this fan showcases gracefully contoured blades paired with a
reﬁned vintage-inspired structure. Its compact silhouette
and premium craftsmanship bring a timeless luxury appeal,
making it an elegant addition to sophisticated interior
spaces.
`,
        catalogue: "",

        images: [
            "./images/amj-wall-fan-black.png",
            "./images/amj-wall-fan-black-wood.png",
            "./images/amj-wall-fan-bronze-wood.png",
            "./images/amj-wall-fan-lilght-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-wallFan-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-wallFan-down-2.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },



    /* ---------------------------------------------------------------
    17) amj-f0092-wood
    --------------------------------------------------------------- */
    {
        slug: "amj-f0092-wood",
        family: "AMJ-f0092-Wood",
        category: "fans",
        code: "AMJ-f0092-Wood",
        name: "AMJ-f0092-Wood",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        //         desc: `Crafted for contemporary luxury interiors, this premium designer fan
        // combines sculpted aesthetics with precision engineering for a reﬁned
        // living experience. Its sleek aerodynamic proﬁle, integrated ambient
        // lighting, and smooth silent performance create the perfect balance of
        // elegance, comfort, and modern sophistication.`,
        catalogue: "",

        images: [
            "./images/amj-f0092-wood.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-f0092-wood-down-1.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-f0092-wood-down-1.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "Black",
                "Blade Material": "ABS",
                "Size": "36 INCH",
                "Rpm": "460",
                "speed": "6 Level",
                "Air Flow": "320Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },


    /* ---------------------------------------------------------------
    17) amj-8084-mini
    --------------------------------------------------------------- */
    {
        slug: "amj-8084-mini",
        family: "AMJ-SW-8084-Mini",
        category: "fans",
        code: "AMJ-SW-8084-Mini",
        name: "AMJ-SW-8084-Mini",
        type: "Ceiling fan",
        // price: 31000,
        // color: { name: "Gray", hex: "#9a9a97" },
        desc: `AMJ- 8000 Compact yet visually striking, this mini
hugger fan is designed for modern spaces that demand
both elegance and eﬃciency. Its low-proﬁle structure,
sculpted blades, and seamless cylindrical motor
housing create a clean architectural look that sits close
to the ceiling with reﬁned simplicity. Perfect for
contemporary interiors, the design delivers a
sophisticated minimal aesthetic in a compact form.
`,
        catalogue: "",

        images: [
            "./images/amj-8084-mini-white.png",
            // "./images/amj-sw-128-bronze-wood.png",
            // "./images/amj-sw-128-black.png",
            // "./images/amj-sw-128-white-black-wood .png",
        ],

        video: "../img/home-video.mp4",
        poster: "https://images.pexels.com/photos/3935353/pexels-photo-3935353.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop",

        // inspire: {
        //     title: "Soft gray, steady air",
        //     text: "A neutral colour and a quiet motor. It keeps the air moving and stays out of the way.",
        //     img: "https://images.pexels.com/photos/3958956/pexels-photo-3958956.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
        // },

        duo: [
            {
                img: "./images/amj-8084-mini-white-down-2.png",
                cap: "A strong, quiet motor built to last."
            },
            {
                img: "./images/amj-8084-mini-white-down-1.png",
                cap: "A smooth finish that is easy to wipe clean."
            }
        ],

        specs: {
            "Feature": {
                "Blade Material": "White/black/wood",
                "Blade Material": "ABS",
                "Size": "52 INCH",
                "Rpm": "230",
                "speed": "6 Level",
                "Air Flow": "260Ms/MIN"
            },
            // "Blade": {
            //     "Blade size": "52 inch",
            //     "Blade count": "3",
            //     "Blade material": "ABS"
            // },
            // "Electrical": {
            //     "Voltage": "220-240V",
            //     "Frequency": "50/60Hz",
            //     "Remote control": "Yes"
            // },
            // "Dimensions": {
            //     "Weight": "6.5 kg"
            // },
            // "Warranty": "2 years on the motor, 1 year on other parts."
        },

        match: ["amj-h001-white", "amj-h001-black", "amj-h001-purple"],
        card: ["./images/AMJ-H001-gray.png", "https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"]
    },







    /* ---------------------------------------------------------------
       NEW PRODUCT: add a comma after the block above and paste a new
       full block here. Change slug, images, video, specs, everything.
       --------------------------------------------------------------- */
];