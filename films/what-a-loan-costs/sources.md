# What a loan really costs: assumptions and sources

## The two example loans
10,000 borrowed at 8% a year, fixed rate, equal monthly payments, no fees.

| | 4 years | 8 years |
|---|---|---|
| Each month | 244 | 141 |
| Interest | 1,718 | 3,571 |
| Total | 11,718 | 13,571 |

## The "seven that turns into more than ten"
10,000 over 4 years at 7%, with a 400 setup fee and 5 a month: 10.7% as a European effective rate, 10.2% as a US APR. At 8% without fees: 8.3% and 8.0%.

Run `python3 check.py` to recalculate all of it.

## Simplified on purpose
- Interest is described as rent on what you still owe.
- "The main fees": which fees must be in the yearly rate differs from country to country.
- If the rate can change, the total is only an estimate. Show this in small text in the scene "two".
- Early repayment is "often" possible, sometimes for a charge. The rules differ by country and by type of loan.

## Sources
- US Consumer Financial Protection Bureau, comparing auto loans (a longer loan means lower payments and more interest; their own example is about double): https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/
- US Consumer Financial Protection Bureau, Your home loan toolkit (what the APR contains): https://files.consumerfinance.gov/f/documents/cfpb_your-home-loan-toolkit.pdf
- European Union, Directive 2014/17 on mortgages (definition of the yearly rate of charge): https://eur-lex.europa.eu/eli/dir/2014/17/2018-01-01
- European Union, Directive 2023/2225 on consumer credit (early repayment): https://eur-lex.europa.eu/eli/dir/2023/2225/oj
- Nordea Norway, nominal and effective rate: https://www.nordea.no/privat/vare-produkter/lan-og-kreditt/nominell-og-effektiv-rente.html
