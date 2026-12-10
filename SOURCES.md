# USSD Naija — source record

Every code in `site/data.js` was verified on **2026-12-10**. Rule: the
institution's own official page first; otherwise two consistent reputable
sources. Anything that could not be verified was left out. Disagreements
between sources are recorded with what was chosen and why.

## Banks

### GTBank — *737# (16 codes)
- https://www.gtbank.com/business-banking/services/e-business-services/bank-737
- https://737.gtbank.com/features
- Disagreement: cardless withdrawal is `*737*3#` on the main page and
  `*737*3*[amount]#` on the features page (both official) — published the
  menu form `*737*3#`. BVN/NIN *linking* has no verified direct code; only
  enquiries (`*737*6*5#`) are listed.

### Access Bank — *901# (8 codes)
- https://www.accessbankplc.com/help
- https://www.accessbankplc.com/help/frequently-asked-questions/ussd-banking
- https://www.accessbankplc.com/personal/borrowing/payday-loan
- Disagreements: secondary sites give transfer variants `*901*1*…#` /
  `*901*2*…#`; Access's own help page gives one string
  `*901*[amount]*[account number]#` for both — trusted the official page.
  `*901*0#` is PIN create/reset on the current official FAQ (older material
  calls it account opening) — listed as PIN. Data `*901*8#` is secondary-only
  — excluded. The claim that `*901*11#` links NIN is false per Access's own
  site (it is the PayDay loan code) — excluded.

### FirstBank — *894# (11 codes)
- https://firstbankgroup.com/ng//personal/ways-to-bank/ussd/
- BVN linkage is menu-only on the official page; no direct string published.

### UBA — *919# (17 codes)
- https://www.ubagroup.com/nigeria/personal-banking/digital-banking/919-ussd-banking/
- https://www.ubagroup.com/57-marina/transactions-you-can-perform-with-ussd-banking/
- https://www.ubagroup.com/nigeria/self-service/
- PIN reset is menu-only per UBA's FAQ; no direct string invented.

### Zenith Bank — *966# (8 codes)
- https://www.mypryme.com/blog/zenith-bank-ussd-code-966-full-list (transcribes Zenith's own *966# page)
- https://businessconnect.com.ng/zenith-bank-ussd-codes/
- https://onlineacct.zenithbank.com/enquiryform/home/smeloan (official-domain snippet confirming `*966*911#`)
- https://thenationonlineng.net/sunny-side-mobile-banking/
- Zenith's official USSD pages returned HTTP 403 to fetching on 2026-12-10,
  so this entry rests on two consistent secondary sources — flagged in the
  app. Data code excluded: sources disagree (`*966*06#` vs `*966*60#`, the
  latter being self-service per the Zenith transcription).

### Fidelity Bank — *770# (13 codes)
- https://fidelitybank.ng/help-support/faqs
- Airtime-self `*770*[amount]#` is secondary-only — excluded; official order
  is phone number first, then amount. No direct data string published.
  An unlabelled `*770*991#` on the FAQ was not published with a guessed label.

### FCMB — *329# (11 codes)
- https://www.fcmb.com/personal-banking/USSD.php
- https://www.fcmb.com/personal-banking/easy-account.php
- Account opening / BVN linking are menu routes, no direct strings.

### Stanbic IBTC — *909# (10 codes)
- https://www.stanbicibtcbank.com/nigeriabank/personal/ways-to-bank/self-service-banking/ussd-banking
- https://www.stanbicibtcbank.com/nigeriabank/personal/help/General-FAQs/echannels/frequently-asked-questions-echannels
- Disagreement: Stanbic's own pages conflict on `*909*1#` ("buy airtime" vs
  "transfer funds") — excluded entirely; airtime is via the menu. Data
  `*909*8#` is from the official eChannels FAQ.

### Sterling Bank — *822# (11 codes)
- https://sterling.ng/personal/e-channels/
- Secondary variants for registration/bills rejected in favour of Sterling's
  own page. No direct data shortcut verified.

