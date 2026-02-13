export interface RootArtist {
  artists: Artist[]
}

export interface Artist {
  idArtist: string
  strArtist: string
  strArtistStripped: any
  strArtistAlternate: string
  strLabel: any
  idLabel: any
  intFormedYear: string
  intBornYear: string
  intDiedYear: string
  strDisbanded: string
  strStyle: string
  strGenre: string
  strMood: string
  strWebsite: string
  strFacebook: string
  strTwitter: string
  strBiographyEN: string
  strBiographyDE: any
  strBiographyFR: string
  strBiographyCN: any
  strBiographyIT: string
  strBiographyJP: any
  strBiographyRU: any
  strBiographyES: any
  strBiographyPT: any
  strBiographySE: any
  strBiographyNL: any
  strBiographyHU: any
  strBiographyNO: any
  strBiographyIL: any
  strBiographyPL: any
  strGender: string
  intMembers: string
  strCountry: string
  strCountryCode: string
  strArtistThumb: string
  strArtistLogo: string
  strArtistCutout: string
  strArtistClearart: string
  strArtistWideThumb: string
  strArtistFanart: string
  strArtistFanart2: string
  strArtistFanart3: string
  strArtistFanart4: string
  strArtistBanner: string
  strMusicBrainzID: string
  strISNIcode: any
  strLastFMChart: any
  intCharted: string
  strLocked: string
}

export interface RootAlbum {
  album: Album[]
}

export interface Album {
  idAlbum: string
  idArtist: string
  idLabel: any
  strAlbum: string
  strAlbumStripped: string
  strArtist: string
  strArtistStripped: string
  intYearReleased: string
  strStyle?: string
  strGenre?: string
  strLabel: any
  strReleaseFormat: string
  intSales: string
  strAlbumThumb?: string
  strAlbumThumbHQ: any
  strAlbumBack: any
  strAlbumCDart: string
  strAlbumSpine: any
  strAlbum3DCase: any
  strAlbum3DFlat: any
  strAlbum3DFace: any
  strAlbum3DThumb: any
  strDescription: any
  strDescriptionDE: any
  strDescriptionFR: any
  strDescriptionCN: any
  strDescriptionIT: any
  strDescriptionJP: any
  strDescriptionRU: any
  strDescriptionES: any
  strDescriptionPT: any
  strDescriptionSE: any
  strDescriptionNL: any
  strDescriptionHU: any
  strDescriptionNO: any
  strDescriptionIL: any
  strDescriptionPL: any
  intLoved: any
  intScore: any
  intScoreVotes: any
  strReview?: string
  strMood?: string
  strTheme?: string
  strSpeed?: string
  strLocation: any
  strMusicBrainzID: string
  strMusicBrainzArtistID: string
  strAllMusicID: any
  strBBCReviewID: any
  strRateYourMusicID?: string
  strDiscogsID?: string
  strWikidataID?: string
  strWikipediaID?: string
  strGeniusID: any
  strLyricWikiID: any
  strMusicMozID: any
  strItunesID: any
  strAmazonID: any
  strLocked: string
}

