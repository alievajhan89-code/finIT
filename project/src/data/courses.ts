export interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: string;
  duration: string;
  image: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

import { additionalCourses } from './additional-courses';
import { extendedCourses } from './extended-courses';

const baseCourses: Course[] = [
  {
    id: "budgeting-basics",
    title: "Budgeting Basics",
    description: "Learn the fundamentals of creating and maintaining a budget",
    level: "Beginner",
    duration: "2 hours",
    image: "https://images.unsplash.com/photo-1763729948735-df50fc3540df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBwbGFubmluZyUyMG1vbmV5fGVufDF8fHx8MTc2NDMxNjkyNHww&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      {
        id: "lesson-1",
        title: "What is a Budget?",
        duration: "15 min",
        content: `# What is a Budget?

A budget is a financial plan that helps you track your income and expenses. It's a powerful tool that gives you control over your money and helps you achieve your financial goals.

## Why Budgeting Matters

1. **Control Your Spending**: Know exactly where your money goes each month
2. **Achieve Goals**: Save for important purchases or experiences
3. **Reduce Stress**: Eliminate financial uncertainty and anxiety
4. **Build Wealth**: Create a foundation for long-term financial success

## Key Components of a Budget

- **Income**: All money coming in (salary, freelance work, investments)
- **Fixed Expenses**: Regular bills (rent, utilities, insurance)
- **Variable Expenses**: Costs that change (groceries, entertainment)
- **Savings**: Money set aside for future goals

## Getting Started

The first step is tracking your current spending for at least one month. This gives you a realistic picture of your financial habits and helps you identify areas for improvement.`
      },
      {
        id: "lesson-2",
        title: "The 50/30/20 Rule",
        duration: "20 min",
        content: `# The 50/30/20 Rule

One of the most popular budgeting methods is the 50/30/20 rule. It's simple, flexible, and effective for most people.

## How It Works

Divide your after-tax income into three categories:

### 50% - Needs
Essential expenses you can't avoid:
- Housing (rent or mortgage)
- Utilities
- Groceries
- Transportation
- Insurance
- Minimum debt payments

### 30% - Wants
Things that enhance your lifestyle:
- Dining out
- Entertainment
- Hobbies
- Subscriptions
- Travel
- Shopping

### 20% - Savings & Debt
Building your future:
- Emergency fund
- Retirement savings
- Investment accounts
- Extra debt payments beyond minimums

## Example

If your monthly take-home pay is $3,000:
- $1,500 for needs
- $900 for wants
- $600 for savings and debt

## Adjusting the Rule

This is a guideline, not a strict rule. If you live in an expensive city, you might need 60% for needs and 20% for wants. The key is being intentional about your spending.`
      },
      {
        id: "lesson-3",
        title: "Creating Your First Budget",
        duration: "25 min",
        content: `# Creating Your First Budget

Now that you understand the basics, let's create your actual budget.

## Step 1: Calculate Your Income

List all sources of monthly income:
- Regular salary/wages
- Freelance or side hustle income
- Investment dividends
- Any other regular income

**Use your after-tax income** (what actually hits your bank account).

## Step 2: List Your Expenses

Go through your bank and credit card statements from the past 3 months and categorize everything:

**Fixed Expenses** (same amount each month):
- Rent/mortgage
- Car payment
- Insurance premiums
- Subscriptions

**Variable Expenses** (change monthly):
- Groceries
- Gas
- Utilities
- Entertainment
- Dining out

## Step 3: Set Your Savings Goals

Decide how much to save for:
- Emergency fund (3-6 months of expenses)
- Short-term goals (vacation, new phone)
- Long-term goals (retirement, house down payment)

## Step 4: Do the Math

Income - Expenses = Savings/Surplus

If this number is negative, you need to cut expenses or increase income.

## Step 5: Track and Adjust

Review your budget weekly for the first month, then monthly thereafter. Adjust categories as needed based on real spending patterns.

## Tips for Success

- Use budgeting apps or spreadsheets
- Automate savings transfers
- Build in a "buffer" for unexpected expenses
- Be realistic - don't set impossible restrictions
- Celebrate small wins`
      }
    ],
    quiz: [
      {
        id: "q1",
        question: "What percentage of your income should go toward 'needs' in the 50/30/20 rule?",
        options: ["30%", "50%", "20%", "40%"],
        correctAnswer: 1
      },
      {
        id: "q2",
        question: "Which of these is considered a 'want' rather than a 'need'?",
        options: ["Rent payment", "Grocery shopping", "Netflix subscription", "Car insurance"],
        correctAnswer: 2
      },
      {
        id: "q3",
        question: "What should you use when calculating your budget income?",
        options: ["Gross income (before taxes)", "After-tax income (take-home pay)", "Expected bonuses", "Investment returns"],
        correctAnswer: 1
      },
      {
        id: "q4",
        question: "How many months of expenses should you aim for in an emergency fund?",
        options: ["1-2 months", "3-6 months", "12 months", "24 months"],
        correctAnswer: 1
      },
      {
        id: "q5",
        question: "What is the first step in creating a budget?",
        options: ["Set savings goals", "Calculate your income", "Cut expenses", "Open a new bank account"],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "saving-investing",
    title: "Saving & Investing",
    description: "Build wealth through smart saving and investment strategies",
    level: "Intermediate",
    duration: "3 hours",
    image: "https://images.unsplash.com/photo-1729488368227-1f1eee39ff20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGludmVzdG1lbnQlMjBjaGFydHxlbnwxfHx8fDE3NjQzMzY1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      {
        id: "lesson-1",
        title: "The Power of Compound Interest",
        duration: "20 min",
        content: `# The Power of Compound Interest

Albert Einstein allegedly called compound interest "the eighth wonder of the world." Understanding this concept is crucial for building wealth.

## What is Compound Interest?

Compound interest is when you earn interest on both your initial investment and the interest that investment has already earned.

### Simple Example

You invest $1,000 at 10% annual interest:

**Year 1**: $1,000 × 10% = $100 interest → Total: $1,100
**Year 2**: $1,100 × 10% = $110 interest → Total: $1,210
**Year 3**: $1,210 × 10% = $121 interest → Total: $1,331

Notice how the interest earned increases each year? That's compounding in action.

## The Rule of 72

Quick way to estimate how long it takes to double your money:
72 ÷ Interest Rate = Years to Double

Examples:
- At 6% interest: 72 ÷ 6 = 12 years
- At 8% interest: 72 ÷ 8 = 9 years
- At 10% interest: 72 ÷ 10 = 7.2 years

## Time is Your Greatest Asset

Starting early makes a massive difference:

**Scenario A**: Start investing at 25
- $200/month for 40 years at 8% = $622,000

**Scenario B**: Start investing at 35
- $200/month for 30 years at 8% = $298,000

Starting 10 years earlier more than doubles your final amount!

## Key Takeaways

1. Start investing as early as possible
2. Be consistent with contributions
3. Leave your investments alone to grow
4. Higher returns compound faster
5. Even small amounts can grow substantially`
      },
      {
        id: "lesson-2",
        title: "Types of Investment Accounts",
        duration: "25 min",
        content: `# Types of Investment Accounts

Different accounts serve different purposes. Understanding them helps you optimize your investing strategy.

## 1. Retirement Accounts

### 401(k)
- Employer-sponsored retirement plan
- Contributions reduce taxable income
- Often includes employer matching (free money!)
- Limit: $23,000/year (2024)
- Withdrawals taxed as income in retirement

### IRA (Individual Retirement Account)
**Traditional IRA**:
- Tax-deductible contributions
- Tax-deferred growth
- Withdrawals taxed as income
- Limit: $7,000/year (2024)

**Roth IRA**:
- After-tax contributions
- Tax-free growth
- Tax-free withdrawals in retirement
- Income limits apply
- Limit: $7,000/year (2024)

## 2. Taxable Brokerage Accounts

- No contribution limits
- No withdrawal restrictions
- Taxed on dividends and capital gains
- Flexible for any financial goal
- Good for medium-term savings

## 3. Health Savings Account (HSA)

- Triple tax advantage (deductible, grows tax-free, withdraws tax-free for medical)
- Requires high-deductible health plan
- Limit: $4,150 individual / $8,300 family (2024)
- Can invest funds like retirement account

## 4. 529 Education Savings Plan

- Tax-free growth for education expenses
- State tax deductions in many states
- Can be transferred between beneficiaries
- High contribution limits

## Recommended Priority Order

1. **401(k) to employer match** (don't leave free money on the table)
2. **Pay off high-interest debt** (credit cards)
3. **Emergency fund** (3-6 months expenses)
4. **Max out Roth IRA**
5. **Max out 401(k)**
6. **HSA if eligible**
7. **Taxable brokerage account**

## Account Selection Strategy

Your choice depends on:
- Timeline (when you need the money)
- Tax situation
- Income level
- Financial goals
- Employer benefits`
      },
      {
        id: "lesson-3",
        title: "Building a Diversified Portfolio",
        duration: "30 min",
        content: `# Building a Diversified Portfolio

"Don't put all your eggs in one basket" is the fundamental principle of investing. Diversification reduces risk while maintaining growth potential.

## What is Diversification?

Spreading investments across different:
- Asset classes (stocks, bonds, real estate)
- Geographic regions (US, international, emerging markets)
- Industries (tech, healthcare, finance, etc.)
- Company sizes (large-cap, mid-cap, small-cap)

## Asset Allocation by Age

### Age 20-30
- 90% Stocks / 10% Bonds
- High risk tolerance, long time horizon
- Focus on growth

### Age 30-40
- 80% Stocks / 20% Bonds
- Building wealth, can handle volatility
- Start adding stability

### Age 40-50
- 70% Stocks / 30% Bonds
- Balancing growth and preservation
- Reduce risk gradually

### Age 50-60
- 60% Stocks / 40% Bonds
- Nearing retirement
- Protect accumulated wealth

### Age 60+
- 50% Stocks / 50% Bonds
- Generating income
- Preserve capital

## Simple Portfolio Examples

### Three-Fund Portfolio (Beginner-Friendly)
1. **Total US Stock Market Index** (60%)
2. **Total International Stock Index** (30%)
3. **Total Bond Market Index** (10%)

### Target-Date Fund (Simplest)
- Single fund that auto-adjusts allocation based on retirement date
- Example: "Target 2055 Fund" for retiring around 2055
- Becomes more conservative as target date approaches

## Index Funds vs. Individual Stocks

**Index Funds** (Recommended for most):
- ✅ Instant diversification
- ✅ Low fees
- ✅ Matches market performance
- ✅ Less research required

**Individual Stocks**:
- ⚠️ Higher risk
- ⚠️ Requires research and monitoring
- ⚠️ Potential for bigger gains/losses
- ⚠️ More time-intensive

## Rebalancing Your Portfolio

Review and rebalance annually:
1. Check current allocation
2. Compare to target allocation
3. Sell overweighted assets
4. Buy underweighted assets
5. Maintain your desired risk level

## Key Principles

1. **Lower fees = Higher returns**
2. **Time in market > Timing the market**
3. **Stay the course during downturns**
4. **Automate investments (dollar-cost averaging)**
5. **Keep it simple**
6. **Review annually, don't overtrade**`
      }
    ],
    quiz: [
      {
        id: "q1",
        question: "According to the Rule of 72, approximately how long will it take to double your money at 8% interest?",
        options: ["6 years", "7 years", "9 years", "12 years"],
        correctAnswer: 2
      },
      {
        id: "q2",
        question: "What is the main advantage of a Roth IRA compared to a Traditional IRA?",
        options: ["Higher contribution limits", "Tax-free withdrawals in retirement", "Employer matching", "No income limits"],
        correctAnswer: 1
      },
      {
        id: "q3",
        question: "What should be your first investment priority?",
        options: ["Max out 401(k)", "Invest in individual stocks", "401(k) up to employer match", "Open a taxable brokerage account"],
        correctAnswer: 2
      },
      {
        id: "q4",
        question: "For a 25-year-old investor, what is a reasonable stock/bond allocation?",
        options: ["50% stocks / 50% bonds", "70% stocks / 30% bonds", "90% stocks / 10% bonds", "100% stocks / 0% bonds"],
        correctAnswer: 2
      },
      {
        id: "q5",
        question: "What is the primary benefit of diversification?",
        options: ["Guaranteed profits", "Reducing risk", "Avoiding taxes", "Higher returns"],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "debt-management",
    title: "Debt Management",
    description: "Strategies to eliminate debt and improve your credit score",
    level: "Beginner",
    duration: "2.5 hours",
    image: "https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjQzMjA5MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: [
      {
        id: "lesson-1",
        title: "Understanding Different Types of Debt",
        duration: "20 min",
        content: `# Understanding Different Types of Debt

Not all debt is created equal. Some debt can actually help you build wealth, while other debt can destroy your financial future.

## Good Debt vs. Bad Debt

### Good Debt (Generally Acceptable)

**Mortgage**
- Builds home equity
- Tax-deductible interest (in many cases)
- Low interest rates
- Appreciating asset

**Student Loans**
- Investment in earning potential
- Relatively low interest rates
- Tax-deductible interest (up to limits)
- Income-based repayment options

**Business Loans**
- Can generate income
- Tax-deductible interest
- Builds business equity
- Investment in growth

### Bad Debt (Avoid or Pay Off Quickly)

**Credit Card Debt**
- High interest rates (15-25%+)
- Used for consumable purchases
- Compounds quickly
- No tax benefits

**Payday Loans**
- Extremely high interest (400%+ APR)
- Short repayment terms
- Debt trap cycle
- Should be avoided entirely

**Auto Loans (Sometimes)**
- Depreciating asset
- Can be acceptable if needed for work
- Better to save and pay cash if possible
- Keep term short (3-4 years max)

## The True Cost of Debt

### Example: Credit Card Debt

$5,000 balance at 20% APR, paying minimum ($150/month):
- Time to pay off: 4 years, 7 months
- Total interest paid: $3,260
- Total cost: $8,260

### Example: Credit Card Paid Aggressively

Same $5,000 balance, paying $250/month:
- Time to pay off: 2 years
- Total interest paid: $1,277
- Total cost: $6,277
- **Savings: $1,983**

## Debt-to-Income Ratio

Lenders use this to assess your financial health:

DTI = Total Monthly Debt Payments ÷ Gross Monthly Income

**Example**:
- Debt payments: $1,500/month
- Gross income: $5,000/month
- DTI: 30%

**Guidelines**:
- Under 36%: Good
- 36-42%: Manageable
- Over 43%: Concerning
- Over 50%: Dangerous

## Warning Signs of Debt Problems

1. Using credit cards for necessities
2. Only making minimum payments
3. Borrowing to pay other debts
4. Avoiding phone calls from creditors
5. Not knowing total debt amount
6. Credit card balances increasing
7. Maxed out credit limits`
      },
      {
        id: "lesson-2",
        title: "Debt Payoff Strategies",
        duration: "25 min",
        content: `# Debt Payoff Strategies

Having a plan makes all the difference. Here are proven strategies to eliminate debt efficiently.

## Strategy 1: Debt Avalanche (Most Cost-Effective)

Pay off debts in order of **highest interest rate first**.

### How It Works:
1. List all debts by interest rate (highest to lowest)
2. Make minimum payments on everything
3. Put extra money toward highest interest debt
4. Once paid off, roll that payment to next highest
5. Repeat until debt-free

### Example:
- Credit Card A: $3,000 @ 24% → Pay first
- Credit Card B: $5,000 @ 18% → Pay second
- Car Loan: $10,000 @ 6% → Pay third

**Pros**: Saves the most money in interest
**Cons**: May take longer to see first debt eliminated

## Strategy 2: Debt Snowball (Most Motivating)

Pay off debts in order of **smallest balance first**.

### How It Works:
1. List all debts by balance (smallest to largest)
2. Make minimum payments on everything
3. Put extra money toward smallest debt
4. Once paid off, roll payment to next smallest
5. Build momentum with quick wins

### Example:
- Credit Card B: $1,000 → Pay first
- Medical Bill: $2,500 → Pay second
- Car Loan: $8,000 → Pay third

**Pros**: Psychological wins, builds momentum
**Cons**: May pay more interest overall

## Strategy 3: Debt Consolidation

Combine multiple debts into one loan with lower interest.

### Options:
- Balance transfer credit card (0% intro APR)
- Personal consolidation loan
- Home equity loan (risky - uses house as collateral)

**When it makes sense**:
- Lower interest rate than current debts
- Can pay off during intro period
- Won't accumulate new debt
- Understand all fees involved

**Warning**: Doesn't solve spending problems

## Creating Your Payoff Plan

### Step 1: List All Debts
Create a spreadsheet with:
- Creditor name
- Balance
- Interest rate
- Minimum payment
- Due date

### Step 2: Find Extra Money
- Cut unnecessary expenses
- Sell unused items
- Start a side hustle
- Use work bonuses/tax refunds
- Negotiate lower bills

### Step 3: Automate Payments
- Set up automatic minimum payments
- Schedule extra payments
- Reduce late fee risk
- Improve credit score

### Step 4: Track Progress
- Update balances monthly
- Celebrate milestones
- Visualize debt-free date
- Stay motivated

## Tips for Success

1. **Stop using credit cards** (temporarily)
2. **Build a small emergency fund** ($1,000) first
3. **Negotiate lower interest rates** with creditors
4. **Pay bi-weekly instead of monthly** (extra payment/year)
5. **Round up payments** to speed up payoff
6. **Consider balance transfers carefully**
7. **Don't close paid-off accounts** (hurts credit score)

## Sample Monthly Plan

Income: $4,000
- Essentials: $2,500
- Minimum debt payments: $400
- Extra debt payment: $800
- Small savings: $200
- Discretionary: $100`
      },
      {
        id: "lesson-3",
        title: "Building and Maintaining Good Credit",
        duration: "25 min",
        content: `# Building and Maintaining Good Credit

Your credit score affects loan rates, rental applications, insurance premiums, and even job prospects. Understanding credit is essential.

## What is a Credit Score?

A three-digit number (300-850) representing your creditworthiness.

### Score Ranges:
- **800-850**: Exceptional
- **740-799**: Very Good
- **670-739**: Good
- **580-669**: Fair
- **300-579**: Poor

## What Affects Your Credit Score?

### 1. Payment History (35%)
**Most important factor**
- Pay all bills on time, every time
- Even one late payment can hurt
- Stays on report for 7 years
- Set up automatic payments

### 2. Credit Utilization (30%)
**Amount of credit you're using**
- Keep under 30% of credit limits
- Under 10% is ideal
- Calculated per card and overall
- Pay down before statement date

**Example**:
- Credit limit: $10,000
- Good balance: Under $3,000
- Ideal balance: Under $1,000

### 3. Length of Credit History (15%)
**How long you've had credit**
- Older accounts help
- Don't close old cards
- Average age of accounts matters
- Be patient with new credit

### 4. Credit Mix (10%)
**Types of credit accounts**
- Credit cards
- Auto loans
- Mortgages
- Personal loans
- Student loans

Variety is good, but don't open unnecessary accounts.

### 5. New Credit (10%)
**Recent credit inquiries**
- Hard inquiries lower score temporarily
- Multiple inquiries for same purpose (car loan) count as one
- Soft inquiries (checking your own) don't hurt
- Avoid opening many accounts quickly

## Building Credit from Scratch

### Step 1: Become an Authorized User
- Ask family member to add you to their card
- Inherit their payment history
- No responsibility for payments
- Quick credit boost

### Step 2: Secured Credit Card
- Deposit = credit limit
- Use and pay off monthly
- Graduates to regular card
- Builds history safely

### Step 3: Credit Builder Loan
- Small loan held in savings
- Make monthly payments
- Get money back at end
- Builds payment history

### Step 4: Report Rent/Utilities
- Services like Experian Boost
- Add positive payment history
- Free credit boost
- Immediate impact

## Credit Monitoring

**Check your credit:**
- Annual free reports: AnnualCreditReport.com
- Free monitoring: Credit Karma, Credit Sesame
- Through credit card issuers
- Review for errors quarterly

**Dispute errors immediately**:
1. Contact credit bureau in writing
2. Provide documentation
3. Follow up within 30 days
4. Error must be fixed or proven

## Credit Mistakes to Avoid

❌ Closing old credit cards
❌ Maxing out cards
❌ Making late payments
❌ Applying for too much credit at once
❌ Ignoring credit reports
❌ Co-signing loans casually
❌ Using payday loans
❌ Ignoring collection notices

## Quick Credit Improvements

**Immediate actions**:
1. Pay down credit card balances
2. Ask for credit limit increases
3. Become authorized user
4. Report rent payments
5. Dispute credit report errors

**Within 3-6 months**:
1. Consistent on-time payments
2. Keep utilization low
3. Don't apply for new credit
4. Pay down installment loans

**Long-term (12+ months)**:
1. Maintain good habits
2. Diversify credit types
3. Keep accounts open
4. Build long credit history

## Using Credit Wisely

✅ Pay statement balance in full monthly
✅ Use for rewards (if responsible)
✅ Track spending carefully
✅ Never spend more than you have
✅ Treat like debit card
✅ Automate payments
✅ Review statements for fraud`
      }
    ],
    quiz: [
      {
        id: "q1",
        question: "Which debt payoff strategy saves the most money on interest?",
        options: ["Debt Snowball", "Debt Avalanche", "Debt Consolidation", "Minimum payments only"],
        correctAnswer: 1
      },
      {
        id: "q2",
        question: "What is the ideal credit utilization ratio?",
        options: ["Under 10%", "Under 30%", "Under 50%", "Under 75%"],
        correctAnswer: 0
      },
      {
        id: "q3",
        question: "What percentage of your credit score is based on payment history?",
        options: ["10%", "15%", "30%", "35%"],
        correctAnswer: 3
      },
      {
        id: "q4",
        question: "Which type of debt is generally considered 'good debt'?",
        options: ["Credit card debt", "Payday loans", "Mortgage", "Store financing"],
        correctAnswer: 2
      },
      {
        id: "q5",
        question: "What should you do with old credit cards after paying them off?",
        options: ["Close them immediately", "Keep them open", "Max them out again", "Transfer the balance"],
        correctAnswer: 1
      }
    ]
  }
];

export const courses: Course[] = [...baseCourses, ...additionalCourses, ...extendedCourses];
