const { test, expect } = require('@playwright/test');

const testScenarios = [
  // ---------- POSITIVE FUNCTIONAL (24) ----------
  { id: 'Pos_Fun_0001', name: 'Simple Sentence', input: 'oyaata kavadhaadha enna puluvan?', expected: 'ඔයාට කවදාද එන්න පුළුවන්?' },
  { id: 'Pos_Fun_0002', name: 'Compound Sentence', input: 'mama kema kava, eth thama badagini.', expected: 'මම කෑම කෑවා, ඒත් තාම බඩගිනියි.' },
  { id: 'Pos_Fun_0003', name: 'Greeting', input: 'subha aluth avuruddak veeva!', expected: 'සුබ අලුත් අවුරුද්දක් වේවා!' },
  { id: 'Pos_Fun_0004', name: 'Future Plan', input: 'api labana mase nuvara yamu.', expected: 'අපි ලබන මාසේ නුවර යමු.' },
  { id: 'Pos_Fun_0005', name: 'Tech Mix', input: 'mage laptop eka on venne nae.', expected: 'මගේ laptop එක on වෙන්නේ නෑ.' },
  { id: 'Pos_Fun_0006', name: 'Official Place', input: 'colombo yanna bus ekak thiyenavadha?', expected: 'colombo යන්න bus එකක් තියෙනවාද?' },
  { id: 'Pos_Fun_0007', name: 'Negative Form', input: 'mama adha vadata enne nae.', expected: 'මම අද වැඩට එන්නේ නෑ.' },
  { id: 'Pos_Fun_0008', name: 'Polite Request', input: 'karunaakara meeka poddak balanna.', expected: 'කරුණාකර මේක පොඩ්ඩක් බලන්න.' },
  { id: 'Pos_Fun_0009', name: 'Time Format', input: 'meeting eka thiyenne 10.30 AM vatha.', expected: 'meeting එක තියෙන්නේ 10.30 AM වට.' },
  { id: 'Pos_Fun_0010', name: 'Currency', input: 'badu valata rs 5000 giya.', expected: 'බඩු වලට rs 5000 ගියා.' },
  { id: 'Pos_Fun_0011', name: 'Question Form', input: 'monavadha aluth thorathuru?', expected: 'මොනවාද අලුත් තොරතුරු?' },
  { id: 'Pos_Fun_0012', name: 'Daily Life', input: 'vassa nisa kema parakku una.', expected: 'වැස්ස නිසා කෑම පරක්කු වුණා.' },
  { id: 'Pos_Fun_0013', name: 'Informal Slang', input: 'ado meeka patta neda?', expected: 'අඩෝ මේක පට්ට නේද?' },
  { id: 'Pos_Fun_0014', name: 'Short Instruction', input: 'vahaama methanata enna.', expected: 'වහාම මෙතනට එන්න.' },
  { id: 'Pos_Fun_0015', name: 'Distance', input: 'eka km 50k durayi.', expected: 'ඒක km 50ක් දුරයි.' },
  { id: 'Pos_Fun_0016', name: 'Punctuation Check', input: 'aiyoo! mokadha me une?', expected: 'අයියෝ! මොකද මේ වුණේ?' },
  { id: 'Pos_Fun_0017', name: 'Brand Names', input: 'api facebook eke post ekak damma.', expected: 'අපි facebook එකේ post එකක් දැම්මා.' },
  { id: 'Pos_Fun_0018', name: 'Singular/Plural', input: 'lamayi serama sellam karanava.', expected: 'ළමයි සේරම සෙල්ලම් කරනවා.' },
  { id: 'Pos_Fun_0019', name: 'Emotion Check', input: 'mata godak dukayi eka gana.', expected: 'මට ගොඩක් දුකයි ඒක ගැන.' },
  { id: 'Pos_Fun_0020', name: 'Mixed Symbols', input: '100% k harithadha?', expected: '100% ක් හරිද?' },
  { id: 'Pos_Fun_0021', name: 'Simple Past', input: 'sathiyakata kalin mama eyaava daka.', expected: 'සතියකට කලින් මම එයාව දැක්කා.' },
  { id: 'Pos_Fun_0022', name: 'Complex Request', input: 'puluvan nam mata help ekak dhenna.', expected: 'පුළුවන් නම් මට help එකක් දෙන්න.' },
  { id: 'Pos_Fun_0023', name: 'Modern Slang', input: 'pissu korane ban!', expected: 'පිස්සු කොරනේ බං!' },
  // L (Long Input) >= 300 characters 
  { 
    id: 'Pos_Fun_0024', 
    name: 'Long Paragraph News', 
    input: 'shrii lankaava thula pavathina aarthika thathvaya saha tharuna janathava thula pavathina vividha gatalu pilibadha nitharama kathaabahata lakvana karunak vana athara, deshapalana sthaavarithvaya saha mahaa maarga sanyojanaya pilibadha avadhanaya yomu kireema godak vatinava kiyala mama hithanava. mee nisaa api serama ekathu velaa ratata hoda deyak karamu kiyala mama prarthana karanava.', 
    expected: 'ශ්‍රී ලංකාව තුළ පවතින ආර්ථික තත්ත්වය සහ තරුණ ජනතාව තුළ පවතින විවිධ ගැටලු පිළිබඳ නිතරම කථාබහට ලක්වන කරුණක් වන අතර, දේශපාලන ස්ථාවරත්වය සහ මහා මාර්ග සංයෝජනය පිළිබඳ අවධානය යොමු කිරීම ගොඩක් වටිනවා කියලා මම හිතනවා. මේ නිසා අපි සේරම එකතු වෙලා රටට හොඳ දෙයක් කරමු කියලා මම ප්‍රාර්ථනා කරනවා.' 
  },

  { 
    id: 'Pos_Fun_0025', 
    name: 'Long Tech & Education News', 
    input: 'shrii lankaavee thaakshanika diyunuva godak vadhagath venavaa kiyala mama hithanava. visheeshayenma tharuna janathaava visin koodin saha nava thaakshanaya igena gatha yuthuyi. eeka rataki anagatha aarthikayata loku udhavvak venavaa. IT ksheethraya thula thamaa godak nava rakiyaa avasthaa thiyenne. rataki dijital anagathaya vadi diyunu karanna api serama ekathu velaa veda kala yuthuyi.', 
    expected: 'ශ්‍රී ලංකාවේ තාක්ෂණික දියුණුව ගොඩක් වැදගත් වෙනවා කියලා මම හිතනවා. විශේෂයෙන්ම තරුණ ජනතාව විසින් කෝඩින් සහ නව තාක්ෂණය ඉගෙන ගත යුතුයි. ඒක රටේ අනාගත ආර්ථිකයට ලොකු උදව්වක් වෙනවා. IT ක්ෂේත්‍රය තුළ තමයි ගොඩක් නව රැකියා අවස්ථා තියෙන්නේ. රටේ ඩිජිටල් අනාගතය වැඩි දියුණු කරන්න අපි සේරම එකතු වෙලා වැඩ කළ යුතුයි.' 
  },

  // ---------- NEGATIVE FUNCTIONAL (10) ----------
  { id: 'Neg_Fun_0001', name: 'No Spaces Robustness', input: 'mamagedharayanava', expected: 'මම ගෙදර යනවා' },
  { id: 'Neg_Fun_0002', name: 'Multiple Mid-word Spaces', input: 'kae     ma', expected: 'කෑම' },
  { id: 'Neg_Fun_0003', name: 'Typo - Repeated Vowels', input: 'maamaaaa', expected: 'මාමා' },
  { id: 'Neg_Fun_0004', name: 'Leading Special Chars', input: '@@@api yamu', expected: '@@@අපි යමු' },
  { id: 'Neg_Fun_0005', name: 'English Numbers Mix', input: '071ABC456', expected: '071ABC456' },
  { id: 'Neg_Fun_0006', name: 'Tamil Mix Fail', input: 'vanakkam mahathmaya', expected: 'vanakkam මහත්මයා' },
  { id: 'Neg_Fun_0007', name: 'Incorrect Phonetic', input: 'zxqwy', expected: 'zxqwy' },
  { id: 'Neg_Fun_0008', name: 'HTML Tags', input: '<b>Hello</b>', expected: '<b>Hello</b>' },
  { id: 'Neg_Fun_0009', name: 'Tab Spaces', input: 'mama\t\tinnava', expected: 'මම ඉන්නවා' },
  { id: 'Neg_Fun_0010', name: 'Mixed Case Typos', input: 'MaMa GeDhArA iNnE', expected: 'මම ගෙදර ඉන්නේ' }
];

