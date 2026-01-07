export interface Artist {
        artists: ArtistItem[]; 
}

export interface ArtistItem {
                idArtist: string | null; 
                strArtist: string | null; 
                strArtistStripped:string | null;  
                strArtistAlternate: string | null;
                strLabel: string | null;
                idLabel: string | null;
                intFormedYear: string | null;
                intBornYear: string | null;
                intDiedYear: string | null;
                strDisbanded: string | null;
                strStyle: string | null;
                strGenre: string | null;
                strMood: string | null;
                strWebsite: string | null;
                strFacebook: string | null;
                strTwitter: string | null;
                strBiographyEN: string | null;
                strBiographyDE: string | null;
                strBiographyFR: string | null;
                strBiographyCN: string | null;
                strBiographyJP: string | null;
                strBiographyRU: string | null;
                strBiographyES: string | null;
                strBiographyPT: string | null;
                strBiographySE: string | null;
                strBiographyNL: string | null;
                strBiographyNO: string | null;
                strBiographyIL: string | null;
                strBiographyPL: string | null;
                strGender: string | null;
                intMembers: string | null;
                strCountry: string | null;
                strCountryCode: string | null;
                strArtistThumb: string | null;
                strArtistLogo: string | null;
                strArtistCutout: string | null;
                strArtistClearart: string | null;
                strArtistWideThumb: string | null;
                strArtistFanart: string | null;
                strArtistFanart2: string | null;
                strArtistFanart3: string | null;
                strArtistFanart4: string | null;
                strArtistBanner: string | null;
                strMusicBrainzID: string | null;
                strISNIcode: string | null;
                strLastFMChart: string | null;
                intCharted: string | null;
                strLocked: string | null;
}