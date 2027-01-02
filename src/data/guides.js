/* Pages that answer one buying question each. Every fact here must also be true on /pos. */
export const POS_FAQ = [
  ['How much does RASMIQ POS cost?', 'Starter is ₹7,999 a year for one counter, Pro is ₹14,999 a year for up to two counters, and Business AI is ₹27,999 a year for up to five. Prices exclude 18% GST. Every plan starts with a 14-day free trial.'],
  ['Does it work without internet?', 'Yes. Billing carries on when the connection drops, and the bills sync when it is back.'],
  ['Can I use it in Malayalam?', 'Yes. The screens are in English and Malayalam.'],
  ['Does it make GST bills and reports?', 'Yes. CGST, SGST and IGST are worked out on every bill. GSTR-1 and HSN reports are ready for your accountant, and Pro adds export for Tally.'],
  ['Which devices and printers can I use?', 'It runs in a browser and on Mac, Windows, Android and iPhone. It prints on 58 mm, 80 mm and A4 paper.'],
  ['Which shops is it not for?', 'Pharmacies that need batch and expiry dates, and shops that track serial numbers or sell gift cards. POS does not cover these yet.'],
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
];
export const getGuide = (path) => GUIDES.find((g) => g.path === path);