### Union Bank — *826# (15 codes)
- https://www.unionbankng.com/personal/826-2/
- Secondary claims (`*826*911#` block, `*826*1#` opening) conflict with the
  official page — not adopted.

### Wema Bank / ALAT — *945# (12 codes)
- https://purpleconnect.wemabank.com/support/solutions/folders/67000452572
- https://purpleconnect.wemabank.com/support/solutions/articles/67000660371-account-balance
- https://purpleconnect.wemabank.com/support/solutions/articles/67000660377-change-pin
- https://purpleconnect.wemabank.com/support/solutions/articles/67000511798-if-my-phone-is-stolen-or-my-account-has-been-hacked-what-am-i-expected-to-do-
- https://wemabank.com/personal/consumer-loans/personal-loan
- https://wemabank.com/personal/accounts-services/savings-account/reactivate/
- Transfer/airtime/opening/data corroborated by two secondary sources:
  https://makemoney.ng/wema-bank/ and https://swiftbills.ng/wema-bank-ussd-code/
- Disagreement: one Wema help article gives restriction as `*945*991#`; two
  other official Wema pages give `*945*911#` — trusted `*945*911#`.

### Keystone Bank — *7111# (12 codes)
- https://www.keystonebankng.com/personal-banking/e-services/
- Panic block corroborated by https://www.legit.ng/ask-legit/guides/1581747-keystone-bank-code-keystone-bank-ussd-codes/
  and https://explainer.ng/banks/keystone-bank-nigeria/
- The official page prints airtime-for-others with a typo (`&` separator);
  published the normal `*` form consistent across secondary sources.

### Polaris Bank — *833# (10 codes)
- https://www.polarisbanklimited.com/business-solutions/
- https://www.polarisbanklimited.com/polaris-salary-advance/
- https://www.polarisbanklimited.com/polaris-wallet-bronze/
- Action shortcuts corroborated by https://www.kuda.com/blog/ussd-codes-for-nigerian-banks-and-how-to-use-them/
  and https://www.mypryme.com/blog/polaris-bank-ussd-code-833
- Card-block `*833*4#` was single-source and conflicts with an official
  `*833*4*4#` loan string — excluded. No data shortcut verified.

### Ecobank Nigeria — *326# (6 codes)
- https://www.ecobank.com/ng/personal-banking/ways-to-bank/mobilemoney
- https://secure.ecobank.com/everyday-banking/savings/xpress-save
- Action shortcuts corroborated by https://www.legit.ng/ask-legit/guides/1709540-every-eco-bank-ussd-code-transfers-airtime-account-opening-place/
  and https://www.rapidbills.ng/blog/post/ecobank-ussd-code-nigeria/
