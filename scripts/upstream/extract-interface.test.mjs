import assert from 'node:assert/strict';
import test from 'node:test';
import { compareInterfaces, cssDeclarations, extractInterface, readProperties, renderThemeCss, SOURCE_FILES } from './extract-interface.mjs';

const revision = 'a'.repeat(40);
function fixture() {
  return { ...Object.fromEntries(Object.keys(SOURCE_FILES).map(key => [key, 'unchanged'])),
    messages: 'schedule=Schedule\nsearch=Search\nname=Name\ndemo=Demographic\ncontact=Contact Information\nform=Form Name\nsubject=Subject\ndate=Date\nprovider.appointmentProviderAdminDay.schedView=Schedule\nprovider.appointmentProviderAdminDay.search=<u>S</u>earch\n',
    menu: '<ul id="navlist"><a><fmt:message key="provider.appointmentProviderAdminDay.schedView"/></a><a><fmt:message key="provider.appointmentProviderAdminDay.search"/></a></ul><td id="userSettings">',
    search: '<select><option value="search_name"><fmt:message key="name"/></option></select>',
    demographics: '<div class="leftSection"><div class="demographicSection" id="demographic"><h3><fmt:message key="demo"/></h3></div></div><div class="rightSection"><div class="demographicSection" id="contactInformation"><h3><fmt:message key="contact"/></h3></div></div>',
    globalCss: ':root { --carlos-primary:#337ab7; --carlos-link:#337ab7; --carlos-border:#ddd; --carlos-text:#333; }',
    scheduleCss: 'body { background-color:#486ebd; } .scheduleTime00 { background-color:#3EA4E1; } .scheduleTimeNot00 { background-color:#00A488; }',
    demographicCss: '.MainTableLeftColumn { max-width:155px; } div.demographicSection { border-radius:4px; }',
    eforms: '<thead><th><fmt:message key="form"/></th><th><fmt:message key="subject"/></th><th><fmt:message key="date"/></th></thead>',
  };
}

test('extracts source menus, panel order, fields, colors and source digests deterministically', () => {
  const first = extractInterface(fixture(), revision);
  assert.deepEqual(first, extractInterface(fixture(), revision));
  assert.equal(first.navigation[1].label, 'Search');
  assert.equal(first.panels[1].column, 'right');
  assert.equal(first.searchModes[0].value, 'name');
  assert.equal(first.files.length, Object.keys(SOURCE_FILES).length);
  assert.match(renderThemeCss(first), /--oscar-primary: #337ab7/);
  assert.equal(compareInterfaces(first, first).changed, false);
});

test('theme refreshes are generated and structural or save-action changes require review', () => {
  const old = extractInterface(fixture(), revision);
  const recolored = fixture(); recolored.globalCss = recolored.globalCss.replaceAll('#337ab7', '#225577');
  const diff = compareInterfaces(old, extractInterface(recolored, 'b'.repeat(40)));
  assert.deepEqual(diff.changes, ['theme']);
  assert.equal(diff.reviewRequired, true);
  const relabeled = fixture(); relabeled.messages = relabeled.messages.replace('name=Name', 'name=Patient name');
  assert.equal(compareInterfaces(old, extractInterface(relabeled, revision)).reviewRequired, false);
  const added = fixture(); added.search += '<option value="search_new"><fmt:message key="name"/></option>';
  const snapshot = extractInterface(added, revision);
  assert.equal(snapshot.searchModes.at(-1).value, null);
  assert.equal(compareInterfaces(old, snapshot).reviewRequired, true);
  const workflow = fixture(); workflow.saveAction += 'new save behavior';
  assert.equal(compareInterfaces(old, extractInterface(workflow, revision)).reviewRequired, true);
  const importing = fixture(); importing.importAction += 'new duplicate import behavior';
  assert.equal(compareInterfaces(old, extractInterface(importing, revision)).reviewRequired, true);
});

test('fails on missing contracts and unsafe CSS instead of guessing a new interface', () => {
  const missing = fixture(); delete missing.menu;
  assert.throws(() => extractInterface(missing, revision), /Missing source input/);
  const changed = fixture(); changed.globalCss = changed.globalCss.replace('#337ab7', 'url(https://example.test)');
  assert.throws(() => extractInterface(changed, revision), /Unrecognized upstream color/);
  const absent = fixture(); absent.demographics = '<div>No recognized sections</div>';
  assert.throws(() => extractInterface(absent, revision), /section contract changed/);
  assert.throws(() => extractInterface(fixture(), 'main'), /immutable/);
});

test('reads property escapes and ignores commented CSS rules', () => {
  assert.equal(readProperties('label=\u0041 &amp; <u>B</u>')['label'], 'A & B');
  assert.equal(cssDeclarations('/* body{color:red} */ body {color:blue!important}', 'body').color, 'blue');
});
