const sampleMovies = [

    {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: "Action, Sci-Fi, Thriller",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
    trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    plot: "Cobb steals information from his targets by entering their dreams. He is wanted for his alleged role in his wife's murder and his only chance at redemption is to perform a nearly impossible task.",
    poster: "https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/70131314",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/inception/12345"
    }
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    genre: "Adventure, Drama, Sci-Fi",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey","Anne Hathaway","Jessica Chastain","Bill Irwin","Ellen Burstyn","Michael Caine","Matt Damon","Casey Affleck","John Lithgow","Mackenzie Foy"],
    trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    plot: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
    poster: "https://images.justwatch.com/poster/449990/s718/interstellar.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/70305903",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/interstellar/12345"
    }
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: "Action, Crime, Drama",
    director: "Christopher Nolan",
    cast: ["Christian Bale","Heath Ledger","Aaron Eckhart","Michael Caine","Maggie Gyllenhaal","Gary Oldman","Morgan Freeman"],
    trailer: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    plot: "Batman has a new foe, the Joker, who is an accomplished criminal hell-bent on decimating Gotham City. Together with Gordon and Harvey Dent, Batman struggles to thwart the Joker before it is too late.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/70079583",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/the-dark-knight/12345"
    }
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    year: 2019,
    rating: 8.4,
    genre: "Action, Adventure, Sci-Fi",
    director: "Anthony Russo, Joe Russo",
    cast: ["Robert Downey Jr.","Chris Evans","Mark Ruffalo","Chris Hemsworth","Scarlett Johansson","Jeremy Renner","Brie Larson","Paul Rudd","Don Cheadle","Karen Gillan","Josh Brolin"],
    trailer: "https://www.youtube.com/watch?v=TcMBFSGVi1c",
    plot: "After Thanos, an intergalactic warlord, disintegrates half of the universe, the Avengers must reunite and assemble again to reinvigorate their trounced allies and restore balance.",
    poster: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/81027019",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/avengers-endgame/12345"
    }
  },
  {
    id: 5,
    title: "3 Idiots",
    year: 2009,
    rating: 8.4,
    genre: "Comedy, Drama",
    director: "Rajkumar Hirani",
    cast: ["Aamir Khan","R. Madhavan","Sharman Joshi","Kareena Kapoor","Boman Irani","Omi Vaidya","Mona Singh"],
    trailer: "https://www.youtube.com/watch?v=xvszmNXdM4w",
    plot: "In college, Farhan and Raju form a great bond with Rancho due to his positive and refreshing outlook to life. Years later, a bet gives them a chance to look for their long-lost friend whose existence seems rather elusive.",
    poster: "https://preview.redd.it/similar-to-3-idiots-v0-pg9cjuggs95d1.jpeg?auto=webp&s=a46bdbfead93025997f94b092546d6ca22484473",
    ott: {
      netflix: "https://www.netflix.com/title/70299043",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/3-idiots/12345"
    }
  },
  {
    id: 6,
    title: "Dangal",
    year: 2016,
    rating: 8.4,
    genre: "Biography, Drama, Sport",
    director: "Nitesh Tiwari",
    cast: ["Aamir Khan","Sakshi Tanwar","Fatima Sana Shaikh","Sanya Malhotra","Zaira Wasim","Aparshakti Khurana","Suhani Bhatnagar"],
    trailer: "https://www.youtube.com/watch?v=x_7YlGv9u1g",
    plot: "Mahavir Singh Phogat, a former wrestler, decides to fulfil his dream of winning a gold medal for his country by training his daughters for the Commonwealth Games despite the existing social stigmas.",
    poster: "https://m.media-amazon.com/images/M/MV5BMTQ4MzQzMzM2Nl5BMl5BanBnXkFtZTgwMTQ1NzU3MDI@._V1_FMjpg_UX1000_.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/80117263",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/dangal/12345"
    }
  },
  {
    id: 7,
    title: "Bahubali: The Beginning",
    year: 2015,
    rating: 8.0,
    genre: "Action, Drama, Fantasy",
    director: "S.S. Rajamouli",
    cast: ["Prabhas","Rana Daggubati","Anushka Shetty","Tamannaah Bhatia","Ramya Krishnan"],
    trailer: "https://www.youtube.com/watch?v=sOEg_YZQsTI",
    plot: "In the kingdom of Mahishmati, Shivudu falls in love with a young warrior woman. While trying to woo her, he learns about the conflict-ridden past of his family and his true legacy.",
    poster: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p11546593_p_v8_af.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/80010780",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/bahubali-the-beginning/12345"
    }
  },
  {
    id: 8,
    title: "Kabir Singh",
    year: 2019,
    rating: 7.1,
    genre: "Romance, Drama",
    director: "Sandeep Reddy Vanga",
    cast: ["Shahid Kapoor","Kiara Advani","Suresh Oberoi","Arjan Bajwa","Nikitin Dheer","Soham Majumdar"],
    trailer: "https://www.youtube.com/watch?v=RiANSSgCuJk",
    plot: "Kabir, a genius yet hostile medical student, falls in love with Preeti from his college. When Preeti's father spots the couple kissing, he opposes their relationship and decides to marry her off.",
    poster: "https://occ-0-465-448.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABYT8PFu57jucsapnWiqNt_-v4v426KCFvbtFxJp-B7Qn8IeE6gb68oAnyMi4QCvcandR7BflZTHrYkia_iwykluDs0Yqh66Idril.jpg?r=12e",
    ott: {
      netflix: "https://www.netflix.com/title/81123666",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/kabir-singh/12345"
    }
  },
  {
    id: 9,
    title: "Spider-Man: No Way Home",
    year: 2021,
    rating: 8.7,
    genre: "Action, Adventure, Sci-Fi",
    director: "Jon Watts",
    cast: ["Tom Holland","Zendaya","Benedict Cumberbatch","Jacob Batalon","Marisa Tomei"],
    trailer: "https://www.youtube.com/watch?v=JfVOs4VSpmA",
    plot: "Spider-Man seeks the help of Doctor Strange to forget his exposed secret identity as Peter Parker. However, Strange's spell goes horribly wrong, leading to unwanted guests entering their universe.",
    poster: "https://i.ebayimg.com/images/g/ps0AAOSwUvVhyUBx/s-l1600.webp",
    ott: {
      netflix: "https://www.netflix.com/title/81112936",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/spider-man-no-way-home/12345"
    }
  },
  {
    id: 10,
    title: "Doctor Strange",
    year: 2016,
    rating: 7.5,
    genre: "Action, Adventure, Fantasy",
    director: "Scott Derrickson",
    cast: ["Benedict Cumberbatch","Chiwetel Ejiofor","Rachel McAdams","Benedict Wong","Mads Mikkelsen"],
    trailer: "https://www.youtube.com/watch?v=HSzx-zryEgM",
    plot: "In an accident, Stephen Strange, a famous neurosurgeon, loses the ability to use his hands. He goes to visit the mysterious Ancient One to heal himself and becomes a great sorcerer under her tutelage.",
    poster: "https://dailysuperheroes.com/wp-content/uploads/2016/09/cf5nqhcxiae59i9-jpg-large.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/80002462",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/doctor-strange/12345"
    }
  },
  {
    id: 11,
    title: "Guardians of the Galaxy",
    year: 2014,
    rating: 8.0,
    genre: "Action, Adventure, Comedy",
    director: "James Gunn",
    cast: ["Chris Pratt","Zoe Saldana","Dave Bautista","Vin Diesel","Bradley Cooper","Michael Rooker"],
    trailer: "https://www.youtube.com/watch?v=d96cjJhvlMA",
    plot: "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.",
    poster: "https://w0.peakpx.com/wallpaper/169/181/HD-wallpaper-guardians-galaxy-avengers-gamora-guardians-of-the-galaxy-infinity-marvel-movies-star-lord-vol-2.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/80027042",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/guardians-of-the-galaxy/12345"
    }
  },
  {
    id: 12,
    title: "Black Panther",
    year: 2018,
    rating: 7.3,
    genre: "Action, Adventure, Sci-Fi",
    director: "Ryan Coogler",
    cast: ["Chadwick Boseman","Michael B. Jordan","Lupita Nyong'o","Danai Gurira","Letitia Wright","Forest Whitaker"],
    trailer: "https://www.youtube.com/watch?v=xjDjIWPwcPU",
    plot: "Black Panther is the title held by T'Challa, a member of the royal family of the fictional African country of Wakanda. After the death of his father, T'Challa claimed the throne and the role of Black Panther. He was exposed to a mystical herb that enhanced his strength and agility to near-superhuman levels.",
    poster: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/80102303",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/black-panther/12345"
    }
  },
  {
    id: 13,
    title: "Bahubali 2: The Conclusion",
    year: 2017,
    rating: 8.2,
    genre: "Action, Drama, Fantasy",
    director: "S.S. Rajamouli",
    cast: ["Prabhas","Rana Daggubati","Anushka Shetty","Tamannaah Bhatia","Ramya Krishnan"],
    trailer: "https://www.youtube.com/watch?v=G62HrubdD6o",
    plot: "After learning that his father was brutally killed by Bhallaladeva, Mahendra Baahubali raises an army to defeat him and release his mother from the former's captivity.",
    poster: "https://rukminim2.flixcart.com/image/704/844/j3yrfrk0/movie/2/w/b/2017-dvd-reliance-entertainment-hindi-bahubali-2-the-conclusion-original-imaeuzhgynypqpug.jpeg?q=90&crop=false",
    ott: {
      netflix: "https://www.netflix.com/title/80204401",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/bahubali-2-the-conclusion/12345"
    }
  },
  {
    id: 14,
    title: "Padmaavat",
    year: 2018,
    rating: 7.0,
    genre: "Drama, History, Romance",
    director: "Sanjay Leela Bhansali",
    cast: ["Deepika Padukone","Shahid Kapoor","Ranveer Singh","Aditi Rao Hydari","Jim Sarbh"],
    trailer: "https://www.youtube.com/watch?v=O0Np7xR7elI",
    plot: "Queen Padmavati is happily married to a Rajput ruler until a ruthless sultan, Alauddin Khalji, declares war on their kingdom due to his obsession with her.",
    poster: "https://images.plex.tv/photo?size=large-1280&url=https%3A%2F%2Fmetadata-static.plex.tv%2Fa%2Fgracenote%2Fa2920dd2cab8a97ce744081f49cef311.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/80175948",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/padmaavat/12345"
    }
  },
  {
    id: 15,
    title: "Tanhaji: The Unsung Warrior",
    year: 2020,
    rating: 7.4,
    genre: "Action, Biography, Drama",
    director: "Om Raut",
    cast: ["Ajay Devgn","Saif Ali Khan","Kajol","Sharad Kelkar","Luke Kenny"],
    trailer: "https://www.youtube.com/watch?v=Z9CPl2K2KxY",
    plot: "Tanhaji, a Maratha warrior, is Shivaji Maharaj's trusted lieutenant. When the Mughals invade and conquer Kondhana fort, he sets out to reclaim it for his king and country.",
    poster: "https://m.media-amazon.com/images/M/MV5BYzY1YWM5NjUtNWM4YS00Y2YyLTg5YWQtNGY5MWEzYTFmMDQ5XkEyXkFqcGc@._V1_.jpg",
    ott: {
      netflix: "https://www.netflix.com/title/81219345",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/tanhaji-the-unsung-warrior/12345"
    }
  },
  {
    id: 16,
    title: "Chhichhore",
    year: 2019,
    rating: 8.0,
    genre: "Comedy, Drama, Sport",
    director: "Nitesh Tiwari",
    cast: ["Sushant Singh Rajput","Shraddha Kapoor","Varun Sharma","Tushar Pandey","Naveen Polishetty"],
    trailer: "https://www.youtube.com/watch?v=9kg66E-IyH0",
    plot: "A tragic incident forces Anirudh, a middle-aged man, to take a trip down memory lane and reminisce his college days along with his friends, who were labelled as losers.",
    poster: "https://i0.wp.com/kreativemommy.com/wp-content/uploads/2019/10/Chhichhore-movie.png?resize=735,1102&ssl=1",
    ott: {
      netflix: "https://www.netflix.com/title/81101444",
      prime: "https://www.primevideo.com/detail/0G8D8XYZ",
      disney: "https://www.disneyplus.com/movies/chhichhore/12345"
    }
  }
];
export default sampleMovies;