- Account opening is via the menu per Ecobank (one guide's `*326*1#` rejected).

### Jaiz Bank — *773# (6 codes)
- https://jaizbankplc.com/digital/digital-banking
- https://www.legit.ng/ask-legit/guides/1709606-all-jaiz-bank-ussd-codes-airtime-transfers-account-opening-more/
- https://www.techeconomy.ng/banking-without-data-ussd-codes-nigerians-can-use-across-major-banks
- Transfer shortcuts conflict between guides (numbering reversed) — excluded;
  transfers via menu.

### Globus Bank — *989# (5 codes)
- https://businessday.ng/technology/article/here-are-banks-whose-ussd-codes-wont-stop-working/?amp (NCC-derived list)
- https://www.legit.ng/ask-legit/guides/1613463-all-globus-bank-ussd-codes-transfer-balance-more/
- https://etimes.com.ng/all-globus-bank-ussd-codes-for-money-transfer-buy-airtime-and-check-balance/
- No official Globus USSD page exists. Balance/bills/PIN/block shortcuts trace
  to a single third-party guide — excluded. A `*887#` claim conflicts with the
  NCC list — rejected.

### PremiumTrust Bank — *858# (5 codes)
- https://www.instagram.com/reel/DezfuqJOOYX/ (bank's verified account promoting *858#)
- https://www.legit.ng/ask-legit/guides/1613039-all-premium-trust-bank-ussd-codes-transfer-account-opening-others/
- https://etimes.com.ng/all-premium-trust-bank-ussd-code-for-financial-transaction/
- Balance/data shortcuts conflict — excluded. `*736*8#` / `*901#` claims rejected.

### SunTrust Bank — *5230# (1 code)
- https://suntrustng.com/
- https://makemoney.ng/suntrust-bank/
- Direct shortcuts were single-source and internally inconsistent — main code only.

### Titan Trust Bank — *922# (3 codes)
- https://www.vanguardngr.com/2020/12/customers-commend-titan-trust-banks-922-ussd-banking-service-for-efficiency/
- https://www.thisdaylive.com/2020/12/23/titan-trust-bank-launches-drive-through-banking-service/
- https://etimes.com.ng/titan-trust-bank-ussd-code-to-transfer-money-buy-airtime-and-register/
- Direct transfer/balance shortcuts single-source — excluded.

### Signature Bank — *647# (1 code)
- https://www.signaturebankng.com/647-USSD-banking
- Official page publishes no direct shortcuts — main code only. An older
  `*900#` claim conflicts with the bank's site — rejected.

### Parallex Bank — *1242# (6 codes)
- https://parallexbank.com/digital-banking/ussd
- The official page lists the same transfer string for intra- and interbank —
  published once as "Transfer money". Secondary `*5465#`/`*561#` claims rejected.

### Optimus Bank — *930# (4 codes)
- https://www.optimusbank.com/
- (Brief said "Optimum Bank" — no such Nigerian bank was found; Optimus Bank
  is the CBN-licensed bank and is listed under its correct name.)

### Excluded banks
- **Heritage Bank** — licence revoked in 2024, NDIC liquidator; former `*745#`
  not listed as a live service.
  https://punchng.com/my-%e2%82%a6121m-stuck-in-defunct-heritage-nank-bbnaija-star-mercy-eke-laments/
- **Providus Bank** — no verified USSD service; circulating codes (`*5900#`,
  `*567#`, `*5037#`) conflict with each other and with "no USSD" sources.
  Note `*5037#` is actually VFD/VBank's official code.

## Fintechs

### OPay — *955# (7 codes)
- https://static.opayweb.com/security (official lock codes `*955*131#` / `*955*132#`)
- https://opayweb.com/
- https://www.pulse.ng/story/opay-ussd-codes-2025041200281422912
- https://www.legit.ng/ask-legit/guides/1581859-opay-ussd-code-codes-balance-transfer-data-how-activate/
- Disagreement: balance shortcut `*955*0#` (Pulse) vs menu option 4 (Legit),
  no official shortcut list — balance shortcut excluded. Data/betting/bills/
  OTP/card-activation shortcuts were single-source — excluded.

### PalmPay — *861# (8 codes)
- https://nairametrics.com/2024/10/17/palmpay-rolls-out-ussd-service-861-to-empower-users-with-enhanced-financial-access-and-account-security/
- https://independent.ng/palmpay-rolls-out-ussd-service-to-empower-users-with-enhanced-financial-access-account-security/
- https://www.pulse.ng/story/palmpay-ussd-code-2025050215301424232
- `*652#` claim not in PalmPay's launch announcement — excluded as unverified.
  `*861*4#` label (betting vs bills) and `*861*11#` conflict — excluded.

### Moniepoint — *5573# (11 codes)
- https://moniepoint.com/ng/moniepoint-ussd
- https://support.moniepoint.com/topics/ussd-229/does-moniepoint-offer-ussd-banking-391
- Same code for personal and business. Stale support snippets (`*557*3#`,
  `*5577*911#`) rejected in favour of the current official page.

### VFD Microfinance Bank (VBank) — *5037# (15 codes)
- https://vbank.ng/ussd-did-you-know-2/ (updated 2025-11-13)
- https://vbank.ng/retail/
- An older official page with different numbering
  (https://vbank.ng/buy-airtime-pay-bills-more-using-5037-banking-2/) was
  superseded by the 2025 page. Third-party `*5040#` is wrong.

### Excluded fintechs
- **Kuda** — app-only, no own USSD code (its USSD article is about other
  banks' codes). https://www.kuda.com/blog/ussd-codes-for-nigerian-banks-and-how-to-use-them/
- **FairMoney** — no official USSD code found; circulating loan codes conflict.
- **Carbon** — no official USSD code found; `*1303#` is an unverified legacy
  Paylater loan-code claim.

## Networks

### NCC harmonised codes (all networks)
- https://consumer.ncc.gov.ng/articles/77-harmonized-short-codes-for-all-service-providers-13-new-universal-short-codes
- https://old.ncc.gov.ng/media-centre/news-headlines/1325-press-statement-ncc-approves-harmonized-short-codes-directs-implementation
- https://consumer.ncc.gov.ng/information-education/faqs/44-sim-and-nin-integration
- Corrections to common lists: share is `*321#` (not `*315#`, and `*321#` is
  not tariff plan); porting is bare `3232` (not `*244#`); DND is bare `2442`;
  `*305#` is Stop service. Bare codes (300, 2442, 3232) are shown as calls/
  short codes, not invented `*…#` strings.

### MTN — *904# + harmonised (13 codes)
- https://www.mtn.ng/helppersonal/data-bundles/
- https://www.mtn.ng/helppersonal/gistplus/
- Plan-specific codes (e.g. GistPlus `*888*[pin]#`, PAYG opt in/out) excluded
  as plan-specific. No single generic MTN tariff-plan code exists.

### Airtel — *312# + harmonised (10 codes)
- https://www.airtel.com.ng/ng/personal/faq
- https://www.airtel.com.ng/ng/personal/voice/call_services/service_guide
- `*500#` (old Extra Credit borrow) is no longer published by Airtel —
  borrowing is `*303#`. Plan-specific migration codes excluded.

### Glo — *777# + harmonised (10 codes)
- https://www.gloworld.com/ng/dial-777
- https://www.gloworld.com/ng/nin-offer
- Plan-specific codes excluded.

### T2mobile (formerly 9mobile) — *312# + harmonised (12 codes)
- https://www.t2mobile.com.ng/data
- `*200#`, `*232#`, `*228#`, `*665#`, `*917#` could not be verified on current
  official T2 pages — excluded as legacy. T2's `*301#` self-service claim
  (social post) collides with NCC's bare 301 voicemail code — excluded pending
  an official page.

## Government

### NIMC — NIN retrieval *346# (2 codes)
- https://nimc.gov.ng/sms-services
- https://nimc.gov.ng/nin-tokenization
- Fee shown as "may apply" (₦20 per NIMC; an older waiver directive existed).

### BVN check (NIBSS) — *565*0# (1 code)
- https://contactcentre.nibss-plc.com.ng/support/solutions/articles/47001264058-what-if-i-don-t-have-a-bank-verification-number-bvn-
- `*565*1#` validation is secondary-only — excluded.

### Emergency & public lines — 112 / 122 / 4632 (3 codes)
- https://nema.gov.ng/ncc-has-provided-112-as-national-emergency-number-ogar/
- https://frsc.gov.ng/commands/national-headquarters/
- https://punchng.com/inec-begins-nationwide-continuous-voter-registration-today/
- No FRSC/CAC/EFCC/INEC USSD codes exist that could be verified — CAC is
  portal-only (https://icrp.cac.gov.ng/), EFCC is Eagle Eye/hotline, INEC
  voter checks are via the CVR portal. Circulating claims (e.g. INEC `*384#`)
  are unverified and excluded.

### FCT-IRS — TIN retrieval *7737*22# (1 code)
- https://fctirs.gov.ng/faq/
- FCT (Abuja) scope only; not presented as a nationwide FIRS code.
