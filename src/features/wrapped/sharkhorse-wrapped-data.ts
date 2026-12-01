/**
 * The numbers behind the Sharkhorse Wrapped recap, frozen as of 2026-11-30.
 *
 * A snapshot rather than a query on purpose: the page is public, so it cannot
 * call the authed API, and the three seasons it covers are finished — S48's
 * Challenger grand final was the last game. Computed from `match`,
 * `match_player` and `match_draft` for team 9403219 in leagues 19137 (S46),
 * 19554 (S47) and 20077 (S48); players are keyed by account and shown under
 * their latest name. Two S46 games against BUTCUM have no BUTCUM bans at the
 * source and one S47 game was All Pick, which is why bans cover
 * 66 games rather than 69.
 *
 * The titles are the one thing the database cannot say: they come from the
 * AD2L playon brackets (Challenger champions in S47 and S48). S47's first
 * playoff series was a 9 to 5 Guys forfeit, so it carries no games.
 *
 * `pubStacks` is not league data either: it comes from each regular's full
 * OpenDota match history as of 2026-11-30 — matchmaking pubs (normal and
 * ranked), Turbo excluded, "together" meaning the same side of the same match.
 *
 * `fights` combines OpenDota's parsed teamfights (3+ hero deaths, 15 s apart
 * at most; 67 games, the two hand-entered S47 games have none) with the local
 * replay logs for initiations and ganks (46 S47–S48 games). An initiation is
 * the first hero hit or spell of the exchange leading into a fight's first
 * death (no pause over 4 s); a gank is an enemy hero killed outside any
 * teamfight with 2+ Sharkhorse heroes credited (killer, or damage/debuff/cast
 * on the victim in the last 17 s). Checked against the 123 deaths whose log
 * carries the game's own assist list: it finds 366 of 368 credited heroes,
 * adds 12 extra, and gets the exact set right on 109 of the 123.
 *
 * `meteorHammer` counts purchases from OpenDota's purchase logs (67 games)
 * and Meteor Hammer damage to towers from the S47–S48 replay logs; S46 has no
 * replays, so its damage is null rather than zero.
 */

