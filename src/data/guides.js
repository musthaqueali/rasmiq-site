/* Pages that answer one buying question each. Every fact here must also be true on /pos. */
export const POS_FAQ = [
  ['How much does RASMIQ POS cost?', 'Starter is ₹7,999 a year for one counter, Pro is ₹14,999 a year for up to two counters, and Business AI is ₹27,999 a year for up to five. Prices exclude 18% GST. Every plan starts with a 14-day free trial.'],
  ['Does it work without internet?', 'Yes. Billing carries on when the connection drops, and the bills sync when it is back.'],
  ['Can I use it in Malayalam?', 'Yes. The screens are in English and Malayalam.'],
  ['Does it make GST bills and reports?', 'Yes. CGST, SGST and IGST are worked out on every bill. GSTR-1 and HSN reports are ready for your accountant, and Pro adds export for Tally.'],
  ['Which devices and printers can I use?', 'It runs in a browser and on Mac, Windows, Android and iPhone. It prints on 58 mm, 80 mm and A4 paper.'],
  ['Which shops is it not for?', 'Pharmacies that need batch and expiry dates, and shops that track serial numbers or sell gift cards. POS does not cover these yet.'],
];

/* Shown on the home page. The first answers tell people and search engines what the name RASMIQ stands for. */
export const HOME_FAQ = [
  ['What is RASMIQ?', 'RASMIQ is a software company in Vazhakkad, Malappuram, Kerala. We make RASMIQ POS, billing software for shops, and we build websites, Shopify stores, apps and AI automation for other businesses.'],
  ['What is RASMIQ POS?', 'RASMIQ POS is GST billing software for shops and wholesalers. It handles bills, barcodes, stock and accounts in English and Malayalam, and keeps working without internet. It costs from ₹7,999 a year before GST, with a 14-day free trial.'],
  ['Which other products does RASMIQ make?', 'RASMIQ Dine for restaurants, RASMIQ Stay for hotels and RASMIQ Health for clinics and hospitals. All three are in development and not on sale yet.'],
  ['How do I contact RASMIQ?', 'Call or send a WhatsApp message on +91 70123 18459, or write to support@rasmiq.com. We are open every day from 9:30 am to 6:30 pm.'],
];

