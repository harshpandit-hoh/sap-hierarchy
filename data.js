const hierarchyData = [
  {
    "name": "Engineering Cost",
    "level": 1,
    "BUDGET": 5644512495,
    "ACTUAL_COSTS": 548538947,
    "COMMITMENT": 4870390774,
    "ASSIGNED": 5418929721,
    "BUDGET_AVAIL": 225582779,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Consultancy Cost",
        "level": 2,
        "BUDGET": 159928688,
        "ACTUAL_COSTS": 22623674,
        "COMMITMENT": 18985983,
        "ASSIGNED": 41609658,
        "BUDGET_AVAIL": 118319031,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Architects",
            "level": 3,
            "BUDGET": 100308525,
            "ACTUAL_COSTS": 18223072,
            "COMMITMENT": 11062500,
            "ASSIGNED": 29285572,
            "BUDGET_AVAIL": 71022953,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "MEP Service",
            "level": 3,
            "BUDGET": 28091570,
            "ACTUAL_COSTS": 1209758,
            "COMMITMENT": 2869250,
            "ASSIGNED": 4079008,
            "BUDGET_AVAIL": 24012563,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Other Consultant",
            "level": 3,
            "BUDGET": 2356208,
            "ACTUAL_COSTS": 2012036,
            "COMMITMENT": 339000,
            "ASSIGNED": 2351036,
            "BUDGET_AVAIL": 5172,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Structural Fees",
            "level": 3,
            "BUDGET": 29172385,
            "ACTUAL_COSTS": 1178808,
            "COMMITMENT": 4715233,
            "ASSIGNED": 5894042,
            "BUDGET_AVAIL": 23278343,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Contingency",
        "level": 2,
        "BUDGET": 0,
        "ACTUAL_COSTS": 0,
        "COMMITMENT": 0,
        "ASSIGNED": 0,
        "BUDGET_AVAIL": 0,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Contingency",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Elevation Work",
        "level": 2,
        "BUDGET": 3480722,
        "ACTUAL_COSTS": 0,
        "COMMITMENT": 3480722,
        "ASSIGNED": 3480722,
        "BUDGET_AVAIL": 0,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Elevation Work",
            "level": 3,
            "BUDGET": 3480722,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 3480722,
            "ASSIGNED": 3480722,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Escalation",
        "level": 2,
        "BUDGET": 0,
        "ACTUAL_COSTS": 0,
        "COMMITMENT": 0,
        "ASSIGNED": 0,
        "BUDGET_AVAIL": 0,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Escalation",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Excavation",
        "level": 2,
        "BUDGET": 294544989,
        "ACTUAL_COSTS": 79321934,
        "COMMITMENT": 181573605,
        "ASSIGNED": 260895538,
        "BUDGET_AVAIL": 33649450,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Excavation",
            "level": 3,
            "BUDGET": 294544989,
            "ACTUAL_COSTS": 79321934,
            "COMMITMENT": 181573605,
            "ASSIGNED": 260895538,
            "BUDGET_AVAIL": 33649450,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "External Development",
        "level": 2,
        "BUDGET": 11884604,
        "ACTUAL_COSTS": 8663,
        "COMMITMENT": 11875605,
        "ASSIGNED": 11884267,
        "BUDGET_AVAIL": 337,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "External Development",
            "level": 3,
            "BUDGET": 11884604,
            "ACTUAL_COSTS": 8663,
            "COMMITMENT": 11875605,
            "ASSIGNED": 11884267,
            "BUDGET_AVAIL": 337,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Finishing Works",
        "level": 2,
        "BUDGET": 55946365,
        "ACTUAL_COSTS": 179841,
        "COMMITMENT": 55318192,
        "ASSIGNED": 55498033,
        "BUDGET_AVAIL": 448333,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Add Ons (Other",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Air Conditioning",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Amenities / Club House",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Doors",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Entrance Lobby",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Fabrication work",
            "level": 3,
            "BUDGET": 405153,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 405153,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "False Ceiling",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Flooring , Marble & Tiles",
            "level": 3,
            "BUDGET": 55318192,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 55318192,
            "ASSIGNED": 55318192,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Modular Kitchen",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Painting Work",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Windows",
            "level": 3,
            "BUDGET": 223020,
            "ACTUAL_COSTS": 179841,
            "COMMITMENT": 0,
            "ASSIGNED": 179841,
            "BUDGET_AVAIL": 43180,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "IGBC Cost",
        "level": 2,
        "BUDGET": 0,
        "ACTUAL_COSTS": 0,
        "COMMITMENT": 0,
        "ASSIGNED": 0,
        "BUDGET_AVAIL": 0,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "IGBC Cost",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "MEP Work",
        "level": 2,
        "BUDGET": 59023013,
        "ACTUAL_COSTS": 23643427,
        "COMMITMENT": 13941309,
        "ASSIGNED": 37584736,
        "BUDGET_AVAIL": 21438276,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Cp & Sanitary Fittings",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "DG",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Electrical",
            "level": 3,
            "BUDGET": 49088067,
            "ACTUAL_COSTS": 16816759,
            "COMMITMENT": 12053894,
            "ASSIGNED": 28870653,
            "BUDGET_AVAIL": 20217414,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Electricity, Water Charges & Rain Water Harvesting",
            "level": 3,
            "BUDGET": 638304,
            "ACTUAL_COSTS": 559430,
            "COMMITMENT": 67450,
            "ASSIGNED": 626880,
            "BUDGET_AVAIL": 11424,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Elevators",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Fire Fighting",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "HVAC & Ventillation",
            "level": 3,
            "BUDGET": 1152073,
            "ACTUAL_COSTS": 811059,
            "COMMITMENT": 86561,
            "ASSIGNED": 897620,
            "BUDGET_AVAIL": 254453,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Low Voltage",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Mechanical Works",
            "level": 3,
            "BUDGET": 569907,
            "ACTUAL_COSTS": 166310,
            "COMMITMENT": 25702,
            "ASSIGNED": 192012,
            "BUDGET_AVAIL": 377894,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Parking Management",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Plumbing",
            "level": 3,
            "BUDGET": 7546094,
            "ACTUAL_COSTS": 5265669,
            "COMMITMENT": 1707702,
            "ASSIGNED": 6973371,
            "BUDGET_AVAIL": 572723,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "STP",
            "level": 3,
            "BUDGET": 28556,
            "ACTUAL_COSTS": 24200,
            "COMMITMENT": 0,
            "ASSIGNED": 24200,
            "BUDGET_AVAIL": 4356,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Safety",
        "level": 2,
        "BUDGET": 282768,
        "ACTUAL_COSTS": 226313,
        "COMMITMENT": 44502,
        "ASSIGNED": 270815,
        "BUDGET_AVAIL": 11953,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Safety",
            "level": 3,
            "BUDGET": 282768,
            "ACTUAL_COSTS": 226313,
            "COMMITMENT": 44502,
            "ASSIGNED": 270815,
            "BUDGET_AVAIL": 11953,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Shore Piling Works",
        "level": 2,
        "BUDGET": 349212003,
        "ACTUAL_COSTS": 194570028,
        "COMMITMENT": 114795277,
        "ASSIGNED": 309365304,
        "BUDGET_AVAIL": 39846698,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Shore Piling Works",
            "level": 3,
            "BUDGET": 349212003,
            "ACTUAL_COSTS": 194570028,
            "COMMITMENT": 114795277,
            "ASSIGNED": 309365304,
            "BUDGET_AVAIL": 39846698,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Site Establishment",
        "level": 2,
        "BUDGET": 94432473,
        "ACTUAL_COSTS": 71210344,
        "COMMITMENT": 13125385,
        "ASSIGNED": 84335728,
        "BUDGET_AVAIL": 10096746,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Fencing Work",
            "level": 3,
            "BUDGET": 56009571,
            "ACTUAL_COSTS": 42505536,
            "COMMITMENT": 8981694,
            "ASSIGNED": 51487230,
            "BUDGET_AVAIL": 4522341,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Garden Development",
            "level": 3,
            "BUDGET": 23004720,
            "ACTUAL_COSTS": 16810411,
            "COMMITMENT": 4038750,
            "ASSIGNED": 20849161,
            "BUDGET_AVAIL": 2155560,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Site Establishment (Other",
            "level": 3,
            "BUDGET": 15418182,
            "ACTUAL_COSTS": 11894397,
            "COMMITMENT": 104941,
            "ASSIGNED": 11999337,
            "BUDGET_AVAIL": 3418845,
            "ORIGINAL_BUDGET": 0
          }
        ]
      },
      {
        "name": "Structural Works",
        "level": 2,
        "BUDGET": 4615776870,
        "ACTUAL_COSTS": 156754723,
        "COMMITMENT": 4457250194,
        "ASSIGNED": 4614004920,
        "BUDGET_AVAIL": 1771955,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Civil Work",
            "level": 3,
            "BUDGET": 3610832274,
            "ACTUAL_COSTS": 141462487,
            "COMMITMENT": 3467601231,
            "ASSIGNED": 3609063718,
            "BUDGET_AVAIL": 1768555,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Form Work / Shuttering",
            "level": 3,
            "BUDGET": 965815426,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 965815426,
            "ASSIGNED": 965815426,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Waterproofing",
            "level": 3,
            "BUDGET": 39129170,
            "ACTUAL_COSTS": 15292236,
            "COMMITMENT": 23833537,
            "ASSIGNED": 39125776,
            "BUDGET_AVAIL": 3400,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "Finance",
    "level": 1,
    "BUDGET": 290896832,
    "ACTUAL_COSTS": 15909929,
    "COMMITMENT": 0,
    "ASSIGNED": 15909929,
    "BUDGET_AVAIL": 274986903,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Finance",
        "level": 2,
        "BUDGET": 290896832,
        "ACTUAL_COSTS": 15909929,
        "COMMITMENT": 0,
        "ASSIGNED": 15909929,
        "BUDGET_AVAIL": 274986903,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Consultancy",
            "level": 3,
            "BUDGET": 24824204,
            "ACTUAL_COSTS": 15787145,
            "COMMITMENT": 0,
            "ASSIGNED": 15787145,
            "BUDGET_AVAIL": 9037059,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Gen. Overheads",
            "level": 3,
            "BUDGET": 545624,
            "ACTUAL_COSTS": 122784,
            "COMMITMENT": 0,
            "ASSIGNED": 122784,
            "BUDGET_AVAIL": 422840,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Loan Interest",
            "level": 3,
            "BUDGET": 265527004,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 265527004,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "Land",
    "level": 1,
    "BUDGET": 3564965445,
    "ACTUAL_COSTS": 705742889,
    "COMMITMENT": 0,
    "ASSIGNED": 705742889,
    "BUDGET_AVAIL": 2859222556,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Land",
        "level": 2,
        "BUDGET": 3564965445,
        "ACTUAL_COSTS": 705742889,
        "COMMITMENT": 0,
        "ASSIGNED": 705742889,
        "BUDGET_AVAIL": 2859222556,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Fungible Compensatory FSI Premium",
            "level": 3,
            "BUDGET": 1095030486,
            "ACTUAL_COSTS": 316482000,
            "COMMITMENT": 0,
            "ASSIGNED": 316482000,
            "BUDGET_AVAIL": 778548486,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Land",
            "level": 3,
            "BUDGET": 251577432,
            "ACTUAL_COSTS": 251577009,
            "COMMITMENT": 0,
            "ASSIGNED": 251577009,
            "BUDGET_AVAIL": 423,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Premium FSI",
            "level": 3,
            "BUDGET": 733580528,
            "ACTUAL_COSTS": 107602680,
            "COMMITMENT": 0,
            "ASSIGNED": 107602680,
            "BUDGET_AVAIL": 625977848,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Stamp Duty & Reg.",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "TDR Purchase",
            "level": 3,
            "BUDGET": 1484776995,
            "ACTUAL_COSTS": 30081200,
            "COMMITMENT": 0,
            "ASSIGNED": 30081200,
            "BUDGET_AVAIL": 1454695795,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "Overheads",
    "level": 1,
    "BUDGET": 681595043,
    "ACTUAL_COSTS": 42555721,
    "COMMITMENT": 13776441,
    "ASSIGNED": 56332164,
    "BUDGET_AVAIL": 625262880,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Overheads",
        "level": 2,
        "BUDGET": 681595043,
        "ACTUAL_COSTS": 42555721,
        "COMMITMENT": 13776441,
        "ASSIGNED": 56332164,
        "BUDGET_AVAIL": 625262880,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "A/c & Finance",
            "level": 3,
            "BUDGET": 5072007,
            "ACTUAL_COSTS": 3682148,
            "COMMITMENT": 0,
            "ASSIGNED": 3682148,
            "BUDGET_AVAIL": 1389859,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Admin & IFM",
            "level": 3,
            "BUDGET": 45769711,
            "ACTUAL_COSTS": 13144393,
            "COMMITMENT": 9405456,
            "ASSIGNED": 22549850,
            "BUDGET_AVAIL": 23219861,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "BD",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Gen. Overheads",
            "level": 3,
            "BUDGET": 593979656,
            "ACTUAL_COSTS": 1236885,
            "COMMITMENT": 0,
            "ASSIGNED": 1236885,
            "BUDGET_AVAIL": 592742771,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Horticulture",
            "level": 3,
            "BUDGET": 649956,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 649956,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "HR",
            "level": 3,
            "BUDGET": 813278,
            "ACTUAL_COSTS": 162401,
            "COMMITMENT": 0,
            "ASSIGNED": 162401,
            "BUDGET_AVAIL": 650877,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "IT",
            "level": 3,
            "BUDGET": 22980411,
            "ACTUAL_COSTS": 16239343,
            "COMMITMENT": 4370985,
            "ASSIGNED": 20610329,
            "BUDGET_AVAIL": 2370083,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Legal",
            "level": 3,
            "BUDGET": 12330012,
            "ACTUAL_COSTS": 8090551,
            "COMMITMENT": 0,
            "ASSIGNED": 8090551,
            "BUDGET_AVAIL": 4239461,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Md'S Office",
            "level": 3,
            "BUDGET": 12,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 12,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "Permission Cost",
    "level": 1,
    "BUDGET": 2570335791,
    "ACTUAL_COSTS": 1168787847,
    "COMMITMENT": 0,
    "ASSIGNED": 1168787847,
    "BUDGET_AVAIL": 1401547944,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Permission Cost",
        "level": 2,
        "BUDGET": 2570335791,
        "ACTUAL_COSTS": 1168787847,
        "COMMITMENT": 0,
        "ASSIGNED": 1168787847,
        "BUDGET_AVAIL": 1401547944,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "CFO-Fees / Charges",
            "level": 3,
            "BUDGET": 23836377,
            "ACTUAL_COSTS": 961950,
            "COMMITMENT": 0,
            "ASSIGNED": 961950,
            "BUDGET_AVAIL": 22874427,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Collector Departments Payment",
            "level": 3,
            "BUDGET": 3892032,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 3892032,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Consultancy",
            "level": 3,
            "BUDGET": 215047608,
            "ACTUAL_COSTS": 74838805,
            "COMMITMENT": 0,
            "ASSIGNED": 74838805,
            "BUDGET_AVAIL": 140208803,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Development Cess",
            "level": 3,
            "BUDGET": 148147948,
            "ACTUAL_COSTS": 36107000,
            "COMMITMENT": 0,
            "ASSIGNED": 36107000,
            "BUDGET_AVAIL": 112040948,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Development/MRTP Charges (Land & Const.",
            "level": 3,
            "BUDGET": 347660660,
            "ACTUAL_COSTS": 35988200,
            "COMMITMENT": 0,
            "ASSIGNED": 35988200,
            "BUDGET_AVAIL": 311672460,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Electricity Authority Charges",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "EWC / ESC Charges",
            "level": 3,
            "BUDGET": 99579260,
            "ACTUAL_COSTS": 45956953,
            "COMMITMENT": 0,
            "ASSIGNED": 45956953,
            "BUDGET_AVAIL": 53622307,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Gen. Permission",
            "level": 3,
            "BUDGET": 111196399,
            "ACTUAL_COSTS": 105441240,
            "COMMITMENT": 0,
            "ASSIGNED": 105441240,
            "BUDGET_AVAIL": 5755159,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Govt. Taxes",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Infrastructure Charges",
            "level": 3,
            "BUDGET": 14930314,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 14930314,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "IOD-Scrutiny Fees & Deposit",
            "level": 3,
            "BUDGET": 66361345,
            "ACTUAL_COSTS": 62825742,
            "COMMITMENT": 0,
            "ASSIGNED": 62825742,
            "BUDGET_AVAIL": 3535603,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "MOEF & MPCB Fees",
            "level": 3,
            "BUDGET": 14249119,
            "ACTUAL_COSTS": 4854710,
            "COMMITMENT": 0,
            "ASSIGNED": 4854710,
            "BUDGET_AVAIL": 9394409,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Muncipal Charges",
            "level": 3,
            "BUDGET": 40578828,
            "ACTUAL_COSTS": 40578824,
            "COMMITMENT": 0,
            "ASSIGNED": 40578824,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Municipal Charges",
            "level": 3,
            "BUDGET": 621831850,
            "ACTUAL_COSTS": 621830636,
            "COMMITMENT": 0,
            "ASSIGNED": 621830636,
            "BUDGET_AVAIL": 1214,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "N.A. Tax",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "OID Labour Cess",
            "level": 3,
            "BUDGET": 59844786,
            "ACTUAL_COSTS": 4788700,
            "COMMITMENT": 0,
            "ASSIGNED": 4788700,
            "BUDGET_AVAIL": 55056086,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Open Space Deficiency",
            "level": 3,
            "BUDGET": 169654067,
            "ACTUAL_COSTS": 8823400,
            "COMMITMENT": 0,
            "ASSIGNED": 8823400,
            "BUDGET_AVAIL": 160830667,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Other Charges",
            "level": 3,
            "BUDGET": 5210000,
            "ACTUAL_COSTS": 5210000,
            "COMMITMENT": 0,
            "ASSIGNED": 5210000,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Other Noc / Remarks /Prorata Charges Etc",
            "level": 3,
            "BUDGET": 25449590,
            "ACTUAL_COSTS": 25353973,
            "COMMITMENT": 0,
            "ASSIGNED": 25353973,
            "BUDGET_AVAIL": 95617,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "PCO / Insectiside Charges",
            "level": 3,
            "BUDGET": 6326109,
            "ACTUAL_COSTS": 6210733,
            "COMMITMENT": 0,
            "ASSIGNED": 6210733,
            "BUDGET_AVAIL": 115376,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Property Tax",
            "level": 3,
            "BUDGET": 289727705,
            "ACTUAL_COSTS": 19216881,
            "COMMITMENT": 0,
            "ASSIGNED": 19216881,
            "BUDGET_AVAIL": 270510824,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Royalty",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Staircase / Lift / Lobby Premium",
            "level": 3,
            "BUDGET": 306811782,
            "ACTUAL_COSTS": 69800100,
            "COMMITMENT": 0,
            "ASSIGNED": 69800100,
            "BUDGET_AVAIL": 237011682,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Vacant Land Tax",
            "level": 3,
            "BUDGET": 4,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 4,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Water Charges",
            "level": 3,
            "BUDGET": 0,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 0,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "Sales & Marketing",
    "level": 1,
    "BUDGET": 876906366,
    "ACTUAL_COSTS": 86798253,
    "COMMITMENT": 24318276,
    "ASSIGNED": 111116528,
    "BUDGET_AVAIL": 765789838,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Sales & Marketing",
        "level": 2,
        "BUDGET": 876906366,
        "ACTUAL_COSTS": 86798253,
        "COMMITMENT": 24318276,
        "ASSIGNED": 111116528,
        "BUDGET_AVAIL": 765789838,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Sales & Marketing",
            "level": 3,
            "BUDGET": 876906366,
            "ACTUAL_COSTS": 86798253,
            "COMMITMENT": 24318276,
            "ASSIGNED": 111116528,
            "BUDGET_AVAIL": 765789838,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "SFSG Cost",
    "level": 1,
    "BUDGET": 149957108,
    "ACTUAL_COSTS": 114051614,
    "COMMITMENT": 26158206,
    "ASSIGNED": 140209820,
    "BUDGET_AVAIL": 9747288,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "SFSG Cost",
        "level": 2,
        "BUDGET": 149957108,
        "ACTUAL_COSTS": 114051614,
        "COMMITMENT": 26158206,
        "ASSIGNED": 140209820,
        "BUDGET_AVAIL": 9747288,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "SFSG Cost",
            "level": 3,
            "BUDGET": 149957108,
            "ACTUAL_COSTS": 114051614,
            "COMMITMENT": 26158206,
            "ASSIGNED": 140209820,
            "BUDGET_AVAIL": 9747288,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  },
  {
    "name": "Society Related Cost",
    "level": 1,
    "BUDGET": 853763173,
    "ACTUAL_COSTS": 663228319,
    "COMMITMENT": 0,
    "ASSIGNED": 663228319,
    "BUDGET_AVAIL": 190534854,
    "ORIGINAL_BUDGET": 0,
    "children": [
      {
        "name": "Society Related Cost",
        "level": 2,
        "BUDGET": 853763173,
        "ACTUAL_COSTS": 663228319,
        "COMMITMENT": 0,
        "ASSIGNED": 663228319,
        "BUDGET_AVAIL": 190534854,
        "ORIGINAL_BUDGET": 0,
        "children": [
          {
            "name": "Brokerage",
            "level": 3,
            "BUDGET": 23905944,
            "ACTUAL_COSTS": 11881300,
            "COMMITMENT": 0,
            "ASSIGNED": 11881300,
            "BUDGET_AVAIL": 12024644,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Corpus",
            "level": 3,
            "BUDGET": 448586776,
            "ACTUAL_COSTS": 426306675,
            "COMMITMENT": 0,
            "ASSIGNED": 426306675,
            "BUDGET_AVAIL": 22280101,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Gen.Expenses",
            "level": 3,
            "BUDGET": 2000004,
            "ACTUAL_COSTS": 0,
            "COMMITMENT": 0,
            "ASSIGNED": 0,
            "BUDGET_AVAIL": 2000004,
            "ORIGINAL_BUDGET": 0
          },
          {
            "name": "Rent",
            "level": 3,
            "BUDGET": 379270449,
            "ACTUAL_COSTS": 225040344,
            "COMMITMENT": 0,
            "ASSIGNED": 225040344,
            "BUDGET_AVAIL": 154230105,
            "ORIGINAL_BUDGET": 0
          }
        ]
      }
    ]
  }
];