export const WRAPPED = {
  team: "Sharkhorse",
  seasonsLabel: "AD2L Seasons 46–48",
  totals: {
    games: 69,
    wins: 48,
    losses: 21,
    minutes: 3174,
    leagueNights: 31,
    kills: 2547,
  },
  seasons: [
    {
      label: "S46",
      wins: 14,
      losses: 7,
      title: false,
    },
    {
      label: "S47",
      wins: 13,
      losses: 5,
      title: true,
    },
    {
      label: "S48",
      wins: 21,
      losses: 9,
      title: true,
    },
  ],
  fastestWin: {
    seconds: 1533,
    opponent: "FOR GLORTTT",
    season: "S47",
  },
  longestWin: {
    seconds: 4183,
    opponent: "Derailed Gaming",
    season: "S47",
  },
  topHeroes: [
    {
      hero: 30,
      games: 24,
      wins: 19,
      players: [
        {
          name: "Alca",
          wins: 10,
          losses: 1,
        },
        {
          name: "EpiPen",
          wins: 8,
          losses: 3,
        },
        {
          name: "suburbanmyth",
          wins: 1,
          losses: 1,
        },
      ],
    },
    {
      hero: 54,
      games: 18,
      wins: 12,
      players: [
        {
          name: "scsper",
          wins: 12,
          losses: 5,
        },
        {
          name: "Dominus Tecum",
          wins: 0,
          losses: 1,
        },
      ],
    },
    {
      hero: 135,
      games: 13,
      wins: 10,
      players: [
        {
          name: "Maroso",
          wins: 9,
          losses: 3,
        },
        {
          name: "Alca",
          wins: 1,
          losses: 0,
        },
      ],
    },
    {
      hero: 2,
      games: 13,
      wins: 7,
      players: [
        {
          name: "Blackacre",
          wins: 7,
          losses: 5,
        },
        {
          name: "Maroso",
          wins: 0,
          losses: 1,
        },
      ],
    },
    {
      hero: 8,
      games: 11,
      wins: 9,
      players: [
        {
          name: "scsper",
          wins: 9,
          losses: 2,
        },
      ],
    },
  ],
  witchDoctorFirstPicks: 18,
  bansAgainst: {
    total: 462,
    games: 66,
    distinctHeroes: 81,
    top: [
      {
        hero: 103,
        bans: 53,
      },
      {
        hero: 54,
        bans: 20,
      },
      {
        hero: 107,
        bans: 19,
      },
      {
        hero: 100,
        bans: 19,
      },
      {
        hero: 30,
        bans: 17,
      },
    ],
  },
  banMagnet: {
    name: "the aeroman",
    heroes: [103, 100, 107],
    bans: 91,
    games: 26,
    wins: 21,
    elderTitan: {
      wins: 7,
      losses: 1,
    },
  },
  roster: [
    {
      name: "the aeroman",
      games: 69,
      wins: 48,
      losses: 21,
      seasons: ["S46", "S47", "S48"],
    },
    {
      name: "scsper",
      games: 64,
      wins: 44,
      losses: 20,
      seasons: ["S46", "S47", "S48"],
    },
    {
      name: "Blackacre",
      games: 49,
      wins: 35,
      losses: 14,
      seasons: ["S46", "S47", "S48"],
    },
    {
      name: "FishC",
      games: 39,
      wins: 27,
      losses: 12,
      seasons: ["S46", "S47"],
    },
    {
      name: "Alca",
      games: 31,
      wins: 23,
      losses: 8,
      seasons: ["S46", "S47"],
    },
    {
      name: "EpiPen",
      games: 30,
      wins: 21,
      losses: 9,
      seasons: ["S48"],
    },
    {
      name: "Maroso",
      games: 29,
      wins: 22,
      losses: 7,
      seasons: ["S46", "S47", "S48"],
    },
    {
      name: "Dominus Tecum",
      games: 23,
      wins: 16,
      losses: 7,
      seasons: ["S48"],
    },
  ],
  standIns: {
    players: 4,
    games: 11,
  },
  signatures: [
    {
      name: "Blackacre",
      hero: 96,
      wins: 4,
      losses: 0,
    },
    {
      name: "FishC",
      hero: 108,
      wins: 3,
      losses: 0,
    },
    {
      name: "Dominus Tecum",
      hero: 93,
      wins: 3,
      losses: 0,
    },
    {
      name: "Alca",
      hero: 30,
      wins: 10,
      losses: 1,
    },
    {
      name: "the aeroman",
      hero: 103,
      wins: 7,
      losses: 1,
    },
    {
      name: "Maroso",
      hero: 126,
      wins: 5,
      losses: 1,
    },
    {
      name: "scsper",
      hero: 8,
      wins: 9,
      losses: 2,
    },
    {
      name: "EpiPen",
      hero: 30,
      wins: 8,
      losses: 3,
    },
  ],
  pools: [
    {
      name: "the aeroman",
      heroes: 21,
      games: 69,
    },
    {
      name: "FishC",
      heroes: 17,
      games: 39,
    },
    {
      name: "scsper",
      heroes: 15,
      games: 64,
    },
    {
      name: "Dominus Tecum",
      heroes: 14,
      games: 23,
    },
    {
      name: "Blackacre",
      heroes: 14,
      games: 49,
    },
    {
      name: "Maroso",
      heroes: 12,
      games: 29,
    },
    {
      name: "EpiPen",
      heroes: 8,
      games: 30,
    },
    {
      name: "Alca",
      heroes: 7,
      games: 31,
    },
  ],
  firstPicks: {
    games: 68,
    support: {
      games: 52,
      wins: 38,
    },
    core: {
      games: 16,
      wins: 9,
    },
    topPlayer: {
      name: "Alca",
      count: 21,
      wins: 17,
      gamesPlayed: 31,
    },
    topHero: {
      hero: 30,
      count: 18,
      wins: 14,
    },
  },
  heroUniverse: {
    total: 127,
    contested: 119,
    sharkPicked: 78,
    sharkNeverPicked: 49,
    untouched: [61, 81, 66, 58, 10, 89, 109, 92],
  },
  bannedNeverPlayed: {
    hero: 85,
    bans: 17,
    wins: 6,
    losses: 3,
  },
  titles: ["S47", "S48"],
  wards: [
    {
      name: "the aeroman",
      seasons: [
        {
          label: "S46",
          games: 21,
          placedGames: 21,
          obs: 176,
          sen: 423,
          dewardGames: 0,
          obsDewards: 0,
          senDewards: 0,
        },
        {
          label: "S47",
          games: 18,
          placedGames: 16,
          obs: 131,
          sen: 288,
          dewardGames: 16,
          obsDewards: 59,
          senDewards: 102,
        },
        {
          label: "S48",
          games: 30,
          placedGames: 30,
          obs: 194,
          sen: 375,
          dewardGames: 30,
          obsDewards: 79,
          senDewards: 129,
        },
      ],
    },
    {
      name: "Alca",
      seasons: [
        {
          label: "S46",
          games: 19,
          placedGames: 19,
          obs: 194,
          sen: 329,
          dewardGames: 0,
          obsDewards: 0,
          senDewards: 0,
        },
        {
          label: "S47",
          games: 12,
          placedGames: 10,
          obs: 88,
          sen: 178,
          dewardGames: 10,
          obsDewards: 26,
          senDewards: 46,
        },
        {
          label: "S48",
          games: 0,
          placedGames: 0,
          obs: 0,
          sen: 0,
          dewardGames: 0,
          obsDewards: 0,
          senDewards: 0,
        },
      ],
    },
    {
      name: "EpiPen",
      seasons: [
        {
          label: "S46",
          games: 0,
          placedGames: 0,
          obs: 0,
          sen: 0,
          dewardGames: 0,
          obsDewards: 0,
          senDewards: 0,
        },
        {
          label: "S47",
          games: 0,
          placedGames: 0,
          obs: 0,
          sen: 0,
          dewardGames: 0,
          obsDewards: 0,
          senDewards: 0,
        },
        {
          label: "S48",
          games: 30,
          placedGames: 30,
          obs: 283,
          sen: 649,
          dewardGames: 30,
          obsDewards: 88,
          senDewards: 187,
        },
      ],
    },
  ],
  campsStacked: {
    players: [
      {
        name: "the aeroman",
        seasons: [
          {
            label: "S46",
            games: 21,
            dataGames: 21,
            stacked: 129,
          },
          {
            label: "S47",
            games: 18,
            dataGames: 16,
            stacked: 65,
          },
          {
            label: "S48",
            games: 30,
            dataGames: 30,
            stacked: 140,
          },
        ],
      },
      {
        name: "scsper",
        seasons: [
          {
            label: "S46",
            games: 21,
            dataGames: 21,
            stacked: 22,
          },
          {
            label: "S47",
            games: 18,
            dataGames: 16,
            stacked: 23,
          },
          {
            label: "S48",
            games: 25,
            dataGames: 25,
            stacked: 22,
          },
        ],
      },
      {
        name: "Alca",
        seasons: [
          {
            label: "S46",
            games: 19,
            dataGames: 19,
            stacked: 46,
          },
          {
            label: "S47",
            games: 12,
            dataGames: 10,
            stacked: 12,
          },
          {
            label: "S48",
            games: 0,
            dataGames: 0,
            stacked: 0,
          },
        ],
      },
      {
        name: "EpiPen",
        seasons: [
          {
            label: "S46",
            games: 0,
            dataGames: 0,
            stacked: 0,
          },
          {
            label: "S47",
            games: 0,
            dataGames: 0,
            stacked: 0,
          },
          {
            label: "S48",
            games: 30,
            dataGames: 30,
            stacked: 45,
          },
        ],
      },
      {
        name: "Dominus Tecum",
        seasons: [
          {
            label: "S46",
            games: 0,
            dataGames: 0,
            stacked: 0,
          },
          {
            label: "S47",
            games: 0,
            dataGames: 0,
            stacked: 0,
          },
          {
            label: "S48",
            games: 23,
            dataGames: 23,
            stacked: 44,
          },
        ],
      },
      {
        name: "FishC",
        seasons: [
          {
            label: "S46",
            games: 21,
            dataGames: 21,
            stacked: 25,
          },
          {
            label: "S47",
            games: 18,
            dataGames: 16,
            stacked: 7,
          },
          {
            label: "S48",
            games: 0,
            dataGames: 0,
            stacked: 0,
          },
        ],
      },
      {
        name: "Blackacre",
        seasons: [
          {
            label: "S46",
            games: 19,
            dataGames: 19,
            stacked: 13,
          },
          {
            label: "S47",
            games: 2,
            dataGames: 2,
            stacked: 0,
          },
          {
            label: "S48",
            games: 28,
            dataGames: 28,
            stacked: 18,
          },
        ],
      },
      {
        name: "Maroso",
        seasons: [
          {
            label: "S46",
            games: 2,
            dataGames: 2,
            stacked: 2,
          },
          {
            label: "S47",
            games: 13,
            dataGames: 11,
            stacked: 6,
          },
          {
            label: "S48",
            games: 14,
            dataGames: 14,
            stacked: 10,
          },
        ],
      },
    ],
    standIns: [
      {
        label: "S46",
        games: 2,
        dataGames: 2,
        stacked: 4,
      },
      {
        label: "S47",
        games: 9,
        dataGames: 9,
        stacked: 28,
      },
      {
        label: "S48",
        games: 0,
        dataGames: 0,
        stacked: 0,
      },
    ],
    team: [
      {
        label: "S46",
        games: 21,
        dataGames: 21,
        stacked: 241,
      },
      {
        label: "S47",
        games: 18,
        dataGames: 16,
        stacked: 141,
      },
      {
        label: "S48",
        games: 30,
        dataGames: 30,
        stacked: 279,
      },
    ],
  },
  records: [
    {
      key: "kills",
      label: "Most kills",
      value: 21,
      holders: [
        {
          name: "Dominus Tecum",
          hero: 126,
          kda: "21/1/5",
          opponent: "My Team sucks (SUX)",
          season: "S48",
          won: true,
        },
        {
          name: "Maroso",
          hero: 135,
          kda: "21/2/15",
          opponent: "Castaway Baes",
          season: "S48",
          won: true,
        },
      ],
    },
    {
      key: "assists",
      label: "Most assists",
      value: 35,
      holders: [
        {
          name: "the aeroman",
          hero: 51,
          kda: "3/1/35",
          opponent: "Savage Sabres",
          season: "S47",
          won: true,
        },
      ],
    },
    {
      key: "heroDamage",
      label: "Most hero damage",
      value: 81505,
      holders: [
        {
          name: "Dominus Tecum",
          hero: 54,
          kda: "15/4/15",
          opponent: "Curio Curators",
          season: "S48",
          won: false,
        },
      ],
    },
    {
      key: "buildingDamage",
      label: "Most building damage",
      value: 25635,
      holders: [
        {
          name: "scsper",
          hero: 56,
          kda: "17/9/18",
          opponent: "Savage Sabres",
          season: "S47",
          won: true,
        },
      ],
    },
    {
      key: "heroDamagePerMin",
      label: "Most hero damage / min",
      value: 1328,
      holders: [
        {
          name: "scsper",
          hero: 12,
          kda: "17/5/16",
          opponent: "Random Gaming",
          season: "S47",
          won: true,
        },
      ],
    },
    {
      key: "kda",
      label: "Best KDA",
      value: 38,
      holders: [
        {
          name: "the aeroman",
          hero: 51,
          kda: "3/1/35",
          opponent: "Savage Sabres",
          season: "S47",
          won: true,
        },
      ],
    },
    {
      key: "gpm",
      label: "Most GPM",
      value: 892,
      holders: [
        {
          name: "scsper",
          hero: 8,
          kda: "17/4/11",
          opponent: "Derailed Gaming",
          season: "S47",
          won: true,
        },
      ],
    },
    {
      key: "xpm",
      label: "Most XPM",
      value: 1273,
      holders: [
        {
          name: "scsper",
          hero: 67,
          kda: "8/5/20",
          opponent: "Team Unrivaled",
          season: "S46",
          won: true,
        },
      ],
    },
    {
      key: "wardsPlaced",
      label: "Most wards placed",
      value: 60,
      holders: [
        {
          name: "the aeroman",
          hero: 84,
          kda: "0/10/30",
          opponent: "Team Blunder",
          season: "S46",
          won: false,
        },
      ],
    },
    {
      key: "wardsDewarded",
      label: "Most wards dewarded",
      value: 19,
      holders: [
        {
          name: "the aeroman",
          hero: 86,
          kda: "3/9/19",
          opponent: "Random Gaming",
          season: "S47",
          won: false,
        },
        {
          name: "EpiPen",
          hero: 30,
          kda: "14/10/21",
          opponent: "Disinformation Campaign",
          season: "S48",
          won: false,
        },
      ],
    },
    {
      key: "campsStacked",
      label: "Most camps stacked",
      value: 32,
      holders: [
        {
          name: "the aeroman",
          hero: 131,
          kda: "1/3/18",
          opponent: "Get Ganked Challenger 2",
          season: "S48",
          won: true,
        },
      ],
    },
  ],
  pubStacks: {
    firstTogether: "2022-01-09",
    sizes: [
      {
        size: 2,
        y2026: {
          games: 651,
          wins: 337,
        },
        allTime: {
          games: 2227,
          wins: 1159,
        },
      },
      {
        size: 3,
        y2026: {
          games: 287,
          wins: 138,
        },
        allTime: {
          games: 517,
          wins: 251,
        },
      },
      {
        size: 4,
        y2026: {
          games: 78,
          wins: 44,
        },
        allTime: {
          games: 106,
          wins: 53,
        },
      },
      {
        size: 5,
        y2026: {
          games: 43,
          wins: 20,
        },
        allTime: {
          games: 49,
          wins: 21,
        },
      },
    ],
    pairs: [
      {
        players: ["the aeroman", "FishC"],
        y2026: {
          games: 365,
          wins: 192,
        },
        allTime: {
          games: 585,
          wins: 298,
        },
      },
      {
        players: ["scsper", "Blackacre"],
        y2026: {
          games: 274,
          wins: 137,
        },
        allTime: {
          games: 405,
          wins: 199,
        },
      },
      {
        players: ["scsper", "Alca"],
        y2026: {
          games: 263,
          wins: 123,
        },
        allTime: {
          games: 1003,
          wins: 482,
        },
      },
      {
        players: ["scsper", "Maroso"],
        y2026: {
          games: 258,
          wins: 139,
        },
        allTime: {
          games: 1208,
          wins: 649,
        },
      },
      {
        players: ["the aeroman", "scsper"],
        y2026: {
          games: 179,
          wins: 88,
        },
        allTime: {
          games: 223,
          wins: 104,
        },
      },
      {
        players: ["scsper", "FishC"],
        y2026: {
          games: 131,
          wins: 64,
        },
        allTime: {
          games: 149,
          wins: 70,
        },
      },
    ],
  },
  blackacre: {
    s48: {
      games: 28,
      wins: 19,
      of: 30,
    },
    s48Playoffs: {
      games: 16,
      wins: 10,
      of: 16,
    },
    grandFinal: {
      played: 5,
      of: 5,
    },
    deciderHero: 108,
  },
  weirdestGame: {
    season: "S47",
    date: "June 11, 2026",
    opponent: "Savage Sabres",
    started: "11:03 PM",
    previousEnded: "9:59 PM",
    seconds: 2987,
    won: true,
    lineup: [
      {
        name: "scsper",
        hero: 56,
        position: 1,
        usual: 1,
        kda: "17/9/18",
      },
      {
        name: "FishC",
        hero: 42,
        position: 2,
        usual: 3,
        kda: "13/6/24",
      },
      {
        name: "Alca",
        hero: 135,
        position: 3,
        usual: 5,
        kda: "8/4/27",
      },
      {
        name: "MrPiffles",
        hero: 26,
        position: 4,
        usual: null,
        kda: "5/8/28",
      },
      {
        name: "the aeroman",
        hero: 100,
        position: 5,
        usual: 4,
        kda: "11/11/33",
      },
    ],
    sub: {
      name: "MrPiffles",
      wins: 1,
      games: 1,
      bestWinRate: true,
    },
    dawnbreaker: {
      alca: {
        wins: 1,
        losses: 0,
      },
      maroso: {
        wins: 9,
        losses: 3,
      },
    },
    records: [
      {
        label: "Most building damage",
        value: 25635,
        holder: "scsper",
      },
    ],
  },
  marosoS48: {
    games: 14,
    of: 30,
    grandFinal: {
      played: 5,
      of: 5,
    },
  },
  fights: {
    seasons: [
      {
        label: "S46",
        games: 21,
        fights: 175,
        won: 88,
        lost: 67,
        even: 20,
      },
      {
        label: "S47",
        games: 16,
        fights: 164,
        won: 81,
        lost: 67,
        even: 16,
      },
      {
        label: "S48",
        games: 30,
        fights: 242,
        won: 144,
        lost: 75,
        even: 23,
      },
    ],
    initiations: {
      games: 46,
      fights: 406,
      ours: 195,
      won: 120,
      lost: 66,
      even: 9,
      top: [
        {
          name: "the aeroman",
          count: 36,
        },
        {
          name: "Dominus Tecum",
          count: 32,
        },
        {
          name: "Blackacre",
          count: 29,
        },
        {
          name: "scsper",
          count: 27,
        },
        {
          name: "FishC",
          count: 22,
        },
      ],
    },
    ganks: {
      games: 46,
      total: 778,
      top: [
        {
          name: "the aeroman",
          count: 502,
          of: 778,
        },
        {
          name: "scsper",
          count: 362,
          of: 681,
        },
        {
          name: "Blackacre",
          count: 349,
          of: 497,
        },
        {
          name: "EpiPen",
          count: 288,
          of: 482,
        },
        {
          name: "Maroso",
          count: 275,
          of: 452,
        },
      ],
    },
  },
  meteorHammer: {
    seasons: [
      {
        label: "S46",
        bought: 2,
        towerDamage: null,
        otherBuildingDamage: null,
      },
      {
        label: "S47",
        bought: 1,
        towerDamage: 2053,
        otherBuildingDamage: 319,
      },
      {
        label: "S48",
        bought: 8,
        towerDamage: 15543,
        otherBuildingDamage: 7588,
      },
    ],
    buyers: [
      {
        name: "the aeroman",
        bought: 10,
      },
      {
        name: "Maroso",
        bought: 1,
      },
    ],
    lastSecond: {
      name: "the aeroman",
      hero: 88,
      season: "S48",
      secondsBeforeEnd: 24,
    },
  },
  playoffs: {
    S47: [
      {
        stage: "Round 1",
        opponent: "9 to 5 Guys",
        date: "Jul 2",
        games: [],
        forfeit: true,
      },
      {
        stage: "Round 2",
        opponent: "Savage Sabres",
        date: "Jul 16",
        games: [true, true],
        forfeit: false,
      },
      {
        stage: "Final",
        opponent: "Random Gaming",
        date: "Jul 30",
        games: [true, true],
        forfeit: false,
      },
    ],
    S48: [
      {
        stage: "Round 1",
        opponent: "Get Ganked Challenger 2",
        date: "Oct 22",
        games: [true, false, false],
        forfeit: false,
      },
      {
        stage: "Lower bracket",
        opponent: "Castaway Baes",
        date: "Oct 29",
        games: [true, true],
        forfeit: false,
      },
      {
        stage: "Lower bracket",
        opponent: "Curio Curators",
        date: "Nov 5",
        games: [false, true, true],
        forfeit: false,
      },
      {
        stage: "Lower bracket",
        opponent: "Get Ganked Challenger 2",
        date: "Nov 12",
        games: [false, true, true],
        forfeit: false,
      },
      {
        stage: "Grand final",
        opponent: "Disinformation Campaign",
        date: "Nov 22",
        games: [false, false, true, true, true],
        forfeit: false,
      },
    ],
  },
  heroes: {
    "2": {
      name: "Axe",
      slug: "axe",
    },
    "8": {
      name: "Juggernaut",
      slug: "juggernaut",
    },
    "10": {
      name: "Morphling",
      slug: "morphling",
    },
    "12": {
      name: "Phantom Lancer",
      slug: "phantom_lancer",
    },
    "26": {
      name: "Lion",
      slug: "lion",
    },
    "30": {
      name: "Witch Doctor",
      slug: "witch_doctor",
    },
    "42": {
      name: "Wraith King",
      slug: "skeleton_king",
    },
    "51": {
      name: "Clockwerk",
      slug: "rattletrap",
    },
    "54": {
      name: "Lifestealer",
      slug: "life_stealer",
    },
    "56": {
      name: "Clinkz",
      slug: "clinkz",
    },
    "58": {
      name: "Enchantress",
      slug: "enchantress",
    },
    "61": {
      name: "Broodmother",
      slug: "broodmother",
    },
    "66": {
      name: "Chen",
      slug: "chen",
    },
    "67": {
      name: "Spectre",
      slug: "spectre",
    },
    "81": {
      name: "Chaos Knight",
      slug: "chaos_knight",
    },
    "84": {
      name: "Ogre Magi",
      slug: "ogre_magi",
    },
    "85": {
      name: "Undying",
      slug: "undying",
    },
    "86": {
      name: "Rubick",
      slug: "rubick",
    },
    "88": {
      name: "Nyx Assassin",
      slug: "nyx_assassin",
    },
    "89": {
      name: "Naga Siren",
      slug: "naga_siren",
    },
    "92": {
      name: "Visage",
      slug: "visage",
    },
    "93": {
      name: "Slark",
      slug: "slark",
    },
    "96": {
      name: "Centaur Warrunner",
      slug: "centaur",
    },
    "100": {
      name: "Tusk",
      slug: "tusk",
    },
    "103": {
      name: "Elder Titan",
      slug: "elder_titan",
    },
    "107": {
      name: "Earth Spirit",
      slug: "earth_spirit",
    },
    "108": {
      name: "Underlord",
      slug: "abyssal_underlord",
    },
    "109": {
      name: "Terrorblade",
      slug: "terrorblade",
    },
    "126": {
      name: "Void Spirit",
      slug: "void_spirit",
    },
    "131": {
      name: "Ringmaster",
      slug: "ringmaster",
    },
    "135": {
      name: "Dawnbreaker",
      slug: "dawnbreaker",
    },
  },
} as const
