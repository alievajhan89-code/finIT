import { Course } from './courses';

export const additionalCourses: Course[] = [
  {
    id: "retirement-planning",
    title: "Retirement Planning",
    description: "Secure your future with smart retirement strategies",
    level: "Intermediate",
    duration: "3 hours",
    image: "https://images.unsplash.com/photo-1707999494558-14354a63f6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRpcmVtZW50JTIwcGxhbm5pbmclMjBmdXR1cmV8ZW58MXx8fHwxNzY0NDAzODMwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      {
        id: "lesson-1",
        title: "Understanding Retirement Needs",
        duration: "20 min",
        content: `# Understanding Retirement Needs

Planning for retirement is one of the most important financial goals you'll ever have.

## How Much Do You Need?

The general rule is to aim for 70-80% of your pre-retirement income annually.

**Example**: If you earn $60,000/year, plan for $42,000-$48,000/year in retirement.

## Factors to Consider

1. **Life Expectancy**: Plan for 25-30 years in retirement
2. **Healthcare Costs**: Medical expenses increase with age
3. **Inflation**: Money loses value over time (3% average)
4. **Lifestyle**: Travel, hobbies, and activities cost money

## The $1 Million Question

Do you need a million dollars to retire? Not necessarily.

Using the 4% rule:
- $500,000 × 4% = $20,000/year
- $1,000,000 × 4% = $40,000/year
- $1,500,000 × 4% = $60,000/year

## Social Security

Average benefit: ~$1,800/month ($21,600/year)

This should supplement, not replace, your retirement savings.`
      },
      {
        id: "lesson-2",
        title: "Retirement Accounts Explained",
        duration: "25 min",
        content: `# Retirement Accounts Explained

Different accounts offer different tax advantages.

## 401(k) Plans

**Traditional 401(k)**:
- Pre-tax contributions (lowers current taxes)
- Employer matching (free money!)
- Tax-deferred growth
- Taxed at withdrawal
- 2024 Limit: $23,000 ($30,500 if 50+)

**Roth 401(k)**:
- After-tax contributions
- Tax-free growth
- Tax-free withdrawals in retirement
- No income limits

## IRA Accounts

**Traditional IRA**:
- Tax-deductible contributions (income limits apply)
- Tax-deferred growth
- Required withdrawals at 73
- 2024 Limit: $7,000 ($8,000 if 50+)

**Roth IRA**:
- After-tax contributions
- Tax-free growth and withdrawals
- No required withdrawals
- Income limits: $161,000 single / $240,000 married

## Other Options

**SEP IRA** (Self-Employed):
- Up to 25% of income
- 2024 Limit: $69,000

**Solo 401(k)** (Self-Employed):
- Employee + employer contributions
- Higher contribution limits

## Which to Choose?

**Choose Traditional if**:
- You're in a high tax bracket now
- Expect lower income in retirement
- Want immediate tax deduction

**Choose Roth if**:
- You're in a low tax bracket now
- Expect higher income in retirement
- Want tax-free withdrawals`
      },
      {
        id: "lesson-3",
        title: "Building Your Retirement Strategy",
        duration: "30 min",
        content: `# Building Your Retirement Strategy

A comprehensive retirement plan goes beyond just saving money.

## Start Early, Start Now

**The Power of Starting Early**:

Starting at 25 vs 35 (saving $300/month at 8%):
- Start at 25: $1,051,000 at 65
- Start at 35: $446,000 at 65
- Difference: $605,000!

## Maximize Employer Match

**Always contribute enough to get the full match.**

Example: Employer matches 50% up to 6%
- Your salary: $60,000
- Contribute: $3,600 (6%)
- Employer adds: $1,800
- **That's an instant 50% return!**

## Diversification Strategy

**By Age**:

**20s-30s**: 90% stocks / 10% bonds
- Aggressive growth
- Time to recover from downturns

**40s-50s**: 70% stocks / 30% bonds
- Balanced approach
- Still growing, but more stable

**60s+**: 50% stocks / 50% bonds
- Income focused
- Capital preservation

## Catch-Up Contributions

If you're 50+, take advantage:
- 401(k): Extra $7,500/year
- IRA: Extra $1,000/year

## Healthcare Planning

**Medicare** (65+):
- Part A: Hospital (usually free)
- Part B: Doctor visits (~$175/month)
- Part D: Prescriptions (varies)
- Supplement/Advantage plans

**Before Medicare**:
- Keep employer coverage if possible
- COBRA (expensive but bridges gap)
- Healthcare.gov marketplace

## Common Mistakes to Avoid

1. ❌ Not starting early enough
2. ❌ Cashing out 401(k) when changing jobs
3. ❌ Ignoring employer match
4. ❌ Being too conservative (or too aggressive)
5. ❌ Forgetting about healthcare costs
6. ❌ Not adjusting plan as you age
7. ❌ Underestimating retirement length

## Action Plan

**In Your 20s**:
- Start contributing to 401(k)
- Open a Roth IRA
- Aim for 10-15% savings rate

**In Your 30s**:
- Maximize employer match
- Increase savings rate to 15-20%
- Review investment allocation

**In Your 40s**:
- Catch up if behind
- Increase to 20%+ savings
- Consider healthcare planning

**In Your 50s**:
- Use catch-up contributions
- Review Social Security strategy
- Plan transition to retirement

**In Your 60s**:
- Finalize retirement date
- Adjust asset allocation
- Plan withdrawal strategy`
      }
    ],
    quiz: [
      {
        id: "q1",
        question: "What percentage of pre-retirement income should you aim for annually in retirement?",
        options: ["50-60%", "70-80%", "90-100%", "40-50%"],
        correctAnswer: 1
      },
      {
        id: "q2",
        question: "What is the 2024 contribution limit for a 401(k)?",
        options: ["$19,500", "$20,500", "$23,000", "$26,000"],
        correctAnswer: 2
      },
      {
        id: "q3",
        question: "Which retirement account offers tax-free withdrawals in retirement?",
        options: ["Traditional 401(k)", "Traditional IRA", "Roth IRA", "SEP IRA"],
        correctAnswer: 2
      },
      {
        id: "q4",
        question: "What is the 4% rule used for?",
        options: ["Contribution rate", "Withdrawal rate in retirement", "Investment return", "Inflation rate"],
        correctAnswer: 1
      },
      {
        id: "q5",
        question: "At what age can you make catch-up contributions?",
        options: ["40", "45", "50", "55"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: "real-estate-investing",
    title: "Real Estate Investing",
    description: "Learn how to build wealth through property investment",
    level: "Advanced",
    duration: "4 hours",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwcHJvcGVydHl8ZW58MXx8fHwxNzY0MzQ4NzA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      {
        id: "lesson-1",
        title: "Introduction to Real Estate Investing",
        duration: "25 min",
        content: `# Introduction to Real Estate Investing

Real estate can be a powerful wealth-building tool, but it requires knowledge and planning.

## Why Real Estate?

**Advantages**:
1. **Appreciation**: Property values increase over time
2. **Cash Flow**: Rental income provides monthly revenue
3. **Tax Benefits**: Deductions for mortgage interest, depreciation
4. **Leverage**: Control large assets with borrowed money
5. **Inflation Hedge**: Rent and values rise with inflation

**Disadvantages**:
1. High capital requirements
2. Illiquid (can't sell quickly)
3. Property management responsibilities
4. Market risk and vacancies
5. Maintenance costs

## Types of Real Estate Investment

### 1. Rental Properties
Single-family homes or multi-unit buildings generating rental income.

### 2. House Flipping
Buy, renovate, sell for profit (requires expertise and capital).

### 3. REITs (Real Estate Investment Trusts)
Stock-like investments in real estate portfolios (easiest entry point).

### 4. Commercial Real Estate
Office buildings, retail spaces, warehouses (higher returns, higher risk).

### 5. Real Estate Crowdfunding
Pool money with others to invest in properties (lower minimums).

## Key Metrics to Know

**Cap Rate** (Capitalization Rate):
Net Operating Income ÷ Property Value

Example: $12,000 annual NOI ÷ $200,000 = 6% cap rate

**Cash-on-Cash Return**:
Annual Cash Flow ÷ Total Cash Invested

Example: $6,000 annual cash flow ÷ $50,000 invested = 12%

**1% Rule**:
Monthly rent should be ≥ 1% of purchase price

Example: $200,000 house should rent for ≥ $2,000/month

**50% Rule**:
Operating expenses = ~50% of gross rent

Example: $2,000 rent → $1,000 for expenses, $1,000 for mortgage/profit`
      },
      {
        id: "lesson-2",
        title: "Financing Your Investment",
        duration: "30 min",
        content: `# Financing Your Investment

Understanding financing options is crucial for real estate success.

## Traditional Financing

**Conventional Mortgage**:
- 15-30 year terms
- Investment property: 15-25% down
- Higher interest rates than primary residence
- Typical rate: 0.5-0.75% higher

**FHA Loans** (House Hacking):
- Live in one unit, rent others
- As low as 3.5% down
- Must live there 1 year
- Great for beginners

## Creative Financing

**Seller Financing**:
- Seller acts as bank
- Negotiate terms directly
- May require less down payment

**Private Money Loans**:
- Borrow from individuals
- Faster closing
- Higher interest rates (8-12%)

**Hard Money Loans**:
- Short-term (6-24 months)
- Asset-based (not credit-based)
- High rates (10-18%)
- Good for flips

## The BRRRR Method

Buy → Rehab → Rent → Refinance → Repeat

**Example**:
1. Buy distressed property: $100,000
2. Renovate: $30,000
3. New value: $180,000
4. Rent out at $1,500/month
5. Refinance at 75% LTV: Get $135,000 loan
6. Pull out original $130,000
7. Repeat with minimal new capital!

## Cash Flow Analysis

**Sample Investment Property**:

Purchase Price: $200,000
Down Payment (20%): $40,000
Loan Amount: $160,000

**Monthly Income**:
Rent: $2,000

**Monthly Expenses**:
- Mortgage (P&I): $950
- Property Tax: $250
- Insurance: $100
- HOA: $50
- Vacancy (5%): $100
- Repairs (5%): $100
- Property Management (10%): $200

Total Expenses: $1,750

**Monthly Cash Flow**: $250
**Annual Cash Flow**: $3,000
**Cash-on-Cash Return**: 7.5%`
      },
      {
        id: "lesson-3",
        title: "Property Management & Scaling",
        duration: "25 min",
        content: `# Property Management & Scaling

Successful real estate requires good management and growth strategy.

## Tenant Screening

**Essential Checks**:
1. Credit score (min 620-650)
2. Income (3x rent minimum)
3. Employment verification
4. Rental history
5. Background check
6. References

**Red Flags**:
- Multiple evictions
- Poor payment history
- Criminal record
- Job hopping
- Lying on application

## Maintenance Strategy

**Regular Maintenance**:
- HVAC servicing (2x/year)
- Gutter cleaning
- Lawn care
- Pest control
- Safety inspections

**Emergency Fund**:
Set aside 3-6 months of expenses per property.

**Preventive Measures**:
- Quality materials in renovations
- Regular inspections
- Address small issues quickly
- Build relationships with contractors

## Scaling Your Portfolio

### Strategy 1: Buy and Hold
- Purchase property every 1-2 years
- Build equity and cash flow
- Long-term wealth building

### Strategy 2: BRRRR
- Recycle capital quickly
- Grow faster with leverage
- Requires more active management

### Strategy 3: House Hacking
- Live in one unit, rent others
- Minimize living expenses
- Learn landlording with safety net

### Strategy 4: Partnerships
- Pool resources with partners
- Share responsibilities
- Access bigger deals

## Tax Strategies

**Deductions**:
- Mortgage interest
- Property taxes
- Insurance
- Repairs and maintenance
- Property management fees
- Travel to property
- Home office

**Depreciation**:
- Residential: 27.5 years
- Commercial: 39 years
- Reduces taxable income
- Cost segregation for acceleration

**1031 Exchange**:
- Defer capital gains taxes
- Trade up to larger properties
- Must reinvest all proceeds
- 45 days to identify, 180 days to close

## When to Sell

**Good Reasons**:
- Market peak (high prices)
- Better opportunities elsewhere
- Property requiring major repairs
- Neighborhood decline
- Negative cash flow
- Life changes

**Bad Reasons**:
- Short-term market dip
- One difficult tenant
- Minor repairs needed
- Boredom

Remember: Transaction costs (6-10%) mean you need significant appreciation to profit from a sale.`
      }
    ],
    quiz: [
      {
        id: "q1",
        question: "What does the 1% rule state?",
        options: [
          "Annual return should be 1%",
          "Monthly rent should be ≥ 1% of purchase price",
          "Down payment should be 1%",
          "Expenses should be 1% of income"
        ],
        correctAnswer: 1
      },
      {
        id: "q2",
        question: "What does BRRRR stand for?",
        options: [
          "Buy Rent Retire Rest Repeat",
          "Buy Rehab Rent Refinance Repeat",
          "Build Renovate Rent Review Repeat",
          "Buy Repair Rent Resell Retire"
        ],
        correctAnswer: 1
      },
      {
        id: "q3",
        question: "What is a typical minimum credit score for tenant screening?",
        options: ["500-550", "620-650", "700-720", "750-800"],
        correctAnswer: 1
      },
      {
        id: "q4",
        question: "Over how many years is residential rental property depreciated?",
        options: ["15 years", "20 years", "27.5 years", "39 years"],
        correctAnswer: 2
      },
      {
        id: "q5",
        question: "What is the typical cash-on-cash return goal for rental properties?",
        options: ["2-4%", "5-8%", "8-12%", "15-20%"],
        correctAnswer: 2
      }
    ]
  },
  {
    id: "tax-strategies",
    title: "Tax Planning & Strategies",
    description: "Optimize your taxes and keep more of your money",
    level: "Intermediate",
    duration: "2.5 hours",
    image: "https://images.unsplash.com/photo-1762151662378-f40e20901824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBkb2N1bWVudHMlMjBmaW5hbmNlfGVufDF8fHx8MTc2NDQwMzgzMHww&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      {
        id: "lesson-1",
        title: "Understanding the Tax System",
        duration: "20 min",
        content: `# Understanding the Tax System

Taxes are inevitable, but understanding them helps you pay less legally.

## Progressive Tax Brackets (2024)

**Single Filers**:
- 10%: $0 - $11,600
- 12%: $11,601 - $47,150
- 22%: $47,151 - $100,525
- 24%: $100,526 - $191,950
- 32%: $191,951 - $243,725
- 35%: $243,726 - $609,350
- 37%: Over $609,350

**Important**: These are marginal rates, not flat rates!

## Example: $60,000 Income

- First $11,600 @ 10% = $1,160
- Next $35,550 @ 12% = $4,266
- Remaining $12,850 @ 22% = $2,827
- **Total Tax**: $8,253 (13.8% effective rate)

You don't pay 22% on all $60,000!

## Types of Income

**Ordinary Income** (taxed at regular rates):
- Wages and salaries
- Interest income
- Short-term capital gains

**Capital Gains** (preferential rates):
- Long-term (held >1 year): 0%, 15%, or 20%
- Short-term (<1 year): Ordinary rates

**Example Advantage**:
$10,000 gain on stock held >1 year:
- Long-term rate (15%): $1,500 tax
- Short-term rate (22%): $2,200 tax
- **Savings: $700**

## Standard Deduction vs. Itemizing

**Standard Deduction (2024)**:
- Single: $14,600
- Married: $29,200
- Head of Household: $21,900

**When to Itemize**:
Only if itemized deductions exceed standard deduction.

Common itemized deductions:
- Mortgage interest
- State/local taxes (capped at $10,000)
- Charitable donations
- Medical expenses (>7.5% of AGI)`
      },
      {
        id: "lesson-2",
        title: "Tax-Advantaged Strategies",
        duration: "25 min",
        content: `# Tax-Advantaged Strategies

Smart strategies can significantly reduce your tax burden.

## Retirement Contributions

**401(k)/Traditional IRA**:
Immediate tax deduction!

Example at 22% bracket:
- Contribute $10,000
- Tax savings: $2,200
- Out-of-pocket cost: $7,800

**HSA (Health Savings Account)**:
Triple tax advantage:
1. Tax-deductible contribution
2. Tax-free growth
3. Tax-free withdrawal (for medical)

2024 Limits: $4,150 (individual) / $8,300 (family)

## Tax Loss Harvesting

Offset gains with losses to reduce taxes.

**Example**:
- Stock A gained $5,000
- Stock B lost $3,000
- Sell both: Net gain $2,000
- Tax on $2,000 instead of $5,000
- Savings: ~$450 (at 15% capital gains rate)

**Wash Sale Rule**: Can't rebuy same stock within 30 days.

## Charitable Giving Strategies

**Bunching Donations**:
Donate 2-3 years worth in one year to exceed standard deduction.

**Donor-Advised Funds (DAF)**:
1. Donate lump sum now (get deduction)
2. Distribute to charities over time
3. Funds grow tax-free

**QCD (Qualified Charitable Distribution)**:
- Age 70½+
- Donate IRA funds directly to charity
- Counts toward RMD
- Not included in taxable income

**Donating Appreciated Stock**:
- Deduct fair market value
- Avoid paying capital gains
- Must hold >1 year

**Example**:
Stock worth $10,000, purchased for $4,000
- Donate stock: $10,000 deduction, $0 capital gains
- Sell then donate cash: $10,000 deduction, but pay $900 capital gains tax
- **Advantage: $900 savings**

## Business Deductions

**Home Office Deduction**:
- Must be exclusive business use
- Regular use for business
- Simplified: $5/sq ft (max 300 sq ft = $1,500)

**Vehicle Expenses**:
- Standard mileage: $0.67/mile (2024)
- Actual expense method (gas, repairs, depreciation)
- Track all business miles!

**Section 179 Deduction**:
- Immediate deduction for business equipment
- 2024 Limit: $1,220,000
- Includes computers, furniture, vehicles

## Timing Strategies

**Year-End Tax Planning**:

**If income is higher this year**:
- Accelerate deductions into this year
- Defer income to next year
- Max out retirement contributions

**If income is lower this year**:
- Defer deductions to next year
- Accelerate income into this year
- Consider Roth conversions`
      },
      {
        id: "lesson-3",
        title: "Tax Credits and Advanced Planning",
        duration: "20 min",
        content: `# Tax Credits and Advanced Planning

Tax credits are worth more than deductions—they reduce tax dollar-for-dollar!

## Valuable Tax Credits

**Earned Income Tax Credit (EITC)**:
- For low-to-moderate income workers
- Worth up to $7,430 (2024, with 3+ kids)
- Refundable credit!

**Child Tax Credit**:
- $2,000 per child under 17
- $1,700 is refundable
- Phases out at higher incomes

**Child and Dependent Care Credit**:
- Up to $3,000 per child (max $6,000)
- 20-35% of expenses
- For childcare while working

**American Opportunity Credit**:
- Up to $2,500 per student
- First 4 years of college
- 40% refundable

**Lifetime Learning Credit**:
- Up to $2,000 per tax return
- Any college or job training
- Not refundable

**Saver's Credit**:
- 10-50% of retirement contributions
- Up to $1,000 ($2,000 married)
- For low-to-moderate income

**Residential Energy Credit**:
- Solar panels: 30% of cost
- Heat pumps, insulation: up to $2,000
- Valid through 2032

## Estate Planning

**Gift Tax Exclusion (2024)**:
- $18,000 per person per year
- Give to unlimited people
- No reporting required

**Lifetime Estate Exemption**:
- $13.61 million per person (2024)
- Exemption may decrease in 2026
- Consider gifting strategies

## Tax-Efficient Investing

**Asset Location**:
Put investments in right account types:

**Tax-Deferred (401k, Traditional IRA)**:
- Bonds (high tax interest)
- REITs (high dividend tax)
- High-turnover funds

**Tax-Free (Roth IRA, Roth 401k)**:
- High-growth stocks
- Investments you'll hold long-term

**Taxable Brokerage**:
- Tax-efficient index funds
- Municipal bonds (tax-free interest)
- Stocks for long-term capital gains

## Avoiding Common Mistakes

❌ Not tracking investment basis
❌ Forgetting estimated tax payments
❌ Missing RMDs (Required Minimum Distributions)
❌ Not adjusting withholding after life changes
❌ Forgetting to report crypto transactions
❌ Claiming ineligible dependents
❌ Math errors (use software!)
❌ Missing deadlines

## When to Hire Help

**Consider a CPA if**:
- Self-employed or business owner
- Real estate investments
- Significant investments
- High income (>$200k)
- Multi-state income
- Complex tax situation

**Tax Software Works if**:
- W-2 income only
- Standard deduction
- Simple investments
- No business income

## Year-Round Tax Planning

**Q1 (Jan-Mar)**:
- File prior year return
- Set up quarterly payment plan
- Review tax strategy

**Q2 (Apr-Jun)**:
- First quarterly payment
- Adjust withholding if needed
- Review mid-year progress

**Q3 (Jul-Sep)**:
- Second quarterly payment
- Tax loss harvesting check-in
- Charitable giving planning

**Q4 (Oct-Dec)**:
- Final quarterly payment
- Max retirement contributions
- Year-end tax moves
- Gather tax documents`
      }
    ],
    quiz: [
      {
        id: "q1",
        question: "What is the 2024 standard deduction for single filers?",
        options: ["$12,950", "$13,850", "$14,600", "$15,500"],
        correctAnswer: 2
      },
      {
        id: "q2",
        question: "What is the triple tax advantage of an HSA?",
        options: [
          "Deductible, tax-free growth, tax-free withdrawal",
          "Low fees, high returns, flexibility",
          "No penalty, no limit, no tax",
          "Tax credit, tax deduction, tax exemption"
        ],
        correctAnswer: 0
      },
      {
        id: "q3",
        question: "How long must you hold an investment for long-term capital gains treatment?",
        options: ["6 months", "1 year", "18 months", "2 years"],
        correctAnswer: 1
      },
      {
        id: "q4",
        question: "What is a tax credit vs. a tax deduction?",
        options: [
          "They are the same thing",
          "Credit reduces income, deduction reduces tax",
          "Credit reduces tax, deduction reduces income",
          "Credit is refundable, deduction is not"
        ],
        correctAnswer: 2
      },
      {
        id: "q5",
        question: "What is the 2024 annual gift tax exclusion per person?",
        options: ["$15,000", "$16,000", "$17,000", "$18,000"],
        correctAnswer: 3
      }
    ]
  }
];
