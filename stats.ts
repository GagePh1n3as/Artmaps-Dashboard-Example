
export const yearlyAssessments = [
  { year: 2018, assessments: 65 },
  { year: 2019, assessments: 82 },
  { year: 2020, assessments: 94 },
  { year: 2021, assessments: 117 },
  { year: 2022, assessments: 143 },
  { year: 2023, assessments: 186 },
  { year: 2024, assessments: 224 },
  { year: 2025, assessments: 268 }
];

export const provincialAssessments = [
  { province: 'Ontario', assessments: 390 },
  { province: 'Quebec', assessments: 220 },
  { province: 'British Columbia', assessments: 185 },
  { province: 'Alberta', assessments: 140 },
  { province: 'Manitoba', assessments: 65 },
  { province: 'Saskatchewan', assessments: 55 },
  { province: 'Nova Scotia', assessments: 48 },
  { province: 'New Brunswick', assessments: 35 },
  { province: 'Newfoundland and Labrador', assessments: 28 },
  { province: 'Prince Edward Island', assessments: 12 },
  { province: 'Yukon', assessments: 10 },
  { province: 'Northwest Territories', assessments: 7 },
  { province: 'Nunavut', assessments: 4 }
];

export const totalAssessments =
  provincialAssessments.reduce(
    (total, item) => total + item.assessments, 0
  );
