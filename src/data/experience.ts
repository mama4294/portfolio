export interface Role {
  title: string;
  dates: string;
  points: string[];
}

export interface Employer {
  company: string;
  location: string;
  roles: Role[];
}

// Newest first, from LinkedIn.
export const experience: readonly Employer[] = [
  {
    company: "MycoTechnology",
    location: "Aurora, Colorado",
    roles: [
      {
        title: "VP of Operations",
        dates: "Oct 2025 – Oct 2026",
        points: [
          "Ran operations for the contract development and manufacturing (CDMO) business: production, maintenance, engineering and supply chain.",
          "Took contract manufacturing clients from tech transfer through commercial production.",
        ],
      },
      {
        title: "Director of Engineering",
        dates: "Feb 2024 – Sep 2025",
        points: [
          "Scaled up precision fermentation and downstream processing for a natural high-intensity sweetener.",
          "Converted fermenters built for biomass fermentation to run precision fermentation.",
          "Installed a sanitary high-pressure homogenizer, ceramic filtration and ultrafiltration.",
        ],
      },
      {
        title: "Principal Process Engineer",
        dates: "Nov 2020 – Mar 2024",
        points: [
          "Led a $650K line expansion for ClearIQ, a fermented taste modulator, adding a disc stack centrifuge and filtration. Wrote the PLC programs and the integration with the plant DCS.",
          "Led FEL 1 to FEL 3 design of a facility in the Middle East that turns dates into mycelial biomass for alternative meat.",
        ],
      },
      {
        title: "Process Engineer",
        dates: "Aug 2017 – Nov 2020",
        points: [
          "Designed, built, commissioned, automated and ran a $40M, 86,000 sq ft plant producing 4,000 t a year of mycelium protein powder.",
          "Unit operations included 24 aseptic fermenters, UHT sterilization, evaporation, spray drying and powder packaging.",
        ],
      },
    ],
  },
  {
    company: "E. & J. Gallo Winery",
    location: "Livingston, California",
    roles: [
      {
        title: "Plant Engineer",
        dates: "May – Aug 2016",
        points: ["Plant engineering at Gallo's Livingston winery, which makes Barefoot, Apothic and Mirassou."],
      },
    ],
  },
];
