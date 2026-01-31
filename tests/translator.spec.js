import { test, expect } from '@playwright/test';

/* =================================================
   POSITIVE FUNCTIONAL TEST CASES (24)
================================================= */

test('Pos_Fun_0001 – Convert a polite greeting question', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'suba dhavasak! adha dhavasa oyaata kohomadha?');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('සුබ දවසක්! අද දවස ඔයාට කොහොමද?');
});

test('Pos_Fun_0002 – Convert a simple daily activity sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'adha dhavalta mama panthi yanavaa .');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('අද දවල්ට මම පන්ති යනවා.');
});

test('Pos_Fun_0003 – Convert a simple expression of feeling', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'adha mata harima mahansiyi.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('අද මට හරිම මහන්සියි.');
});

test('Pos_Fun_0004 – Convert a compound sentence with reason', async ({ page }) => {
  await page.goto('/');
  await page.fill(
    '#inputText',
    'mama adha havas velaa oyaalage gedhara enna hitiyee eeth hadhissi vaedak nisaa edhdhi tikak parakku vevii.'
  );
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('මම අද හවස් වෙලා ඔයාලගෙ ගෙදර එන්න හිටියේ ඒත් හදිස්සි වැඩක් නිසා එද්දි ටිකක් පරක්කු වෙවී.');
});

test('Pos_Fun_0005 – Convert a complex conditional sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'oyaa ikmanata aavoth apita velaavata ethanata yaaganna puluvan.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('ඔයා ඉක්මනට ආවොත් අපිට වෙලාවට එතනට යාගන්න පුලුවන්.');
});

test('Pos_Fun_0006 – Convert an imperative command', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mee vaedee ikmanata ivara karanna.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('මේ වැඩේ ඉක්මනට ඉවර කරන්න.');
});

test('Pos_Fun_0007 – Convert a polite request', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'oyaata puluvannam mata vathura viidhuruvak genath dhenavadha?');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('ඔයාට පුලුවන්නම් මට වතුර වීදුරුවක් ගෙනත් දෙනවද?');
});

test('Pos_Fun_0008 – Convert complex mixed-language sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'Lamayi godak hitiyoth meeting eka teams eken karanna puLuvan');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('ළමයි ගොඩක් හිටියොත් meeting එක teams එකෙන් කරන්න පුළුවන්');
});

test('Pos_Fun_0010 – Convert past tense sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'api iiye match ekak balala aavaa.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('අපි ඊයෙ match එකක් බලල ආවා.');
});

test('Pos_Fun_0011 – Convert sentence with place and English word', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'navin lecture ekata enna late unaa traffic nisaa.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('නවින් lecture එකට එන්න late උනා traffic නිසා.');
});

test('Pos_Fun_0012 – Convert interrogative sentence with punctuation', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'oyaata adha kalin gedhara enna puluvandha?');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('ඔයාට අද කලින් ගෙදර එන්න පුලුවන්ද?');
});

test('Pos_Fun_0013 – Repeated word emphasis', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'patta patta');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('පට්ට පට්ට');
});

test('Pos_Fun_0014 – Sentence with currency and English words', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'class fees gevanna mt Rs.5000 k dhenna.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toContainText('Rs.5000');
});

test('Pos_Fun_0015 – Sentence with units of measurement', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mata maaLu 1kg k dhenna.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toContainText('1kg');
});

test('Pos_Fun_0016 – Multi-line input sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill(
    '#inputText',
    'mama heta shopping yanavaa.\noyaatath aavahaeki maath ekka yanna kaemathinam.\nenavadha?'
  );
  await page.click('#convertBtn');
  await expect(page.locator('#outputText')).toContainText('shopping');
});

test('Pos_Fun_0017 – Sentence with extra spacing', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'oyaa      bath    kaeevadha?');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('ඔයා      බත්    කෑවද?');
});

test('Pos_Fun_0018 – Slang and colloquial phrasing', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'ela kiri ban ! supiri !!! maru!!');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('එල කිරි බන් ! සුපිරි !!! මරු!!');
});

test('Pos_Fun_0019 – English abbreviation (NIC)', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'magee NIC eka naethiunaa.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('මගේ NIC එක නැතිඋනා.');
});

test('Pos_Fun_0020 – English abbreviation (USB)', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'USB cable eka dhenna.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('USB cable එක දෙන්න.');
});

test('Pos_Fun_0021 – Informal phrasing', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'ado ooka aran varen.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('ado ඕක අරන් වරෙන්.');
});

test('Pos_Fun_0022 – Polite apology sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'samaavenna magee athin vaeraedhdhak unaanam.');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('සමාවෙන්න මගේ අතින් වැරැද්දක් උනානම්.');
});

test('Pos_Fun_0023 – Day-to-day expression', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mata thibahayi');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('මට තිබහයි');
});

test('Pos_Fun_0024 – Multi-word expression', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'hariyata hari');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('හරියට හරි');
});

/* =================================================
   NEGATIVE FUNCTIONAL TEST CASES (10)
================================================= */

test('Neg_Fun_0001 – Tense mismatch with future time', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mama heta class giyaa');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('මම හෙට class ගියා');
});

test('Neg_Fun_0002 – Joined words without spacing', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'eyaatayannapuluvandha');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('එයාටයන්නපුලුවන්ද');
});

test('Neg_Fun_0003 – Mixed English words not converted', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'auction eka cancel venne tomorrow');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('auction එක cancel වෙන්නෙ tomorrow');
});

test('Neg_Fun_0004 – Repeated mixed-language words', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'school school school school yanavaa');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('school school school school යනවා');
});

test('Neg_Fun_0005 – Unsupported emoji input', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'adha mama class eke innee😁😁');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toContainText('😁');
});

test('Neg_Fun_0006 – Incomplete sentence', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'adha class');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('අද class');
});

test('Neg_Fun_0007 – Random character insertion', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mama adha pa$thiyee inne');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText')).toBeVisible();
});

test('Neg_Fun_0008 – Mixed slang and symbols', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mama adha pa$thiyee inne');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText')).toBeVisible();
});

test('Neg_Fun_0009 – Random English insertion', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mama adha pa$thiyee inne');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText')).toBeVisible();
});

test('Neg_Fun_0010 – Sentence with only numbers', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', '41685485');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText'))
    .toHaveText('41685485');
});

/* =================================================
   UI TEST CASES (2)
================================================= */

test('Neg_UI_001 – Multiple rapid clicks handling', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'mama adha kadee inne');
  await page.click('#convertBtn');
  await page.click('#convertBtn');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText')).toBeVisible();
});

test('Pos_UI_001 – Translate button triggers output display', async ({ page }) => {
  await page.goto('/');
  await page.fill('#inputText', 'kohomadha saepa dhuk');
  await page.click('#convertBtn');
  await expect(page.locator('#outputText')).toBeVisible();
});