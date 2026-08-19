const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 8.8,
    image:
      "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description:
      "A skilled thief who enters people's dreams is given a chance to erase his past.",
  },

  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 8.7,
    image:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description:
      "A group of explorers travels through a wormhole in space to find a new home for humanity.",
  },

  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 9.0,
    image:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description:
      "Batman faces a dangerous criminal mastermind who plunges Gotham City into chaos.",
  },

  {
    id: 4,
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action",
    rating: 8.4,
    image:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description:
      "The Avengers unite for one final mission to reverse the devastating events of the past.",
  },

  {
    id: 5,
    title: "The Conjuring",
    year: 2013,
    genre: "Horror",
    rating: 7.5,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.HzszdeHVt9p8mcVALMRgpQHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "Paranormal investigators help a family experiencing terrifying supernatural events.",
  },

  {
    id: 6,
    title: "La La Land",
    year: 2016,
    genre: "Romance",
    rating: 8.0,
    image:
      "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    description:
      "A musician and an aspiring actress fall in love while pursuing their dreams in Los Angeles.",
  },

  {
    id: 7,
    title: "Guardians of the Galaxy",
    year: 2014,
    genre: "Action",
    rating: 8.0,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.XycBjUHIzGPksEI8Xp7PewHaLM?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A group of unlikely heroes joins forces to protect the galaxy from a powerful enemy.",
  },

  {
    id: 8,
    title: "The Hangover",
    year: 2009,
    genre: "Comedy",
    rating: 7.7,
    image:
      "https://image.tmdb.org/t/p/original/wTt2BoyAGhr0M00eR1ewVZyQoUq.jpg",
    description:
      "Three friends wake up after a wild night in Las Vegas and try to find their missing friend.",
  },

  {
    id: 9,
    title: "Joker",
    year: 2019,
    genre: "Drama",
    rating: 8.3,
    image:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description:
      "A troubled man descends into madness and becomes a notorious criminal figure.",
  },

  {
    id: 10,
    title: "Titanic",
    year: 1997,
    genre: "Romance",
    rating: 7.9,
    image:
      "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description:
      "A young couple from different social classes fall in love aboard the ill-fated Titanic.",
  },

  {
    id: 11,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    rating: 8.7,
    image:
      "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description:
      "A computer hacker discovers that reality is not what it seems and joins a rebellion.",
  },

  {
    id: 12,
    title: "Spider-Man: No Way Home",
    year: 2021,
    genre: "Action",
    rating: 8.2,
    image:
      "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description:
      "Spider-Man faces villains from different realities after a spell goes wrong.",
  },

  {
    id: 13,
    title: "A Quiet Place",
    year: 2018,
    genre: "Horror",
    rating: 7.5,
    image:
      "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/08/a-quiet-place-franchise-poster.jpg",
    description:
      "A family must live in silence to survive mysterious creatures that hunt by sound.",
  },

  {
    id: 14,
    title: "The Notebook",
    year: 2004,
    genre: "Romance",
    rating: 7.8,
    image:
      "https://m.media-amazon.com/images/M/MV5BZjE0ZjgzMzYtMTAxYi00NGMzLThmZDktNzFlMzA2MWRmYWQ0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    description:
      "A passionate love story follows two young people whose lives are changed by their relationship.",
  },

  {
    id: 15,
    title: "It",
    year: 2017,
    genre: "Horror",
    rating: 7.3,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.bFCb6z18GPPZiRDYmEUHZwHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A group of children face a terrifying supernatural creature that takes the form of a clown.",
  },
    {
    id: 16,
    title: "Sairat",
    year: 2016,
    genre: "Romance",
    rating: 8.2,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.LVUoFkXpMmcc6nVg9-6pbQHaEK?r=0&w=1280&h=720&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A young couple from different social backgrounds falls deeply in love and faces strong opposition.",
  },

  {
    id: 17,
    title: "Natsamrat",
    year: 2016,
    genre: "Drama",
    rating: 8.8,
    image:
      "https://cdn1.marathistars.com/wp-content/uploads/2015/10/Natsamrat-Marathi-Movie-First-Look-Poster.jpg",
    description:
      "A legendary theatre actor struggles with old age, family relationships, and the changing world around him.",
  },

  {
    id: 18,
    title: "Duniyadari",
    year: 2013,
    genre: "Drama",
    rating: 8.0,
    image:
      "https://images.justwatch.com/poster/320913327/s718/duniyadari.jpg",
    description:
      "A young man's college life, friendships, love, and difficult experiences shape his journey.",
  },

  {
    id: 19,
    title: "Timepass",
    year: 2014,
    genre: "Romance",
    rating: 8.0,
    image:
      "https://static.digit.in/OTT/v2/images/timepass-1246461.jpg",
    description:
      "A sweet love story between two young people who come from very different backgrounds.",
  },

  {
    id: 20,
    title: "Killa",
    year: 2014,
    genre: "Drama",
    rating: 8.0,
    image:
      "https://cdn1.marathistars.com/wp-content/uploads/2015/05/Killa-Marathi-Movie.jpg",
    description:
      "A young boy moves to a new town and slowly adjusts to a new school, friends, and environment.",
  },

  {
    id: 21,
    title: "Fandry",
    year: 2013,
    genre: "Drama",
    rating: 8.2,
    image:
      "https://image.tmdb.org/t/p/original/zCeFTfyKDITgfYFg2gEyzubhOD9.jpg",
    description:
      "A young boy dreams of love while struggling against social discrimination and inequality.",
  },

  {
    id: 22,
    title: "Lai Bhaari",
    year: 2014,
    genre: "Action",
    rating: 7.5,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.WRT4bs2GVrXIGYSyxxonlwHaKX?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A powerful action drama about courage, family, revenge, and standing against injustice.",
  },

  {
    id: 23,
    title: "Mumbai Pune Mumbai",
    year: 2010,
    genre: "Romance",
    rating: 7.9,
    image:
      "https://m.media-amazon.com/images/S/pv-target-images/4679182cbd5f47457f8af40c77a41136b91a70efa2a6d4ed8b22592e76127a1e.jpg",
    description:
      "A fun romantic journey between two people from Mumbai and Pune who unexpectedly meet.",
  },

  {
    id: 24,
    title: "Katyar Kaljat Ghusali",
    year: 2015,
    genre: "Drama",
    rating: 8.1,
    image:
      "https://tse1.explicit.bing.net/th/id/OIP.bJUx10utspRtjrdDTpMVYgHaKo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "Two talented classical musicians become rivals in a dramatic story filled with music and emotions.",
  },

  {
    id: 25,
    title: "Harishchandrachi Factory",
    year: 2009,
    genre: "Drama",
    rating: 8.4,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.YLJO8mYfZ-6Mjp0HAutI5AHaCx?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "The inspiring story of Dadasaheb Phalke and his struggle to make India's first full-length feature film.",
  },

  {
    id: 26,
    title: "Deool",
    year: 2011,
    genre: "Drama",
    rating: 8.0,
    image:
      "https://static.digit.in/OTT/v2/images/deool-131357.jpg?tr=w-600",
    description:
      "A thought-provoking story about religion, politics, media, and the transformation of a village.",
  },

  {
    id: 27,
    title: "Naal",
    year: 2018,
    genre: "Drama",
    rating: 8.0,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.3sIhAxgIRH9CAPooxkPB1AHaJS?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A young village boy experiences childhood, family relationships, and the meaning of motherhood.",
  },

  {
    id: 28,
    title: "Shwaas",
    year: 2004,
    genre: "Drama",
    rating: 8.5,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.Tu5D9Y66WBl_jFb9ac72CAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A grandfather and his grandson face an emotional medical journey that changes their lives.",
  },

  {
    id: 29,
    title: "Elizabeth Ekadashi",
    year: 2014,
    genre: "Drama",
    rating: 7.8,
    image:
      "https://zita.se/uploads/images/media/2612/elizabeth%20Ekadashi.jpg",
    description:
      "A young boy tries to save his beloved bicycle while dealing with his family's financial struggles.",
  },

  {
    id: 30,
    title: "Cycle",
    year: 2018,
    genre: "Comedy",
    rating: 7.4,
    image:
      "https://img.airtel.tv/unsafe/fit-in/1600x0/filters:format(webp)/https://xstreamcp-assets-msp.streamready.in/assets/SHEMAROOME/MOVIE/6752cc5150a4e910beb7aac7/images/LANDSCAPE_169/LANDSCAPE_169_Xg2gRX8bT_xl_image_16_9_airtel_1733227285.jpg?o=production",
    description:
      "A simple and humorous village story begins when a man's beloved bicycle goes missing.",
  },
    {
    id: 31,
    title: "3 Idiots",
    year: 2009,
    genre: "Comedy",
    rating: 8.4,
    image:
      "https://wallpapercave.com/wp/wp6568176.jpg",
    description:
      "Three engineering students experience friendship, pressure, love, and the importance of following their dreams.",
  },

  {
    id: 32,
    title: "Dangal",
    year: 2016,
    genre: "Drama",
    rating: 8.3,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.gMLBZAS7zfyBYHb5nrE7zQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A former wrestler trains his daughters to become successful wrestlers despite social and personal challenges.",
  },

  {
    id: 33,
    title: "Zindagi Na Milegi Dobara",
    year: 2011,
    genre: "Drama",
    rating: 8.2,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.ngH5Jm0L7JeCdWEO0AgjcQHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "Three friends go on a road trip through Spain and discover friendship, love, and the importance of living life.",
  },

  {
    id: 34,
    title: "Taare Zameen Par",
    year: 2007,
    genre: "Drama",
    rating: 8.3,
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFuTgWAev4amqPypSChY8W1KV4yaKsg5w-hhIkH3HI-neD1a8byUme1cfFGi8tbcOLyRmBTXAJjjS1Q8TEHJbmlzLXqS6XLpUVJMs7ipblyEkdEOjFQ2zaQE4pKBdKRYXmKkIYaO91IyxX/w1200-h630-p-k-no-nu/taare-zameen-par-2007.jpg",
    description:
      "A teacher helps a young boy discover his talents while understanding the challenges he faces in school.",
  },

  {
    id: 35,
    title: "Andhadhun",
    year: 2018,
    genre: "Thriller",
    rating: 8.2,
    image:
      "https://img.airtel.tv/unsafe/fit-in/1600x0/filters:format(webp)/https://xstreamcp-assets-msp.streamready.in/assets/HOTSTAR_DTH/MOVIE/69c99f3902560909a269ff82/images/LANDSCAPE_169/1774943141915-h?o=production",
    description:
      "A pianist becomes involved in a mysterious murder after witnessing something he was never supposed to see.",
  },

  {
    id: 36,
    title: "Drishyam",
    year: 2015,
    genre: "Thriller",
    rating: 8.2,
    image:
      "https://img.airtel.tv/unsafe/fit-in/1600x0/filters:format(webp)/https://xstreamcp-assets-msp.streamready.in/assets/HOTSTAR_DTH/MOVIE/69dd65d329152b6a65e51c2c/images/LANDSCAPE_169/1776079705439-h?o=production",
    description:
      "A family man uses intelligence and careful planning to protect his family from a serious crime.",
  },

  {
    id: 37,
    title: "Chhichhore",
    year: 2019,
    genre: "Comedy",
    rating: 8.0,
    image:
      "https://tse2.mm.bing.net/th/id/OIP.RkWUj4CFFdgbbvUs-Dd8mQHaDt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "Old college friends reunite and remember their youthful days while teaching an important lesson about failure.",
  },

  {
    id: 38,
    title: "Barfi!",
    year: 2012,
    genre: "Romance",
    rating: 8.1,
    image:
      "https://tse3.mm.bing.net/th/id/OIP.rEi8bHrVX-O_cbG83rtk_gHaKs?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A charming young man and two women experience an emotional story of love, friendship, and acceptance.",
  },

  {
    id: 39,
    title: "Queen",
    year: 2013,
    genre: "Comedy",
    rating: 8.2,
    image:
      "https://st1.bollywoodlife.com/wp-content/uploads/2014/03/motion-poster1.jpg",
    description:
      "After her wedding is unexpectedly cancelled, a young woman travels alone and discovers her independence.",
  },

  {
    id: 40,
    title: "Yeh Jawaani Hai Deewani",
    year: 2013,
    genre: "Romance",
    rating: 7.2,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.pRgxSaJEtTAPdqAH3xJuIwHaJ3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "Four friends experience love, friendship, travel, and the changing priorities of life.",
  },

  {
    id: 41,
    title: "Kabir Singh",
    year: 2019,
    genre: "Romance",
    rating: 7.0,
    image:
      "https://tse4.mm.bing.net/th/id/OIP.fP0vAjfpBXDsICL2lxQMhgAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A talented but troubled surgeon struggles to deal with heartbreak and his destructive emotions.",
  },

  {
    id: 42,
    title: "Gully Boy",
    year: 2019,
    genre: "Drama",
    rating: 7.9,
    image:
      "https://images.fandango.com/ImageRenderer/820/0/redesign/static/img/default_poster.png/0/images/masterrepository/fandango/216900/GullyBoy2019.jpg",
    description:
      "A young man from Mumbai discovers his passion for rap and fights to make his voice heard.",
  },

  {
    id: 43,
    title: "PK",
    year: 2014,
    genre: "Comedy",
    rating: 8.1,
    image:
      "https://tse1.explicit.bing.net/th/id/OIP.QEu0wqXDOLHast_9RSJvoAHaLG?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "An innocent alien stranded on Earth questions society, religion, and the beliefs people follow.",
  },

  {
    id: 44,
    title: "Bajrangi Bhaijaan",
    year: 2015,
    genre: "Drama",
    rating: 8.1,
    image:
      "https://m.media-amazon.com/images/M/MV5BYzVjMjZiNGUtZjZiNy00Yzg4LWEzYzYtMmI1NDg5NWNiNjUwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    description:
      "A kind-hearted man helps a lost Pakistani girl return safely to her family across the border.",
  },

  {
    id: 45,
    title: "Stree",
    year: 2018,
    genre: "Horror",
    rating: 7.5,
    image:
      "https://tse1.mm.bing.net/th/id/OIP.ju3Hg8Sk2pGxYYOWVKR4MQHaKs?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description:
      "A small town is haunted by a mysterious woman who appears at night, mixing horror with comedy.",
  },
];

export default movies;