export const GUIDES = [
  {
    path: '/pos/clothing-shop-billing-software', crumb: 'Clothing shops',
    meta: ['Billing software for textile and clothing shops | RASMIQ POS', 'Bill by size and colour, print barcode labels, take exchanges and get GST reports. From ₹7,999 a year, with a 14-day free trial.'],
    h1: 'Billing software for clothing shops',
    answer: 'RASMIQ POS is billing software for textile, readymade and footwear shops in India. It keeps stock by size and colour, prints barcode labels, handles exchanges against the original bill and prepares GST reports. It works without internet. Plans start at ₹7,999 a year for one counter, with a 14-day free trial.',
    parts: [
      ['What a clothing shop needs from billing', null, ['Stock for every size and colour, so you know that the blue shirt is left only in XL', 'Barcode labels you can print in the shop', 'Exchanges and returns tied to the original bill', 'A bill on hold while the customer goes to try another size', 'Offers such as buy one, get one', 'Staff commission on sales']],
      ['What to check before you buy any software', 'Ask for a trial and use your own products. These five tests show most problems in an hour.', ['Add one product with three sizes and two colours. Count the steps.', 'Switch off the internet and make a bill.', 'Exchange one item from yesterday’s bill and check the stock.', 'Print a label and scan it.', 'Open the GST report and show it to your accountant.']],
      ['Moving from a book or an older system', 'Product lists can be uploaded from Excel. With the Complete setup plan we do this for you, connect the printers and scanners, and train your staff.'],
    ],
    faq: [['Which plan suits a shop with one counter?', 'Starter, at ₹7,999 a year, covers billing, returns, barcode labels, stock and GST reports. Choose Pro if you want offers, loyalty points, staff commission or full accounts.'], ['Can I sell the same stock on my website?', 'Yes. POS connects to Shopify and WooCommerce with shared stock, so the last piece cannot be sold twice.'], ['Can the owner see sales from home?', 'Yes. The owner can follow live sales on a phone.']],
  },
  {
    path: '/pos/billing-software-kerala', crumb: 'Kerala',
    meta: ['Billing software in Kerala, in Malayalam too | RASMIQ POS', 'Shop billing software made in Malappuram. Malayalam and English screens, GST reports, works offline. From ₹7,999 a year.'],
    h1: 'Billing software for shops in Kerala',
    answer: 'RASMIQ POS is shop billing software made in Vazhakkad, Malappuram. The screens are in Malayalam and English, billing continues when the internet is down, and GST is worked out on every bill. It suits clothing, footwear, gift and general stores. Plans start at ₹7,999 a year, with a 14-day free trial.',
    parts: [
      ['Made for shops here', null, ['Malayalam and English on the same system, so each person uses what they read best', 'Billing that carries on through a broken connection', 'UPI QR code with the exact amount of the bill', 'Credit sales added to the customer’s account, with payment reminders on WhatsApp', 'GSTR-1 and HSN reports for your accountant']],
      ['Setup and training', 'You can start the trial yourself in a browser. If you want it done for you, the Complete setup plan is ₹65,000 once. It includes installation, printers, scanners, product import and staff training for up to five counters.'],
      ['Talk to the people who make it', 'We are in Vazhakkad, between Kozhikode and Malappuram. Call or send a WhatsApp message on +91 70123 18459 and we will show you the software with items from your shop.'],
    ],
    faq: [['What is the price of billing software from RASMIQ?', 'Starter is ₹7,999 a year, Pro is ₹14,999 and Business AI is ₹27,999, before 18% GST.'], ['Do you support wholesale?', 'Yes. Supplier bills, credit sales, ledgers and A4 invoices are included for wholesale shops. Full accounts are in the Pro plan.'], ['Is there software for restaurants or hotels?', 'RASMIQ Dine for restaurants, RASMIQ Stay for hotels and RASMIQ Health for clinics are in development. You can register interest on their pages.']],
  },
  {
    path: '/pos/shopify-and-shop-billing', crumb: 'Shopify',
    meta: ['One stock for your shop and Shopify store | RASMIQ POS', 'Connect shop billing with Shopify or WooCommerce so stock stays the same at the counter and online. How it works and what to check.'],
    h1: 'One stock for your shop and your Shopify store',
    answer: 'If you sell at a counter and on Shopify, both need to read the same stock. RASMIQ POS connects to Shopify and WooCommerce. A sale in either place reduces one shared count, and website orders appear beside shop sales. This stops you from selling the last piece twice.',
    parts: [
      ['What goes wrong with two separate lists', null, ['An item sells in the shop but still shows as available online', 'Someone updates the website by hand each evening, and misses a day', 'Website sales are typed again for GST', 'Nobody can say what the business sold today']],
      ['How to join them', 'The order matters. Clean the list first, then connect.', ['Give every size and colour its own code, and use the same code in both places', 'Count the stock once and enter that number in POS', 'Connect the store and test with one product', 'Place a test order online and check the count at the counter', 'Add the remaining products']],
      ['If you don’t have an online store yet', 'We also design and build Shopify stores, with Indian payment methods and bills that carry your brand. Our footwear client Bosecage is one of them.'],
    ],
    faq: [['Does this work with WooCommerce?', 'Yes. POS connects to both Shopify and WooCommerce.'], ['Can POS book couriers for online orders?', 'Yes. You can book a courier and print shipping labels.'], ['Can AI help run the store as well?', 'Yes, for work such as order messages, returns and product listings. Our AI examples show how each one would run.']],
  },
  {
    path: '/pos/gst-billing-software', crumb: 'GST billing',
    meta: ['GST billing software with barcode and stock | RASMIQ POS', 'Make GST bills, scan barcodes and get GSTR-1 and HSN reports for your accountant. Works offline. From ₹7,999 a year, with a free trial.'],
    h1: 'GST billing software for shops',
    answer: 'RASMIQ POS works out CGST, SGST and IGST on every bill and prepares GSTR-1 and HSN reports for your accountant. You scan a barcode, take payment and print. Stock and accounts update from the same bill. Plans start at ₹7,999 a year, with a 14-day free trial.',
    parts: [
      ['From the bill to the GST return', null, ['Each product carries its GST rate, so the cashier does not work out tax', 'CGST and SGST, or IGST for another state, are separated on the bill', 'GSTR-1 and HSN reports are ready for your accountant', 'Every edit and cancelled bill is recorded', 'The Pro plan adds full accounts and export for Tally']],
      ['Barcodes and printing', 'Use the barcode already on the product, or print your own labels. You can also type two letters to find an item.', ['Bills on 58 mm and 80 mm rolls', 'A4 invoices for business customers', 'Weighing scale and customer display support']],
      ['What to have ready before you start', null, ['Your GSTIN and shop address', 'A product list in Excel, with prices and GST rates', 'The HSN codes your accountant uses', 'The stock count for each item']],
    ],
    faq: [['Does RASMIQ POS file my GST return?', 'No. It prepares the GSTR-1 and HSN reports. You or your accountant check them and file the return.'], ['Does it work with Tally?', 'Yes. The Pro and Business AI plans can export for Tally.'], ['Can I make GST bills without internet?', 'Yes. Billing carries on, and the bills sync when the connection is back.']],
  },
  {
    path: '/pos/footwear-shop-billing-software', crumb: 'Footwear shops',
    meta: ['Footwear shop billing software with size stock | RASMIQ POS', 'Keep stock for every shoe size and colour, print labels and handle exchanges. From ₹7,999 a year, with a 14-day free trial.'],
    h1: 'Billing software for footwear shops',
    answer: 'RASMIQ POS keeps a separate count for every size and colour of a shoe, so staff can check size 8 in brown without opening boxes. It prints barcode labels, handles size exchanges and can share stock with your online store. Plans start at ₹7,999 a year, with a 14-day free trial.',
    parts: [
      ['Problems it solves in a shoe shop', null, ['One model in many sizes, each with its own count', 'Size exchanges tied to the original bill, with stock corrected both ways', 'A photo beside each product, so new staff pick the right model', 'Reminders when a size is running low', 'Discounts watched, with alerts when one looks unusual']],
      ['Setting up your sizes', 'Start with your fastest models and add the rest over a week.', ['Add the model once, with its photo, price and GST rate', 'Add its sizes and colours', 'Count the boxes and enter the stock', 'Print a label for each box', 'Scan one box at the counter to test']],
      ['We know footwear', 'Our client Bosecage sells leather boots online. We built its store and app, and sorted every product photo by its code.', [['See the Bosecage project', '/projects/bosecage']]],
    ],
    faq: [['Can I sell the same pairs online?', 'Yes. POS connects to Shopify and WooCommerce with shared stock, so the last pair cannot be sold twice.'], ['Can I pay staff commission?', 'Yes. Staff commission is part of the Pro plan at ₹14,999 a year.'], ['Can I upload my product list?', 'Yes. Products can be uploaded from Excel.']],
  },
  {
    path: '/pos/wholesale-billing-software', crumb: 'Wholesale',
    meta: ['Wholesale billing software with credit ledger | RASMIQ POS', 'A4 GST invoices, credit sales, customer and supplier dues, and WhatsApp reminders for wholesale shops. Plans from ₹7,999 a year.'],
    h1: 'Billing software for wholesale shops',
    answer: 'RASMIQ POS helps wholesalers bill on credit and see who owes what. It prints A4 GST invoices, keeps customer and supplier dues, and can send payment reminders on WhatsApp. Full ledgers and accounts are in the Pro plan, at ₹14,999 a year before GST.',
    parts: [
      ['What a wholesale counter needs', null, ['Credit sales added to the customer’s account', 'Payment reminders on WhatsApp', 'Supplier bills and dues', 'A4 invoices with GST and HSN', 'Ledgers, day book and cash book', 'Retail and wholesale customers on the same system']],
      ['Keeping credit under control', 'Most credit problems are found late. A short routine each week helps.', ['Look at the list of unpaid bills every Monday', 'Send reminders before the due date, not after it', 'Agree a limit with each customer', 'Match your supplier dues with what you expect to collect']],
      ['When you need something of your own', 'Some distributors work with rules that no ready software has. We built a credit and collections dashboard for a cement dealer with a monthly supplier cutoff.', [['See the MT Traders project', '/projects/mt-traders']]],
    ],
    faq: [['Which plan suits wholesale?', 'Pro, at ₹14,999 a year before GST, because it includes full accounts and Tally export.'], ['Are WhatsApp reminders included?', 'The feature is in the software. WhatsApp message charges are billed separately.'], ['Can it track batch and expiry dates?', 'Not yet. Medicine distributors need software that does.']],
  },
  {
    path: '/pos/malayalam', crumb: 'മലയാളം', lang: 'ml',
    meta: ['കടകൾക്കുള്ള ബില്ലിംഗ് സോഫ്റ്റ്‌വെയർ മലയാളത്തിൽ | RASMIQ POS', 'ബില്ല്, സ്റ്റോക്ക്, GST, കണക്കുകൾ എന്നിവ ഒരിടത്ത്. ഇന്റർനെറ്റ് ഇല്ലെങ്കിലും ബില്ലടിക്കാം. വർഷം ₹7,999 മുതൽ.'],
    h1: 'കടകൾക്കുള്ള ബില്ലിംഗ് സോഫ്റ്റ്‌വെയർ',
    answer: 'RASMIQ POS കടകൾക്കുള്ള ബില്ലിംഗ് സോഫ്റ്റ്‌വെയറാണ്. ബില്ല്, സ്റ്റോക്ക്, GST, കണക്കുകൾ എന്നിവ ഒരിടത്ത് ചെയ്യാം. ഇന്റർനെറ്റ് ഇല്ലെങ്കിലും ബില്ലടിക്കാം. മലയാളത്തിലും ഇംഗ്ലീഷിലും ഉപയോഗിക്കാം. വില വർഷം ₹7,999 മുതൽ. 14 ദിവസം സൗജന്യമായി ഉപയോഗിച്ചു നോക്കാം.',
    parts: [
      ['എന്തെല്ലാം ചെയ്യാം', null, ['ബാർകോഡ് സ്കാൻ ചെയ്ത് ബില്ലടിക്കാം', 'സൈസും നിറവും അനുസരിച്ച് സ്റ്റോക്ക് സൂക്ഷിക്കാം', 'പഴയ ബില്ല് നോക്കി സാധനം മാറ്റിക്കൊടുക്കാം', 'UPI, കാഷ്, കാർഡ് എന്നിവ സ്വീകരിക്കാം', 'GST റിപ്പോർട്ട് അക്കൗണ്ടന്റിന് നൽകാം', 'കടയിലെ വിൽപ്പന ഫോണിൽ കാണാം']],
      ['വില', 'എല്ലാ വിലയ്ക്കും 18% GST പുറമേ.', ['Starter: വർഷം ₹7,999, ഒരു കൗണ്ടർ', 'Pro: വർഷം ₹14,999, രണ്ട് കൗണ്ടർ വരെ', 'Business AI: വർഷം ₹27,999, അഞ്ച് കൗണ്ടർ വരെ']],
      ['ഞങ്ങളെ വിളിക്കാം', 'മലപ്പുറം ജില്ലയിലെ വാഴക്കാടാണ് ഞങ്ങളുടെ സ്ഥലം. +91 70123 18459 എന്ന നമ്പറിൽ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യാം.'],
    ],
    faq: [['ഇന്റർനെറ്റ് ഇല്ലെങ്കിൽ പ്രവർത്തിക്കുമോ?', 'പ്രവർത്തിക്കും. ഇന്റർനെറ്റ് തിരികെ വരുമ്പോൾ ബില്ലുകൾ തനിയെ sync ആകും.'], ['മൊബൈലിൽ ഉപയോഗിക്കാമോ?', 'ഉപയോഗിക്കാം. Android, iPhone, Windows, Mac എന്നിവയിലും ബ്രൗസറിലും പ്രവർത്തിക്കും.']],
  },
  {
    path: '/malappuram', crumb: 'Malappuram', company: true,
    meta: ['Software and website company in Malappuram, Kerala | RASMIQ', 'RASMIQ in Vazhakkad, Malappuram makes billing software, websites, Shopify stores, apps and AI automation for businesses in Kerala.'],
    h1: 'Software and website company in Malappuram',
    answer: 'RASMIQ is a software company in Vazhakkad, Malappuram, Kerala. We make RASMIQ POS, billing software for shops, and we build company websites, Shopify stores, apps, internal systems and AI automation for clients. We work with businesses in Malappuram, Kozhikode and the rest of Kerala, and with clients abroad.',
    parts: [
      ['What we do', null, [['Billing software for shops', '/pos'], ['Company websites', '/services#websites'], ['Shopify and other online stores', '/services#stores'], ['Web, mobile and desktop apps', '/services#apps'], ['Internal business systems', '/services#systems'], ['AI and automation', '/services#ai'], ['Logo, brand and campaign design in English, Malayalam and Arabic', '/services#brand']]],
      ['Work you can look at', null, [['Bosecage, an online footwear store', '/projects/bosecage'], ['MT Traders, a credit and collections system for a cement distributor', '/projects/mt-traders'], ['Leeblu International, a website for an exporter', '/projects/leeblu'], ['FitBowl, a meal subscription service', '/projects/fitbowl']]],
      ['How to start', 'Call or send a WhatsApp message on +91 70123 18459 and tell us how things work today. We reply within 24 hours. You get the scope, price and dates in writing before anything starts.'],
    ],
    faq: [['How much does a website cost?', 'It depends on the pages, the writing and whether you sell online, so we quote after a talk. The quote is in writing and comes before any work starts.'], ['Do you take clients outside Kerala?', 'Yes. Projects run online, with working previews you can comment on.'], ['Can you fix a website someone else made?', 'Yes. We rebuild old websites even when the original files are lost.']],
  },
  {
    path: '/website-design-kerala', crumb: 'Website design', company: true,
    meta: ['Website design company in Kerala, for business | RASMIQ', 'RASMIQ in Malappuram designs and builds company websites that work on phones and can be found on Google. Written quote before work starts.'],
    h1: 'Website design for businesses in Kerala',
    answer: 'RASMIQ designs and builds company websites from Vazhakkad, Malappuram. We plan the pages, help with the writing, design for phone and desktop, and set the site up for search. Old websites can be rebuilt even when the original files are lost. You get the scope, price and dates in writing first.',
    parts: [
      ['What is included', null, ['Page planning and writing', 'Design for phone and desktop', 'Search setup, so Google can read each page', 'Redirects from your old addresses', 'Editing access for your team', 'English, Malayalam and Arabic lettering']],
      ['What to have ready', 'You do not need everything on the first day. These save the most time.', ['Your logo and any brand colours', 'Photos of your shop, work or products', 'The questions customers ask most often', 'Who owns your domain name, and its login', 'Two websites you like, and why']],
      ['Websites we have worked on', null, [['Leeblu International, a fibre exporter’s site rebuilt without its files', '/projects/leeblu'], ['FitBowl, a meal subscription site', '/projects/fitbowl'], ['Bosecage, an online footwear store', '/projects/bosecage']]],
    ],
    faq: [['How much does a website cost in Kerala?', 'Prices differ with the number of pages, the writing and whether you sell online. We quote in writing after a talk, before any work starts.'], ['Will my website come first on Google?', 'Nobody can promise that. We make every page readable for Google, give it clear titles and set up Search Console. Ranking then depends on competition, reviews and links from other sites.'], ['Who owns the website afterwards?', 'You do. We hand over the files, the accounts and a short guide for your team.']],
  },
  {
    path: '/shopify-development-kerala', crumb: 'Shopify development', company: true,
    meta: ['Shopify developers in Kerala for online stores | RASMIQ', 'Shopify store design, product catalogue, UPI and card checkout, and order automation by RASMIQ in Malappuram, Kerala.'],
    h1: 'Shopify development in Kerala',
    answer: 'RASMIQ designs and builds Shopify stores from Malappuram, Kerala. We set up the theme, clean the product catalogue, connect Razorpay, UPI and card payments, and make invoices that carry your brand. If you also have a shop, we can connect its billing so both sell from one stock.',
    parts: [
      ['What we do on Shopify', null, ['Theme design and build', 'Product photos sorted and lists prepared for import', 'Razorpay, UPI and card checkout', 'Branded invoices', 'Shopify Flow for repeated order work', 'A shopping app that matches the store']],
      ['Before you open the store', 'These decide how many visitors can actually order.', ['Every product has a clear photo, size and price', 'Delivery cost and time are shown before checkout', 'Return rules are written in plain words', 'A test order has been placed from a phone', 'Stock matches what is on the shelf']],
      ['Read more', null, [['Bosecage, a footwear store and app on Shopify', '/projects/bosecage'], ['One stock for your shop and Shopify', '/pos/shopify-and-shop-billing'], ['How Shopify can run its own morning routine', '/ai/shopify-daily-routine'], ['How to win back abandoned carts', '/ai/abandoned-carts'], ['How to reduce cash-on-delivery returns', '/ai/cash-on-delivery-returns']]],
    ],
    faq: [['Can you improve a store I already have?', 'Yes. We review the store first, then fix speed, search, layout and catalogue problems.'], ['Does Shopify charge separately?', 'Yes. Shopify’s own plan and payment charges are paid to Shopify and the payment company, not to us.'], ['Can you connect Shopify with my shop billing?', 'Yes. RASMIQ POS connects with Shopify and shares one stock count.']],
  },
  {
    path: '/ai-automation-kerala', crumb: 'AI automation', company: true,
    meta: ['AI automation company in Kerala for business | RASMIQ', 'RASMIQ in Malappuram sets up AI for order messages, reminders, reports and product lists. Start with one task. People stay in charge.'],
    h1: 'AI automation for businesses in Kerala',
    answer: 'RASMIQ sets up AI and automation for repeated work, such as replying to order messages, sending payment reminders and making reports. We start with one task, test it on your real work and keep a person in charge of decisions. We are based in Vazhakkad, Malappuram.',
    parts: [
      ['Work that suits AI', null, ['Replies to common order messages', 'Payment and renewal reminders', 'Invoices and reports made from live data', 'Product photos and lists sorted in bulk']],
      ['How to choose the first task', 'A good first task is small, frequent and easy to check.', ['It happens every day', 'Someone spends at least half an hour on it', 'You can tell quickly whether the result is right', 'A mistake can be corrected before it reaches a customer']],
      ['Worked examples', 'Each example has a sum you can do with your own numbers. They show what can be built, not client results.', [['Shops: a reorder list every Monday', '/ai/shop-reorder-list'], ['Restaurants: how much to cook for Friday', '/ai/restaurant-prep-plan'], ['Hotels: booking messages at night', '/ai/hotel-night-messages'], ['Clinics: fewer missed appointments', '/ai/clinic-missed-appointments'], ['Online stores: product listings', '/ai/product-listings']]],
    ],
    faq: [['Do I need new software to use AI?', 'Not always. We first look at connecting the tools you already use, such as Shopify, WhatsApp Business, Tally or Zoho.'], ['Will AI reply to customers without anyone checking?', 'Only for the questions you approve. Anything else goes to a person.'], ['Does RASMIQ POS have AI?', 'Yes. The Business AI plan includes Ask AI, where the owner types a question about the business and gets an answer.']],
  },
];
export const getGuide = (path) => GUIDES.find((g) => g.path === path);
