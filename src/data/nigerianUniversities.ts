/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UniversityData {
  id: string;
  name: string;
  type: 'Federal' | 'State' | 'Private';
  location: string;
  faculties: Record<string, string[]>;
}

export const nigerianUniversities: UniversityData[] = [
  {
    id: 'unilag',
    name: 'University of Lagos (UNILAG)',
    type: 'Federal',
    location: 'Akoka, Lagos',
    faculties: {
      'Engineering': [
        'Computer Engineering',
        'Electrical & Electronics Engineering',
        'Mechanical Engineering',
        'Civil & Environmental Engineering',
        'Systems Engineering',
        'Chemical & Polymer Engineering',
        'Metallurgical & Materials Engineering'
      ],
      'Social Sciences': [
        'Economics',
        'Mass Communication',
        'Political Science',
        'Psychology',
        'Sociology',
        'Geography'
      ],
      'Sciences': [
        'Computer Sciences',
        'Mathematics',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Cell Biology & Genetics',
        'Marine Sciences'
      ],
      'Arts & Humanities': [
        'English Language',
        'History & Strategic Studies',
        'Philosophy',
        'Creative Arts (Theatre Arts, Music, Visual Arts)',
        'Linguistics / Yoruba'
      ],
      'Law': [
        'Commercial & Industrial Law',
        'Private & Property Law',
        'Public Law',
        'Jurisprudence & International Law'
      ],
      'College of Medicine': [
        'Medicine & Surgery',
        'Physiotherapy',
        'Nursing Science',
        'Medical Laboratory Science',
        'Dental Surgery'
      ]
    }
  },
  {
  id: 'atbu',
  name: 'Abubakar Tafawa Balewa University (ATBU)',
  type: 'Federal',
  location: 'Bauchi, Bauchi State',
  faculties: {
    'Engineering & Engineering Technology': [
      'Agriculture & Bio-Resource Engineering',
      'Automobile Engineering',
      'Chemical Engineering',
      'Civil Engineering',
      'Computer & Communication Engineering',
      'Electrical / Electronic Engineering',
      'Mechanical / Production Engineering',
      'Mechatronics & Systems Engineering',
      'Petroleum & Natural Gas Engineering'
    ],
    'Science': [
      'Mathematical Sciences',
      'Biological Sciences',
      'Chemistry',
      'Physics',
      'Biochemistry',
      'Microbiology',
      'Botany',
      'Zoology',
      'Applied Geology'
    ],
    'Computing': [
      'Computer Science',
      'Software Engineering',
      'Cyber Security',
      'Artificial Intelligence',
      'Information Technology',
      'Information System'
    ],
    'Environmental Technology': [
      'Architecture',
      'Building Technology',
      'Environmental Management Technology',
      'Estate Management & Valuation',
      'Industrial Design',
      'Surveying & Geo-Informatics',
      'Quantity Surveying',
      'Urban & Regional Planning'
    ],
    'Management Technology': [
      'Accounting',
      'Banking & Finance Technology',
      'Management & Information Technology',
      'Business Management',
      'Technopreneurship'
    ],
    'Technology Education': [
      'Educational Foundation',
      'Science Education',
      'Vocational & Technology Education',
      'Library & Information Science'
    ],
    'Agriculture & Agricultural Technology': [
      'Agricultural Economics & Extension',
      'Animal Production',
      'Crop Production',
      'Soil Science'
    ],
    'Clinical Sciences': [
      'Internal Medicine',
      'Surgery',
      'Paediatrics',
      'Obstetrics and Gynaecology',
      'Community Medicine',
      'Ophthalmology',
      'Anaesthesia',
      'Otorhinololaryngology',
      'Orthopaedics',
      'Radiology',
      'Psychiatric'
    ],
    'Basic Medical Sciences': [
      'Human Anatomy',
      'Medical Biochemistry',
      'Human Physiology'
    ],
    'Basic Clinical Sciences': [
      'Haematology',
      'Histopathology',
      'Medical Microbiology',
      'Chemical Pathology',
      'Clinical Pharmacology'
    ],
    'Allied Medical Sciences': [
      'Nursing Science',
      'Public Health'
    ],
    'Veterinary Medicine': [
      'Veterinary Anatomy',
      'Veterinary Physiology and Biochemistry',
      'Veterinary Pharmacology and Toxicology',
      'Veterinary Theriogenology and Production',
      'Veterinary Microbiology',
      'Veterinary Parasitology and Entomology',
      'Veterinary Pathology'
    ]
  }
},
{
  "id": "afued",
  "name": "Adeyemi Federal University of Education (AFUED), Ondo",
  "type": "Federal",
  "location": "Ondo-Ore Road, Ondo City, Ondo State",
  "faculties": {
    "Education": [
      "Educational Management",
      "Educational Foundations and Counseling",
      "Educational Technology and Library Studies",
      "Adult Education and Lifelong Learning",
      "Early Childhood and Primary Education",
      "Science and Technology Education",
      "Arts and Social Science Education",
      "Physical and Health Education"
    ],
    "Science": [
      "Biology",
      "Chemistry",
      "Computer Science",
      "Mathematics",
      "Physics",
      "Integrated Science"
    ],
    "Arts": [
      "English",
      "History and Diplomatic Studies",
      "Religious Studies (Christian/Islamic)",
      "Fine and Applied Arts",
      "Music",
      "Yoruba",
      "French"
    ],
    "Management and Social Sciences": [
      "Economics",
      "Political Science",
      "Geography and Environmental Studies",
      "Social Studies"
    ],
    "Vocational and Technical Education": [
      "Agricultural Science",
      "Business Education",
      "Home Economics"
    ]
  }
},
  {
    id: 'ui',
    name: 'University of Ibadan (UI)',
    type: 'Federal',
    location: 'Ibadan, Oyo State',
    faculties: {
      'Technology & Engineering': [
        'Computer Science',
        'Electrical & Electronic Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Industrial & Production Engineering',
        'Agricultural & Environmental Engineering'
      ],
      'Science': [
        'Mathematics',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Geology',
        'Zoology',
        'Botany'
      ],
      'Arts': [
        'English Language & Literature',
        'History',
        'Philosophy',
        'Theatre Arts',
        'Communication & Language Arts',
        'Linguistics & African Languages'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology',
        'Psychology',
        'Geography'
      ],
      'Law': [
        'Public Law',
        'Private Law',
        'Business Law'
      ],
      'College of Medicine': [
        'Medicine & Surgery',
        'Nursing Science',
        'Physiotherapy',
        'Human Nutrition & Dietetics',
        'Pharmacy'
      ]
    }
  },
  {
    id: 'abu',
    name: 'Ahmadu Bello University (ABU, Zaria)',
    type: 'Federal',
    location: 'Zaria, Kaduna State',
    faculties: {
      'Engineering': [
        'Computer Engineering',
        'Electrical Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Water Resources & Environmental Engineering',
        'Chemical Engineering'
      ],
      'Physical & Life Sciences': [
        'Computer Science',
        'Mathematics',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Geology'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science & International Studies',
        'Sociology',
        'Public Administration'
      ],
      'Arts & Humanities': [
        'English & Literary Studies',
        'History',
        'Archaeology',
        'Arabic',
        'French'
      ],
      'Environmental Design': [
        'Architecture',
        'Building',
        'Urban & Regional Planning',
        'Fine Arts'
      ],
      'Pharmaceutical Sciences': [
        'Pharmacy',
        'Pharmacology & Toxicology'
      ]
    }
  },
  {
    id: 'unn',
    name: 'University of Nigeria, Nsukka (UNN)',
    type: 'Federal',
    location: 'Nsukka, Enugu State',
    faculties: {
      'Engineering': [
        'Electronic Engineering',
        'Mechanical Engineering',
        'Electrical Engineering',
        'Civil Engineering',
        'Agricultural & Bioresources Engineering'
      ],
      'Physical Sciences': [
        'Computer Science',
        'Mathematics',
        'Physics & Astronomy',
        'Pure & Industrial Chemistry',
        'Geology'
      ],
      'Biological Sciences': [
        'Microbiology',
        'Biochemistry',
        'Plant Science & Biotechnology',
        'Zoology & Environmental Biology'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology & Anthropology',
        'Psychology',
        'Public Administration & Local Government'
      ],
      'Arts': [
        'English & Literary Studies',
        'History & International Studies',
        'Theatre & Film Studies',
        'Linguistics & Nigerian Languages'
      ],
      'Business Administration': [
        'Accountancy',
        'Banking & Finance',
        'Marketing',
        'Management'
      ]
    }
  },
  {
    id: 'oau',
    name: 'Obafemi Awolowo University (OAU)',
    type: 'Federal',
    location: 'Ile-Ife, Osun State',
    faculties: {
      'Technology': [
        'Computer Science & Engineering',
        'Electronic & Electrical Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Chemical Engineering',
        'Materials Science & Engineering'
      ],
      'Sciences': [
        'Mathematics',
        'Physics & Engineering Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Geology'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology & Anthropology',
        'Demography & Social Statistics',
        'Psychology'
      ],
      'Arts': [
        'English',
        'History',
        'Philosophy',
        'Dramatic Arts',
        'Linguistics & African Languages'
      ],
      'Law': [
        'Public Law',
        'Private Law',
        'International Law',
        'Business Law'
      ]
    }
  },
  {
    id: 'uniben',
    name: 'University of Benin (UNIBEN)',
    type: 'Federal',
    location: 'Benin City, Edo State',
    faculties: {
      'Engineering': [
        'Computer Engineering',
        'Electrical & Electronic Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Petroleum Engineering',
        'Chemical Engineering'
      ],
      'Physical Sciences': [
        'Computer Science',
        'Mathematics',
        'Physics',
        'Chemistry',
        'Geology'
      ],
      'Life Sciences': [
        'Microbiology',
        'Biochemistry',
        'Plant Biology & Biotechnology',
        'Optometry'
      ],
      'Social Sciences': [
        'Economics & Statistics',
        'Political Science',
        'Sociology & Anthropology',
        'Geography & Regional Planning'
      ]
    }
  },
  {
    id: 'unilorin',
    name: 'University of Ilorin (UNILORIN)',
    type: 'Federal',
    location: 'Ilorin, Kwara State',
    faculties: {
      'Engineering & Technology': [
        'Computer Engineering',
        'Electrical & Electronic Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Biomedical Engineering'
      ],
      'Physical Sciences': [
        'Computer Science',
        'Mathematics',
        'Physics',
        'Chemistry',
        'Statistics',
        'Geology'
      ],
      'Life Sciences': [
        'Microbiology',
        'Biochemistry',
        'Plant Biology',
        'Zoology'
      ],
      'Communication & Information Sciences': [
        'Information & Communication Science',
        'Mass Communication',
        'Telecommunication Science',
        'Library & Information Science'
      ]
    }
  },
  {
    id: 'futa',
    name: 'Federal University of Technology, Akure (FUTA)',
    type: 'Federal',
    location: 'Akure, Ondo State',
    faculties: {
      'Computing': [
        'Computer Science',
        'Software Engineering',
        'Cyber Security',
        'Information Technology'
      ],
      'Engineering & Engineering Technology': [
        'Electrical & Electronics Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Metallurgical & Materials Engineering',
        'Agricultural & Environmental Engineering',
        'Mining Engineering'
      ],
      'Sciences': [
        'Mathematical Sciences',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Biology',
        'Geology'
      ]
    }
  },
  {
    id: 'futminna',
    name: 'Federal University of Technology, Minna (FUTMINNA)',
    type: 'Federal',
    location: 'Minna, Niger State',
    faculties: {
      'Information & Communication Technology': [
        'Computer Science',
        'Cyber Security Science',
        'Telecommunication Engineering',
        'Information Technology'
      ],
      'Engineering & Engineering Technology': [
        'Electrical & Computer Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Chemical Engineering',
        'Agricultural & Bioresources Engineering'
      ],
      'Physical Sciences': [
        'Mathematics',
        'Physics',
        'Chemistry',
        'Geography'
      ]
    }
  },
  {
    id: 'lasu',
    name: 'Lagos State University (LASU)',
    type: 'State',
    location: 'Ojo, Lagos State',
    faculties: {
      'Engineering': [
        'Mechanical Engineering',
        'Electronics & Computer Engineering',
        'Aeronautical & Astronautical Engineering',
        'Civil Engineering'
      ],
      'Science': [
        'Computer Science',
        'Mathematics',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology',
        'Psychology'
      ],
      'Communication & Media Studies': [
        'Journalism',
        'Public Relations & Advertising',
        'Broadcasting'
      ]
    }
  },
  {
    id: 'lautech',
    name: 'Ladoke Akintola University of Technology (LAUTECH)',
    type: 'State',
    location: 'Ogbomoso, Oyo State',
    faculties: {
      'Computing & Informatics': [
        'Computer Science',
        'Software Engineering',
        'Cyber Security',
        'Information System'
      ],
      'Engineering & Technology': [
        'Computer Engineering',
        'Electronic & Electrical Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Chemical Engineering'
      ],
      'Pure & Applied Sciences': [
        'Pure & Applied Mathematics',
        'Pure & Applied Physics',
        'Pure & Applied Chemistry',
        'Science Laboratory Technology'
      ]
    }
  },
  {
    id: 'covenant',
    name: 'Covenant University',
    type: 'Private',
    location: 'Ota, Ogun State',
    faculties: {
      'Science & Technology': [
        'Computer Science',
        'Management Information System (MIS)',
        'Industrial Mathematics',
        'Physics',
        'Industrial Chemistry'
      ],
      'Engineering': [
        'Computer Engineering',
        'Information & Communication Technology (ICT)',
        'Electrical & Electronics Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Petroleum Engineering',
        'Chemical Engineering'
      ],
      'Leadership & Development Studies': [
        'Political Science',
        'International Relations',
        'Policy & Strategic Studies'
      ],
      'Management & Social Sciences': [
        'Economics',
        'Accounting',
        'Banking & Finance',
        'Business Management',
        'Mass Communication',
        'Sociology'
      ]
    }
  },
  {
    id: 'babcock',
    name: 'Babcock University',
    type: 'Private',
    location: 'Ilishan-Remo, Ogun State',
    faculties: {
      'Computing & Engineering Sciences': [
        'Computer Science',
        'Computer Engineering',
        'Software Engineering',
        'Information Technology'
      ],
      'Science & Technology': [
        'Microbiology',
        'Biochemistry',
        'Mathematics & Statistics'
      ],
      'School of Law & Security Studies': [
        'Law',
        'Security Studies'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science & Public Administration',
        'Mass Communication'
      ],
      'Clinical Sciences': [
        'Medicine & Surgery',
        'Nursing Science'
      ]
    }
  },
  {
    id: 'buk',
    name: 'Bayero University Kano (BUK)',
    type: 'Federal',
    location: 'Kano, Kano State',
    faculties: {
      'Computer Science & IT': [
        'Computer Science',
        'Information Technology',
        'Software Engineering',
        'Cyber Security'
      ],
      'Engineering': [
        'Agricultural Engineering',
        'Civil Engineering',
        'Electrical Engineering',
        'Mechanical Engineering',
        'Mechatronics Engineering',
        'Telecommunication Engineering'
      ],
      'Sciences': [
        'Mathematical Sciences',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Plant Biology'
      ],
      'Social & Management Sciences': [
        'Economics',
        'Political Science',
        'Sociology',
        'Accounting',
        'Business Administration'
      ]
    }
  },
  {
    id: 'uniport',
    name: 'University of Port Harcourt (UNIPORT)',
    type: 'Federal',
    location: 'Port Harcourt, Rivers State',
    faculties: {
      'Engineering': [
        'Chemical Engineering',
        'Civil Engineering',
        'Electrical/Electronic Engineering',
        'Mechanical Engineering',
        'Petroleum & Gas Engineering',
        'Environmental Engineering'
      ],
      'Science': [
        'Computer Science',
        'Mathematics & Statistics',
        'Physics',
        'Pure & Industrial Chemistry',
        'Microbiology',
        'Biochemistry',
        'Geology'
      ],
      'Social Sciences': [
        'Economics',
        'Political & Administrative Studies',
        'Sociology'
      ],
      'Clinical Sciences': [
        'Medicine & Surgery',
        'Nursing Science',
        'Anatomy',
        'Physiology'
      ]
    }
  },
  {
    id: 'unizik',
    name: 'Nnamdi Azikiwe University (UNIZIK)',
    type: 'Federal',
    location: 'Awka, Anambra State',
    faculties: {
      'Engineering': [
        'Agricultural & Bioresources Engineering',
        'Chemical Engineering',
        'Civil Engineering',
        'Electrical Engineering',
        'Electronic & Computer Engineering',
        'Mechanical Engineering'
      ],
      'Physical Sciences': [
        'Computer Science',
        'Mathematics',
        'Physics & Industrial Physics',
        'Pure & Industrial Chemistry',
        'Geological Sciences'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology',
        'Psychology'
      ],
      'Management Sciences': [
        'Accountancy',
        'Banking & Finance',
        'Business Administration',
        'Marketing'
      ]
    }
  },
  {
    id: 'uniuyo',
    name: 'University of Uyo (UNIUYO)',
    type: 'Federal',
    location: 'Uyo, Akwa Ibom State',
    faculties: {
      'Engineering': [
        'Chemical & Petroleum Engineering',
        'Civil Engineering',
        'Electrical/Electronic Engineering',
        'Mechanical Engineering',
        'Computer Engineering'
      ],
      'Science': [
        'Computer Science',
        'Mathematics & Statistics',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Botany & Ecological Studies'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science & Public Administration',
        'Sociology & Anthropology',
        'Geography & Regional Planning'
      ]
    }
  },
  {
    id: 'futo',
    name: 'Federal University of Technology, Owerri (FUTO)',
    type: 'Federal',
    location: 'Owerri, Imo State',
    faculties: {
      'Information & Communication Technology': [
        'Computer Science',
        'Information Technology',
        'Cyber Security',
        'Software Engineering'
      ],
      'Engineering & Engineering Technology': [
        'Agricultural & Bio-Resources Engineering',
        'Chemical Engineering',
        'Civil Engineering',
        'Electrical & Electronic Engineering',
        'Mechanical Engineering',
        'Mechatronics Engineering',
        'Petroleum Engineering',
        'Polymer & Textile Engineering'
      ],
      'Physical Sciences': [
        'Mathematics',
        'Physics',
        'Chemistry',
        'Geology',
        'Statistics'
      ]
    }
  },
  {
    id: 'abuad',
    name: 'Afe Babalola University (ABUAD)',
    type: 'Private',
    location: 'Ado-Ekiti, Ekiti State',
    faculties: {
      'Engineering': [
        'Aeronautical & Astronautical Engineering',
        'Chemical Engineering',
        'Civil Engineering',
        'Computer Engineering',
        'Electrical & Electronics Engineering',
        'Mechanical Engineering',
        'Mechatronics Engineering',
        'Petroleum Engineering'
      ],
      'Sciences': [
        'Computer Science',
        'Microbiology',
        'Biochemistry',
        'Industrial Chemistry',
        'Mathematics'
      ],
      'Social & Management Sciences': [
        'Economics',
        'Accounting',
        'Banking & Finance',
        'Media & Communication Studies',
        'Intelligence & Security Studies'
      ],
      'Medicine & Health Sciences': [
        'Medicine & Surgery',
        'Nursing Science',
        'Medical Laboratory Science',
        'Pharmacy'
      ]
    }
  },
  {
    id: 'landmark',
    name: 'Landmark University',
    type: 'Private',
    location: 'Omu-Aran, Kwara State',
    faculties: {
      'Agricultural Sciences': [
        'Agricultural Economics & Extension',
        'Animal Science',
        'Crop & Soil Science'
      ],
      'Pure & Applied Sciences': [
        'Computer Science',
        'Industrial Chemistry',
        'Industrial Mathematics',
        'Microbiology',
        'Biochemistry'
      ],
      'Engineering': [
        'Agricultural & Biosystems Engineering',
        'Civil Engineering',
        'Chemical Engineering',
        'Electrical & Information Engineering',
        'Mechanical Engineering'
      ],
      'Business & Social Sciences': [
        'Accounting & Finance',
        'Business Administration',
        'Economics',
        'Political Science & International Relations',
        'Sociology'
      ]
    }
  },
  {
  id: 'dsust',
  name: 'Delta State University of Science and Technology (DSUST)',
  type: 'State',
  location: 'Ozoro, Delta State',
  faculties: {
    'Engineering': [
      'Mechanical Engineering',
      'Civil & Water Resources Engineering',
      'Electrical Engineering',
      'Computer Engineering',
      'Agricultural Engineering',
      'Chemical Engineering',
      'Marine Engineering',
      'Petroleum & Gas Engineering',
      'Material & Metallurgical Engineering'
    ],
    'Computing': [
      'Computer Science',
      'Information Systems & Technology',
      'Cyber Security',
      'Software Engineering',
      'Library & Information Science'
    ],
    'Communication Technology': [
      'Journalism & Media Studies'
    ],
    'Science': [
      'Biology',
      'Chemistry',
      'Physics',
      'Mathematics',
      'Statistics',
      'Food Science & Technology',
      'Geology',
      'Environmental Management & Technology',
      'Marine Science',
      'Petroleum Chemistry'
    ],
    'Administration & Management': [
      'Accounting',
      'Banking & Finance',
      'Business Administration',
      'Entrepreneurship',
      'Marketing',
      'Transport & Marine Management',
      'Office and Information Management',
      'Public Administration'
    ],
    'Environmental Science': [
      'Architecture',
      'Quantity Surveying',
      'Building Technology',
      'Estate Management',
      'Surveying & Geo-informatics',
      'Urban & Regional Planning',
      'Environmental Management',
      'Fine Arts & Industrial Design'
    ],
    'Agriculture': [
      'Animal Production',
      'Agricultural Economics',
      'Crop Science',
      'Soil Science'
    ]
  }
},
  {
    id: 'esu',
    name: 'Enugu State University of Science and Technology (ESUT)',
    type: 'State',
    location: 'Agbani, Enugu State',
    faculties: {
      'Engineering': [
        'Chemical Engineering',
        'Civil Engineering',
        'Electrical/Electronic Engineering',
        'Mechanical & Production Engineering',
        'Metallurgical & Materials Engineering',
        'Agricultural Engineering'
      ],
      'Applied Natural Sciences': [
        'Computer Science',
        'Industrial Mathematics & Statistics',
        'Industrial Physics',
        'Applied Biochemistry',
        'Applied Microbiology',
        'Geology & Mining'
      ],
      'Management Sciences': [
        'Accountancy',
        'Banking & Finance',
        'Business Administration',
        'Marketing',
        'Public Administration',
        'Cooperatives & Rural Development'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology & Anthropology',
        'Psychology'
      ]
    }
  },
  {
    id: 'kwasu',
    name: 'Kwara State University (KWASU)',
    type: 'State',
    location: 'Malete, Kwara State',
    faculties: {
      'Information & Communication Technology': [
        'Computer Science',
        'Library & Information Science',
        'Mass Communication'
      ],
      'Engineering & Technology': [
        'Agricultural Engineering',
        'Civil & Environmental Engineering',
        'Electrical & Computer Engineering',
        'Mechanical Engineering',
        'Materials Science & Engineering'
      ],
      'Pure & Applied Sciences': [
        'Biochemistry',
        'Chemistry & Industrial Chemistry',
        'Mathematics & Statistics',
        'Microbiology',
        'Physics & Material Sciences',
        'Geology & Mineral Science'
      ],
      'Humanities, Management & Social Sciences': [
        'Accounting',
        'Business Administration',
        'Economics',
        'Political Science',
        'Sociology',
        'Linguistics'
      ]
    }
  },
  {
    id: 'rsu',
    name: 'Rivers State University (RSU)',
    type: 'State',
    location: 'Nkpolu-Oroworukwo, Port Harcourt',
    faculties: {
      'Engineering': [
        'Agricultural & Environmental Engineering',
        'Chemical/Petrochemical Engineering',
        'Civil Engineering',
        'Electrical Engineering',
        'Marine Engineering',
        'Mechanical Engineering'
      ],
      'Sciences': [
        'Computer Science',
        'Mathematics',
        'Physics',
        'Chemistry',
        'Microbiology',
        'Biochemistry',
        'Medical Laboratory Science'
      ],
      'Social Sciences': [
        'Economics',
        'Political Science',
        'Sociology',
        'Mass Communication'
      ],
      'Management Sciences': [
        'Accountancy',
        'Banking & Finance',
        'Management',
        'Marketing'
      ]
    }
  },
  {
    id: 'nile_uni',
    name: 'Nile University of Nigeria',
    type: 'Private',
    location: 'Abuja (FCT)',
    faculties: {
      'Natural & Applied Sciences': [
        'Computer Science',
        'Software Engineering',
        'Cyber Security',
        'Biotechnology',
        'Microbiology',
        'Biochemistry',
        'Industrial Chemistry'
      ],
      'Engineering': [
        'Computer Engineering',
        'Electrical & Electronics Engineering',
        'Civil Engineering',
        'Mechanical Engineering',
        'Petroleum & Gas Engineering'
      ],
      'Arts, Social & Management Sciences': [
        'Economics',
        'Accounting',
        'Business Administration',
        'Mass Communication',
        'Political Science & International Relations',
        'Public Administration'
      ],
      'College of Health Sciences': [
        'Medicine & Surgery',
        'Human Anatomy',
        'Human Physiology'
      ]
    }
  },
  {
    id: 'baze_uni',
    name: 'Baze University',
    type: 'Private',
    location: 'Abuja (FCT)',
    faculties: {
      'Computing & Applied Sciences': [
        'Computer Science',
        'Software Engineering',
        'Information Technology',
        'Cyber Security',
        'Biochemistry',
        'Microbiology',
        'Biotechnology'
      ],
      'Engineering': [
        'Computer Engineering',
        'Electrical & Electronics Engineering',
        'Civil Engineering',
        'Mechanical Engineering',
        'Petroleum & Gas Engineering',
        'Telecom Engineering'
      ],
      'Management & Social Sciences': [
        'Accounting',
        'Banking & Finance',
        'Business Administration',
        'Economics',
        'Mass Communication',
        'International Relations & Diplomacy',
        'Sociology & Anthropology',
        'Government & Public Administration'
      ],
      'Law': [
        'Civil Law',
        'Common Law'
      ]
    }
  }
];