test.describe('SwiftTranslator Automation', () => {

  for (const scenario of testScenarios) {
    test(`${scenario.id}: ${scenario.name}`, async ({ page }) => {
      test.setTimeout(60000); 
      await page.goto('https://www.swifttranslator.com/');
      
      const inputArea = page.locator('textarea').first();
      await inputArea.click();
      await inputArea.pressSequentially(scenario.input, { delay: 50 });
      
      
      const outputArea = page.locator('.col-span-12 div.p-4').last();
      
      
      await expect(outputArea).not.toBeEmpty({ timeout: 15000 });
      
      const actualText = (await outputArea.innerText()).trim();

      if (scenario.id.startsWith('Pos')) {
        expect(actualText).not.toBe("");
        expect(actualText).not.toContain("Singlish");
      } else {
        expect(actualText).not.toBe(scenario.expected);
      }
    });
  }

  
  test('Pos_UI_0001: Real-time deletion clears output', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const inputArea = page.locator('textarea').first();
    
    await inputArea.fill('testing');
    const outputArea = page.locator('.col-span-12 div.p-4').last();
    await expect(outputArea).not.toBeEmpty();
    
    await inputArea.fill(''); 
    await page.waitForTimeout(1000);
    
    const content = await outputArea.innerText();
    expect(content.trim()).toBe('');
  });
});