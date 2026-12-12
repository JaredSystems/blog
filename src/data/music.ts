type Track = {
  title: string;
  featuring?: string;
  preview: string;
  url: string;
};

type Album = {
  title: string;
  artist: string;
  year: number;
  cover: string;
  tracks: Track[];
};

export const musicAlbums: Album[] = [
  {
    title: "My Beautiful Dark Twisted Fantasy",
    artist: "Kanye West",
    year: 2010,
    cover: "/music/my-beautiful-dark-twisted-fantasy.jpg",
    tracks: [
      {
        title: "Devil in a New Dress",
        featuring: "Rick Ross",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c2/04/13/c20413d9-7193-e13d-ca4a-b1e2f300819c/mzaf_169291484033475156.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/devil-in-a-new-dress-feat-rick-ross/1443160553?i=1443160697",
      },
      {
        title: "Gorgeous",
        featuring: "Kid Cudi & Raekwon",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4a/6f/21/4a6f2171-19a6-a68f-a940-77c9af184929/mzaf_6516755857247429626.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/gorgeous-feat-kid-cudi-raekwon/1443160553?i=1443160559",
      },
      {
        title: "Lost in the World",
        featuring: "Bon Iver",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3c/94/32/3c943208-4ba5-2ca8-5796-3dce513b775d/mzaf_7854079788380600198.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/lost-in-the-world-feat-bon-iver/1443160553?i=1443160706",
      },
    ],
  },
  {
    title: "Graduation",
    artist: "Kanye West",
    year: 2007,
    cover: "/music/graduation.jpg",
    tracks: [
      {
        title: "Homecoming",
        featuring: "Chris Martin",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b2/29/d2/b229d2e4-b151-a843-3582-edeb5172a197/mzaf_11876620842438510483.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/homecoming-feat-chris-martin/1442845779?i=1442846735",
      },
    ],
  },
  {
    title: "ye",
    artist: "Kanye West",
    year: 2018,
    cover: "/music/ye.jpg",
    tracks: [
      {
        title: "Ghost Town",
        featuring: "PARTYNEXTDOOR",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/44/4e/f1/444ef1f6-7655-3942-1751-7696cb55e27e/mzaf_6604609548483025737.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/ghost-town-feat-partynextdoor/1441460375?i=1441460621",
      },
    ],
  },
  {
    title: "Yeezus",
    artist: "Kanye West",
    year: 2013,
    cover: "/music/yeezus.jpg",
    tracks: [
      {
        title: "Hold My Liquor",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/60/60/5c/60605cd7-91c0-eccc-9d8c-facce45b219e/mzaf_9940248228046037401.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/hold-my-liquor/1440873068?i=1440873239",
      },
      {
        title: "New Slaves",
        preview:
          "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0d/d1/64/0dd1649a-ee3b-9344-8a83-cc6491e0ebf6/mzaf_10868908415384210018.plus.aac.p.m4a",
        url: "https://music.apple.com/us/album/new-slaves/1440873068?i=1440873235",
      },
    ],
  },
];
