const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const {loadTs} = require('../scripts/seo-load-ts.cjs');
const {REGIONS,SERVICE_TOOLS} = loadTs('src/lib/i18n/regions.ts');
const {getActiveLocales} = loadTs('src/lib/i18n/locales.ts');
const {localizedPath,parseLocalizedPath} = loadTs('src/lib/i18n/url-strategy.ts');
const {getHreflangLanguagesMap} = loadTs('src/lib/i18n/hreflang.ts');
const {getIndexEntries} = loadTs('src/lib/seo/index-inventory.ts');
test('five service clusters retain 26 language URLs and add exactly five country-language URLs', () => {
  const inventory = getIndexEntries();
  for(const slug of SERVICE_TOOLS){
    const path='/'+slug, map=getHreflangLanguagesMap(path);
    assert.equal(Object.keys(map).length,32);assert.equal(map.en,'https://pdfpilot.net'+path);assert.equal(map['x-default'],map.en);
    for(const locale of getActiveLocales())assert.equal(map[locale.code],'https://pdfpilot.net'+localizedPath(path,locale.code));
    for(const region of REGIONS){
      const url=localizedPath(path,region.code),parsed=parseLocalizedPath(url);
      assert.equal(parsed.path,path);assert.equal(parsed.locale,region.language);assert.equal(parsed.region,region.code);
      assert.equal(map[region.code],'https://pdfpilot.net'+url);
      const entries=inventory.filter(e=>e.url===map[region.code]);assert.equal(entries.length,1);assert.deepEqual(entries[0].alternates.languages,map);
    }
  }
});
test('country variants do not invent routes for unrelated tools or homepages',()=>{
  for(const region of REGIONS)for(const path of ['/','/organize-pdf','/privacy'])assert.equal(localizedPath(path,region.code),localizedPath(path,region.language));
  assert.equal(Object.keys(getHreflangLanguagesMap('/organize-pdf')).length,27);
  assert.equal(localizedPath('/merge-pdf','fr'),'\/fr/fusionner-pdf');
  assert.equal(localizedPath('/merge-pdf','ar-SA'),'/ar-sa/damj-pdf');
});
test('every published language has the full reviewed service dictionary with stable placeholders',()=>{
  const keys=[...require('../src/lib/i18n/service-guides/keys.json'),...require('../src/lib/i18n/service-guides/workspace-keys.json')];
  for(const locale of getActiveLocales().filter(l=>l.code!=='en')){
    const words=require('../src/lib/i18n/service-guides/'+locale.code+'.json');
    for(const key of keys){assert.ok(typeof words[key]==='string'&&words[key].trim(),locale.code+': '+key);assert.doesNotMatch(words[key],/ZXQ|QXZ/i);assert.deepEqual((words[key].match(/\{\d+\}/g)||[]).sort(),(key.match(/\{\d+\}/g)||[]).sort());}
  }
});
test('regional notes cover every tool without changing conversion capabilities',()=>{
  const notes=require('../src/lib/i18n/service-guides/regional-notes.json');
  for(const region of REGIONS){assert.deepEqual(Object.keys(notes[region.code]).sort(),[...SERVICE_TOOLS].sort());for(const copy of Object.values(notes[region.code]))assert.ok(copy.length>180);}
});
test('render-time localization covers mobile table labels and preserves behavior and links',()=>{
  const React=require('react');const {localizeGuideTree}=loadTs('src/lib/i18n/service-guide-tree.tsx');const click=()=>{};
  const node=React.createElement('div',{lang:'en'},React.createElement('td',{'data-label':'Where it appears'},'Speaker notes'),React.createElement('a',{href:'/merge-pdf#upload'},'Merge PDF'),React.createElement('button',{onClick:click},'Select'));
  const localized=localizeGuideTree(node,{'Where it appears':'حيث يظهر','Speaker notes':'ملاحظات المتحدث','Merge PDF':'دمج PDF','Select':'اختيار'},'ar-SA');
  assert.equal(localized.props.lang,'ar-SA');assert.equal(localized.props.dir,'rtl');assert.equal(localized.props.children[0].props['data-label'],'حيث يظهر');assert.equal(localized.props.children[1].props.href,'/ar-sa/damj-pdf#upload');assert.equal(localized.props.children[2].props.onClick,click);assert.equal(localizeGuideTree(node,{},'en'),node);
});
