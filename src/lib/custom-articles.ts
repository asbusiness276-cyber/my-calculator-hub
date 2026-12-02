export interface CustomArticleSection {
  id: string;
  heading: string;
  badge?: string;
  paragraphs: string[];
  formulaBox?: {
    title: string;
    formula: string;
    variables: { symbol: string; meaning: string }[];
  };
  workedExample?: {
    scenarioTitle: string;
    scenarioText: string;
    steps: { stepTitle: string; math: string; explanation: string }[];
    finalResult: string;
  };
  table?: {
    title: string;
    headers: string[];
    rows: (string | number)[][];
  };
  callout?: {
    type: "info" | "warning" | "success";
    title: string;
    text: string;
  };
  pitfalls?: { mistake: string; fix: string }[];
}

export interface CustomArticleData {
  slug: string;
  leadParagraph: string;
  keyTakeaways: string[];
  sections: CustomArticleSection[];
  faqs: { question: string; answer: string }[];
}

export const customArticles: Record<string, CustomArticleData> = {
  "how-compound-interest-works": {
    "slug": "how-compound-interest-works",
    "leadParagraph": "Compound interest is widely regarded as the most powerful force in personal finance and wealth creation. Unlike simple interest, which only pays returns on your original deposit, compound interest earns interest on your interest. Over long investment horizons, this exponential mathematical dynamic turns modest regular contributions into life-changing wealth.",
    "keyTakeaways": [
      "Interest on interest accelerates returns exponentially, creating a hockey-stick curve after 10–15 years.",
      "The compounding frequency (annual, monthly, daily) directly increases your Annual Percentage Yield (APY).",
      "Time is the single most critical variable: starting 10 years earlier can more than double your final portfolio.",
      "The Rule of 72 provides an instantaneous mental calculation of how long it takes to double your money at any return rate."
    ],
    "sections": [
      {
        "id": "core-concept",
        "heading": "1. The Fundamental Mathematical Mechanics of Compounding",
        "badge": "Core Principles",
        "paragraphs": [
          "To truly grasp compounding, consider what happens when you invest $10,000 at an 8% annual return. In Year 1, you earn $800, bringing your total to $10,800. In Year 2, you do not just earn 8% on the initial $10,000—you also earn 8% on the $800 of interest you gained last year ($64 additional), yielding $864.",
          "While $64 seems modest in Year 2, this compounding effect snowballs relentlessly. By Year 20, that exact same initial $10,000 generates over $3,450 in interest in a single year—more than a third of the original capital—without you ever adding another dollar."
        ],
        "formulaBox": {
          "title": "The Universal Compound Interest Formula",
          "formula": "A = P × (1 + r / n)^(n × t)",
          "variables": [
            {
              "symbol": "A",
              "meaning": "Final future account balance (Principal + Accumulated Interest)"
            },
            {
              "symbol": "P",
              "meaning": "Initial principal investment amount"
            },
            {
              "symbol": "r",
              "meaning": "Annual nominal interest rate (expressed as a decimal, e.g. 0.08 for 8%)"
            },
            {
              "symbol": "n",
              "meaning": "Compounding frequency per year (1 = annual, 12 = monthly, 365 = daily)"
            },
            {
              "symbol": "t",
              "meaning": "Investment duration in total years"
            }
          ]
        }
      },
      {
        "id": "worked-example",
        "heading": "2. Worked Step-by-Step Numerical Example",
        "badge": "Case Study",
        "paragraphs": [
          "Let's trace a realistic wealth-building scenario: An investor deposits $10,000 into a diversified index fund yielding 8% nominal annual return, compounded monthly (n = 12), held for 25 years."
        ],
        "workedExample": {
          "scenarioTitle": "Investing $10,000 for 25 Years at 8% Compounded Monthly",
          "scenarioText": "Principal P = $10,000, r = 0.08, n = 12 compounding cycles per year, t = 25 years.",
          "steps": [
            {
              "stepTitle": "Step 1: Calculate Periodic Interest Rate",
              "math": "r / n = 0.08 / 12 = 0.0066667 (0.667% per month)",
              "explanation": "Each month, your account balance is credited with 0.667% interest."
            },
            {
              "stepTitle": "Step 2: Calculate Total Compounding Periods",
              "math": "n × t = 12 × 25 = 300 months",
              "explanation": "Your investment compounds through 300 sequential cycles."
            },
            {
              "stepTitle": "Step 3: Apply the Growth Multiplier",
              "math": "(1 + 0.0066667)^300 = (1.0066667)^300 ≈ 7.340176",
              "explanation": "The compounding exponent multiplies your capital by over 7.34 times."
            },
            {
              "stepTitle": "Step 4: Multiply by Principal",
              "math": "A = $10,000 × 7.340176 = $73,401.76",
              "explanation": "Your initial $10,000 has generated $63,401.76 in pure interest earnings."
            }
          ],
          "finalResult": "Final Balance: $73,401.76 ($10,000 Principal + $63,401.76 Interest)"
        }
      },
      {
        "id": "frequency-comparison",
        "heading": "3. How Compounding Frequency Affects Returns (APY)",
        "badge": "Yield Analysis",
        "paragraphs": [
          "The more frequently interest is calculated and added back to your balance, the faster your money grows. While the difference between monthly and daily compounding is subtle, the difference between annual and daily compounding over decades is substantial."
        ],
        "table": {
          "title": "Growth of $10,000 at 8% Over 30 Years by Compounding Frequency",
          "headers": [
            "Frequency",
            "Periods/Yr (n)",
            "Effective Annual Yield (APY)",
            "Final 30-Yr Balance"
          ],
          "rows": [
            [
              "Annually",
              "1",
              "8.000%",
              "$100,626.57"
            ],
            [
              "Quarterly",
              "4",
              "8.243%",
              "$107,351.48"
            ],
            [
              "Monthly",
              "12",
              "8.300%",
              "$109,357.30"
            ],
            [
              "Daily",
              "365",
              "8.328%",
              "$110,341.25"
            ],
            [
              "Continuous",
              "∞",
              "8.329%",
              "$110,231.76"
            ]
          ]
        }
      },
      {
        "id": "rule-of-72",
        "heading": "4. The Rule of 72: Doubling Your Money Instantly",
        "badge": "Mental Math",
        "paragraphs": [
          "The Rule of 72 is an indispensable mental shortcut used by investors to determine approximately how many years it will take an investment to double at a given annual interest rate.",
          "Formula: Years to Double ≈ 72 / Interest Rate (%). For instance, at a 6% return, your money doubles in approximately 72 / 6 = 12 years. At a 9% return, it doubles in 72 / 9 = 8 years. At a 12% return, it doubles in just 6 years."
        ],
        "callout": {
          "type": "success",
          "title": "The Cost of Waiting 10 Years",
          "text": "If Person A invests $5,000/year from age 25 to 35 (total $50,000) at 8% and never adds another dollar, they will have $615,000 at age 65. If Person B starts at age 35 and invests $5,000/year for 30 consecutive years from age 35 to 65 (total $150,000), they will have $566,000. Person A contributed 3x less money but ended up with more wealth simply due to an earlier 10-year compounding runway."
        }
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between simple interest and compound interest?",
        "answer": "Simple interest only calculates returns based on the original deposit (P x r x t). Compound interest calculates returns on the original deposit plus all previously accumulated interest, leading to exponential rather than linear growth."
      },
      {
        "question": "How does inflation affect compound interest?",
        "answer": "Inflation reduces the purchasing power of your future dollars. To find your 'real rate of return', subtract the inflation rate from your nominal return. For example, if your investment yields 8% but inflation is 3%, your real purchasing-power growth rate is approximately 5%."
      },
      {
        "question": "Can compound interest work against you?",
        "answer": "Yes, compounding works equally aggressively against borrowers. On credit cards with 20–24% interest compounded daily, unpaid balances balloon rapidly, which is why paying off high-interest debt must always precede investing."
      }
    ]
  },
  "simple-interest-vs-compound-interest": {
    "slug": "simple-interest-vs-compound-interest",
    "leadParagraph": "The choice between simple interest and compound interest is the fundamental fork in financial mathematics. While simple interest grows in a straight linear line, compound interest grows exponentially. Knowing which model applies to your auto loan, bond, certificate of deposit, or savings account can save—or earn—you thousands of dollars.",
    "keyTakeaways": [
      "Simple interest is calculated solely on the principal amount: I = P × r × t.",
      "Compound interest recalculates interest on both the principal and all accumulated interest: A = P × (1 + r/n)^(nt).",
      "Borrowers prefer simple interest (lower total financing costs); investors demand compound interest (accelerating returns).",
      "Over short durations (under 1 year), the difference is negligible; over 10+ years, compound returns outstrip simple interest by 200–500%."
    ],
    "sections": [
      {
        "id": "comparison-table",
        "heading": "1. Direct Side-by-Side Mathematical Comparison",
        "badge": "Core Differences",
        "paragraphs": [
          "Let's observe how $10,000 invested at 7% per year diverges over a 30-year timeframe under simple interest versus monthly compounded interest:"
        ],
        "table": {
          "title": "Growth of $10,000 at 7% (Simple vs Monthly Compound)",
          "headers": [
            "Year Milestone",
            "Simple Interest Balance",
            "Compound Interest Balance",
            "The Compounding Advantage"
          ],
          "rows": [
            [
              "Year 1",
              "$10,700",
              "$10,723",
              "+$23 (+0.2%)"
            ],
            [
              "Year 5",
              "$13,500",
              "$14,176",
              "+$676 (+5.0%)"
            ],
            [
              "Year 10",
              "$17,000",
              "$20,097",
              "+$3,097 (+18.2%)"
            ],
            [
              "Year 20",
              "$24,000",
              "$40,387",
              "+$16,387 (+68.3%)"
            ],
            [
              "Year 30",
              "$31,000",
              "$81,165",
              "+$50,165 (+161.8%)"
            ]
          ]
        }
      },
      {
        "id": "formulas-compared",
        "heading": "2. The Mathematical Formulas & Variables",
        "badge": "Equations",
        "paragraphs": [
          "Notice how time (t) behaves differently: In simple interest, time is a linear multiplier. In compound interest, time sits in the exponent!"
        ],
        "formulaBox": {
          "title": "Linear vs Exponential Equations",
          "formula": "Simple: Total = P + (P × r × t)  |  Compound: Total = P × (1 + r / n)^(n × t)",
          "variables": [
            {
              "symbol": "P",
              "meaning": "Initial capital or borrowed amount"
            },
            {
              "symbol": "r",
              "meaning": "Annual interest rate (e.g. 0.07)"
            },
            {
              "symbol": "t",
              "meaning": "Time in years"
            },
            {
              "symbol": "n",
              "meaning": "Compounding frequency per year"
            }
          ]
        }
      },
      {
        "id": "practical-applications",
        "heading": "3. Where You Encounter Each in Real Life",
        "badge": "Applications",
        "paragraphs": [
          "• Simple Interest Products: Auto loans, short-term personal promissory notes, treasury bills (T-bills), and conventional retail installment credit.",
          "• Compound Interest Products: Mortgages, high-yield savings accounts (HYSAs), certificates of deposit (CDs), mutual funds, 401(k) / Superannuation accounts, and revolving credit card debt."
        ],
        "callout": {
          "type": "warning",
          "title": "Borrower Rule of Thumb",
          "text": "When borrowing money, always seek loans calculated using simple daily interest rather than compounding monthly balances. When investing, insist on monthly or daily compounding accounts!"
        }
      }
    ],
    "faqs": [
      {
        "question": "Why do car loans use simple interest while mortgages use compound interest?",
        "answer": "Auto loans are shorter-term (3 to 7 years) and standardly utilize simple interest amortization based on daily balance. Mortgages are 25 to 30-year commitments where banks compound interest monthly against the outstanding principal."
      },
      {
        "question": "Can simple interest ever exceed compound interest?",
        "answer": "Mathematically no, provided the interest rates and time horizons are equal. For periods under 1 year, simple and compound interest are nearly identical; beyond 1 year, compound interest strictly exceeds simple interest."
      }
    ]
  },
  "how-to-calculate-bmi": {
    "slug": "how-to-calculate-bmi",
    "leadParagraph": "Body Mass Index (BMI) is the globally recognized screening metric established by the World Health Organization (WHO) and healthcare providers to classify body weight relative to height. By evaluating weight-to-height proportions, BMI helps identify potential cardiovascular, metabolic, and health risks across populations.",
    "keyTakeaways": [
      "BMI is calculated as weight in kilograms divided by height in meters squared (kg/m²).",
      "The standard healthy BMI range for adults is 18.5 to 24.9.",
      "BMI serves as an initial statistical screening tool, not a direct measurement of body fat percentage.",
      "Athletes with high muscle density may register as overweight or obese despite having very low body fat."
    ],
    "sections": [
      {
        "id": "bmi-formula",
        "heading": "1. The Official BMI Mathematical Formulas",
        "badge": "Formulas",
        "paragraphs": [
          "Depending on whether you use the Metric System (kilograms and centimeters) or the Imperial System (pounds and inches), the mathematical formula utilizes a conversion constant."
        ],
        "formulaBox": {
          "title": "Metric & Imperial BMI Formulas",
          "formula": "Metric: BMI = weight (kg) / [height (m)]²  |  Imperial: BMI = 703 × weight (lbs) / [height (in)]²",
          "variables": [
            {
              "symbol": "weight (kg)",
              "meaning": "Body mass in kilograms"
            },
            {
              "symbol": "height (m)",
              "meaning": "Stature in meters (e.g. 175 cm = 1.75 m)"
            },
            {
              "symbol": "703",
              "meaning": "Imperial conversion factor converting lbs/in² to kg/m²"
            }
          ]
        }
      },
      {
        "id": "bmi-categories",
        "heading": "2. WHO Adult BMI Classifications & Health Risk Bands",
        "badge": "Benchmarks",
        "paragraphs": [
          "The World Health Organization categorizes adult BMI values into standardized clinical brackets:"
        ],
        "table": {
          "title": "WHO Adult Body Mass Index Classifications",
          "headers": [
            "BMI Range (kg/m²)",
            "Classification",
            "Associated Metabolic Health Risk"
          ],
          "rows": [
            [
              "Less than 18.5",
              "Underweight",
              "Increased risk of nutritional deficiency & osteoporosis"
            ],
            [
              "18.5 – 24.9",
              "Normal / Healthy Weight",
              "Lowest statistical risk of chronic metabolic diseases"
            ],
            [
              "25.0 – 29.9",
              "Overweight (Pre-obese)",
              "Moderate risk of cardiovascular disease & hypertension"
            ],
            [
              "30.0 – 34.9",
              "Obese Class I",
              "High risk of type 2 diabetes, stroke, and joint stress"
            ],
            [
              "35.0 – 39.9",
              "Obese Class II (Severe)",
              "Very high risk of metabolic and cardiac events"
            ],
            [
              "40.0 and above",
              "Obese Class III (Morbid)",
              "Extremely high risk requiring clinical management"
            ]
          ]
        }
      },
      {
        "id": "worked-example",
        "heading": "3. Step-by-Step Manual Calculation Examples",
        "badge": "Calculation Steps",
        "paragraphs": [
          "Let's calculate BMI for a person who is 178 cm tall (1.78 meters) and weighs 74 kilograms."
        ],
        "workedExample": {
          "scenarioTitle": "Calculating BMI for a 74 kg, 178 cm Individual",
          "scenarioText": "Weight = 74 kg, Height = 178 cm = 1.78 m.",
          "steps": [
            {
              "stepTitle": "Step 1: Square the Height in Meters",
              "math": "1.78 × 1.78 = 3.1684 m²",
              "explanation": "Always multiply the height in meters by itself first."
            },
            {
              "stepTitle": "Step 2: Divide Weight by Squared Height",
              "math": "74 / 3.1684 ≈ 23.355 kg/m²",
              "explanation": "Divide total kilograms by the square of height."
            },
            {
              "stepTitle": "Step 3: Round to One Decimal Place",
              "math": "BMI ≈ 23.4",
              "explanation": "Clinical BMI is standardly rounded to a single decimal."
            }
          ],
          "finalResult": "Result: BMI = 23.4 (Classified as Normal / Healthy Weight, well within the 18.5–24.9 bracket)."
        }
      },
      {
        "id": "limitations",
        "heading": "4. Clinical Limitations: When BMI Can Be Misleading",
        "badge": "Important Context",
        "paragraphs": [
          "While BMI is an excellent epidemiological metric, it has notable limitations when applied to individuals without context:",
          "1. Muscle vs Fat: Muscle tissue is approximately 18% denser than fat tissue. Bodybuilders and strength athletes frequently register as 'Overweight' (BMI 26–29) despite maintaining under 10% body fat.",
          "2. Visceral Fat: BMI cannot differentiate where fat is distributed. Abdominal (visceral) fat carries significantly higher cardiovascular risk than subcutaneous fat.",
          "3. Age & Sarcopenia: Elderly individuals may lose muscle mass and bone density, displaying a 'normal' BMI while carrying excessive visceral body fat."
        ],
        "callout": {
          "type": "warning",
          "title": "Comprehensive Health Assessment",
          "text": "For a complete health assessment, pair your BMI measurement with Waist-to-Hip Ratio (WHR), Body Fat Percentage (via DEXA scan or bioimpedance), and routine blood lipid/glucose panels."
        }
      }
    ],
    "faqs": [
      {
        "question": "What is an ideal BMI for an adult?",
        "answer": "A BMI between 18.5 and 24.9 kg/m² is classified as healthy by the World Health Organization and CDC, correlating with the lowest statistical incidence of chronic lifestyle diseases."
      },
      {
        "question": "Does BMI apply the same way to children and teenagers?",
        "answer": "No. Children and teens (ages 2 to 19) must be evaluated using BMI-for-Age Percentiles, which account for continuous biological growth, age, and sex differences."
      },
      {
        "question": "How do I convert pounds and inches for BMI calculation?",
        "answer": "Multiply your weight in pounds by 703, then divide by your height in inches, and divide again by your height in inches. Formula: (Weight in lbs × 703) / (Height in inches)². Example for 160 lbs and 5'9\" (69 inches): (160 × 703) / (69 × 69) = 112,480 / 4,761 = 23.6."
      }
    ]
  },
  "bmr-vs-tdee-explained": {
    "slug": "bmr-vs-tdee-explained",
    "leadParagraph": "If you want to lose weight, gain lean muscle, or maintain your physique, understanding the physiological difference between Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) is non-negotiable. Eating below your BMR can trigger metabolic adaptation and muscle loss, while eating below your TDEE produces healthy, steady fat loss.",
    "keyTakeaways": [
      "BMR is the baseline calories your body burns in 24 hours just to stay alive (brain, organs, respiration).",
      "TDEE is your BMR multiplied by your physical activity factor, representing your true maintenance calories.",
      "Never consume fewer calories than your BMR for extended periods to protect thyroid and hormonal health.",
      "A healthy fat loss deficit is 300–500 calories below your TDEE, resulting in roughly 0.5–1 lb (0.25–0.5 kg) of fat loss per week."
    ],
    "sections": [
      {
        "id": "bmr-definition",
        "heading": "1. Basal Metabolic Rate (BMR): Your Biological Baseline",
        "badge": "Cellular Energy",
        "paragraphs": [
          "Imagine spending 24 continuous hours lying completely still in bed in a temperature-controlled room without eating. The energy your lungs require to expand, your heart to pump 100,000 times, and your liver to filter toxins is your Basal Metabolic Rate.",
          "For most non-athlete adults, BMR accounts for roughly 60% to 75% of all calories burned in a day."
        ],
        "formulaBox": {
          "title": "The Gold-Standard Mifflin-St Jeor BMR Equation",
          "formula": "Men: BMR = (10 × wt in kg) + (6.25 × ht in cm) - (5 × age) + 5\nWomen: BMR = (10 × wt in kg) + (6.25 × ht in cm) - (5 × age) - 161",
          "variables": [
            {
              "symbol": "wt in kg",
              "meaning": "Current body weight in kilograms"
            },
            {
              "symbol": "ht in cm",
              "meaning": "Standing height in centimeters"
            },
            {
              "symbol": "age",
              "meaning": "Age in completed years"
            }
          ]
        }
      },
      {
        "id": "tdee-multipliers",
        "heading": "2. Total Daily Energy Expenditure (TDEE) & Physical Activity Multipliers",
        "badge": "Activity Factors",
        "paragraphs": [
          "To find how many calories you actually burn in a day (TDEE), your BMR is multiplied by your Physical Activity Level (PAL):"
        ],
        "table": {
          "title": "Physical Activity Level (PAL) Multipliers",
          "headers": [
            "Activity Classification",
            "PAL Multiplier",
            "Description of Typical Lifestyle"
          ],
          "rows": [
            [
              "Sedentary",
              "1.200",
              "Desk job, little to no structured exercise, minimal walking"
            ],
            [
              "Lightly Active",
              "1.375",
              "Desk job plus light exercise/sports 1–3 days per week"
            ],
            [
              "Moderately Active",
              "1.550",
              "Moderate exercise/sports 3–5 days per week or active job"
            ],
            [
              "Very Active",
              "1.725",
              "Hard exercise/sports 6–7 days per week or manual labor job"
            ],
            [
              "Extremely Active",
              "1.900",
              "Endurance athlete, double daily training sessions, or intense construction labor"
            ]
          ]
        }
      },
      {
        "id": "deficit-math",
        "heading": "3. Creating an Actionable Deficit or Surplus",
        "badge": "Caloric Targets",
        "paragraphs": [
          "Once you know your TDEE, achieving your body composition goal is a matter of consistent thermodynamic management:",
          "• Fat Loss (Deficit): TDEE minus 500 kcal/day = ~3,500 kcal weekly deficit (roughly 1 lb or 0.45 kg of fat loss per week).",
          "• Lean Bulk (Surplus): TDEE plus 250–350 kcal/day = gradual muscle growth with minimal fat accumulation.",
          "• Weight Maintenance: Consume calories matching your TDEE exactly."
        ],
        "callout": {
          "type": "warning",
          "title": "The Danger of Starvation Diets",
          "text": "If your BMR is 1,600 kcal and your TDEE is 2,400 kcal, eating 1,200 kcal puts you 400 kcal below your biological organ maintenance requirements. Your body responds by downregulating NEAT (fidgeting), lowering thyroid hormones (T3), and breaking down muscle tissue for glucose."
        }
      }
    ],
    "faqs": [
      {
        "question": "Why do calorie trackers often overestimate TDEE?",
        "answer": "Smartwatches and fitness apps frequently double-count active calories on top of your baseline BMR, or overestimate the metabolic cost of cardiovascular exercise by 20–40%. Treat smartwatches as trends rather than exact calorie counters."
      },
      {
        "question": "Does lifting weights increase BMR?",
        "answer": "Yes! Every pound of skeletal muscle burns approximately 6–7 calories per day at rest, compared to 2 calories per pound of adipose fat tissue. Over time, increasing lean muscle mass permanently elevates your baseline metabolism."
      }
    ]
  },
  "how-to-calculate-loan-repayments": {
    "slug": "how-to-calculate-loan-repayments",
    "leadParagraph": "Calculating your loan repayments accurately is the single most important step before signing any mortgage, auto loan, or personal borrowing agreement. Understanding how monthly payments (EMI), amortization curves, and compounding interest operate empowers you to minimize total interest paid and eliminate debt years ahead of schedule.",
    "keyTakeaways": [
      "Fixed monthly payments (Equated Monthly Installments, or EMI) consist of two dynamic components: principal reduction and interest charges.",
      "In the early years of any long-term loan, the majority of every monthly payment goes toward interest, not principal.",
      "Extra repayments directly reduce the outstanding principal, shortening your loan tenure and saving thousands in interest.",
      "Loan comparison should always be based on Total Interest Payable and Comparison Rate (APR), rather than monthly payment alone."
    ],
    "sections": [
      {
        "id": "emi-formula",
        "heading": "1. The Universal Amortization Formula (EMI)",
        "badge": "Mathematical Formula",
        "paragraphs": [
          "Financial institutions worldwide calculate standard fixed-rate amortizing loan payments using the annuity equation:"
        ],
        "formulaBox": {
          "title": "Standard Loan Amortization Formula",
          "formula": "EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]",
          "variables": [
            {
              "symbol": "EMI",
              "meaning": "Equated Monthly Installment (Fixed monthly repayment amount)"
            },
            {
              "symbol": "P",
              "meaning": "Loan Principal (The total borrowed amount)"
            },
            {
              "symbol": "r",
              "meaning": "Monthly interest rate (Annual rate divided by 12, expressed as a decimal)"
            },
            {
              "symbol": "n",
              "meaning": "Total number of monthly repayment periods (Loan term in years × 12)"
            }
          ]
        }
      },
      {
        "id": "worked-example",
        "heading": "2. Worked Numerical Example: $30,000 Auto Loan",
        "badge": "Step-by-Step",
        "paragraphs": [
          "Suppose you borrow $30,000 for a car loan at an annual interest rate of 6.0% with a 5-year repayment term (60 months)."
        ],
        "workedExample": {
          "scenarioTitle": "Calculating Monthly Payment on $30,000 at 6% over 5 Years",
          "scenarioText": "Principal P = $30,000, Annual Rate = 6.0%, Term = 5 years (60 months).",
          "steps": [
            {
              "stepTitle": "Step 1: Compute Monthly Interest Rate (r)",
              "math": "r = 0.06 / 12 = 0.005 (0.50% per month)",
              "explanation": "Divide the nominal annual rate by 12 months."
            },
            {
              "stepTitle": "Step 2: Calculate Compounding Factor (1 + r)^n",
              "math": "(1 + 0.005)^60 = (1.005)^60 ≈ 1.348850",
              "explanation": "Compound the monthly rate across 60 repayment cycles."
            },
            {
              "stepTitle": "Step 3: Calculate the Numerator",
              "math": "P × r × (1 + r)^n = $30,000 × 0.005 × 1.348850 = $202.3275",
              "explanation": "Multiply principal by monthly rate and compounding factor."
            },
            {
              "stepTitle": "Step 4: Calculate the Denominator and Final EMI",
              "math": "EMI = $202.3275 / (1.348850 - 1) = $202.3275 / 0.348850 ≈ $579.98",
              "explanation": "Divide numerator by the denominator to obtain the exact monthly payment."
            }
          ],
          "finalResult": "Monthly Repayment: $579.98. Over 60 months, Total Repaid = $34,799.04. Total Interest = $4,799.04."
        }
      },
      {
        "id": "amortization-table",
        "heading": "3. Understanding the Amortization Breakdown Over Time",
        "badge": "Payment Structure",
        "paragraphs": [
          "A common surprise for borrowers is why early payments barely reduce the loan balance. Because interest is charged on the outstanding balance, the initial payments are interest-heavy. As the principal diminishes, interest charges decrease, accelerating principal payoff."
        ],
        "table": {
          "title": "Sample Amortization Schedule on $30,000 Loan (Yearly Progression)",
          "headers": [
            "Year",
            "Total Paid That Year",
            "Principal Paid",
            "Interest Paid",
            "Remaining Balance"
          ],
          "rows": [
            [
              "Year 1",
              "$6,959.81",
              "$5,263.14",
              "$1,696.67",
              "$24,736.86"
            ],
            [
              "Year 2",
              "$6,959.81",
              "$5,587.64",
              "$1,372.17",
              "$19,149.22"
            ],
            [
              "Year 3",
              "$6,959.81",
              "$5,932.33",
              "$1,027.48",
              "$13,216.89"
            ],
            [
              "Year 4",
              "$6,959.81",
              "$6,298.31",
              "$661.50",
              "$6,918.58"
            ],
            [
              "Year 5",
              "$6,959.81",
              "$6,918.58",
              "$272.72",
              "$0.00"
            ]
          ]
        }
      },
      {
        "id": "extra-payments",
        "heading": "4. The Impact of Additional Repayments",
        "badge": "Debt Freedom Hack",
        "paragraphs": [
          "Paying just an extra $50 to $100 per month directly reduces the principal balance, bypassing future interest accumulation entirely."
        ],
        "callout": {
          "type": "success",
          "title": "Extra Payment Power",
          "text": "On a $400,000 30-year home loan at 6.5%, adding just $200 extra per month to your repayment shaves over 4.5 years off your mortgage and saves over $82,000 in total interest charges!"
        }
      }
    ],
    "faqs": [
      {
        "question": "What is the difference between nominal interest rate and comparison rate (APR)?",
        "answer": "The nominal rate is the base interest rate charged on borrowing. The comparison rate (APR) bundles the base rate with mandatory upfront fees, establishment charges, and ongoing monthly service fees, giving you the true total borrowing cost."
      },
      {
        "question": "Can I make bi-weekly payments instead of monthly?",
        "answer": "Yes! Paying half of your monthly payment every two weeks results in 26 half-payments per year, which equals 13 full monthly payments instead of 12. That single extra monthly payment per year accelerates mortgage payoff by several years without noticeable strain."
      }
    ]
  },
  "how-to-calculate-percentage": {
    "slug": "how-to-calculate-percentage",
    "leadParagraph": "Percentages are the universal language of finance, statistics, discounts, and real-world mathematics. The word percentage originates from the Latin 'per centum', meaning 'by the hundred'. Whether you are calculating shopping discounts, tips, tax rates, test scores, or financial growth, mastering these 3 fundamental formulas ensures mathematical confidence.",
    "keyTakeaways": [
      "Any percentage can be expressed interchangeably as a fraction (X/100) or a decimal (X ÷ 100).",
      "The 3 universal questions: What is X% of Y? X is what percent of Y? What is the percent change from X to Y?",
      "To find a percentage of any number mentally: 10% is moving the decimal left by one place; 1% is moving it left by two places.",
      "Percentage increase and percentage decrease are asymmetrical: a 50% drop requires a 100% gain to break even."
    ],
    "sections": [
      {
        "id": "three-formulas",
        "heading": "1. The Three Universal Percentage Formulas",
        "badge": "Core Formulas",
        "paragraphs": [
          "Virtually every percentage problem encountered in daily life falls into one of three distinct mathematical structures:"
        ],
        "formulaBox": {
          "title": "The 3 Core Percentage Equations",
          "formula": "1) Part = (Percentage / 100) × Total  |  2) Percentage = (Part / Total) × 100%  |  3) % Change = [(New - Old) / Old] × 100%",
          "variables": [
            {
              "symbol": "Formula 1",
              "meaning": "Finding the value: 'What is 15% of $80?' -> 0.15 × 80 = $12"
            },
            {
              "symbol": "Formula 2",
              "meaning": "Finding the percentage: 'You scored 42 out of 50' -> (42/50) × 100 = 84%"
            },
            {
              "symbol": "Formula 3",
              "meaning": "Finding growth/loss: 'Price rose from $40 to $50' -> [(50-40)/40] × 100 = +25%"
            }
          ]
        }
      },
      {
        "id": "worked-examples",
        "heading": "2. Worked Step-by-Step Practical Examples",
        "badge": "Real-World Scenarios",
        "paragraphs": [
          "Let's solve three practical real-world problems step by step:"
        ],
        "workedExample": {
          "scenarioTitle": "Scenario: Calculating a 30% Clearance Discount on a $120 Jacket",
          "scenarioText": "Original price = $120. Store offers a 30% discount. What is the discount amount and final price?",
          "steps": [
            {
              "stepTitle": "Step 1: Convert Percentage to Decimal",
              "math": "30% = 30 / 100 = 0.30",
              "explanation": "Always divide the percentage value by 100."
            },
            {
              "stepTitle": "Step 2: Multiply by Original Total",
              "math": "0.30 × $120 = $36.00 Discount Amount",
              "explanation": "You save $36.00 on the purchase."
            },
            {
              "stepTitle": "Step 3: Subtract from Original Price",
              "math": "$120.00 - $36.00 = $84.00 Final Price",
              "explanation": "Alternatively, multiply original price directly by (100% - 30% = 70%): $120 × 0.70 = $84.00."
            }
          ],
          "finalResult": "Final Discounted Price: $84.00 (Total Savings: $36.00)."
        }
      },
      {
        "id": "mental-math",
        "heading": "3. Mental Math Shortcuts for Instant Percentage Calculations",
        "badge": "Speed Math",
        "paragraphs": [
          "You do not need a calculator for common daily percentages like restaurant tips or quick store discounts. Use the building block method:",
          "• 10% Shortcut: Move the decimal point one position to the left. 10% of $65.00 is $6.50.",
          "• 5% Shortcut: Find 10% and divide by 2. 5% of $65.00 is $3.25.",
          "• 20% Shortcut: Find 10% and multiply by 2. 20% of $65.00 is $13.00.",
          "• 15% Tip Shortcut: Combine 10% + 5%. On $65.00: $6.50 + $3.25 = $9.75.",
          "• Reversibility Trick: X% of Y is always equal to Y% of X! For example, 16% of 50 sounds difficult, but 50% of 16 is instantly 8!"
        ],
        "callout": {
          "type": "info",
          "title": "The Reversibility Rule",
          "text": "Formula: x% × y = (x / 100) × y = (x × y) / 100 = (y / 100) × x = y% × x. If a percentage looks hard, flip it! Calculating 8% of 25 is mathematically identical to 25% of 8 = 2!"
        }
      }
    ],
    "faqs": [
      {
        "question": "How do I calculate percentage increase or decrease?",
        "answer": "Subtract the original number from the new number, divide that difference by the original number, and multiply by 100. Formula: [(New - Old) / Old] × 100%. If positive, it is an increase; if negative, it is a decrease."
      },
      {
        "question": "Why does a 50% drop require a 100% gain to recover?",
        "answer": "Because the base changes. If a $100 stock drops 50%, it becomes $50. To return from $50 back to $100, it must gain $50 on a $50 base, which is a 100% increase ($50 / $50 × 100%)."
      }
    ]
  },
  "how-to-calculate-wam": {
    "slug": "how-to-calculate-wam",
    "leadParagraph": "Weighted Average Mark (WAM) is the standard academic grading metric utilized by leading Australian universities—including the University of Sydney, UNSW, University of Melbourne, and Monash University. Unlike a simple average, WAM weights every numerical score by the credit point value of the unit, providing a fair and accurate measure of academic performance.",
    "keyTakeaways": [
      "WAM reflects actual numerical marks (0–100), unlike GPA which collapses marks into letter grades or grade points.",
      "Every subject contributes in proportion to its credit point weighting: a 12-credit capstone unit impacts your WAM twice as much as a 6-credit elective.",
      "Some universities apply year-level multipliers (e.g., Year 1 units weighted at 0.5x, Year 3 units weighted at 2.0x).",
      "Most honours admissions, scholarships, and graduate employment screening programs set cutoffs based strictly on WAM."
    ],
    "sections": [
      {
        "id": "wam-formula",
        "heading": "1. The Standard Australian WAM Mathematical Formula",
        "badge": "Official Formula",
        "paragraphs": [
          "The universal formula for calculating Weighted Average Mark across completed subjects is:"
        ],
        "formulaBox": {
          "title": "Official Weighted Average Mark Formula",
          "formula": "WAM = [ Σ (Mark × Credit Points) ] / [ Σ (Credit Points) ]",
          "variables": [
            {
              "symbol": "Mark",
              "meaning": "The actual percentage score achieved in the subject (0 to 100)"
            },
            {
              "symbol": "Credit Points (CP)",
              "meaning": "The academic weight assigned to that course unit (typically 6 CP in Australia)"
            },
            {
              "symbol": "Σ",
              "meaning": "Sum of all enrolled and graded course units"
            }
          ]
        }
      },
      {
        "id": "worked-transcript",
        "heading": "2. Worked Step-by-Step Example (Semester Transcript)",
        "badge": "Transcript Case Study",
        "paragraphs": [
          "Let's calculate the semester WAM for an undergraduate student completing 4 units:"
        ],
        "workedExample": {
          "scenarioTitle": "Calculating WAM Across 4 University Units",
          "scenarioText": "Unit 1: MATH1001 (6 CP) - 82% | Unit 2: ECON1010 (6 CP) - 76% | Unit 3: ACCT1002 (6 CP) - 68% | Unit 4: DATA1001 (6 CP) - 88%.",
          "steps": [
            {
              "stepTitle": "Step 1: Calculate Weighted Product for Each Unit",
              "math": "(82 × 6) + (76 × 6) + (68 × 6) + (88 × 6) = 492 + 456 + 408 + 528 = 1,884",
              "explanation": "Multiply each numerical mark by its credit points, then sum them up."
            },
            {
              "stepTitle": "Step 2: Calculate Total Completed Credit Points",
              "math": "6 + 6 + 6 + 6 = 24 Credit Points",
              "explanation": "Sum the credit points across all completed units."
            },
            {
              "stepTitle": "Step 3: Divide Total Products by Total Credit Points",
              "math": "WAM = 1,884 / 24 = 78.50",
              "explanation": "Divide total weighted marks by total credits."
            }
          ],
          "finalResult": "Final Semester WAM: 78.50 (Classified as a Distinction Average)."
        }
      },
      {
        "id": "grading-tiers",
        "heading": "3. Australian University Grade & WAM Classifications",
        "badge": "Academic Tiers",
        "paragraphs": [
          "Australian universities standardize academic classifications into five distinct performance tiers:"
        ],
        "table": {
          "title": "Standard Australian Higher Education Grade Bands",
          "headers": [
            "Mark Range (%)",
            "Grade Code",
            "Classification Name",
            "Honours & Career Implications"
          ],
          "rows": [
            [
              "85 – 100",
              "HD",
              "High Distinction",
              "Top ~5% of cohort; eligible for University Medal & Tier-1 consulting/law"
            ],
            [
              "75 – 84",
              "D",
              "Distinction",
              "Strong performance; competitive for First Class Honours & top graduate programs"
            ],
            [
              "65 – 74",
              "C",
              "Credit",
              "Solid benchmark; meets entry thresholds for most postgraduate Master's degrees"
            ],
            [
              "50 – 64",
              "P",
              "Pass",
              "Satisfactory completion of curriculum; meets graduation requirements"
            ],
            [
              "0 – 49",
              "F / FL",
              "Fail",
              "Course must be repeated or replaced; significantly depresses cumulative WAM"
            ]
          ]
        }
      },
      {
        "id": "common-mistakes",
        "heading": "4. Common WAM Calculation Mistakes to Avoid",
        "badge": "Pitfalls",
        "paragraphs": [
          "1. Treating All Units Equally: Forgetting that a 12 CP dissertation is weighted twice as much as a 6 CP unit.",
          "2. Misinterpreting Pass/Fail Units: Ungraded Pass (Satisfactory/Unsatisfactory) units award credit points toward your degree but are mathematically EXCLUDED from WAM calculations.",
          "3. Ignoring Failed Unit Impact: If you score a 35 in a failed unit, that 35 remains permanently in your WAM calculation, dragging down your average unless formal academic concession is granted."
        ],
        "callout": {
          "type": "warning",
          "title": "Year-Level Weighting Check",
          "text": "Always check your university faculty handbook. Some faculties (e.g. Engineering at USYD or UNSW) apply Weighted Level Formula: WAM = Σ(Level × CP × Mark) / Σ(Level × CP), meaning 4th-year thesis units have 4x the weight of 1st-year introductory units!"
        }
      }
    ],
    "faqs": [
      {
        "question": "What is a good WAM at university?",
        "answer": "A WAM of 65–74 (Credit) is considered solid and respectable. A WAM of 75+ (Distinction) is considered strong and puts you in the top 15–20% of your faculty. An 85+ (High Distinction) places you in the top 2–5% of graduates."
      },
      {
        "question": "Can I convert my WAM to a 4.0 or 7.0 GPA?",
        "answer": "Yes, though formulas vary by institution. In general: 85+ WAM translates to a 4.0/4.0 US GPA (7.0 on an Australian 7.0 scale); 75–84 WAM translates to 3.5–3.8 GPA (6.0 on 7.0 scale); 65–74 translates to 3.0 GPA (5.0 on 7.0 scale)."
      }
    ]
  },
  "what-is-a-good-wam": {
    "slug": "what-is-a-good-wam",
    "leadParagraph": "Whether your goal is landing a prestigious graduate job at an investment bank or management consultancy, qualifying for Honours, or securing a competitive Master's placement, knowing where your Weighted Average Mark (WAM) stands in the national Australian distribution is essential for career strategy.",
    "keyTakeaways": [
      "A Pass WAM (50–64) satisfies graduation but limits competitive graduate schemes.",
      "A Credit WAM (65–74) is the benchmark standard for most Australian university cohorts and qualifies for standard postgraduate entry.",
      "A Distinction WAM (75–84) opens doors to Tier-1 employers (Big 4, top law firms, tech leaders) and First Class Honours programs.",
      "A High Distinction WAM (85+) places you in the top 2–5% of university graduates nationwide."
    ],
    "sections": [
      {
        "id": "cohort-distribution",
        "heading": "1. The Australian University WAM Bell Curve",
        "badge": "Statistical Distribution",
        "paragraphs": [
          "Unlike American universities where grade inflation has shifted median GPAs above 3.3, Australian higher education continues to employ strict criterion and norm-referenced marking. The median WAM across Go8 universities (such as USYD, UNSW, and Melbourne) typically hovers between 67 and 71."
        ],
        "table": {
          "title": "Cohort Distribution Across Australian Universities",
          "headers": [
            "WAM Band",
            "Academic Classification",
            "Approximate Cohort %",
            "Typical Graduate Pathways"
          ],
          "rows": [
            [
              "85.0 – 100.0",
              "High Distinction (HD)",
              "~3% – 5%",
              "University Medal, elite investment banking, Supreme Court associateships, Rhodes/Fulbright scholarships"
            ],
            [
              "75.0 – 84.9",
              "Distinction (D)",
              "~15% – 20%",
              "First Class Honours, Tier-1 consulting (MBB), Big 4 graduate fast-tracks, Commonwealth postgraduate awards"
            ],
            [
              "65.0 – 74.9",
              "Credit (C)",
              "~45% – 55%",
              "Standard corporate graduate schemes, general Master's programs, professional accreditation"
            ],
            [
              "50.0 – 64.9",
              "Pass (P)",
              "~20% – 25%",
              "Satisfies degree completion; hiring focus shifts heavily to work experience, internships, and portfolio projects"
            ]
          ]
        }
      },
      {
        "id": "industry-cutoffs",
        "heading": "2. Industry Hiring Thresholds by Sector",
        "badge": "Career Screening",
        "paragraphs": [
          "Different commercial sectors enforce distinct initial screening filters for automated resume parsing:",
          "• Management Consulting (McKinsey, BCG, Bain): Strictly require a Distinction WAM (75+), with successful candidates frequently possessing 80+ WAMs accompanied by strong leadership extracurriculars.",
          "• Commercial Law & Investment Banking: Hard cutoffs typically set at 75.0 WAM for summer clerkships and analyst programs.",
          "• Big 4 Accounting & Advisory (PwC, Deloitte, EY, KPMG): Benchmark cutoff is typically a 65.0 WAM (Credit average).",
          "• Tech & Software Engineering (Google, Atlassian, Canva): Prioritize coding assessments, GitHub repositories, and algorithmic interviews; a 65+ WAM is generally sufficient to pass HR filters."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can I get a good job with a 65 WAM?",
        "answer": "Yes, absolutely! The majority of Australian graduates possess WAMs between 65 and 72. In tech, marketing, small-to-medium enterprise, and public sector roles, practical internship experience, communication skills, and personal projects outweigh GPA/WAM numbers."
      },
      {
        "question": "Does First Year WAM matter?",
        "answer": "It depends on your degree and institution. Some universities exclude or downweight first-year marks from Honours and faculty WAM calculations. However, first-year marks are permanently visible on your official transcript and heavily impact penultimate-year internship screening."
      }
    ]
  },
  "gpa-scales-explained": {
    "slug": "gpa-scales-explained",
    "leadParagraph": "Grade Point Average (GPA) is the primary quantitative assessment metric utilized by universities and graduate admissions worldwide. However, grading systems differ radically across borders: while the United States standardly utilizes a 4.0 scale, Australian universities operate on both 7.0 and 4.0 scales, and Indian universities use a 10.0 CGPA system. Understanding these conversion mechanics prevents severe misrepresentation on academic CVs.",
    "keyTakeaways": [
      "The US 4.0 scale assigns 4.0 for A, 3.0 for B, 2.0 for C, 1.0 for D, and 0.0 for F.",
      "The Australian 7.0 scale assigns 7.0 for High Distinction (HD), 6.0 for Distinction (D), 5.0 for Credit (C), and 4.0 for Pass (P).",
      "Direct mathematical ratio conversion (e.g. dividing by 7 and multiplying by 4) is flawed because passing thresholds differ (50% in Australia vs 60–70% in the US).",
      "World Education Services (WES) evaluates foreign transcripts course-by-course based on country-specific grading benchmarks."
    ],
    "sections": [
      {
        "id": "scales-matrix",
        "heading": "1. International Grade Conversion Matrix",
        "badge": "Comparative Standards",
        "paragraphs": [
          "The table below aligns standard Australian university grades with equivalent US 4.0 GPA points and Indian 10.0 CGPA bands:"
        ],
        "table": {
          "title": "Comprehensive International Grade Conversion Table",
          "headers": [
            "Percentage Band (%)",
            "Australian Grade",
            "US 4.0 GPA",
            "Australian 7.0 GPA",
            "Indian 10.0 CGPA"
          ],
          "rows": [
            [
              "85 – 100%",
              "High Distinction (HD)",
              "4.00 (A+ / A)",
              "7.00",
              "9.50 – 10.0"
            ],
            [
              "80 – 84%",
              "Distinction (D)",
              "3.80 (A-)",
              "6.50",
              "8.75 – 9.49"
            ],
            [
              "75 – 79%",
              "Distinction (D)",
              "3.50 (B+)",
              "6.00",
              "8.00 – 8.74"
            ],
            [
              "70 – 74%",
              "Credit (C)",
              "3.20 (B)",
              "5.50",
              "7.25 – 7.99"
            ],
            [
              "65 – 69%",
              "Credit (C)",
              "3.00 (B)",
              "5.00",
              "6.50 – 7.24"
            ],
            [
              "50 – 64%",
              "Pass (P)",
              "2.00 (C)",
              "4.00",
              "5.00 – 6.49"
            ],
            [
              "0 – 49%",
              "Fail (F)",
              "0.00 (F)",
              "0.00",
              "0.00 – 4.99"
            ]
          ]
        }
      },
      {
        "id": "conversion-rules",
        "heading": "2. Why Simple Proportional Conversion Fails",
        "badge": "Common Trap",
        "paragraphs": [
          "A frequent mistake made by international applicants is performing linear math: taking an Australian 5.6 / 7.0 GPA and computing (5.6 / 7.0) × 4.0 = 3.20.",
          "This is mathematically incorrect because the bottom of the scale does not align: on a 7.0 scale, 4.0 is a Pass (50%), whereas on a 4.0 scale, 2.0 is a Pass. Everything below 4.0 on an Australian scale is failing credit. Accurate conversion requires mapping each subject grade individually to quality points before averaging."
        ],
        "callout": {
          "type": "warning",
          "title": "Official Admissions Advice",
          "text": "Never self-convert your GPA on formal postgraduate applications unless explicitly instructed. Quote your exact institutional WAM or GPA as printed on your certified transcript, accompanied by the university's official grading key."
        }
      }
    ],
    "faqs": [
      {
        "question": "What is a 3.0 GPA in percentage?",
        "answer": "On a standard US scale, a 3.0 GPA represents a 'B' average, typically corresponding to 83–86% in the US curriculum, but equivalent to roughly a 65–70% Credit average in the Australian or UK university system."
      },
      {
        "question": "How does WES calculate GPA for international students?",
        "answer": "WES (World Education Services) evaluates each individual course grade against their proprietary country database, assigning semester-hour weights and standardized quality points (4.0 scale) to recompute a unified cumulative US GPA."
      }
    ]
  },
  "how-to-calculate-sip": {
    "slug": "how-to-calculate-sip",
    "leadParagraph": "A Systematic Investment Plan (SIP) lets you invest a fixed amount in a mutual fund at regular intervals, usually every month, instead of investing a large lump sum at once. SIP returns are not fixed interest: they depend on market performance, so a SIP calculator estimates a maturity value for an assumed annual return, it does not guarantee that return.",
    "keyTakeaways": [
      "SIP maturity value is calculated with monthly compounding: divide the assumed annual return by 12 to get the monthly rate.",
      "Payments made at the beginning of each month earn one extra month of compounding compared with end-of-month payments, so always state which timing you used.",
      "Time matters more than timing the market: the same monthly amount over 20 years can produce a far larger maturity value than over 10 years at the same assumed return.",
      "A SIP return is an estimate, not a promise. Actual mutual fund returns vary with the market and can be lower, or even negative, in some periods."
    ],
    "sections": [
      {
        "id": "sip-formula",
        "heading": "1. The SIP Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "For a fixed monthly investment P, a monthly rate i and n monthly instalments, the maturity value for end-of-month payments is P x [((1 + i)^n - 1) / i]. For beginning-of-month payments, multiply that result by (1 + i). This site's SIP calculator uses beginning-of-month payments, so its results follow the second version."
        ],
        "formulaBox": {
          "title": "SIP Maturity Value Formula",
          "formula": "FV = P x [((1 + i)^n - 1) / i] x (1 + i)  [beginning-of-month]",
          "variables": [
            { "symbol": "P", "meaning": "Monthly SIP instalment" },
            { "symbol": "i", "meaning": "Monthly rate, equal to assumed annual return divided by 12" },
            { "symbol": "n", "meaning": "Total number of monthly instalments" },
            { "symbol": "FV", "meaning": "Estimated maturity value at the end of the SIP" }
          ]
        }
      },
      {
        "id": "sip-worked-example",
        "heading": "2. Worked Example: Rs 10,000 per Month for 10 Years",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a SIP of Rs 10,000 per month at an assumed 12% annual return for 10 years, with payments at the beginning of each month."
        ],
        "workedExample": {
          "scenarioTitle": "Rs 10,000 per Month, 12% Assumed Return, 10 Years",
          "scenarioText": "Monthly investment Rs 10,000 | Assumed annual return 12% | Duration 10 years (120 months) | Beginning-of-month payments.",
          "steps": [
            { "stepTitle": "Step 1: Find the monthly rate and number of instalments", "math": "i = 0.12 / 12 = 0.01; n = 10 x 12 = 120", "explanation": "The annual return is converted to a monthly rate, and years are converted to months." },
            { "stepTitle": "Step 2: Total invested", "math": "Rs 10,000 x 120 = Rs 12,00,000", "explanation": "This is the principal you actually paid in, before any returns." },
            { "stepTitle": "Step 3: Estimated maturity value", "math": "FV = 10,000 x [((1.01)^120 - 1) / 0.01] x 1.01 = Rs 23,23,391", "explanation": "The (1.01) factor at the end is the beginning-of-month adjustment. Without it, the end-of-month value would be Rs 23,00,387." }
          ],
          "finalResult": "Estimated maturity value: Rs 23,23,391 (invested Rs 12,00,000; estimated returns Rs 11,23,391). This is an illustration at an assumed 12% return, not a guaranteed outcome."
        }
      },
      {
        "id": "sip-vs-lump-sum",
        "heading": "3. SIP vs Lump Sum, and Why Timing Must Be Stated",
        "badge": "Comparison",
        "paragraphs": [
          "A lump sum invested at once earns returns on the full amount from day one, while a SIP earns returns gradually as each instalment is invested. That is why the same annual return gives different results for the two methods, and why two SIP calculators can differ by a small amount if one assumes beginning-of-month payments and the other assumes end-of-month payments. Always check the timing assumption before comparing two results."
        ],
        "table": {
          "title": "Same Monthly Amount, Different Durations (12% assumed, beginning-of-month)",
          "headers": ["Monthly SIP", "Duration", "Invested", "Estimated Maturity Value"],
          "rows": [
            ["Rs 5,000", "5 years", "Rs 3,00,000", "Rs 4,12,432"],
            ["Rs 10,000", "10 years", "Rs 12,00,000", "Rs 23,23,391"],
            ["Rs 5,000", "20 years", "Rs 12,00,000", "Rs 49,95,740"]
          ]
        },
        "callout": { "type": "warning", "title": "Returns are not guaranteed", "text": "Mutual fund SIP returns depend on market performance. An assumed 12% return is used here only to show the maths. Check the fund's actual past performance, fees and risk level before investing, and remember past performance does not guarantee future returns." },
        "pitfalls": [
          { "mistake": "Comparing SIP results without checking payment timing", "fix": "State beginning-of-month or end-of-month in every example, as this guide does." },
          { "mistake": "Treating an assumed return as a fixed interest rate", "fix": "Use the assumed return only as a scenario. Test lower returns too, for example 8% and 10%, before making a decision." },
          { "mistake": "Stopping a SIP after a market fall", "fix": "A fall means new instalments buy more units at lower prices. Whether to continue depends on your goals and risk tolerance, not on a single month's return." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate SIP returns by hand?", "answer": "Use FV = P x [((1 + i)^n - 1) / i], multiplied by (1 + i) for beginning-of-month payments, where i is the assumed annual return divided by 12 and n is the number of months. For Rs 10,000 per month at 12% for 10 years, beginning-of-month, the estimated maturity value is Rs 23,23,391." },
      { "question": "Why do two SIP calculators give different results for the same inputs?", "answer": "The most common reason is payment timing: beginning-of-month versus end-of-month. Other reasons include monthly versus annual compounding, and rounding. Check the timing and compounding assumptions before comparing results." },
      { "question": "Is a SIP return guaranteed?", "answer": "No. SIPs invest in mutual funds, whose returns vary with the market. A SIP calculator shows an estimate for an assumed return. It is not a promise of future returns." }
    ]
  },
  "how-to-calculate-ppf": {
    "slug": "how-to-calculate-ppf",
    "leadParagraph": "The Public Provident Fund (PPF) is a long-term, government-backed savings scheme in India with a 15-year lock-in. You can deposit between Rs 500 and Rs 1,50,000 per financial year. Interest is compounded annually and credited once a year, and the rate is declared quarterly, so it can change during the 15 years. A PPF calculator therefore shows an estimate for an assumed rate, not a guaranteed maturity value.",
    "keyTakeaways": [
      "PPF has a 15-year lock-in, with deposits from Rs 500 to Rs 1,50,000 per financial year.",
      "Interest is compounded annually. Deposits made before 5 April earn interest for the full financial year, which is why April deposits give the highest maturity value in the illustration below.",
      "The worked example below uses 7.1% as an assumed rate throughout. If the declared rate changes, the maturity value will change too.",
      "PPF interest and maturity are tax-exempt under the current EEE treatment in India, subject to tax law at the time of withdrawal. This guide is an illustration, not tax advice."
    ],
    "sections": [
      {
        "id": "ppf-formula",
        "heading": "1. The PPF Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "For a fixed annual deposit A, an annual rate r and n years, with deposits at the start of each year (April deposits), the maturity value is A x [((1 + r)^n - 1) / r] x (1 + r). Without the final (1 + r) factor, the same formula gives the value for end-of-year deposits."
        ],
        "formulaBox": {
          "title": "PPF Maturity Value Formula",
          "formula": "FV = A x [((1 + r)^n - 1) / r] x (1 + r)  [April deposits]",
          "variables": [
            { "symbol": "A", "meaning": "Annual PPF deposit, between Rs 500 and Rs 1,50,000" },
            { "symbol": "r", "meaning": "Assumed annual interest rate, declared quarterly" },
            { "symbol": "n", "meaning": "Number of years, 15 for the initial lock-in" },
            { "symbol": "FV", "meaning": "Estimated maturity value at the end of the term" }
          ]
        }
      },
      {
        "id": "ppf-worked-example",
        "heading": "2. Worked Example: Rs 1,50,000 per Year for 15 Years",
        "badge": "Worked Example",
        "paragraphs": [
          "Take the maximum annual deposit of Rs 1,50,000, deposited each April, at an assumed 7.1% annual rate for the full 15-year lock-in."
        ],
        "workedExample": {
          "scenarioTitle": "Rs 1,50,000 per Year, 7.1% Assumed Rate, 15 Years",
          "scenarioText": "Annual deposit Rs 1,50,000 | Assumed annual rate 7.1% | Duration 15 years | April deposits, annual compounding.",
          "steps": [
            { "stepTitle": "Step 1: Total deposited", "math": "Rs 1,50,000 x 15 = Rs 22,50,000", "explanation": "This is the principal you actually paid in over 15 years." },
            { "stepTitle": "Step 2: Apply the PPF formula", "math": "FV = 1,50,000 x [((1.071)^15 - 1) / 0.071] x 1.071 = Rs 40,68,209", "explanation": "The final (1.071) factor is the April-deposit adjustment. Deposits made later in the year would earn less." },
            { "stepTitle": "Step 3: Interest earned", "math": "Rs 40,68,209 - Rs 22,50,000 = Rs 18,18,209", "explanation": "Interest is almost as large as the principal over 15 years, because compounding has time to work." }
          ],
          "finalResult": "Estimated maturity value: Rs 40,68,209 (deposited Rs 22,50,000; estimated interest Rs 18,18,209). This assumes 7.1% throughout and April deposits; a different declared rate or deposit timing will change the result."
        }
      },
      {
        "id": "ppf-comparison",
        "heading": "3. Different Annual Deposits, Same 15 Years and Assumed Rate",
        "badge": "Comparison",
        "paragraphs": [
          "Because PPF interest compounds annually, a larger annual deposit does not just add principal, it also adds interest on every earlier deposit. The table below keeps the same 7.1% assumed rate and April deposits for all rows."
        ],
        "table": {
          "title": "PPF Maturity by Annual Deposit (7.1% assumed, 15 years, April deposits)",
          "headers": ["Annual Deposit", "Total Deposited", "Estimated Maturity Value"],
          "rows": [
            ["Rs 50,000", "Rs 7,50,000", "Rs 13,56,070"],
            ["Rs 1,00,000", "Rs 15,00,000", "Rs 27,12,139"],
            ["Rs 1,50,000", "Rs 22,50,000", "Rs 40,68,209"]
          ]
        },
        "callout": { "type": "info", "title": "Deposit timing matters", "text": "PPF interest for a month is calculated on the lowest balance between the 5th and the last day of that month. Depositing before 5 April therefore earns interest for the full financial year, while a deposit at the end of March earns almost no interest for that year." },
        "pitfalls": [
          { "mistake": "Assuming the current rate stays fixed for 15 years", "fix": "Treat any PPF result as a scenario at an assumed rate. Re-run it at a lower rate, for example 6.5%, to see the range." },
          { "mistake": "Depositing late in the financial year and expecting full-year interest", "fix": "Deposit before 5 April if you want the deposit to earn interest for that full year." },
          { "mistake": "Forgetting the Rs 1,50,000 annual limit", "fix": "Deposits above Rs 1,50,000 in a year do not earn interest on the excess, so split large amounts across years instead." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate PPF maturity by hand?", "answer": "Use FV = A x [((1 + r)^n - 1) / r] x (1 + r) for April deposits, where A is the annual deposit, r is the assumed annual rate and n is 15 years. For Rs 1,50,000 per year at 7.1% for 15 years, the estimated maturity value is Rs 40,68,209." },
      { "question": "What is the minimum and maximum PPF deposit?", "answer": "You must deposit at least Rs 500 per financial year to keep the account active, and you can deposit at most Rs 1,50,000 per financial year. The account has a 15-year lock-in, with extension in blocks of 5 years after that." },
      { "question": "Is PPF maturity guaranteed?", "answer": "PPF is government-backed, but the interest rate is declared quarterly and can change. A calculator result at 7.1% is therefore an estimate, not a guaranteed maturity value." }
    ]
  },
  "how-to-calculate-gst": {
    "slug": "how-to-calculate-gst",
    "leadParagraph": "Goods and Services Tax (GST) is a consumption tax added to the price of most goods and services in India. GST rates are commonly 0%, 5%, 12%, 18% or 28%, depending on the item. The maths is simple, but the common mistake is mixing up the two directions: adding GST to a tax-exclusive price, and removing GST from a tax-inclusive price, which need different formulas.",
    "keyTakeaways": [
      "To add GST: GST amount = base price x GST rate, and total price = base price + GST amount.",
      "To remove GST from an inclusive price: base price = total price / (1 + GST rate), not total price minus the rate percentage.",
      "For intra-state sales, GST is split equally into CGST and SGST. For inter-state sales, it is charged as IGST at the full rate.",
      "GST rates depend on the goods or services category. Always check the applicable rate for the item, do not assume 18%."
    ],
    "sections": [
      {
        "id": "gst-formula",
        "heading": "1. The GST Formulas",
        "badge": "Core Formula",
        "paragraphs": [
          "If the price shown is exclusive of GST, multiply the base price by the rate to get the GST amount, then add it. If the price shown already includes GST, divide by (1 + rate) to recover the base price first, then subtract it from the total to get the GST amount."
        ],
        "formulaBox": {
          "title": "GST Formulas",
          "formula": "Adding GST: Total = Base x (1 + r). Removing GST: Base = Total / (1 + r); GST = Total - Base.",
          "variables": [
            { "symbol": "Base", "meaning": "Price before GST" },
            { "symbol": "Total", "meaning": "Price including GST" },
            { "symbol": "r", "meaning": "GST rate as a decimal, for example 0.18 for 18%" },
            { "symbol": "GST", "meaning": "Tax amount included in, or added to, the price" }
          ]
        }
      },
      {
        "id": "gst-worked-example",
        "heading": "2. Worked Example: Rs 10,000 at 18% GST",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a product with a base price of Rs 10,000 and a GST rate of 18%."
        ],
        "workedExample": {
          "scenarioTitle": "Rs 10,000 Base Price, 18% GST",
          "scenarioText": "Base price Rs 10,000 | GST rate 18% | Intra-state sale, so CGST and SGST split equally.",
          "steps": [
            { "stepTitle": "Step 1: GST amount", "math": "Rs 10,000 x 0.18 = Rs 1,800", "explanation": "The GST amount is 18% of the base price." },
            { "stepTitle": "Step 2: Total price", "math": "Rs 10,000 + Rs 1,800 = Rs 11,800", "explanation": "The customer pays Rs 11,800 in total." },
            { "stepTitle": "Step 3: Split for an intra-state sale", "math": "CGST = Rs 1,800 / 2 = Rs 900; SGST = Rs 900", "explanation": "For an inter-state sale, the same Rs 1,800 would instead be charged as IGST, with no CGST or SGST split." },
            { "stepTitle": "Step 4: Check the reverse direction", "math": "Rs 11,800 / 1.18 = Rs 10,000; GST = Rs 11,800 - Rs 10,000 = Rs 1,800", "explanation": "Dividing by 1.18 recovers the same base price. Subtracting 18% of Rs 11,800 would wrongly give Rs 9,676, which is why the division method must be used." }
          ],
          "finalResult": "Total price Rs 11,800, of which GST is Rs 1,800 (CGST Rs 900 + SGST Rs 900 for an intra-state sale, or IGST Rs 1,800 for an inter-state sale)."
        }
      },
      {
        "id": "gst-rates",
        "heading": "3. GST at Different Rates on the Same Base Price",
        "badge": "Comparison",
        "paragraphs": [
          "The table below keeps the same Rs 10,000 base price and shows how the total changes with the rate. It also shows why a small rate change matters on a large purchase."
        ],
        "table": {
          "title": "GST on a Rs 10,000 Base Price by Rate",
          "headers": ["GST Rate", "GST Amount", "Total Price"],
          "rows": [
            ["0%", "Rs 0", "Rs 10,000"],
            ["5%", "Rs 500", "Rs 10,500"],
            ["12%", "Rs 1,200", "Rs 11,200"],
            ["18%", "Rs 1,800", "Rs 11,800"],
            ["28%", "Rs 2,800", "Rs 12,800"]
          ]
        },
        "callout": { "type": "warning", "title": "Check the rate for the item", "text": "GST rates are set by category, and some items are exempt or taxed at a different rate. This guide shows the maths once the rate is known; it does not decide which rate applies to a specific product or service." },
        "pitfalls": [
          { "mistake": "Removing GST by subtracting the rate percentage from the inclusive price", "fix": "Divide the inclusive price by (1 + rate) instead, as shown in the worked example." },
          { "mistake": "Assuming 18% applies to everything", "fix": "Check the rate for the specific category, which may be 0%, 5%, 12% or 28%." },
          { "mistake": "Splitting IGST into CGST and SGST", "fix": "IGST applies to inter-state sales at the full rate. The CGST/SGST split applies only to intra-state sales." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate GST on a price?", "answer": "Multiply the base price by the GST rate to get the GST amount, then add it to the base price. For Rs 10,000 at 18%, GST is Rs 1,800 and the total is Rs 11,800." },
      { "question": "How do I remove GST from a price that already includes it?", "answer": "Divide the inclusive price by (1 + rate). For Rs 11,800 inclusive of 18% GST, the base price is Rs 11,800 / 1.18 = Rs 10,000, so GST is Rs 1,800." },
      { "question": "What is the difference between CGST, SGST and IGST?", "answer": "CGST and SGST are the equal halves of GST on intra-state sales, going to the central and state governments. IGST is the full GST on inter-state sales, collected centrally and shared." }
    ]
  },
  "mortgage-repayment-guide": {
    "slug": "mortgage-repayment-guide",
    "leadParagraph": "A mortgage repayment is a fixed monthly payment that covers both interest and principal over the life of the loan. Early payments are mostly interest, and only slowly shift toward principal, which is why the total interest on a long mortgage can exceed the amount originally borrowed.",
    "keyTakeaways": [
      "Monthly mortgage payment is calculated with the standard amortization formula: M = P x [r(1 + r)^n] / [(1 + r)^n - 1], where r is the monthly rate and n is the number of monthly payments.",
      "A longer term lowers the monthly payment but sharply increases total interest, so the monthly payment alone does not show the full cost of the loan.",
      "Extra principal payments, even small ones, reduce the balance that future interest is charged on and can shorten the loan.",
      "The quoted rate, term, down payment and fees all change the result, so always check them before comparing two loan offers."
    ],
    "sections": [
      {
        "id": "mortgage-formula",
        "heading": "1. The Mortgage Payment Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "For a loan principal P, a monthly interest rate r and n monthly payments, the fixed monthly payment M is given by the amortization formula. The monthly rate is the annual rate divided by 12, and n is years multiplied by 12. This formula assumes a fixed rate and equal monthly payments with no extra fees, taxes or insurance in the payment itself."
        ],
        "formulaBox": {
          "title": "Mortgage Monthly Payment Formula",
          "formula": "M = P x [r(1 + r)^n] / [(1 + r)^n - 1]",
          "variables": [
            { "symbol": "P", "meaning": "Loan principal (amount borrowed after any down payment)" },
            { "symbol": "r", "meaning": "Monthly interest rate, equal to annual rate divided by 12" },
            { "symbol": "n", "meaning": "Total number of monthly payments (years x 12)" },
            { "symbol": "M", "meaning": "Fixed monthly payment for principal and interest" }
          ]
        }
      },
      {
        "id": "mortgage-worked-example",
        "heading": "2. Worked Example: $400,000 at 6.5% for 30 Years",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a mortgage of $400,000 at a fixed annual rate of 6.5% for 30 years, repaid in equal monthly instalments with no extra payments."
        ],
        "workedExample": {
          "scenarioTitle": "$400,000, 6.5% Annual Rate, 30 Years",
          "scenarioText": "Loan principal $400,000 | Annual rate 6.5% | Term 30 years (360 months) | Fixed rate, equal monthly payments.",
          "steps": [
            { "stepTitle": "Step 1: Find the monthly rate and number of payments", "math": "r = 0.065 / 12 = 0.0054167; n = 30 x 12 = 360", "explanation": "The annual rate is converted to a monthly rate, and years are converted to months." },
            { "stepTitle": "Step 2: Apply the amortization formula", "math": "M = 400,000 x [0.0054167 x (1.0054167)^360] / [(1.0054167)^360 - 1] = $2,528", "explanation": "The payment is rounded to the nearest dollar; the unrounded value is $2,528.27." },
            { "stepTitle": "Step 3: Total paid and total interest", "math": "Total paid = $2,528.27 x 360 = $910,178; Interest = $910,178 - $400,000 = $510,178", "explanation": "Total interest exceeds the original loan amount because the loan runs for 30 years." },
            { "stepTitle": "Step 4: Why the first payment is mostly interest", "math": "Month 1 interest = $400,000 x 0.0054167 = $2,167; Principal in month 1 = $2,528 - $2,167 = $362", "explanation": "In the first year, about $25,868 goes to interest and only about $4,471 to principal, leaving a balance of about $395,529 after 12 payments." }
          ],
          "finalResult": "Monthly payment: $2,528 (principal and interest only). Total paid over 30 years: $910,178, of which $510,178 is interest. Taxes, insurance and fees, if any, are extra."
        }
      },
      {
        "id": "mortgage-amortization",
        "heading": "3. How Amortization Works, and Why Term Matters",
        "badge": "Amortization",
        "paragraphs": [
          "Amortization is the schedule by which each payment is split between interest and principal. Interest is always charged on the outstanding balance, so when the balance is high at the start, most of the payment is interest. As the balance falls, the interest portion falls and the principal portion rises, even though the total payment stays the same.",
          "That is why shortening the term has such a large effect: a shorter term means the balance falls faster, so less interest accumulates. A longer term feels cheaper month to month, but it keeps a high balance outstanding for longer. Always compare total interest, not just the monthly payment, when choosing a term."
        ],
        "table": {
          "title": "Same $400,000 Loan at 6.5%, by Term (Principal and Interest Only)",
          "headers": ["Term", "Monthly Payment", "Total Paid", "Total Interest"],
          "rows": [
            ["15 years", "$3,484", "$627,197", "$227,197"],
            ["20 years", "$2,982", "$715,750", "$315,750"],
            ["30 years", "$2,528", "$910,178", "$510,178"]
          ]
        },
        "callout": { "type": "warning", "title": "Monthly payment is not the full housing cost", "text": "This guide calculates principal and interest only. Property taxes, home insurance, private mortgage insurance and homeowner association fees, where applicable, are usually paid separately or added to the monthly bill and are not in the $2,528 figure." },
        "pitfalls": [
          { "mistake": "Choosing a loan on the monthly payment alone", "fix": "Compare total interest over the full term as well as the monthly payment." },
          { "mistake": "Assuming early payments reduce the balance quickly", "fix": "Check the amortization schedule: early payments are mostly interest, especially on long terms." },
          { "mistake": "Ignoring rate type", "fix": "A variable rate can change the payment later, while the formula above assumes a fixed rate for the whole term." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate a mortgage monthly payment?", "answer": "Use M = P x [r(1 + r)^n] / [(1 + r)^n - 1], where r is the annual rate divided by 12 and n is years multiplied by 12. For $400,000 at 6.5% for 30 years, the payment is $2,528 per month for principal and interest." },
      { "question": "Why is total interest so high on a 30-year mortgage?", "answer": "Because the balance stays high for many years, interest keeps being charged on a large amount. On a $400,000 loan at 6.5% for 30 years, total interest is $510,178, more than the amount borrowed." },
      { "question": "Does paying extra principal help?", "answer": "Yes. Extra principal directly reduces the outstanding balance, so future interest is charged on a smaller amount. Even regular small extra payments can reduce total interest and shorten the loan, but check for any prepayment terms first." }
    ]
  },
  "how-much-emergency-fund": {
    "slug": "how-much-emergency-fund",
    "leadParagraph": "An emergency fund is cash set aside for unexpected expenses, such as a job loss, a medical bill or a major home repair, so that you do not have to borrow at high interest or sell investments at a bad time. The common rule is 3 to 6 months of essential expenses, but the right number depends on how stable your income is and how many people depend on it.",
    "keyTakeaways": [
      "Start with essential monthly expenses, not total income: housing, food, utilities, transport, insurance and minimum debt payments.",
      "The standard target is 3 months of essential expenses for stable dual incomes, and 6 months or more for a single income, freelance income or a single-earner household.",
      "Build it in a separate, easily accessible account, not in investments that can fall in value or take days to sell.",
      "A starter fund of $1,000 is better than no fund at all, but it is a first step, not the full target for most households."
    ],
    "sections": [
      {
        "id": "emergency-fund-formula",
        "heading": "1. How to Calculate Your Emergency Fund Target",
        "badge": "Core Formula",
        "paragraphs": [
          "List only expenses you must pay even in a crisis, then multiply by the number of months that fits your situation. Discretionary spending, such as eating out, subscriptions you can cancel and holidays, is not counted in the essential total, which keeps the target realistic instead of inflated."
        ],
        "formulaBox": {
          "title": "Emergency Fund Target Formula",
          "formula": "Target = Essential Monthly Expenses x Months of Cover",
          "variables": [
            { "symbol": "Essential Monthly Expenses", "meaning": "Housing, food, utilities, transport, insurance and minimum debt payments" },
            { "symbol": "Months of Cover", "meaning": "3 for stable income, 6 or more for single, freelance or variable income" },
            { "symbol": "Target", "meaning": "Cash to hold in an accessible account for emergencies" }
          ]
        }
      },
      {
        "id": "emergency-fund-worked-example",
        "heading": "2. Worked Example: $5,000 of Essential Expenses per Month",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a household whose essential monthly expenses total $5,000, made up of housing, food, utilities, transport, insurance and minimum debt payments."
        ],
        "workedExample": {
          "scenarioTitle": "$5,000 Essential Expenses, 3 Months and 6 Months of Cover",
          "scenarioText": "Essential monthly expenses $5,000 | Cover options 3 months and 6 months | Cash in an accessible account.",
          "steps": [
            { "stepTitle": "Step 1: 3-month target", "math": "$5,000 x 3 = $15,000", "explanation": "This fits a household with two stable incomes and no dependents relying on a single job." },
            { "stepTitle": "Step 2: 6-month target", "math": "$5,000 x 6 = $30,000", "explanation": "This fits a single income, freelance or variable income, or a household where one job supports everyone." },
            { "stepTitle": "Step 3: Build it in stages", "math": "$1,000 starter, then $15,000, then $30,000", "explanation": "Save a $1,000 starter fund first, then build to the 3-month target, then to the 6-month target if that fits your situation." }
          ],
          "finalResult": "For $5,000 of essential expenses: 3-month target $15,000, 6-month target $30,000. The right target is the one that matches your income stability, not the largest number in this guide."
        },
        "table": {
          "title": "Emergency Fund Targets by Essential Monthly Expenses",
          "headers": ["Essential Expenses / Month", "3-Month Target", "6-Month Target"],
          "rows": [
            ["$2,000", "$6,000", "$12,000"],
            ["$3,500", "$10,500", "$21,000"],
            ["$5,000", "$15,000", "$30,000"],
            ["$7,500", "$22,500", "$45,000"]
          ]
        }
      },
      {
        "id": "emergency-fund-where-and-pitfalls",
        "heading": "3. Where to Keep It, and Mistakes to Avoid",
        "badge": "Practical Guide",
        "paragraphs": [
          "Keep the fund in a separate savings account that you can access within a day or two, but that you do not use for everyday spending. That separation is what stops it from being spent on non-emergencies. Do not keep it in stocks or other investments that can fall in value exactly when you need the money, and do not keep it in a fixed deposit you cannot break without a penalty if that would delay access in a real emergency.",
          "Replenish the fund after you use it, and recalculate it when your essential expenses change, for example after moving house, having a child or changing jobs. An emergency fund is not a one-time calculation."
        ],
        "callout": { "type": "warning", "title": "An emergency fund is not an investment", "text": "Its job is availability and stability, not high returns. A low return on emergency cash is acceptable because the fund exists to prevent borrowing at high interest in a crisis." },
        "pitfalls": [
          { "mistake": "Counting total income instead of essential expenses", "fix": "Use essential expenses only, so the target is based on what you must pay, not what you earn." },
          { "mistake": "Investing the emergency fund in stocks", "fix": "Keep it in accessible cash, because investments can fall when you most need the money." },
          { "mistake": "Stopping at the starter fund", "fix": "Treat $1,000 as a first step, then build to 3 months, then to 6 months if your income situation requires it." }
        ]
      }
    ],
    "faqs": [
      { "question": "How much emergency fund do I need?", "answer": "Multiply your essential monthly expenses by 3 to 6. For $5,000 of essential expenses, that is $15,000 for 3 months or $30,000 for 6 months. Use 6 months or more if you have a single or variable income." },
      { "question": "Is $1,000 enough for an emergency fund?", "answer": "It is a useful starter fund, but for most households it is not the full target. It covers a small unexpected bill, not several months without income." },
      { "question": "Where should I keep my emergency fund?", "answer": "In a separate, easily accessible savings account, not in investments that can fall in value or in everyday spending money." }
    ]
  },
  "salary-to-hourly-rate-guide": {
    "slug": "salary-to-hourly-rate-guide",
    "leadParagraph": "Converting a salary to an hourly rate means dividing annual pay by the number of hours actually worked in a year. The usual shortcut is 40 hours a week for 52 weeks, or 2,080 hours a year, but that shortcut is wrong if you work different hours, take unpaid leave, or are paid for overtime separately.",
    "keyTakeaways": [
      "Hourly rate = Annual salary / (Hours worked per week x Weeks worked per year). For 40 hours a week for 52 weeks, the divisor is 2,080 hours.",
      "Use hours actually worked, not hours in a calendar year, and adjust for unpaid leave, part-time hours or overtime rules.",
      "Overtime is usually paid at a higher rate, commonly 1.5 times the regular hourly rate, and must not be averaged into the base rate.",
      "Comparing two jobs by salary alone is misleading if their weekly hours differ: a lower salary with fewer hours can be a higher hourly rate."
    ],
    "sections": [
      {
        "id": "salary-formula",
        "heading": "1. The Salary to Hourly Rate Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "Start with gross annual salary, then divide by total hours worked in the year. If you are paid weekly, you can also divide weekly pay by weekly hours. Do not use 8,760 hours (the number of hours in a year) as the divisor, because that includes nights, weekends and holidays when you are not working."
        ],
        "formulaBox": {
          "title": "Salary to Hourly Rate Formula",
          "formula": "Hourly Rate = Annual Salary / (Hours per Week x Weeks per Year)",
          "variables": [
            { "symbol": "Annual Salary", "meaning": "Gross annual pay before tax and deductions" },
            { "symbol": "Hours per Week", "meaning": "Hours actually worked each week" },
            { "symbol": "Weeks per Year", "meaning": "Weeks worked in the year, after unpaid leave" },
            { "symbol": "Hourly Rate", "meaning": "Pay per hour worked, before tax" }
          ]
        }
      },
      {
        "id": "salary-worked-example",
        "heading": "2. Worked Example: $80,000 Salary at 40 Hours per Week",
        "badge": "Worked Example",
        "paragraphs": [
          "Take an annual salary of $80,000, working 40 hours per week for 52 weeks, with no unpaid leave and no overtime in the base calculation."
        ],
        "workedExample": {
          "scenarioTitle": "$80,000 per Year, 40 Hours per Week, 52 Weeks",
          "scenarioText": "Annual salary $80,000 | Hours 40 per week | Weeks 52 per year | No unpaid leave in this example.",
          "steps": [
            { "stepTitle": "Step 1: Total hours worked in the year", "math": "40 x 52 = 2,080 hours", "explanation": "This is the standard full-time divisor used in many salary conversions." },
            { "stepTitle": "Step 2: Hourly rate", "math": "$80,000 / 2,080 = $38.46 per hour", "explanation": "Rounded to the nearest cent; the unrounded value is $38.4615 per hour." },
            { "stepTitle": "Step 3: Weekly, monthly and daily equivalents", "math": "Weekly $80,000 / 52 = $1,538.46; Monthly $80,000 / 12 = $6,666.67; Daily (5 days) $80,000 / 260 = $307.69", "explanation": "These are gross figures before tax, using 260 working days in a 5-day week year." },
            { "stepTitle": "Step 4: Overtime rate at 1.5 times", "math": "$38.46 x 1.5 = $57.69 per hour", "explanation": "Overtime rates vary by contract and law; 1.5 times is a common example, not a universal rule." }
          ],
          "finalResult": "Hourly rate: $38.46 per hour for $80,000 at 40 hours per week. Weekly $1,538.46, monthly $6,666.67, daily $307.69, overtime at 1.5 times $57.69 per hour."
        },
        "table": {
          "title": "Hourly Rates at 40 Hours per Week, 52 Weeks",
          "headers": ["Annual Salary", "Hourly Rate", "Weekly Pay"],
          "rows": [
            ["$50,000", "$24.04", "$961.54"],
            ["$60,000", "$28.85", "$1,153.85"],
            ["$80,000", "$38.46", "$1,538.46"],
            ["$100,000", "$48.08", "$1,923.08"]
          ]
        }
      },
      {
        "id": "salary-comparison-pitfalls",
        "heading": "3. Comparing Jobs Fairly, and Mistakes to Avoid",
        "badge": "Comparison",
        "paragraphs": [
          "Two jobs with different weekly hours cannot be compared by salary alone. A $90,000 job at 50 hours a week is $34.62 per hour (90,000 / 2,600), which is less per hour than an $80,000 job at 40 hours a week ($38.46 per hour). Hours, leave, bonuses, overtime and benefits all change the real comparison, so convert to hourly rate first, then add those factors back in.",
          "Also check whether salary includes bonuses or allowances, whether overtime is paid or unpaid, and whether weeks worked includes paid leave. If leave is paid, it is already in the salary and 52 weeks is correct; if leave is unpaid, subtract those weeks from the divisor."
        ],
        "callout": { "type": "warning", "title": "Gross, not take-home, pay", "text": "This guide converts gross salary. Tax, retirement contributions and other deductions reduce take-home pay, so the hourly rate here is not the amount received in hand per hour." },
        "pitfalls": [
          { "mistake": "Dividing by 8,760 hours in a year", "fix": "Divide by hours actually worked, commonly 2,080 for full-time work." },
          { "mistake": "Ignoring unpaid leave", "fix": "Subtract unpaid weeks from weeks worked, which raises the hourly rate and reflects real hours." },
          { "mistake": "Averaging overtime into the base rate", "fix": "Keep overtime separate at its own rate, commonly 1.5 times, instead of blending it into the base hourly rate." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I convert salary to hourly rate?", "answer": "Divide annual salary by hours worked in the year. For $80,000 at 40 hours per week for 52 weeks, that is $80,000 / 2,080 = $38.46 per hour." },
      { "question": "What is the standard divisor for full-time work?", "answer": "2,080 hours, which is 40 hours per week multiplied by 52 weeks. Adjust it if you work different hours or take unpaid leave." },
      { "question": "How is overtime calculated from an hourly rate?", "answer": "Multiply the regular hourly rate by the overtime multiplier in your contract or law. At 1.5 times, a $38.46 rate becomes $57.69 per hour for overtime." }
    ]
  },
  "apr-vs-apy-explained": {
    "slug": "apr-vs-apy-explained",
    "leadParagraph": "APR and APY both describe interest rates, but they are not the same number. APR is the simple annual rate without compounding, while APY includes compounding, so APY is higher whenever interest is compounded more than once a year. Comparing a loan by APR and a savings account by APY without converting them is comparing two different things.",
    "keyTakeaways": [
      "APR = nominal annual rate, without compounding. APY = effective annual rate, with compounding included.",
      "APY formula: APY = (1 + r / n)^n - 1, where r is the nominal annual rate and n is the number of compounding periods per year.",
      "If interest compounds once a year, APR equals APY. If it compounds monthly, quarterly or daily, APY is higher than APR.",
      "For borrowing, a lower APR usually means lower cost, but fees must also be checked. For saving, a higher APY usually means higher return, for the same nominal rate and compounding."
    ],
    "sections": [
      {
        "id": "apr-apy-formula",
        "heading": "1. The APY Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "APR is quoted as a simple annual rate: a 12% APR means 1% per month if compounded monthly, before compounding is counted. APY answers a different question: if you start with $100 and interest compounds as stated, how much will you actually have after one year, as a percentage? That is why APY is the effective rate, and APR is the nominal rate."
        ],
        "formulaBox": {
          "title": "APY from APR Formula",
          "formula": "APY = (1 + r / n)^n - 1",
          "variables": [
            { "symbol": "r", "meaning": "Nominal annual rate (APR), as a decimal" },
            { "symbol": "n", "meaning": "Number of compounding periods per year (12 for monthly, 4 for quarterly, 1 for annual)" },
            { "symbol": "APY", "meaning": "Effective annual yield, including compounding" }
          ]
        }
      },
      {
        "id": "apr-apy-worked-example",
        "heading": "2. Worked Example: 12% APR Compounded Monthly",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a nominal rate of 12% per year, compounded monthly, and compare it with the same rate compounded annually."
        ],
        "workedExample": {
          "scenarioTitle": "12% APR, Monthly Compounding vs Annual Compounding",
          "scenarioText": "Nominal rate 12% | Monthly compounding n = 12 | Annual compounding n = 1 | One year.",
          "steps": [
            { "stepTitle": "Step 1: Monthly rate", "math": "r / n = 0.12 / 12 = 0.01", "explanation": "The annual rate is split into 12 equal monthly periods." },
            { "stepTitle": "Step 2: APY with monthly compounding", "math": "APY = (1.01)^12 - 1 = 0.1268 = 12.68%", "explanation": "Interest earned in earlier months itself earns interest in later months, adding 0.68 percentage points." },
            { "stepTitle": "Step 3: APY with annual compounding", "math": "APY = (1.12)^1 - 1 = 12.00%", "explanation": "With only one compounding period, there is no extra compounding effect, so APY equals APR." },
            { "stepTitle": "Step 4: What this means on $10,000", "math": "$10,000 at 12.68% APY = $11,268 after one year; at 12.00% = $11,200", "explanation": "The difference is $68 in one year on $10,000, purely from monthly compounding." }
          ],
          "finalResult": "12% APR compounded monthly equals 12.68% APY. The same 12% compounded annually equals 12.00% APY."
        },
        "table": {
          "title": "APY for Different APRs, Compounded Monthly",
          "headers": ["APR", "Monthly Rate", "APY (Monthly Compounding)"],
          "rows": [
            ["6%", "0.50%", "6.17%"],
            ["12%", "1.00%", "12.68%"],
            ["18%", "1.50%", "19.56%"],
            ["24%", "2.00%", "26.82%"]
          ]
        }
      },
      {
        "id": "apr-apy-borrow-save",
        "heading": "3. Borrowing vs Saving: Which Number to Compare",
        "badge": "Practical Guide",
        "paragraphs": [
          "When borrowing, lenders usually quote APR, because it is the simple cost rate before compounding, and it makes loans look cheaper when compounding is frequent. When saving, banks usually quote APY, because it includes compounding and makes returns look higher. That is not necessarily misleading, but it means you must convert both offers to the same basis before comparing them.",
          "Also check fees separately: APR for some loans includes certain fees, while for others it does not, depending on the product and jurisdiction. The formula in this guide covers interest compounding only, not fees, taxes or charges, which must be checked in the product terms."
        ],
        "callout": { "type": "warning", "title": "Do not compare APR directly with APY", "text": "A 12% APR loan and a 12% APY savings account are not equal and opposite. Convert both to APY, or both to APR with the same compounding frequency, before comparing cost and return." },
        "pitfalls": [
          { "mistake": "Assuming APR and APY are interchangeable", "fix": "Convert with APY = (1 + r / n)^n - 1 before comparing any two rates." },
          { "mistake": "Ignoring compounding frequency", "fix": "Monthly, quarterly and daily compounding give different APYs for the same APR, so always note n." },
          { "mistake": "Ignoring fees", "fix": "Check product terms for fees separately, because this formula covers interest compounding only." }
        ]
      }
    ],
    "faqs": [
      { "question": "What is the difference between APR and APY?", "answer": "APR is the nominal annual rate without compounding. APY is the effective annual rate with compounding included, calculated as (1 + r / n)^n - 1." },
      { "question": "What is the APY for 12% APR compounded monthly?", "answer": "12.68%, because (1.01)^12 - 1 = 0.1268. The same 12% compounded annually is 12.00% APY." },
      { "question": "Which is better for saving, APR or APY?", "answer": "Compare APY to APY. For the same nominal rate, more frequent compounding gives a higher APY, so a higher APY means a higher effective return, before fees." }
    ]
  },
  "hecs-help-debt-explained": {
    "slug": "hecs-help-debt-explained",
    "leadParagraph": "HECS-HELP is an Australian Government loan that lets eligible students pay for higher education fees later, through the tax system, instead of upfront. The debt is indexed each year, which means it grows with inflation, but it does not carry a commercial interest rate, and repayments only start once income reaches a threshold that changes over time.",
    "keyTakeaways": [
      "HECS-HELP debt is indexed annually, not charged commercial interest: New debt = Old debt x (1 + indexation rate).",
      "Repayments are collected through the tax system once income reaches the repayment threshold, and the repayment rate rises with income.",
      "Indexation rates and repayment thresholds change from year to year, so always check the current official figures before relying on a number in any example.",
      "Extra voluntary repayments reduce the balance that future indexation is applied to, which can reduce the total amount repaid over time."
    ],
    "sections": [
      {
        "id": "hecs-indexation-formula",
        "heading": "1. How Indexation Works",
        "badge": "Core Formula",
        "paragraphs": [
          "Indexation adjusts a HECS-HELP debt for inflation, usually once a year. It is not the same as interest on a bank loan: the rate is set by an inflation measure, and it applies to the outstanding balance. If the indexation rate is higher, the balance grows faster even if no new study fees are added. This guide uses example rates only, to show the maths, because the actual rate for a given year must be checked from official sources."
        ],
        "formulaBox": {
          "title": "HECS-HELP Indexation Formula",
          "formula": "New Debt = Old Debt x (1 + Indexation Rate)",
          "variables": [
            { "symbol": "Old Debt", "meaning": "Outstanding HECS-HELP balance before indexation" },
            { "symbol": "Indexation Rate", "meaning": "Annual indexation rate for that year, as a decimal (example only in this guide)" },
            { "symbol": "New Debt", "meaning": "Balance after indexation is applied" }
          ]
        }
      },
      {
        "id": "hecs-worked-example",
        "heading": "2. Worked Example: $40,000 Debt at an Example 4.0% Indexation Rate",
        "badge": "Worked Example",
        "paragraphs": [
          "Take an outstanding HECS-HELP debt of $40,000, with an example indexation rate of 4.0% for one year. This rate is an example only to show the calculation, not a claim about the current official rate for any year."
        ],
        "workedExample": {
          "scenarioTitle": "$40,000 Debt, 4.0% Example Indexation, One Year",
          "scenarioText": "Outstanding debt $40,000 | Example indexation rate 4.0% | One year | No new fees or repayments in this example.",
          "steps": [
            { "stepTitle": "Step 1: Indexation amount", "math": "$40,000 x 0.04 = $1,600", "explanation": "Indexation adds $1,600 to the balance for that year at the example rate." },
            { "stepTitle": "Step 2: New balance", "math": "$40,000 + $1,600 = $41,600", "explanation": "The new balance is $41,600, which is the amount future indexation and repayments will be based on." },
            { "stepTitle": "Step 3: Why voluntary repayments matter", "math": "If $5,000 is repaid before indexation, balance is $35,000; indexation is $35,000 x 0.04 = $1,400, not $1,600", "explanation": "Repaying before indexation reduces the balance that indexation is applied to, saving $200 in this example." }
          ],
          "finalResult": "Example result: $40,000 at 4.0% example indexation becomes $41,600 after one year. The actual rate for a given year must be checked from official sources, as it changes annually."
        },
        "table": {
          "title": "Indexation on Different Balances at the 4.0% Example Rate",
          "headers": ["Starting Debt", "Indexation at 4.0%", "New Balance"],
          "rows": [
            ["$10,000", "$400", "$10,400"],
            ["$20,000", "$800", "$20,800"],
            ["$30,000", "$1,200", "$31,200"],
            ["$40,000", "$1,600", "$41,600"]
          ]
        }
      },
      {
        "id": "hecs-repayments",
        "heading": "3. How Repayments Work, and Mistakes to Avoid",
        "badge": "Repayments",
        "paragraphs": [
          "Repayments are not a fixed monthly bill like a bank loan. They are collected through the tax system, based on repayment income, once that income reaches the threshold for the year. The repayment rate increases in steps as income rises, so higher income means a higher percentage is collected, up to a maximum rate. Because thresholds and rates change, the exact repayment for a given income in a given year must be checked from official sources, not from an old table.",
          "A common misunderstanding is that HECS-HELP works like a credit card or personal loan with a fixed interest rate and a due date. It does not: there is no commercial interest rate, no fixed monthly payment, and the debt is not collected by a bank. What grows the balance is indexation, and what reduces it is repayments through tax, voluntary repayments, or both."
        ],
        "callout": { "type": "warning", "title": "Example rates are not official rates", "text": "The 4.0% rate in this guide is an example only, used to show the maths. Indexation rates and repayment thresholds change each year, so check the current official figures before making a decision based on them." },
        "pitfalls": [
          { "mistake": "Treating indexation as bank interest", "fix": "Indexation adjusts for inflation on the outstanding balance; it is not a commercial interest rate with a fixed monthly charge." },
          { "mistake": "Using an old threshold or rate", "fix": "Check the current year's official threshold and indexation rate, because both change annually." },
          { "mistake": "Ignoring the timing of voluntary repayments", "fix": "A voluntary repayment before indexation is applied reduces the balance that indexation is charged on." }
        ]
      }
    ],
    "faqs": [
      { "question": "How is HECS-HELP debt indexed?", "answer": "Each year, the outstanding balance is multiplied by (1 + indexation rate). For example, $40,000 at a 4.0% example rate becomes $41,600. The actual rate changes each year and must be checked from official sources." },
      { "question": "When do HECS-HELP repayments start?", "answer": "Repayments are collected through the tax system once repayment income reaches the threshold for that year, and the rate rises with income. Thresholds and rates change annually." },
      { "question": "Does paying extra reduce HECS-HELP debt faster?", "answer": "Yes. A voluntary repayment reduces the outstanding balance, so future indexation is applied to a smaller amount, which can reduce the total repaid over time." }
    ]
  },
  "credit-card-payoff-strategies": {
    "slug": "credit-card-payoff-strategies",
    "leadParagraph": "Paying off credit card debt is a choice between two strategies: snowball and avalanche. Snowball pays the smallest balance first for quick wins, while avalanche pays the highest interest rate first to save the most interest. Neither strategy works unless the monthly payment is higher than the interest added each month, because otherwise the balance grows instead of shrinking.",
    "keyTakeaways": [
      "Snowball: pay the smallest balance first, then roll that payment into the next smallest balance. It gives quick wins that help people stay on track.",
      "Avalanche: pay the highest APR first, then the next highest. It usually saves the most interest over time, because expensive debt is cleared first.",
      "Monthly interest = Balance x (APR / 12). If the monthly payment is less than this, the balance will grow even while paying.",
      "Paying more than the minimum, even a little more, can cut both the payoff time and the total interest by a large amount."
    ],
    "sections": [
      {
        "id": "credit-card-formula",
        "heading": "1. How Credit Card Interest Is Calculated Each Month",
        "badge": "Core Formula",
        "paragraphs": [
          "Credit card interest is usually charged monthly on the outstanding balance, using the annual percentage rate (APR) divided by 12. That monthly interest is added to the balance, and the next month's interest is charged on the new balance, which is why minimum-only payments take so long to clear a debt."
        ],
        "formulaBox": {
          "title": "Monthly Credit Card Interest Formula",
          "formula": "Monthly Interest = Balance x (APR / 12)",
          "variables": [
            { "symbol": "Balance", "meaning": "Outstanding credit card balance at the start of the month" },
            { "symbol": "APR", "meaning": "Annual percentage rate, as a decimal" },
            { "symbol": "Monthly Interest", "meaning": "Interest added that month, before any payment is applied" }
          ]
        }
      },
      {
        "id": "credit-card-worked-example",
        "heading": "2. Worked Example: $5,000 at 20% APR",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a single credit card balance of $5,000 at 20% APR, with a fixed monthly payment and no new spending on the card. This isolates the effect of the payment size, without mixing in other cards or fees."
        ],
        "workedExample": {
          "scenarioTitle": "$5,000 Balance, 20% APR, Fixed Monthly Payments, No New Spending",
          "scenarioText": "Balance $5,000 | APR 20% | Monthly rate 20% / 12 = 1.6667% | No new charges or fees in this example.",
          "steps": [
            { "stepTitle": "Step 1: First month interest", "math": "$5,000 x (0.20 / 12) = $83.33 interest in month 1", "explanation": "Interest alone is $83.33 in the first month, before any payment." },
            { "stepTitle": "Step 2: First month with a $200 payment", "math": "Principal paid = $200 - $83.33 = $116.67; New balance = $5,000 - $116.67 = $4,883.33", "explanation": "More than half the $200 payment goes to principal in month 1, but the share falls if the balance stays high." },
            { "stepTitle": "Step 3: Total payoff at $200 per month", "math": "About 33 months, total paid about $6,522, total interest about $1,522", "explanation": "Calculated with a fixed $200 payment each month until the balance reaches zero, with no new spending." },
            { "stepTitle": "Step 4: Total payoff at $300 per month", "math": "About 20 months, total paid about $5,906, total interest about $906", "explanation": "Paying $100 more per month saves about $616 in interest and about 13 months of payments in this example." }
          ],
          "finalResult": "At $200 per month: about 33 months and $1,522 interest. At $300 per month: about 20 months and $906 interest. The extra $100 per month saves about $616 and 13 months."
        },
        "table": {
          "title": "Payoff Comparison: $5,000 at 20% APR, No New Spending",
          "headers": ["Monthly Payment", "Payoff Time", "Total Paid", "Total Interest"],
          "rows": [
            ["$200", "About 33 months", "About $6,522", "About $1,522"],
            ["$300", "About 20 months", "About $5,906", "About $906"]
          ]
        }
      },
      {
        "id": "credit-card-snowball-avalanche",
        "heading": "3. Snowball vs Avalanche: Which One to Choose",
        "badge": "Comparison",
        "paragraphs": [
          "With snowball, list debts from smallest balance to largest, pay minimums on all of them, and put every extra dollar toward the smallest balance. When that card is cleared, roll its payment into the next smallest card. The advantage is psychological: clearing a card quickly gives a visible win, which helps many people keep going.",
          "With avalanche, list debts from highest APR to lowest, pay minimums on all of them, and put every extra dollar toward the highest APR card first. The advantage is mathematical: expensive debt is cleared first, so less interest accumulates overall. In practice, avalanche usually saves more interest, but snowball usually feels easier to stick with, and the best strategy is the one that will actually be followed to the end.",
          "Whichever strategy is chosen, stop adding new spending to the cards being paid off, if possible, because new charges undo the progress of the extra payments. Also check for fees, penalty rates and promotional rates that end, because those change the effective APR used in the calculation."
        ],
        "callout": { "type": "warning", "title": "Minimum payments alone take a very long time", "text": "A payment that only just covers monthly interest barely reduces the balance. Paying more than the minimum, and stopping new spending, is what actually shortens the payoff." },
        "pitfalls": [
          { "mistake": "Paying only the minimum and expecting quick progress", "fix": "Pay a fixed amount above the minimum each month, and calculate the payoff time for that amount." },
          { "mistake": "Choosing avalanche but quitting early", "fix": "If quick wins are needed to stay on track, snowball may be better in practice, even if avalanche saves more interest on paper." },
          { "mistake": "Adding new spending while paying off", "fix": "New charges increase the balance and the interest, and can cancel out extra payments." }
        ]
      }
    ],
    "faqs": [
      { "question": "What is the difference between snowball and avalanche?", "answer": "Snowball pays the smallest balance first for quick wins. Avalanche pays the highest APR first to save the most interest. Avalanche usually saves more interest, snowball usually feels easier to stick with." },
      { "question": "How long does it take to pay off $5,000 at 20% APR?", "answer": "At $200 per month with no new spending, about 33 months with about $1,522 interest. At $300 per month, about 20 months with about $906 interest." },
      { "question": "Why does paying more than the minimum help so much?", "answer": "Because monthly interest is charged on the balance, a larger payment reduces the balance faster, so future interest is charged on a smaller amount, which shortens the payoff and reduces total interest." }
    ]
  },
  "saving-for-a-house-deposit": {
    "slug": "saving-for-a-house-deposit",
    "leadParagraph": "A house deposit is the upfront amount you pay toward a home's purchase price, with the rest usually borrowed as a mortgage. The size of the deposit is normally set as a percentage of the price, so the first step is not a guess about a monthly saving amount, it is a target amount: price multiplied by deposit percentage, plus a separate allowance for closing costs.",
    "keyTakeaways": [
      "Deposit target = Home Price x Deposit Percentage. For a $500,000 home, a 20% deposit is $100,000.",
      "Months to save = Deposit Target / Monthly Saving. At $2,000 a month, a $100,000 deposit takes 50 months.",
      "A smaller deposit gets you there sooner, but it usually means a larger loan, and in some markets extra insurance or costs, so check the local rules before choosing a percentage.",
      "Keep closing costs separate from the deposit: they are extra, not part of the deposit percentage, and they vary by market and purchase."
    ],
    "sections": [
      {
        "id": "house-deposit-formula",
        "heading": "1. How to Calculate Your Deposit Target",
        "badge": "Core Formula",
        "paragraphs": [
          "Start with the price of the kind of home you are actually aiming for, not a round number from an article. Multiply that price by the deposit percentage you plan to pay. That gives the deposit itself. Then add a separate estimate for closing costs, such as fees, taxes and moving costs where they apply, because those are paid on top of the deposit and are not included in the percentage."
        ],
        "formulaBox": {
          "title": "House Deposit Target Formula",
          "formula": "Deposit Target = Home Price x Deposit Percentage",
          "variables": [
            { "symbol": "Home Price", "meaning": "Price of the home you plan to buy" },
            { "symbol": "Deposit Percentage", "meaning": "Share of the price paid upfront, as a decimal (for example 0.20 for 20%)" },
            { "symbol": "Deposit Target", "meaning": "Upfront amount before closing costs" }
          ]
        }
      },
      {
        "id": "house-deposit-worked-example",
        "heading": "2. Worked Example: $500,000 Home, 20% Deposit, $2,000 a Month",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a home priced at $500,000, with a planned deposit of 20% and monthly savings of $2,000, ignoring any interest earned on the savings so the timeline is conservative."
        ],
        "workedExample": {
          "scenarioTitle": "$500,000 Home, 20% Deposit, $2,000 Saved per Month",
          "scenarioText": "Home price $500,000 | Deposit percentage 20% | Monthly saving $2,000 | No interest on savings in this example.",
          "steps": [
            { "stepTitle": "Step 1: Deposit target", "math": "$500,000 x 0.20 = $100,000", "explanation": "A 20% deposit on a $500,000 home is $100,000, before closing costs." },
            { "stepTitle": "Step 2: Months to reach it", "math": "$100,000 / $2,000 = 50 months", "explanation": "50 months is 4 years and 2 months of saving at $2,000 a month." },
            { "stepTitle": "Step 3: What changes the timeline", "math": "At $1,500 a month: $100,000 / $1,500 = 66.67 months, so 67 months; at $2,500 a month: $100,000 / $2,500 = 40 months", "explanation": "Adding $500 a month cuts 17 months off the $2,000-a-month timeline; saving $500 less adds 17 months." },
            { "stepTitle": "Step 4: Set the monthly amount from a deadline", "math": "For a 5-year goal: $100,000 / 60 months = $1,667 a month (rounded up)", "explanation": "Working backwards from a deadline gives the saving amount to aim for, instead of guessing." }
          ],
          "finalResult": "For a $500,000 home at 20%: deposit $100,000. At $2,000 a month that takes 50 months (4 years 2 months), before closing costs and before any interest earned on savings."
        },
        "table": {
          "title": "Deposit Targets by Home Price at 20%",
          "headers": ["Home Price", "10% Deposit", "20% Deposit"],
          "rows": [
            ["$400,000", "$40,000", "$80,000"],
            ["$500,000", "$50,000", "$100,000"],
            ["$600,000", "$60,000", "$120,000"]
          ]
        }
      },
      {
        "id": "house-deposit-pitfalls",
        "heading": "3. Smaller Deposits, Closing Costs, and Mistakes to Avoid",
        "badge": "Practical Guide",
        "paragraphs": [
          "A 10% deposit on a $500,000 home is $50,000, half the 20% target, so it is reached in half the time at the same monthly saving. The trade-off is a larger mortgage, which means larger monthly repayments and more total interest over the life of the loan. In some markets a smaller deposit also brings extra insurance or lender costs, so check the local rules for the market you are buying in before treating a low deposit as free.",
          "Keep the deposit in a separate, accessible savings account, and keep closing costs as a separate line in the same plan. If savings earn interest, the timeline will be slightly shorter than the no-interest figures in this guide, which is why those figures are conservative rather than optimistic."
        ],
        "callout": { "type": "warning", "title": "The deposit is not the total upfront cost", "text": "Closing costs, fees and moving costs are paid in addition to the deposit and vary by market. A plan that only covers the deposit percentage will be short on the day of purchase." },
        "pitfalls": [
          { "mistake": "Saving a guessed monthly amount with no target", "fix": "Calculate price x deposit percentage first, then divide by monthly saving or by months to the deadline." },
          { "mistake": "Forgetting closing costs", "fix": "Add a separate closing-cost estimate to the deposit target, instead of assuming the deposit percentage covers everything." },
          { "mistake": "Choosing the smallest deposit without checking the loan cost", "fix": "Compare the larger loan and its monthly repayment and total interest, and check for any extra costs that apply to smaller deposits in your market." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate a house deposit?", "answer": "Multiply the home price by the deposit percentage. For a $500,000 home at 20%, that is $500,000 x 0.20 = $100,000, before closing costs." },
      { "question": "How long does it take to save a $100,000 deposit?", "answer": "Divide the target by monthly saving. At $2,000 a month it takes 50 months (4 years 2 months); at $1,500 a month it takes 67 months; at $2,500 a month it takes 40 months, ignoring interest on savings." },
      { "question": "Is a 10% deposit better than 20%?", "answer": "It is reached sooner, $50,000 instead of $100,000 on a $500,000 home, but it leaves a larger loan with larger repayments and more total interest, and it can bring extra costs in some markets, so compare the full loan cost, not just the saving time." }
    ]
  },
  "how-inflation-affects-savings": {
    "slug": "how-inflation-affects-savings",
    "leadParagraph": "Inflation is the rise in the general price level over time, which means the same amount of money buys less in the future than it does today. A savings plan that only counts the nominal balance therefore overstates progress: the question that matters is not how many dollars or rupees are in the account, but what those savings will actually buy when they are spent.",
    "keyTakeaways": [
      "Purchasing Power = Amount / (1 + Inflation Rate)^Years. $10,000 today is worth about $7,441 in today's buying power after 10 years at 3% inflation.",
      "Future Price = Current Price x (1 + Inflation Rate)^Years. A $100 item today costs about $134.39 after 10 years at 3% inflation.",
      "A savings rate below inflation still grows the balance but shrinks its buying power: $10,000 at 2% for 10 years becomes $12,190 nominally, but only about $9,070 in today's money at 3% inflation.",
      "The exact real return is (1 + Nominal Rate) / (1 + Inflation Rate) - 1, not simply nominal minus inflation, though the subtraction is a close approximation for small rates."
    ],
    "sections": [
      {
        "id": "inflation-formula",
        "heading": "1. How to Calculate What Savings Will Actually Buy",
        "badge": "Core Formula",
        "paragraphs": [
          "Start with the amount you have today and the inflation rate you want to test — use it as an assumption, not a prediction. To find what today's money will buy in the future, divide by (1 + inflation rate) raised to the number of years. To find what a current price will become, multiply by the same factor instead. Both directions use the same compounding idea as interest, only applied to prices rather than to a bank balance."
        ],
        "formulaBox": {
          "title": "Inflation Formulas",
          "formula": "Purchasing Power = Amount / (1 + i)^n  |  Future Price = Current Price x (1 + i)^n",
          "variables": [
            { "symbol": "i", "meaning": "Annual inflation rate as a decimal (for example 0.03 for 3%)" },
            { "symbol": "n", "meaning": "Number of years" },
            { "symbol": "Amount / Current Price", "meaning": "Value in today's money / today's price" }
          ]
        }
      },
      {
        "id": "inflation-worked-example",
        "heading": "2. Worked Example: $10,000 Today, 3% Inflation, 10 Years",
        "badge": "Worked Example",
        "paragraphs": [
          "Take $10,000 held today, with inflation at an assumed 3% a year for 10 years, and no spending or interest in the first step so the inflation effect is isolated."
        ],
        "workedExample": {
          "scenarioTitle": "$10,000 Today at 3% Inflation for 10 Years",
          "scenarioText": "Amount $10,000 | Inflation 3% a year | Period 10 years | Rates are examples only.",
          "steps": [
            { "stepTitle": "Step 1: Purchasing power", "math": "$10,000 / (1.03)^10 = $10,000 / 1.3439 = $7,441", "explanation": "After 10 years at 3%, $10,000 buys what about $7,441 buys today — a loss of about $2,559 in buying power." },
            { "stepTitle": "Step 2: Future price of a $100 item", "math": "$100 x (1.03)^10 = $100 x 1.3439 = $134.39", "explanation": "The same basket that costs $100 today costs about $134.39 after 10 years at 3% inflation." },
            { "stepTitle": "Step 3: Savings at 2% vs 3% inflation", "math": "$10,000 x (1.02)^10 = $12,190 nominal; $12,190 / 1.3439 = $9,070 in today's money", "explanation": "The balance grew by $2,190, but its buying power fell by about $930 because inflation outpaced the savings rate." },
            { "stepTitle": "Step 4: Savings at 4% vs 3% inflation", "math": "Exact real return = 1.04 / 1.03 - 1 = 0.97% a year; $10,000 x (1.04)^10 = $14,802 nominal, about $11,014 in today's money", "explanation": "Only when the nominal rate beats inflation does buying power actually grow; the simple 4% - 3% = 1% approximation is close to the exact 0.97%." }
          ],
          "finalResult": "At 3% inflation for 10 years, $10,000 today has about $7,441 of today's buying power. A savings rate must beat inflation, not just stay positive, to preserve buying power."
        },
        "table": {
          "title": "What $10,000 Today Buys After Inflation",
          "headers": ["Inflation Rate", "After 10 Years", "After 20 Years"],
          "rows": [
            ["2%", "$8,203", "$6,730"],
            ["3%", "$7,441", "$5,537"],
            ["5%", "$6,139", "$3,769"]
          ]
        }
      },
      {
        "id": "inflation-pitfalls",
        "heading": "3. What Inflation Means for a Savings Target, and Mistakes to Avoid",
        "badge": "Practical Guide",
        "paragraphs": [
          "A fixed savings target set today will buy less by the time it is reached. If a goal is 10 years away and inflation averages 3%, a $10,000 target in today's terms needs about $13,439 in future money just to buy the same things — so either save to the inflated figure, or check the target in today's money each year and top it up. The same logic applies to a house deposit target: the deposit percentage applies to the future price, not today's price.",
          "Do not treat a single inflation rate as a forecast. Inflation varies year to year and by country and by what is being bought, so test a range (for example 2%, 3% and 5% as in the table above) rather than planning on one number."
        ],
        "callout": { "type": "warning", "title": "Nominal growth is not real growth", "text": "A balance that rises while inflation rises faster is falling in buying power. Compare the savings rate with inflation before calling a plan on track." },
        "pitfalls": [
          { "mistake": "Saving to a fixed nominal target with no inflation check", "fix": "Restate the target in future prices with (1 + i)^n, or review it in today's money each year." },
          { "mistake": "Calling any positive interest rate a win", "fix": "Subtract inflation, or use the exact real-return formula, before judging the return." },
          { "mistake": "Planning on one inflation rate as if it were certain", "fix": "Test 2%, 3% and 5% and keep the plan workable across that range." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate the effect of inflation on my savings?", "answer": "Divide the amount by (1 + inflation rate)^years. At 3% for 10 years, $10,000 / 1.3439 = about $7,441 in today's buying power." },
      { "question": "What will $100 cost in 10 years at 3% inflation?", "answer": "$100 x (1.03)^10 = about $134.39." },
      { "question": "If my savings earn 2% but inflation is 3%, am I still gaining?", "answer": "No, in buying-power terms. $10,000 becomes $12,190 nominally in 10 years, but that is only about $9,070 in today's money." }
    ]
  },
  "debt-to-income-ratio-guide": {
    "slug": "debt-to-income-ratio-guide",
    "leadParagraph": "Your debt-to-income (DTI) ratio is the share of your gross monthly income that goes to required debt payments. Lenders use it as a quick check on whether you can take on another loan without being stretched too thin, which is why it matters before a mortgage, car loan or personal loan application — and why lowering it is one of the few levers you control before you apply.",
    "keyTakeaways": [
      "DTI = Total Monthly Debt Payments / Gross Monthly Income x 100. Front-end DTI counts housing only; back-end DTI counts housing plus all other debts.",
      "Worked example: $6,000 gross income, $1,500 housing and $700 other debts gives front-end 25.0% and back-end 36.7%.",
      "36% or lower back-end DTI is a common comfort guideline; around 43% is a frequent ceiling for many mortgage programmes, above which approval gets harder — these are guidelines, not universal rules.",
      "Only required debt payments count: minimum card payments, loan instalments, rent/mortgage and court-ordered payments. Groceries, utilities and subscriptions are not debts for DTI, even though they affect your real budget."
    ],
    "sections": [
      {
        "id": "dti-formula",
        "heading": "1. How to Calculate Front-End and Back-End DTI",
        "badge": "Core Formula",
        "paragraphs": [
          "Start with gross monthly income — pay before tax and deductions, averaged over a few months if it varies. Add up every required monthly debt payment: housing (rent, or mortgage principal, interest, taxes and insurance), car loan, student loan, personal loan, minimum credit card payments and any other instalment or court-ordered payment. Divide housing alone by income for front-end DTI, and total debt by income for back-end DTI, then multiply by 100."
        ],
        "formulaBox": {
          "title": "DTI Formulas",
          "formula": "Front-End DTI = Housing Payment / Gross Monthly Income x 100  |  Back-End DTI = Total Monthly Debt Payments / Gross Monthly Income x 100",
          "variables": [
            { "symbol": "Housing Payment", "meaning": "Rent, or mortgage payment including taxes and insurance where they apply" },
            { "symbol": "Total Monthly Debt Payments", "meaning": "Housing plus all other required monthly debt payments" },
            { "symbol": "Gross Monthly Income", "meaning": "Income before tax and deductions, from all reliable sources" }
          ]
        }
      },
      {
        "id": "dti-worked-example",
        "heading": "2. Worked Example: $6,000 Income, $2,200 Total Debt",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a household with $6,000 gross monthly income, a $1,500 housing payment, a $300 car loan, a $250 student loan and $150 in minimum credit card payments."
        ],
        "workedExample": {
          "scenarioTitle": "$6,000 Income, $1,500 Housing, $700 Other Debts",
          "scenarioText": "Gross income $6,000/mo | Housing $1,500 | Car $300 | Student loan $250 | Card minimum $150 | Thresholds are guidelines only.",
          "steps": [
            { "stepTitle": "Step 1: Total monthly debt", "math": "$1,500 + $300 + $250 + $150 = $2,200", "explanation": "Only required payments are added. Everyday spending is left out of DTI, even though it matters for the household budget." },
            { "stepTitle": "Step 2: Front-end DTI", "math": "$1,500 / $6,000 x 100 = 25.0%", "explanation": "Housing alone takes a quarter of gross income, inside the common 28% front-end guideline." },
            { "stepTitle": "Step 3: Back-end DTI", "math": "$2,200 / $6,000 x 100 = 36.7%", "explanation": "All debts together take 36.7% of gross income — just above the common 36% comfort guideline, but below the frequent 43% mortgage ceiling." },
            { "stepTitle": "Step 4: Headroom at the guidelines", "math": "36% cap = $2,160 (already $40 over) | 43% cap = $2,580 (headroom $380)", "explanation": "At this income the household is already $40 a month over a strict 36% target, so a new loan payment would need a debt payoff or higher income to stay under it." }
          ],
          "finalResult": "Front-end DTI 25.0%, back-end DTI 36.7%. The housing share is comfortable, but total debt sits just over the 36% guideline — the payoff or income move below is what changes that."
        },
        "table": {
          "title": "What $2,000 of Monthly Debt Means at Different Incomes",
          "headers": ["Gross Monthly Income", "Back-End DTI on $2,000 Debt", "Reading"],
          "rows": [
            ["$4,000", "50.0%", "Above most lender ceilings"],
            ["$6,000", "33.3%", "Inside the 36% guideline"],
            ["$8,000", "25.0%", "Comfortable"],
            ["$10,000", "20.0%", "Strong"]
          ]
        }
      },
      {
        "id": "dti-improve",
        "heading": "3. How to Lower DTI, and Mistakes to Avoid",
        "badge": "Practical Guide",
        "paragraphs": [
          "DTI has only two levers: lower the numerator or raise the denominator. Clearing the $300 car loan in the worked example drops total debt to $1,900 and back-end DTI to 31.7% — a bigger improvement than most budgeting tweaks, because the whole payment disappears, not just the interest. Raising gross income works the same way: at $2,200 of debt, income of about $6,111 brings DTI to 36.0%. Paying more than the minimum on a card helps only once the required minimum itself falls, so check whether the lender uses the current minimum or the balance when it calculates DTI.",
          "Do not confuse DTI with affordability. DTI uses gross income, so the share of take-home pay going to debt is always higher, and it ignores food, transport, childcare and savings. A DTI under 36% can still feel tight if everyday costs are high, and a DTI over 43% does not automatically mean rejection — some programmes allow more with compensating factors such as a large deposit or strong credit history."
        ],
        "callout": { "type": "warning", "title": "Gross income flatters the ratio", "text": "DTI divides by pay before tax, so it understates the burden on take-home pay. Run the same division on net pay as a reality check before taking on new debt." },
        "pitfalls": [
          { "mistake": "Counting groceries, utilities and subscriptions as debts", "fix": "Include only required debt payments; keep living costs in a separate budget check." },
          { "mistake": "Using net pay instead of gross pay", "fix": "Lenders normally use gross income for DTI — use gross for the headline figure, net for the personal reality check." },
          { "mistake": "Treating 36% or 43% as a guaranteed approval line", "fix": "They are common guidelines; the actual limit depends on the lender, loan type and the rest of the application." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate my debt-to-income ratio?", "answer": "Divide total required monthly debt payments by gross monthly income and multiply by 100. For $2,200 of debt on $6,000 income, that is 36.7%." },
      { "question": "What is a good DTI ratio?", "answer": "36% or lower back-end DTI is a common comfort guideline and around 43% a frequent mortgage ceiling, but lenders vary and these are not guarantees." },
      { "question": "Does paying off a loan lower my DTI?", "answer": "Yes, by the full monthly payment. Clearing a $300 car loan in the example drops back-end DTI from 36.7% to 31.7%." }
    ]
  },
  "how-to-calculate-calorie-deficit": {
    "slug": "how-to-calculate-calorie-deficit",
    "leadParagraph": "A calorie deficit means eating fewer calories than your body uses in a day. The gap is what drives weight loss, so the calculation starts not with a diet number but with your total daily energy expenditure (TDEE), and TDEE starts with basal metabolic rate (BMR) from the Mifflin-St Jeor equation. These figures are estimates for planning, not medical advice, and individual needs vary.",
    "keyTakeaways": [
      "Mifflin-St Jeor BMR (men) = 10 x weight(kg) + 6.25 x height(cm) - 5 x age + 5; for women the final term is -161, not +5.",
      "TDEE = BMR x activity factor (sedentary 1.2, lightly active 1.375, moderately active 1.55, very active 1.725).",
      "Deficit intake = TDEE - chosen deficit. A 500 kcal/day deficit is about 0.45 kg/week by the 7,700 kcal per kg rule.",
      "Weight loss slows as weight falls, so TDEE must be recalculated as weight changes."
    ],
    "sections": [
      {
        "id": "calorie-deficit-formula",
        "heading": "1. How to Calculate BMR and TDEE",
        "badge": "Core Formula",
        "paragraphs": [
          "Start with BMR, the energy your body uses at rest. The Mifflin-St Jeor equation uses weight, height, age and sex, and is the formula most commonly used for this estimate. Then multiply BMR by an activity factor to get TDEE, the total energy used in a day including movement. Using BMR as if it were TDEE is the most common mistake in this calculation, and it leads to under-eating."
        ],
        "formulaBox": {
          "title": "Calorie Deficit Formulas",
          "formula": "BMR (men) = 10 x weight(kg) + 6.25 x height(cm) - 5 x age + 5  |  TDEE = BMR x activity factor  |  Deficit Intake = TDEE - deficit",
          "variables": [
            { "symbol": "BMR", "meaning": "Basal metabolic rate, energy used at rest in kcal/day" },
            { "symbol": "Activity factor", "meaning": "1.2 sedentary, 1.375 lightly active, 1.55 moderately active, 1.725 very active" },
            { "symbol": "TDEE", "meaning": "Total daily energy expenditure in kcal/day" }
          ]
        }
      },
      {
        "id": "calorie-deficit-worked-example",
        "heading": "2. Worked Example: 30-Year-Old Man, 80 kg, 175 cm, Moderately Active",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a man, 30 years old, 80 kg, 175 cm tall, moderately active with a factor of 1.55. This is an example to show the calculation, not a prescription for any individual."
        ],
        "workedExample": {
          "scenarioTitle": "Man, 30 Years, 80 kg, 175 cm, Moderately Active (1.55)",
          "scenarioText": "Weight 80 kg | Height 175 cm | Age 30 | Activity factor 1.55 | Figures are estimates, not medical advice.",
          "steps": [
            { "stepTitle": "Step 1: BMR", "math": "10 x 80 + 6.25 x 175 - 5 x 30 + 5 = 800 + 1093.75 - 150 + 5 = 1748.75, about 1,749 kcal/day", "explanation": "BMR is about 1,749 kcal/day at rest." },
            { "stepTitle": "Step 2: TDEE", "math": "1748.75 x 1.55 = 2710.56, about 2,711 kcal/day", "explanation": "Total daily energy use, including activity, is about 2,711 kcal/day." },
            { "stepTitle": "Step 3: 500 kcal deficit intake", "math": "2711 - 500 = 2211 kcal/day", "explanation": "Eating about 2,211 kcal/day creates a 500 kcal/day deficit for this person." },
            { "stepTitle": "Step 4: Expected pace", "math": "500 x 7 = 3500 kcal/week; 3500 / 7700 = about 0.45 kg/week", "explanation": "At about 7,700 kcal per kg of body fat, a 500 kcal/day deficit is about 0.45 kg/week, commonly rounded to about 0.5 kg/week. The 7,700 figure is a rule of thumb, not exact for every person." }
          ],
          "finalResult": "BMR about 1,749 kcal/day, TDEE about 2,711 kcal/day, and a 500 kcal/day deficit means about 2,211 kcal/day, at about 0.45 kg/week."
        },
        "table": {
          "title": "Deficit Options for This Person (TDEE 2,711 kcal/day)",
          "headers": ["Daily Deficit", "Intake", "Expected Pace"],
          "rows": [
            ["250 kcal", "2,461 kcal/day", "About 0.23 kg/week"],
            ["500 kcal", "2,211 kcal/day", "About 0.45 kg/week"],
            ["750 kcal", "1,961 kcal/day", "About 0.68 kg/week"]
          ]
        }
      },
      {
        "id": "calorie-deficit-pitfalls",
        "heading": "3. Mistakes to Avoid, and When to Get Professional Advice",
        "badge": "Practical Guide",
        "paragraphs": [
          "A very large deficit is hard to sustain and can leave too little energy for daily activity, so a moderate deficit that can be followed for weeks is usually more useful than an extreme one for a few days. As weight falls, BMR and TDEE fall too, so the same intake that created a deficit at the start creates a smaller deficit later — recalculate TDEE after a few kilograms of loss.",
          "Very low intakes, pregnancy, eating disorders, diabetes, heart conditions and other medical situations need professional advice before any deficit is attempted. This guide is a calculation, not a diet prescription."
        ],
        "callout": { "type": "warning", "title": "This is a calculation, not medical advice", "text": "These figures are estimates for planning. Individual needs vary by health, activity and other factors, and very low intakes or medical conditions need professional advice." },
        "pitfalls": [
          { "mistake": "Using BMR as if it were TDEE", "fix": "Multiply BMR by the activity factor first; BMR alone underestimates daily energy use." },
          { "mistake": "Picking a very large deficit", "fix": "Choose a moderate deficit that can be sustained for weeks, and recalculate as weight falls." },
          { "mistake": "Treating 7,700 kcal/kg as exact", "fix": "Treat it as a rule of thumb; real fat loss per calorie varies between people." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate my calorie deficit?", "answer": "Calculate TDEE from BMR and activity, then subtract the chosen deficit. For the example in this guide, TDEE is about 2,711 kcal/day, so a 500 kcal deficit means about 2,211 kcal/day." },
      { "question": "What deficit loses 0.5 kg a week?", "answer": "About 500 kcal/day, which is about 0.45 kg/week by the 7,700 kcal per kg rule of thumb." },
      { "question": "Why is my loss slower than the maths?", "answer": "TDEE falls as weight falls, and activity and intake estimates are approximate, so recalculate TDEE after a few kilograms of loss." }
    ]
  },
  "daily-water-intake-guide": {
    "slug": "daily-water-intake-guide",
    "leadParagraph": "Daily water need is usually estimated from body weight, because a larger body has more tissue to hydrate. The common rule of thumb used here is 35 ml per kilogram of body weight per day, adjusted up for heat, exercise and sweat. This is a planning figure, not medical advice, and people with fluid-restricted conditions should follow their clinician's limit, not this rule.",
    "keyTakeaways": [
      "Daily water (ml) = Body weight (kg) x 35. A 70 kg person needs about 2,450 ml, or about 2.5 litres, a day by this rule.",
      "In 250 ml glasses, 2,450 ml is about 9.8 glasses, so the '8 glasses' rule (2.0 litres) is below the weight-based figure for a 70 kg person.",
      "Heat and heavy exercise add sweat losses that must be replaced on top of the base figure.",
      "This rule is a total-fluid planning figure, not a plain-water-only target, and it is not a medical limit."
    ],
    "sections": [
      {
        "id": "water-intake-formula",
        "heading": "1. How to Calculate Daily Water Intake by Weight",
        "badge": "Core Formula",
        "paragraphs": [
          "Multiply body weight in kilograms by 35 to get millilitres per day, then divide by 1,000 to get litres. A flat 2 litres for every body size is not the same as this weight-based figure: a 50 kg person and a 110 kg person have very different needs by this rule."
        ],
        "formulaBox": {
          "title": "Daily Water Intake Formula",
          "formula": "Daily Water (ml) = Body Weight (kg) x 35",
          "variables": [
            { "symbol": "Body Weight", "meaning": "Body weight in kilograms" },
            { "symbol": "35", "meaning": "Millilitres per kilogram per day, a common rule of thumb" },
            { "symbol": "Daily Water", "meaning": "Total fluid planning figure in millilitres per day" }
          ]
        }
      },
      {
        "id": "water-intake-worked-example",
        "heading": "2. Worked Example: 70 kg Person",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a 70 kg person, using the 35 ml/kg rule with no extra allowance for exercise or heat in the first step, so the base figure is isolated."
        ],
        "workedExample": {
          "scenarioTitle": "70 kg Person, 35 ml/kg Rule",
          "scenarioText": "Weight 70 kg | Rule 35 ml/kg/day | No exercise or heat allowance in this step.",
          "steps": [
            { "stepTitle": "Step 1: Daily water in ml", "math": "70 x 35 = 2450 ml/day", "explanation": "The base figure is 2,450 ml per day." },
            { "stepTitle": "Step 2: In litres", "math": "2450 / 1000 = 2.45 litres/day, about 2.5 litres", "explanation": "Rounded, that is about 2.5 litres a day." },
            { "stepTitle": "Step 3: In 250 ml glasses", "math": "2450 / 250 = 9.8 glasses", "explanation": "That is about 10 glasses of 250 ml, not 8." },
            { "stepTitle": "Step 4: Compare with 8 glasses", "math": "8 x 250 ml = 2000 ml = 2.0 litres", "explanation": "The 8-glass rule is 2.0 litres, which is 450 ml below the 70 kg weight-based figure." }
          ],
          "finalResult": "A 70 kg person needs about 2.45 litres a day by the 35 ml/kg rule, about 10 glasses of 250 ml, before any extra for exercise or heat."
        },
        "table": {
          "title": "Daily Water by Body Weight (35 ml/kg Rule)",
          "headers": ["Body Weight", "Daily Water", "In Litres"],
          "rows": [
            ["50 kg", "1,750 ml", "1.75 L"],
            ["70 kg", "2,450 ml", "2.45 L"],
            ["90 kg", "3,150 ml", "3.15 L"],
            ["110 kg", "3,850 ml", "3.85 L"]
          ]
        }
      },
      {
        "id": "water-intake-pitfalls",
        "heading": "3. Exercise, Heat, and Mistakes to Avoid",
        "badge": "Practical Guide",
        "paragraphs": [
          "Sweat losses from exercise and heat must be replaced on top of the base figure, so a hot day or a long workout raises the day's need. Thirst and urine colour are practical checks alongside the calculation, but they are not a substitute for it on a day with heavy sweating.",
          "People with kidney, heart or other fluid-restricted conditions should follow their clinician's limit, not this rule. The rule is a planning figure for a healthy adult, not a medical target."
        ],
        "callout": { "type": "warning", "title": "This is a planning figure, not medical advice", "text": "Individual needs vary by health, activity, climate and other factors. People with fluid-restricted conditions should follow their clinician's limit." },
        "pitfalls": [
          { "mistake": "Using a flat 2 litres for every body size", "fix": "Calculate by weight: 35 ml per kilogram per day, then adjust for exercise and heat." },
          { "mistake": "Forgetting exercise and heat", "fix": "Add fluid for heavy sweating on top of the base figure." },
          { "mistake": "Treating the rule as a medical limit", "fix": "Treat it as a planning figure; follow a clinician's limit where one applies." }
        ]
      }
    ],
    "faqs": [
      { "question": "How much water for 70 kg?", "answer": "About 2.45 litres a day by the 35 ml/kg rule, before any extra for exercise or heat." },
      { "question": "Is 8 glasses enough?", "answer": "8 glasses of 250 ml is 2.0 litres, which is below the 70 kg weight-based figure of 2.45 litres." },
      { "question": "Does exercise change it?", "answer": "Yes — sweat losses from exercise and heat must be replaced on top of the base figure." }
    ]
  },
  "protein-intake-guide": {
    "slug": "protein-intake-guide",
    "leadParagraph": "Protein need is normally set per kilogram of body weight, not as one fixed gram amount, because a 60 kg and a 100 kg person do not need the same. The ranges used here are common guidelines: about 0.8 g/kg for a sedentary adult, 1.2-1.6 g/kg for an active adult, and 1.6-2.2 g/kg for someone actively building muscle. These are ranges, not prescriptions, and individual needs vary.",
    "keyTakeaways": [
      "Daily protein (g) = Body weight (kg) x grams-per-kg for your goal.",
      "Common ranges: sedentary about 0.8 g/kg, active 1.2-1.6 g/kg, muscle-building 1.6-2.2 g/kg.",
      "An 80 kg active adult at 1.6 g/kg needs 128 g/day, or about 32 g across 4 meals.",
      "100 g of a food is not 100 g of protein — food weight and protein grams are different numbers."
    ],
    "sections": [
      {
        "id": "protein-intake-formula",
        "heading": "1. How to Calculate Daily Protein by Body Weight",
        "badge": "Core Formula",
        "paragraphs": [
          "Multiply body weight in kilograms by the grams-per-kg figure for the goal. Use the lower end of a range for a lighter training load and the upper end for a heavier one, and treat the result as a daily total to spread across meals, not a single-meal target."
        ],
        "formulaBox": {
          "title": "Daily Protein Formula",
          "formula": "Daily Protein (g) = Body Weight (kg) x Grams per kg for Your Goal",
          "variables": [
            { "symbol": "Body Weight", "meaning": "Body weight in kilograms" },
            { "symbol": "Grams per kg", "meaning": "About 0.8 sedentary, 1.2-1.6 active, 1.6-2.2 muscle-building" },
            { "symbol": "Daily Protein", "meaning": "Total protein in grams per day" }
          ]
        }
      },
      {
        "id": "protein-intake-worked-example",
        "heading": "2. Worked Example: 80 kg Active Adult at 1.6 g/kg",
        "badge": "Worked Example",
        "paragraphs": [
          "Take an 80 kg active adult using 1.6 g/kg, the top of the active range and the bottom of the muscle-building range."
        ],
        "workedExample": {
          "scenarioTitle": "80 kg Active Adult, 1.6 g/kg",
          "scenarioText": "Weight 80 kg | Rate 1.6 g/kg | Goal active / muscle-building boundary.",
          "steps": [
            { "stepTitle": "Step 1: Daily protein", "math": "80 x 1.6 = 128 g/day", "explanation": "The daily total is 128 g of protein." },
            { "stepTitle": "Step 2: Split across 4 meals", "math": "128 / 4 = 32 g per meal", "explanation": "Spread across 4 meals, that is about 32 g per meal." },
            { "stepTitle": "Step 3: Compare with sedentary", "math": "80 x 0.8 = 64 g/day", "explanation": "The same person at a sedentary rate needs only 64 g/day, half the active figure." },
            { "stepTitle": "Step 4: Compare with muscle-building top", "math": "80 x 2.2 = 176 g/day", "explanation": "At the top of the muscle-building range the figure is 176 g/day, but more is not automatically better." }
          ],
          "finalResult": "An 80 kg active adult at 1.6 g/kg needs 128 g/day, about 32 g across 4 meals."
        },
        "table": {
          "title": "Daily Protein by Body Weight and Goal (g/day)",
          "headers": ["Body Weight", "Sedentary 0.8 g/kg", "Active 1.2-1.6 g/kg", "Muscle 1.6-2.2 g/kg"],
          "rows": [
            ["60 kg", "48", "72-96", "96-132"],
            ["80 kg", "64", "96-128", "128-176"],
            ["100 kg", "80", "120-160", "160-220"]
          ]
        }
      },
      {
        "id": "protein-intake-pitfalls",
        "heading": "3. Mistakes to Avoid When Planning Protein",
        "badge": "Practical Guide",
        "paragraphs": [
          "When body fat is very high, some guidance uses lean mass instead of total body weight, so flag that case rather than silently switching the calculation. Eating all the protein in one meal and assuming the same muscle effect as spreading it across meals is another common mistake, and confusing protein grams with food weight is a third: 100 g of chicken is not 100 g of protein.",
          "Above the range, the extra benefit for muscle is small and total diet still matters, so the top of a range is not automatically better than the middle."
        ],
        "callout": { "type": "warning", "title": "These are guidelines, not prescriptions", "text": "Individual protein needs vary by health, activity and other factors. These ranges are common guidelines for planning, not medical advice." },
        "pitfalls": [
          { "mistake": "Using total body weight when body fat is very high", "fix": "Some guidance uses lean mass instead in that case — flag it, do not silently switch." },
          { "mistake": "Eating it all in one meal", "fix": "Spread the daily total across meals, about 32 g per meal in the 80 kg example." },
          { "mistake": "Confusing protein grams with food weight", "fix": "Check the protein content of each food; 100 g of a food is not 100 g of protein." }
        ]
      }
    ],
    "faqs": [
      { "question": "How much protein for 80 kg?", "answer": "64 g a day sedentary, 96-128 g active, and 128-176 g muscle-building by the ranges in this guide." },
      { "question": "How do I split 128 g?", "answer": "About 32 g across 4 meals." },
      { "question": "Is more protein always better?", "answer": "No — above the range the extra benefit for muscle is small and total diet still matters." }
    ]
  },
  "sleep-cycle-calculator-guide": {
    "slug": "sleep-cycle-calculator-guide",
    "leadParagraph": "Sleep runs in cycles of about 90 minutes, moving through light sleep, deep sleep and REM sleep. Waking at the end of a cycle usually feels easier than being woken in the middle of one, so the useful calculation works backwards: pick your wake time, subtract whole 90-minute cycles, and allow about 15 minutes to fall asleep. Adults typically need 5 to 6 cycles a night, which is 7.5 to 9 hours of sleep.",
    "keyTakeaways": [
      "One sleep cycle lasts about 90 minutes, so whole-cycle sleep totals are 6, 7.5 or 9 hours.",
      "Bedtime (asleep) = wake time - (cycles x 90 minutes); get into bed about 15 minutes earlier to allow for falling asleep.",
      "For a 06:30 wake time, 5 cycles means asleep by 23:00 and in bed by 22:45.",
      "90 minutes is an average: real cycles run about 70 to 120 minutes, so treat the result as a target, not an exact alarm."
    ],
    "sections": [
      {
        "id": "sleep-cycle-formula",
        "heading": "1. The 90-Minute Sleep Cycle Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "A full night of sleep is made of repeated cycles, each lasting about 90 minutes. The first cycles of the night carry the most deep sleep, while later cycles carry more REM sleep, which is why cutting the night short by one cycle costs more than 90 minutes of rest. Counting in whole cycles instead of aiming for a round number of hours is the whole point of the calculation: 8 hours is 5 and a third cycles, so an 8-hour target can still mean waking mid-cycle."
        ],
        "formulaBox": {
          "title": "Sleep Cycle Formulas",
          "formula": "Sleep time = cycles x 90 minutes  |  Bedtime (asleep) = wake time - sleep time  |  In-bed time = bedtime - about 15 minutes to fall asleep",
          "variables": [
            { "symbol": "Cycles", "meaning": "Whole 90-minute sleep cycles; adults usually need 5 to 6" },
            { "symbol": "Sleep time", "meaning": "Total sleep in minutes: 4 cycles = 360, 5 cycles = 450, 6 cycles = 540" },
            { "symbol": "15 minutes", "meaning": "Typical time to fall asleep; add it to the bedtime to get the in-bed time" }
          ]
        }
      },
      {
        "id": "sleep-cycle-worked-example",
        "heading": "2. Worked Example: Waking at 06:30",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a wake time of 06:30 and a target of 5 cycles, the middle of the adult range. This is an example to show the calculation, and individual sleep needs vary."
        ],
        "workedExample": {
          "scenarioTitle": "Wake at 06:30, 5 Sleep Cycles",
          "scenarioText": "Wake time 06:30 | 5 cycles | About 15 minutes to fall asleep | Figures are planning targets, not medical advice.",
          "steps": [
            { "stepTitle": "Step 1: Sleep time", "math": "5 x 90 = 450 minutes, which is 7.5 hours", "explanation": "Five whole cycles give 7.5 hours of sleep." },
            { "stepTitle": "Step 2: Bedtime (asleep)", "math": "06:30 - 7 hours 30 minutes = 23:00", "explanation": "To be asleep for 7.5 hours before a 06:30 alarm, sleep must start at 23:00." },
            { "stepTitle": "Step 3: In-bed time", "math": "23:00 - 15 minutes = 22:45", "explanation": "Allowing about 15 minutes to fall asleep means getting into bed by 22:45." }
          ],
          "finalResult": "Wake 06:30 with 5 cycles: asleep by 23:00, in bed by 22:45, for 7.5 hours of sleep."
        },
        "table": {
          "title": "Bedtimes for a 06:30 Wake Time",
          "headers": ["Cycles", "Sleep", "Asleep By", "In Bed By"],
          "rows": [
            ["4 cycles", "6 hours", "00:30", "00:15"],
            ["5 cycles", "7.5 hours", "23:00", "22:45"],
            ["6 cycles", "9 hours", "21:30", "21:15"]
          ]
        }
      },
      {
        "id": "sleep-cycle-pitfalls",
        "heading": "3. Mistakes to Avoid When Planning Bedtime",
        "badge": "Practical Guide",
        "paragraphs": [
          "The most common mistake is counting the 90 minutes from the moment you get into bed instead of from the moment you fall asleep, which silently shortens the night by the time it takes to drift off. Aiming for exactly 8 hours is another: 8 hours is 5 and a third cycles, so it can still end mid-cycle. And 90 minutes is an average, not a personal constant — real cycles run about 70 to 120 minutes, so a calculated bedtime is a target to try for a week, not an exact alarm setting.",
          "Short sleep over many nights builds a sleep debt that one long night does not repay, and persistent trouble falling or staying asleep, loud snoring or daytime sleepiness are worth discussing with a clinician rather than solving with a later alarm."
        ],
        "callout": { "type": "warning", "title": "These are planning targets, not medical advice", "text": "Sleep needs vary by age, health and other factors. Persistent sleep problems, snoring or daytime sleepiness need professional advice." },
        "pitfalls": [
          { "mistake": "Counting cycles from getting into bed", "fix": "Subtract the cycles from the wake time to get the asleep time, then add about 15 minutes to get the in-bed time." },
          { "mistake": "Aiming for exactly 8 hours", "fix": "Aim for whole cycles instead: 7.5 or 9 hours, not 8, so waking lands at a cycle boundary." },
          { "mistake": "Treating 90 minutes as exact for everyone", "fix": "Treat it as an average; try the calculated bedtime for a week and shift it by 15 minutes if waking still feels groggy." }
        ]
      }
    ],
    "faqs": [
      { "question": "What time should I go to bed if I wake up at 06:30?", "answer": "For 5 cycles (7.5 hours), be asleep by 23:00 and in bed by about 22:45." },
      { "question": "How many sleep cycles do I need per night?", "answer": "Adults typically need 5 to 6 cycles, which is 7.5 to 9 hours of sleep." },
      { "question": "Is a 90-minute sleep cycle exact?", "answer": "No — it is an average. Real cycles run about 70 to 120 minutes, so the bedtime is a target to try, not an exact setting." }
    ]
  },
  "heart-rate-training-zones": {
    "slug": "heart-rate-training-zones",
    "leadParagraph": "Heart rate training zones split exercise intensity into 5 bands, each a percentage of your maximum heart rate. Zone 2 builds aerobic endurance, zone 4 builds threshold power, and zone 5 is maximal effort. The starting point is maximum heart rate, usually estimated as 220 minus age, with the Tanaka formula (208 minus 0.7 times age) as a common alternative. These are estimates for planning, not medical advice, and individual maximum heart rates vary.",
    "keyTakeaways": [
      "Maximum heart rate is estimated as 220 - age; for a 40-year-old that is 180 bpm, and the Tanaka formula gives the same 180 bpm.",
      "Zone 1 is 50-60% of maximum, zone 2 is 60-70%, zone 3 is 70-80%, zone 4 is 80-90% and zone 5 is 90-100%.",
      "For a 40-year-old, zone 2 is 108-126 bpm by percentage of maximum heart rate.",
      "The Karvonen method, which uses heart rate reserve, gives a higher zone 2 (132-144 bpm with a resting rate of 60) because it accounts for resting heart rate."
    ],
    "sections": [
      {
        "id": "heart-rate-zones-formula",
        "heading": "1. How to Calculate Maximum Heart Rate and the 5 Zones",
        "badge": "Core Formula",
        "paragraphs": [
          "Training zones are percentages of maximum heart rate, so the calculation starts there. The classic estimate is 220 minus age, and the Tanaka formula (208 minus 0.7 times age) usually lands within a few beats of it. Both are population estimates: an individual's true maximum can differ by about 10 to 12 beats per minute, so the zones are a starting guide to be checked against how hard the effort feels."
        ],
        "formulaBox": {
          "title": "Heart Rate Zone Formulas",
          "formula": "Maximum HR = 220 - age  |  Tanaka maximum HR = 208 - 0.7 x age  |  Zone range = maximum HR x lower % to maximum HR x upper %",
          "variables": [
            { "symbol": "Maximum HR", "meaning": "Highest heart rate in beats per minute (bpm), estimated from age" },
            { "symbol": "Zone %", "meaning": "Zone 1: 50-60%, zone 2: 60-70%, zone 3: 70-80%, zone 4: 80-90%, zone 5: 90-100%" },
            { "symbol": "Karvonen", "meaning": "Alternative using heart rate reserve: target = resting HR + % x (maximum HR - resting HR)" }
          ]
        }
      },
      {
        "id": "heart-rate-zones-worked-example",
        "heading": "2. Worked Example: 40-Year-Old, Maximum 180 bpm",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a 40-year-old with a resting heart rate of 60 bpm. Both maximum heart rate formulas agree for this age, which makes the arithmetic easy to check. This is an example to show the calculation, not a training prescription."
        ],
        "workedExample": {
          "scenarioTitle": "Age 40, Resting Heart Rate 60 bpm",
          "scenarioText": "Age 40 | Resting HR 60 bpm | Figures are estimates for planning, not medical advice.",
          "steps": [
            { "stepTitle": "Step 1: Maximum heart rate", "math": "220 - 40 = 180 bpm; Tanaka check: 208 - 0.7 x 40 = 208 - 28 = 180 bpm", "explanation": "Both formulas give a maximum of 180 bpm for a 40-year-old." },
            { "stepTitle": "Step 2: Zone 2 range", "math": "180 x 0.60 = 108 bpm to 180 x 0.70 = 126 bpm", "explanation": "Zone 2, the aerobic base zone, is 108 to 126 bpm by percentage of maximum." },
            { "stepTitle": "Step 3: Zone 4 range", "math": "180 x 0.80 = 144 bpm to 180 x 0.90 = 162 bpm", "explanation": "Zone 4, the threshold zone, is 144 to 162 bpm." },
            { "stepTitle": "Step 4: Karvonen check for zone 2", "math": "Heart rate reserve = 180 - 60 = 120; 60 + 0.60 x 120 = 132 bpm to 60 + 0.70 x 120 = 144 bpm", "explanation": "Karvonen gives a higher zone 2, 132 to 144 bpm, because it accounts for the resting rate of 60 bpm." }
          ],
          "finalResult": "Age 40, maximum 180 bpm: zone 2 is 108-126 bpm by percentage of maximum (132-144 bpm by Karvonen), and zone 5 tops out at 162-180 bpm."
        },
        "table": {
          "title": "The 5 Training Zones for a 40-Year-Old (Maximum 180 bpm)",
          "headers": ["Zone", "Range", "Heart Rate", "Purpose"],
          "rows": [
            ["Zone 1", "50-60%", "90-108 bpm", "Recovery, warm-up"],
            ["Zone 2", "60-70%", "108-126 bpm", "Aerobic base, endurance"],
            ["Zone 3", "70-80%", "126-144 bpm", "Tempo, aerobic power"],
            ["Zone 4", "80-90%", "144-162 bpm", "Threshold, race pace"],
            ["Zone 5", "90-100%", "162-180 bpm", "Maximum effort, intervals"]
          ]
        }
      },
      {
        "id": "heart-rate-zones-pitfalls",
        "heading": "3. Mistakes to Avoid When Training by Heart Rate",
        "badge": "Practical Guide",
        "paragraphs": [
          "The most common mistake is treating 220 minus age as an exact personal maximum: it is a population average, and an individual maximum can differ by about 10 to 12 beats per minute, which shifts every zone. The second is living in the grey zone — always training in zone 3, never easy enough to build base and never hard enough to build top end. Wrist optical sensors also lag during short intervals, so a 30-second effort can be over before the reading catches up.",
          "Heart conditions, beta-blockers and other medications change heart rate response, so anyone with a heart condition or on heart medication should get personal guidance before training to a heart rate target. Chest pain, unusual breathlessness or faintness during exercise needs prompt medical attention."
        ],
        "callout": { "type": "warning", "title": "These are guidelines, not medical advice", "text": "Maximum heart rate estimates vary between people, and heart conditions or medication change heart rate response. Get personal advice before training to a heart rate target if any of those apply." },
        "pitfalls": [
          { "mistake": "Treating 220 - age as an exact personal maximum", "fix": "Treat it as an estimate; check zones against perceived effort and adjust if a zone feels clearly wrong." },
          { "mistake": "Always training in zone 3", "fix": "Polarise the work: most sessions easy in zone 2, hard sessions genuinely hard in zones 4-5." },
          { "mistake": "Trusting wrist heart rate during short intervals", "fix": "Use a chest strap for intervals, or judge short efforts by pace and feel instead." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate my heart rate zones?", "answer": "Estimate maximum heart rate as 220 minus age, then multiply by each zone's percentage. For a 40-year-old, maximum is 180 bpm, so zone 2 is 108-126 bpm." },
      { "question": "What is zone 2 heart rate for a 40-year-old?", "answer": "108-126 bpm by percentage of maximum heart rate, or 132-144 bpm by the Karvonen method with a resting rate of 60 bpm." },
      { "question": "Is 220 minus age accurate?", "answer": "It is a population estimate; an individual's true maximum can differ by about 10 to 12 bpm, so treat the zones as a starting guide." }
    ]
  },
  "body-fat-percentage-guide": {
    "slug": "body-fat-percentage-guide",
    "leadParagraph": "Body fat percentage is the share of your total weight that is fat: fat mass divided by total weight, times 100. It says more about body composition than weight alone, because two people at the same weight can carry very different amounts of fat and muscle. The most accessible calculation is the US Navy tape-measure method, which uses neck, waist and height measurements. Its formula is calibrated for inches, so convert centimetres to inches first. Results are estimates for planning, not medical advice.",
    "keyTakeaways": [
      "Body fat % = fat mass / total weight x 100.",
      "The US Navy method for men is 495 / (1.0324 - 0.19077 x log10(waist - neck) + 0.15456 x log10(height)) - 450, with all measurements in inches.",
      "For a man 71 in tall with a 36 in waist and 16 in neck, the formula gives 12.5% body fat.",
      "The Navy method is usually within about 3 to 4 percentage points of a DEXA scan; tape placement and the unit conversion are where most errors creep in."
    ],
    "sections": [
      {
        "id": "body-fat-formula",
        "heading": "1. The US Navy Body Fat Formula",
        "badge": "Core Formula",
        "paragraphs": [
          "The US Navy method estimates body fat from tape measurements instead of weighing under water or scanning. For men it uses height, neck and waist; the women's version adds a hip measurement. The formula is logarithmic, so a small change in waist moves the result more than the same change in neck. Crucially, the constants are calibrated for inches: feeding centimetres into the same formula gives a wrong answer, so divide centimetres by 2.54 first."
        ],
        "formulaBox": {
          "title": "US Navy Body Fat Formula (Men)",
          "formula": "%BF = 495 / (1.0324 - 0.19077 x log10(waist - neck) + 0.15456 x log10(height)) - 450",
          "variables": [
            { "symbol": "%BF", "meaning": "Body fat percentage" },
            { "symbol": "Waist, neck, height", "meaning": "All in inches; divide centimetres by 2.54 to convert" },
            { "symbol": "log10", "meaning": "Base-10 logarithm of the measurement" }
          ]
        }
      },
      {
        "id": "body-fat-worked-example",
        "heading": "2. Worked Example: Man, 71 in Tall, 36 in Waist, 16 in Neck",
        "badge": "Worked Example",
        "paragraphs": [
          "Take a man 71 in tall (about 180 cm) with a 36 in waist (about 91 cm) and a 16 in neck (about 41 cm). This is an example to show the calculation, and the result is an estimate, not a diagnosis."
        ],
        "workedExample": {
          "scenarioTitle": "Man, Height 71 in, Waist 36 in, Neck 16 in",
          "scenarioText": "Height 71 in | Waist 36 in | Neck 16 in | All measurements in inches; figures are estimates, not medical advice.",
          "steps": [
            { "stepTitle": "Step 1: Waist minus neck", "math": "36 - 16 = 20 in; log10(20) = 1.301; 0.19077 x 1.301 = 0.248", "explanation": "The waist-neck difference is the main fat signal in the formula." },
            { "stepTitle": "Step 2: Height term", "math": "log10(71) = 1.851; 0.15456 x 1.851 = 0.286", "explanation": "The height term adjusts for body size." },
            { "stepTitle": "Step 3: Denominator and result", "math": "1.0324 - 0.248 + 0.286 = 1.070; 495 / 1.070 = 462.5; 462.5 - 450 = 12.5%", "explanation": "Body fat is about 12.5% for this man." },
            { "stepTitle": "Step 4: Fat mass at 85 kg", "math": "85 x 0.125 = 10.6 kg of fat; 85 - 10.6 = 74.4 kg of lean mass", "explanation": "At 85 kg and 12.5%, fat mass is 10.6 kg and lean mass is 74.4 kg." }
          ],
          "finalResult": "Body fat about 12.5%: at 85 kg that is 10.6 kg of fat and 74.4 kg of lean mass."
        },
        "table": {
          "title": "How the Same Man's Result Changes with Waist Size",
          "headers": ["Waist", "Neck", "Height", "Body Fat"],
          "rows": [
            ["32 in", "15 in", "71 in", "About 6.7%"],
            ["36 in", "16 in", "71 in", "About 12.5%"],
            ["40 in", "16 in", "71 in", "About 19.1%"]
          ]
        }
      },
      {
        "id": "body-fat-pitfalls",
        "heading": "3. Mistakes to Avoid, and What Healthy Ranges Look Like",
        "badge": "Practical Guide",
        "paragraphs": [
          "Measure the waist at the navel with the tape level and snug but not compressing the skin, breathing out naturally and not sucking in; measuring at the narrowest point or pulling the tape tight understates the result. Feeding centimetres into the inches-calibrated formula is the other classic error, and it overstates body fat by several points. As a rough guide, common healthy-range categories (American Council on Exercise) put men at athletes 6-13%, fitness 14-17%, average 18-24% and obese 25% and above, and women at athletes 14-20%, fitness 21-24%, average 25-31% and obese 32% and above.",
          "No tape or scale method is exact: the Navy method is usually within about 3 to 4 percentage points of a DEXA scan, and bioelectrical impedance scales swing with hydration. Use one method consistently and watch the trend rather than chasing a single number."
        ],
        "callout": { "type": "warning", "title": "These are estimates, not medical advice", "text": "Body fat figures are planning estimates. Very low body fat, rapid changes or health conditions need professional advice." },
        "pitfalls": [
          { "mistake": "Measuring the waist at the wrong place or pulling the tape tight", "fix": "Measure at the navel, tape level and snug, breathing out naturally." },
          { "mistake": "Feeding centimetres into the inches-calibrated formula", "fix": "Divide centimetres by 2.54 first; the worked example uses inches throughout." },
          { "mistake": "Treating one reading as exact", "fix": "Expect about 3 to 4 points of error versus DEXA; repeat with the same method and follow the trend." }
        ]
      }
    ],
    "faqs": [
      { "question": "How do I calculate my body fat percentage?", "answer": "The Navy tape method uses neck, waist and height in inches. For the man in this guide (71 in, 36 in waist, 16 in neck), it gives about 12.5%." },
      { "question": "What is a healthy body fat percentage for men?", "answer": "Common ACE categories are athletes 6-13%, fitness 14-17%, average 18-24% and obese 25% and above." },
      { "question": "How accurate is the Navy body fat formula?", "answer": "Usually within about 3 to 4 percentage points of a DEXA scan, provided measurements are in inches and the tape is placed correctly." }
    ]
  },
};
